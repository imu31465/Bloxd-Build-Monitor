# Changed — Bundle Modifications Report (Part 072 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `72 / 150` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (606 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 481. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5151` → after: `L8224-L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8224-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8224-L8235) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5151)

```diff
-         return this._bindDirect(ds, Gs, fs)
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const AF of this.activeCameras) AF.isReady(!0) || (sF = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (sF = !1));
+         for (const AF of this.uC) AF.isReady() || (sF = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const AF of this.proceduralTextures) AF.isReady() || (sF = !1);
+         if (this.layers)
+           for (const AF of this.layers) AF.isReady() || (sF = !1);
+         if (this.effectLayers)
+           for (const AF of this.effectLayers) AF.isLayerReady() || (sF = !1);
+         for (const AF of this._isReadyChecks) AF.isReady() || (sF = !1);
+         return IF.areAllEffectsReady() || (sF = !1), IF.currentRenderPassId = KF, sF
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5153-L5171` → after: `L8237-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8237-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8237-L8238) · [Before (L5153-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5153-L5171)

```diff
-       _bindDirect(ss, ds) {
-         let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (!this._geometry) return this;
-         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), xs && this._userInstancedBuffersStorage && !this.hasThinInstances) {
-           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
-             const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-             for (const ds in ss) this._userInstancedBuffersStorage.vertexBuffers[ds] = ss[ds]
-           }
-           this._geometry._bind(ss, ds, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
-         } else this._geometry._bind(ss, ds);
-         return this
-       }
-       _draw(ss, ds, xs) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
-         const fs = this.x_().IK(),
- ... (3 more removed lines; see GitHub link above)
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5174` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8241) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5174)

```diff
-         return this.onBeforeRenderObservable.add(ss), this
+         this.onBeforeRenderObservable.add(FF)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5177` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8244) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5177)

```diff
-         return this.onBeforeRenderObservable.removeCallback(ss), this
+         this.onBeforeRenderObservable.removeCallback(FF)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5180` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8247) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5180)

```diff
-         return this.onAfterRenderObservable.add(ss), this
+         this.onAfterRenderObservable.add(FF)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5183` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8250) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5183)

```diff
-         return this.onAfterRenderObservable.removeCallback(ss), this
+         this.onAfterRenderObservable.removeCallback(FF)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5185-L5294` → after: `L8252-L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8252-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8252-L8279) · [Before (L5185-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5185-L5294)

```diff
-       _getInstancesRenderList(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const xs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         if (this._instanceDataStorage.isFrozen) {
-           if (ds) return xs.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, xs.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, xs.batchCacheReplacementModeInFrozenMode;
-           if (xs.previousBatch) return xs.previousBatch
-         }
-         const fs = this.x_(),
-           Bs = fs._isInIntermediateRendering(),
-           Gs = Bs ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
-           Ys = xs.batchCache;
-         if (Ys.mustReturn = !1, Ys.renderSelf[ss] = ds || !Gs && this.isEnabled() && this.isVisible, Ys.visibleInstances[ss] = null, xs.visibleInstances && !ds) {
-           const ds = xs.visibleInstances,
-             Gs = fs.getRenderId(),
-             Xs = Bs ? ds.intermediateDefaultRenderId : ds.defaultRenderId;
-           Ys.visibleInstances[ss] = ds[Gs], !Ys.visibleInstances[ss] && Xs && (Ys.visibleInstances[ss] = ds[Xs])
- ... (94 more removed lines; see GitHub link above)
+       _executeOnceBeforeRender(FF) {
+         const cF = () => {
+           FF(), setTimeout((() => {
+             this.unregisterBeforeRender(cF)
+           }))
+         };
+         this.registerBeforeRender(cF)
+       }
+       executeOnceBeforeRender(FF, cF) {
+         void 0 !== cF ? setTimeout((() => {
+           this._executeOnceBeforeRender(FF)
+         }), cF) : this._executeOnceBeforeRender(FF)
+       }
+       addPendingData(FF) {
+         this._pendingData.push(FF)
+       }
+ ... (12 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5296` → after: `L8281-L8284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8281-L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8281-L8284) · [Before (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5296)

```diff
-       _disposeInstanceDataStorageRenderPass(ss) {
+       removeIsReadyCheck(FF) {
+         const cF = this._isReadyChecks.indexOf(FF); - 1 !== cF && this._isReadyChecks.splice(cF, 1)
+       }
+       executeWhenReady(FF) {
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5298` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8286) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5298)

```diff
-         ss?.instancesBuffer && (ds && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (ds && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
+         this.onReadyObservable.addOnce(FF), null === this._executeWhenReadyTimeoutId && this._checkIsReady(cF)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5300` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8288) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5300)

```diff
-       _rebuild() {
+       async whenReadyAsync() {
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5302-L5313` → after: `L8290-L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8290-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8290-L8294) · [Before (L5302-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5302-L5313)

```diff
-         for (const ds in this._instanceDataStorage.renderPasses) {
-           const xs = this._instanceDataStorage.renderPasses[ds];
-           this._disposeInstanceDataStorageRenderPass(xs, ss)
-         }
-         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
-           for (const ds in this._userInstancedBuffersStorage.vertexBuffers) {
-             const xs = this._userInstancedBuffersStorage.vertexBuffers[ds];
-             xs && (ss && xs.dispose(), this._userInstancedBuffersStorage.vertexBuffers[ds] = null)
-           }
-           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
-         }
-         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
+         return await new Promise((cF => {
+           this.executeWhenReady((() => {
+             cF()
+           }), FF)
+         }))
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5315-L5324` → after: `L8296-L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8296-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8296-L8297) · [Before (L5315-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5315-L5324)

```diff
-       _releaseRenderPassId(ss) {
-         const ds = this._instanceDataStorage.renderPasses[ss];
-         if (ds && (this._disposeInstanceDataStorageRenderPass(ds, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
-           const ds = this._userInstancedBuffersStorage.renderPasses[ss];
-           if (ds)
-             for (const ss in ds) ds[ss]?.dispose();
-           delete this._userInstancedBuffersStorage.renderPasses[ss]
-         }
-         const xs = this._userInstancedBuffersStorage?.interleavedBuffers;
-         xs?.[ss] && (xs[ss].buffer.dispose(), delete xs[ss])
+       _clearReadynessChecksData() {
+         this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5326-L5330` → after: `L8299-L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8299-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8299-L8306) · [Before (L5326-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5326-L5330)

```diff
-       _freeze() {
-         if (this.KU) {
-           for (let ss = 0; ss < this.KU.length; ss++) this._getInstancesRenderList(ss);
-           this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
-         }
+       _checkIsReady() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = AF.e.Now;
+         else if (this.onReadyTimeoutDuration > 0 && AF.e.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
+         if (this.isReady(FF)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
+         this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
+           this.incrementRenderId(), this._checkIsReady(FF)
+         }), 100)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5332-L5337` → after: `L8308-L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8308-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8308-L8309) · [Before (L5332-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5332-L5337)

```diff
-       _unFreeze() {
-         this._instanceDataStorage.isFrozen = !1;
-         for (const ss in this._instanceDataStorage.renderPasses) {
-           this._instanceDataStorage.renderPasses[ss].previousBatch = null
-         }
-         this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
+       get animatables() {
+         return this._activeAnimatables
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5339-L5421` → after: `L8311-L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8311-L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8311-L8312) · [Before (L5339-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5339-L5421)

```diff
-       renderWithRenderPassId(ss, ds, xs, fs) {
-         let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         const Gs = this._scene.IK(),
-           Ys = Gs.currentRenderPassId;
-         if (void 0 !== ss && (Gs.currentRenderPassId = ss), fs)(!Bs || Bs && fs.isInFrustum(this._scene._frustumPlanes)) && this.render(fs, !!ds, xs);
-         else
-           for (let Xs = 0; Xs < this.KU.length; Xs++) {
-             const ss = this.KU[Xs];
-             (!Bs || Bs && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!ds, xs)
-           }
-         return void 0 !== ss && (Gs.currentRenderPassId = Ys), this
-       }
-       directRender() {
-         if (!this.KU) return this;
-         for (const ss of this.KU) this.render(ss, !1);
-         return this
- ... (67 more removed lines; see GitHub link above)
+       resetLastAnimationTimeFrame() {
+         this._animationTimeLast = AF.e.Now
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5423-L5478` → after: `L8314-L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8314-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8314-L8315) · [Before (L5423-L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5423-L5478)

```diff
-       _renderRunFollower(ss, ds) {
-         const xs = this._scene,
-           fs = xs._engine;
-         if (fs.isWebGPU || ss._mesh !== this || 0 !== this.instances.length || this.render !== Ds.prototype.render) return !1;
-         const Bs = ss.MK();
-         if (!Bs || Bs !== xs._cachedMaterial || void 0 === Bs._canBindRunFollower) return !1;
-         const Gs = ss._drawWrapper,
-           Ys = Gs?.effect;
-         if (!Ys || Ys !== xs._cachedEffect || this.visibility !== xs._cachedVisibility || Gs._forceRebindOnNextCall) return !1;
-         const Xs = this.hasThinInstances;
-         if (!Xs && this._userInstancedBuffersStorage) return !1;
-         if (!Gs._wasPreviouslyReady || Gs._wasPreviouslyUsingInstances !== Xs) return !1;
-         const rs = this._internalMeshDataInfo;
-         if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || xs._isInIntermediateRendering() || 0 !== xs._beforeRenderingMeshStage.length || 0 !== xs._afterRenderingMeshStage.length || rs._onBeforeRenderObservable?.hasObservers() || rs._on … [truncated]
-         const Es = this.occlusionType;
-         if (void 0 !== Es && Es !== Us.c.OCCLUSION_TYPE_NONE || !Bs._canBindRunFollower(xs, fs, this, ss, Ys)) return !1;
- ... (40 more removed lines; see GitHub link above)
+       getViewMatrix() {
+         return this._viewMatrix
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5480-L5492` → after: `L8317-L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8317-L8318) · [Before (L5480-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5480-L5492)

```diff
-       _normalizeSkinWeightsAndExtra() {
-         const ss = this.getVerticesData(cs.l.MatricesWeightsExtraKind),
-           ds = this.getVerticesData(cs.l.MatricesWeightsKind),
-           xs = ds.length;
-         for (let fs = 0; fs < xs; fs += 4) {
-           let xs = ds[fs] + ds[fs + 1] + ds[fs + 2] + ds[fs + 3];
-           if (xs += ss[fs] + ss[fs + 1] + ss[fs + 2] + ss[fs + 3], 0 === xs) ds[fs] = 1;
-           else {
-             const Bs = 1 / xs;
-             ds[fs] *= Bs, ds[fs + 1] *= Bs, ds[fs + 2] *= Bs, ds[fs + 3] *= Bs, ss[fs] *= Bs, ss[fs + 1] *= Bs, ss[fs + 2] *= Bs, ss[fs + 3] *= Bs
-           }
-         }
-         this.setVerticesData(cs.l.MatricesWeightsKind, ds), this.setVerticesData(cs.l.MatricesWeightsKind, ss)
+       getProjectionMatrix() {
+         return this._projectionMatrix
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5494-L5539` → after: `L8320-L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8320-L8321) · [Before (L5494-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5494-L5539)

```diff
-       validateSkinning() {
-         const ss = this.getVerticesData(cs.l.MatricesWeightsExtraKind),
-           ds = this.getVerticesData(cs.l.MatricesWeightsKind);
-         if (null === ds || null == this.skeleton) return {
-           skinned: !1,
-           valid: !0,
-           iE: "not skinned"
-         };
-         const xs = ds.length;
-         let fs = 0,
-           Bs = 0,
-           Gs = 0,
-           Ys = 0;
-         const Xs = null === ss ? 4 : 8,
-           rs = [];
-         for (let ws = 0; ws <= Xs; ws++) rs[ws] = 0;
- ... (30 more removed lines; see GitHub link above)
+       getInverseProjectionMatrix() {
+         return this._inverseProjectionMatrix
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5541-L5543` → after: `L8323-L8324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8323-L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8323-L8324) · [Before (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5541-L5543)

```diff
-       _checkDelayState() {
-         const ss = this.x_();
-         return this._geometry ? this._geometry.load(ss) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ss)), this
+       getTransformMatrix() {
+         return this._transformMatrix
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5545-L5557` → after: `L8326-L8327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8326-L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8326-L8327) · [Before (L5545-L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5545-L5557)

```diff
-       _queueLoad(ss) {
-         ss.addPendingData(this);
-         const ds = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
-         return (async () => {
-           try {
-             const xs = await ss._loadDelayedFileAsync(this.delayLoadingFile, ds, !0);
-             xs instanceof ArrayBuffer ? this._delayLoadingFunction(xs, this) : this._delayLoadingFunction(JSON.parse(xs), this);
-             for (const ss of this.instances) ss.refreshBoundingInfo(), ss._syncSubMeshes();
-             this.delayLoadState = 1, ss.removePendingData(this)
-           } catch (xs) {
-             ss.removePendingData(this), ss.vy || as.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${xs}`)
-           }
-         })(), this
+       setTransformMatrix(FF, cF, IF, KF) {
+         this._multiviewSceneUboIsActive = !!(IF && KF && this._multiviewSceneUbo), this._viewUpdateFlag === FF.updateFlag && this._projectionUpdateFlag === cF.updateFlag || (this._viewUpdateFlag = FF.updateFlag, this._projectionUpdateFlag = cF.updateFlag, this._viewMatrix = FF, t … [truncated]
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5559-L5560` → after: `L8329-L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8329-L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8329-L8330) · [Before (L5559-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5559-L5560)

```diff
-       isInFrustum(ss) {
-         return 2 !== this.delayLoadState && (!!super.isInFrustum(ss) && (this._checkDelayState(), !0))
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5562-L5592` → after: `L8332-L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8332-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8332-L8335) · [Before (L5562-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5562-L5592)

```diff
-       setMaterialById(ss) {
-         const ds = this.x_().materials;
-         let xs;
-         for (xs = ds.length - 1; xs > -1; xs--)
-           if (ds[xs].id === ss) return this.material = ds[xs], this;
-         const fs = this.x_().multiMaterials;
-         for (xs = fs.length - 1; xs > -1; xs--)
-           if (fs[xs].id === ss) return this.material = fs[xs], this;
-         return this
-       }
-       getAnimatables() {
-         const ss = [];
-         return this.material && ss.push(this.material), this.skeleton && ss.push(this.skeleton), ss
-       }
-       bakeTransformIntoVertices(ss) {
-         if (!this.isVerticesDataPresent(cs.l.PositionKind)) return this;
- ... (15 more removed lines; see GitHub link above)
+       createSceneUniformBuffer(FF, cF) {
+         const IF = "boolean" === typeof cF ? cF : cF?.trackUBOsInFrame,
+           KF = new kF.e(this._engine, void 0, !1, FF ?? "bB", void 0, IF);
+         return KF.addUniform("viewProjection", 16), KF.addUniform("view", 16), KF.addUniform("projection", 16), KF.addUniform("vEyePosition", 4), KF.addUniform("inverseProjection", 16), KF
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5594-L5596` → after: `L8337-L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8337-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8337-L8338) · [Before (L5594-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5594-L5596)

```diff
-       bakeCurrentTransformIntoVertices() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(ss), this
+       setSceneUniformBuffer(FF) {
+         this._sceneUbo = FF, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5598-L5599` → after: `L8340-L8341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8340-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8340-L8341) · [Before (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5598-L5599)

```diff
-       get _positions() {
-         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5601-L5602` → after: `L8343-L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8343-L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8343-L8344) · [Before (L5601-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5601-L5602)

```diff
-       _resetPointsArrayCache() {
-         return this._geometry && this._geometry._resetPointsArrayCache(), this
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : rF.o.ZeroReadOnly
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5604-L5605` → after: `L8346-L8347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8346-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8346-L8347) · [Before (L5604-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5604-L5605)

```diff
-       _generatePointsArray() {
-         return !!this._geometry && this._geometry._generatePointsArray()
+       getUniqueId() {
+         return NF.UniqueId
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5607-L5614` → after: `L8349-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8349-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8349-L8355) · [Before (L5607-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5607-L5614)

```diff
-       clone() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
-           ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (ds && void 0 === ds._addToSceneRootNodes) {
-           const xs = ds;
-           return hs.source = this, hs.doNotCloneChildren = xs.doNotCloneChildren, hs.clonePhysicsImpostor = xs.clonePhysicsImpostor, hs.cloneThinInstances = xs.cloneThinInstances, new Ds(ss, this.x_(), hs)
+       tuF(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(FF), FF._resyncLightSources(), FF.parent || FF._addToSceneRootNodes(), sF.b.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(FF)
+           })), cF)) {
+           const cF = FF.getChildMeshes();
+           for (const FF of cF) this.tuF(FF)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5618` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8358) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5618)

```diff
-       dispose(ss) {
+       uE(FF) {
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5620-L5684` → after: `L8360-L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8360-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8360-L8363) · [Before (L5620-L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5620-L5684)

```diff
-         this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
-         const xs = this._internalMeshDataInfo;
-         if (xs._onBeforeDrawObservable && xs._onBeforeDrawObservable.clear(), xs._onBeforeBindObservable && xs._onBeforeBindObservable.clear(), xs._onBeforeRenderObservable && xs._onBeforeRenderObservable.clear(), xs._onAfterRenderObservable && xs._onAfterRenderObservable.clear() … [truncated]
-           if (xs.meshMap)
-             for (const ss in xs.meshMap) {
-               const ds = xs.meshMap[ss];
-               ds && (ds._internalMeshDataInfo._source = null, xs.meshMap[ss] = void 0)
-             }
-           xs._source && xs._source._internalMeshDataInfo.meshMap && (xs._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
-         } else {
-           const ss = this.x_().meshes;
-           for (const ds of ss) {
-             const ss = ds;
-             ss._internalMeshDataInfo && ss._internalMeshDataInfo._source && ss._internalMeshDataInfo._source === this && (ss._internalMeshDataInfo._source = null)
-           }
-         }
- ... (49 more removed lines; see GitHub link above)
+         const IF = this.meshes.indexOf(FF);
+         if (-1 !== IF && (this.meshes.splice(IF, 1), FF.parent || FF._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(FF), this.onMeshRemovedObservable.notifyObservers(FF), cF) {
+           const cF = FF.getChildMeshes();
+           for (const FF of cF) this.uE(FF)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5688-L5731` → after: `L8367-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8367-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8367-L8377) · [Before (L5688-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5688-L5731)

```diff
-       _convertToUnIndexedMesh() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ds = this.getVerticesDataKinds().filter((ss => !this.getVertexBuffer(ss)?.getIsInstanced())),
-           xs = this.HGs(!1, !0),
-           fs = {},
-           Bs = (ss, ds) => {
-             const fs = new Float32Array(xs.length * ds);
-             let Bs = 0;
-             for (let Gs = 0; Gs < xs.length; Gs++)
-               for (let Ys = 0; Ys < ds; Ys++) fs[Bs++] = ss[xs[Gs] * ds + Ys];
-             return fs
-           },
-           Gs = this.A_(),
-           Ys = this.geometry ? this.KU.slice(0) : [];
-         for (const Xs of ds) fs[Xs] = this.getVerticesData(Xs);
-         for (const Xs of ds) {
- ... (28 more removed lines; see GitHub link above)
+       addTransformNode(FF) {
+         this._blockEntityCollection || FF.vN() === this && -1 !== FF._indexInSceneTransformNodesArray || (FF._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(FF), FF.parent || FF._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(FF) {
+         const cF = FF._indexInSceneTransformNodesArray;
+         if (-1 !== cF) {
+           if (cF !== this.transformNodes.length - 1) {
+             const FF = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[cF] = FF, FF._indexInSceneTransformNodesArray = cF
+           }
+           FF._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), FF.parent || FF._removeFromSceneRootNodes()
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5733` → after: `L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8379) · [Before (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5733)

```diff
-         return this.setBoundingInfo(Gs), this.synchronizeInstances(), this
+         return this.onTransformNodeRemovedObservable.notifyObservers(FF), cF
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5735-L5736` → after: `L8381-L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8381-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8381-L8383) · [Before (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5735-L5736)

```diff
-       convertToFlatShadedMesh() {
-         return this._convertToUnIndexedMesh(!0)
+       removeSkeleton(FF) {
+         const cF = this.skeletons.indexOf(FF);
+         return -1 !== cF && (this.skeletons.splice(cF, 1), this.onSkeletonRemovedObservable.notifyObservers(FF), this._executeActiveContainerCleanup(this._activeSkeletons)), cF
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5738-L5739` → after: `L8385-L8387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8385-L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8385-L8387) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5738-L5739)

```diff
-       convertToUnIndexedMesh() {
-         return this._convertToUnIndexedMesh()
+       removeMorphTargetManager(FF) {
+         const cF = this.morphTargetManagers.indexOf(FF);
+         return -1 !== cF && this.morphTargetManagers.splice(cF, 1), cF
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5741-L5747` → after: `L8389-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8389-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8389-L8393) · [Before (L5741-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5741-L5747)

```diff
-       flipFaces() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ds = Hs.d.ExtractFromMesh(this);
-         let xs;
-         if (ss && this.isVerticesDataPresent(cs.l.NormalKind) && ds.normals) {
-           for (xs = 0; xs < ds.normals.length; xs++) ds.normals[xs] *= -1;
-           this.setVerticesData(cs.l.NormalKind, ds.normals, this.isVertexBufferUpdatable(cs.l.NormalKind))
+       removeLight(FF) {
+         const cF = this.lights.indexOf(FF);
+         if (-1 !== cF) {
+           for (const cF of this.meshes) cF._removeLightSource(FF, !1);
+           this.lights.splice(cF, 1), this.sortLightsByPriority(), FF.parent || FF._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(FF)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5749-L5752` → after: `L8395-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8395-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8395-L8400) · [Before (L5749-L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5749-L5752)

```diff
-         if (ds.indices) {
-           let ss;
-           for (xs = 0; xs < ds.indices.length; xs += 3) ss = ds.indices[xs + 1], ds.indices[xs + 1] = ds.indices[xs + 2], ds.indices[xs + 2] = ss;
-           this.setIndices(ds.indices, null, this.isVertexBufferUpdatable(cs.l.PositionKind), !0)
+         return cF
+       }
+       removeCamera(FF) {
+         const cF = this.cameras.indexOf(FF);
+         if (-1 !== cF && (this.cameras.splice(cF, 1), FF.parent || FF._removeFromSceneRootNodes()), this.activeCameras) {
+           const cF = this.activeCameras.indexOf(FF); - 1 !== cF && this.activeCameras.splice(cF, 1)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5754` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8402) · [Before (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5754)

```diff
-         return this
+         return this.activeCamera === FF && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(FF), cF
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5756-L5848` → after: `L8404-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8404-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8404-L8426) · [Before (L5756-L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5756-L5848)

```diff
-       increaseVertices() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         const ds = Hs.d.ExtractFromMesh(this),
-           xs = ds.indices && !Array.isArray(ds.indices) && Array.from ? Array.from(ds.indices) : ds.indices,
-           fs = ds.positions && !Array.isArray(ds.positions) && Array.from ? Array.from(ds.positions) : ds.positions,
-           Bs = ds.uvs && !Array.isArray(ds.uvs) && Array.from ? Array.from(ds.uvs) : ds.uvs,
-           Gs = ds.normals && !Array.isArray(ds.normals) && Array.from ? Array.from(ds.normals) : ds.normals;
-         if (xs && fs) {
-           ds.indices = xs, ds.positions = fs, Bs && (ds.uvs = Bs), Gs && (ds.normals = Gs);
-           const Ys = ss + 1,
-             Xs = [];
-           for (let ss = 0; ss < Ys + 1; ss++) Xs[ss] = [];
-           let rs, Es;
-           const qs = new Ss.o(0, 0, 0),
-             Ns = new Ss.o(0, 0, 0),
-             Ks = new Ss.m(0, 0),
- ... (77 more removed lines; see GitHub link above)
+       removeParticleSystem(FF) {
+         const cF = this.uC.indexOf(FF);
+         return -1 !== cF && (this.uC.splice(cF, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(FF), cF
+       }
+       removeAnimation(FF) {
+         const cF = this.animations.indexOf(FF);
+         return -1 !== cF && this.animations.splice(cF, 1), cF
+       }
+       stopAnimation(FF, cF, IF) {}
+       removeAnimationGroup(FF) {
+         const cF = this.animationGroups.indexOf(FF);
+         return -1 !== cF && this.animationGroups.splice(cF, 1), this.onAnimationGroupRemovedObservable.notifyObservers(FF), cF
+       }
+       removeMultiMaterial(FF) {
+         const cF = this.multiMaterials.indexOf(FF);
+         return -1 !== cF && this.multiMaterials.splice(cF, 1), this.onMultiMaterialRemovedObservable.notifyObservers(FF), cF
+ ... (7 more added lines; see GitHub link above)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5850-L5851` → after: `L8428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8428) · [Before (L5850-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5850-L5851)

```diff
-           const es = [];
-           Hs.d.ComputeNormals(Es, qs, es), ss.positions = Es, ss.indices = qs, ss.normals = es, null !== ds && void 0 !== ds && (ss.uvs = Ns), null !== Bs && void 0 !== Bs && (ss.colors = Ks), null !== Gs && void 0 !== Gs && (ss.matricesIndices = ws), null !== Ys && void 0 !== Ys … [truncated]
+           FF._indexInSceneMaterialArray = -1, this.materials.pop()
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5854-L5855` → after: `L8432-L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8432-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8432-L8434) · [Before (L5854-L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5854-L5855)

```diff
-       static _instancedMeshFactory(ss, ds) {
-         throw (0, os.h)("InstancedMesh")
+       removeActionManager(FF) {
+         const cF = this.actionManagers.indexOf(FF);
+         return -1 !== cF && this.actionManagers.splice(cF, 1), cF
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5857-L5858` → after: `L8436-L8438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8436-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8436-L8438) · [Before (L5857-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5857-L5858)

```diff
-       static _PhysicsImpostorParser(ss, ds, xs) {
-         throw (0, os.h)("PhysicsImpostor")
+       removeTexture(FF) {
+         const cF = this.textures.indexOf(FF);
+         return -1 !== cF && this.textures.splice(cF, 1), this.onTextureRemovedObservable.notifyObservers(FF), cF
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5860-L5862` → after: `L8440-L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8440-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8440-L8442) · [Before (L5860-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5860-L5862)

```diff
-       createInstance(ss) {
-         const ds = Ds._instancedMeshFactory(ss, this);
-         return ds.parent = this.parent, ds
+       removeFrameGraph(FF) {
+         const cF = this.frameGraphs.indexOf(FF);
+         return -1 !== cF && this.frameGraphs.splice(cF, 1), this.onFrameGraphRemovedObservable.notifyObservers(FF), cF
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5864-L5868` → after: `L8444-L8446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8444-L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8444-L8446) · [Before (L5864-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5864-L5868)

```diff
-       synchronizeInstances() {
-         for (let ss = 0; ss < this.instances.length; ss++) {
-           this.instances[ss]._syncSubMeshes()
-         }
-         return this
+       removeObjectRenderer(FF) {
+         const cF = this.objectRenderers.indexOf(FF);
+         return -1 !== cF && this.objectRenderers.splice(cF, 1), this.onObjectRendererRemovedObservable.notifyObservers(FF), cF
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5870-L5891` → after: `L8448-L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8448-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8448-L8450) · [Before (L5870-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5870-L5891)

```diff
-       optimizeIndices(ss) {
-         const ds = this.HGs(),
-           xs = this.getVerticesData(cs.l.PositionKind);
-         if (!xs || !ds) return this;
-         const fs = [];
-         for (let Gs = 0; Gs < xs.length; Gs += 3) fs.push(Ss.o.FromArray(xs, Gs));
-         const Bs = [];
-         return Os.b.SyncAsyncForLoop(fs.length, 40, (ss => {
-           const ds = fs.length - 1 - ss,
-             xs = fs[ds];
-           for (let Gs = 0; Gs < ds; ++Gs) {
-             const ss = fs[Gs];
-             if (xs.equals(ss)) {
-               Bs[ds] = Gs;
-               break
-             }
- ... (6 more removed lines; see GitHub link above)
+       removePostProcess(FF) {
+         const cF = this.postProcesses.indexOf(FF);
+         return -1 !== cF && this.postProcesses.splice(cF, 1), this.onPostProcessRemovedObservable.notifyObservers(FF), cF
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5893-L5976` → after: `L8452-L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8452-L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8452-L8454) · [Before (L5893-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5893-L5976)

```diff
-       serialize() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), gs.c && gs.c.HasTags(this) && (ss.tags = gs.c.GetTags(this)), ss.position = this.position.cGs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.cGs … [truncated]
-         const ds = this._geometry;
-         if (ds && this.KU) {
-           ss.geometryUniqueId = ds.uniqueId, ss.geometryId = ds.id, ss.KU = [];
-           for (let ds = 0; ds < this.KU.length; ds++) {
-             const xs = this.KU[ds];
-             ss.KU.push({
-               materialIndex: xs.materialIndex,
-               verticesStart: xs.verticesStart,
-               verticesCount: xs.verticesCount,
-               indexStart: xs.indexStart,
-               indexCount: xs.indexCount
-             })
-           }
- ... (68 more removed lines; see GitHub link above)
+       removeEffectLayer(FF) {
+         const cF = this.effectLayers.indexOf(FF);
+         return -1 !== cF && this.effectLayers.splice(cF, 1), this.onEffectLayerRemovedObservable.notifyObservers(FF), cF
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L5978-L6010` → after: `L8456-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8456-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8456-L8462) · [Before (L5978-L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L5978-L6010)

```diff
-       static Parse(ss, ds, xs) {
-         let fs, Bs = !1;
-         if (ss.type && "LinesMesh" === ss.type ? fs = Ds._LinesMeshParser(ss, ds) : ss.type && "GroundMesh" === ss.type ? fs = Ds._GroundMeshParser(ss, ds) : ss.type && "GoldbergMesh" === ss.type ? fs = Ds._GoldbergMeshParser(ss, ds) : ss.type && "GreasedLineMesh" === ss.type ? f … [truncated]
-           for (let ds = 0; ds < ss.animations.length; ds++) {
-             const xs = ss.animations[ds],
-               Bs = (0, ls.c)("BABYLON.Animation");
-             Bs && fs.animations.push(Bs.Parse(xs))
-           }
-           Ws.e.ParseAnimationRanges(fs, ss, ds)
-         }
-         if (ss.autoAnimate && ds.beginAnimation(fs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ss.layerMask && !isNaN(ss.layerMask) ? fs.layerMask = Math.abs(parseInt(ss.layerMask)) : fs.layerMask = 268435455, ss.physicsImpostor && (fs.ph … [truncated]
-             ids: ss.lodMeshIds,
-             distances: ss.lodDistances ? ss.lodDistances : null,
-             coverages: ss.lodCoverages ? ss.lodCoverages : null
-           }), ss.instances)
-           for (let Gs = 0; Gs < ss.instances.length; Gs++) {
- ... (17 more removed lines; see GitHub link above)
+       addLight(FF) {
+         if (!this._blockEntityCollection) {
+           this.lights.push(FF), this.sortLightsByPriority(), FF.parent || FF._addToSceneRootNodes();
+           for (const cF of this.meshes) - 1 === cF.lightSources.indexOf(FF) && (cF.lightSources.push(FF), cF._resyncLightSources());
+           sF.b.SetImmediate((() => {
+             this.onNewLightAddedObservable.notifyObservers(FF)
+           }))
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6014-L6071` → after: `L8465-L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8465-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8465-L8466) · [Before (L6014-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6014-L6071)

```diff
-       setPositionsForCPUSkinning() {
-         const ss = this._internalMeshDataInfo;
-         if (!ss._sourcePositions) {
-           const ds = this.getVerticesData(cs.l.PositionKind);
-           if (!ds) return ss._sourcePositions;
-           ss._sourcePositions = new Float32Array(ds), this.isVertexBufferUpdatable(cs.l.PositionKind) || this.setVerticesData(cs.l.PositionKind, ds, !0)
-         }
-         return ss._sourcePositions
-       }
-       setNormalsForCPUSkinning() {
-         const ss = this._internalMeshDataInfo;
-         if (!ss._sourceNormals) {
-           const ds = this.getVerticesData(cs.l.NormalKind);
-           if (!ds) return ss._sourceNormals;
-           ss._sourceNormals = new Float32Array(ds), this.isVertexBufferUpdatable(cs.l.NormalKind) || this.setVerticesData(cs.l.NormalKind, ds, !0)
-         }
- ... (42 more removed lines; see GitHub link above)
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(EF.e.CompareLightsPriority)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6073-L6086` → after: `L8468-L8471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8468-L8471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8468-L8471) · [Before (L6073-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6073-L6086)

```diff
-       static MinMax(ss) {
-         let ds = null,
-           xs = null;
-         for (const fs of ss) {
-           const ss = fs.A_().boundingBox;
-           ds && xs ? (ds.minimizeInPlace(ss.minimumWorld), xs.maximizeInPlace(ss.maximumWorld)) : (ds = ss.minimumWorld.clone(), xs = ss.maximumWorld.clone())
-         }
-         return ds && xs ? {
-           min: ds,
-           max: xs
-         } : {
-           min: Ss.o.Zero(),
-           max: Ss.o.Zero()
-         }
+       addCamera(FF) {
+         this._blockEntityCollection || (this.cameras.push(FF), sF.b.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(FF)
+         })), FF.parent || FF._addToSceneRootNodes())
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6088-L6090` → after: `L8473-L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8473-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8473-L8476) · [Before (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6088-L6090)

```diff
-       static Center(ss) {
-         const ds = ss instanceof Array ? Ds.MinMax(ss) : ss;
-         return Ss.o.Center(ds.min, ds.max)
+       addSkeleton(FF) {
+         this._blockEntityCollection || (this.skeletons.push(FF), sF.b.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(FF)
+         })))
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6092-L6098` → after: `L8478-L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8478-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8478-L8481) · [Before (L6092-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6092-L6098)

```diff
-       static MergeMeshes(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = arguments.length > 3 ? arguments[3] : void 0,
-           Bs = arguments.length > 4 ? arguments[4] : void 0,
-           Gs = arguments.length > 5 ? arguments[5] : void 0;
-         return (0, es.l)(Ds._MergeMeshesCoroutine(ss, ds, xs, fs, Bs, Gs, !1))
+       addParticleSystem(FF) {
+         this._blockEntityCollection || (this.uC.push(FF), sF.b.SetImmediate((() => {
+           this.onNewParticleSystemAddedObservable.notifyObservers(FF)
+         })))
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6100-L6106` → after: `L8483-L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8483-L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8483-L8484) · [Before (L6100-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6100-L6106)

```diff
-       static async MergeMeshesAsync(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = arguments.length > 3 ? arguments[3] : void 0,
-           Bs = arguments.length > 4 ? arguments[4] : void 0,
-           Gs = arguments.length > 5 ? arguments[5] : void 0;
-         return await (0, es.h)(Ds._MergeMeshesCoroutine(ss, ds, xs, fs, Bs, Gs, !0), (0, es.b)())
+       addAnimation(FF) {
+         this._blockEntityCollection || this.animations.push(FF)
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6108-L6158` → after: `L8486-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8486-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8486-L8553) · [Before (L6108-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6108-L6158)

```diff
-       static * _MergeMeshesCoroutine(ss) {
-         let ds, xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           fs = arguments.length > 2 ? arguments[2] : void 0,
-           Bs = arguments.length > 3 ? arguments[3] : void 0,
-           Gs = arguments.length > 4 ? arguments[4] : void 0,
-           Ys = arguments.length > 5 ? arguments[5] : void 0,
-           Xs = arguments.length > 6 ? arguments[6] : void 0;
-         if (0 === (ss = ss.filter(Boolean)).length) return null;
-         if (!fs) {
-           let xs = 0;
-           for (ds = 0; ds < ss.length; ds++)
-             if (xs += ss[ds].getTotalVertices(), xs >= 65536) return as.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
-         }
-         const rs = ss[0];
-         Ys && (Gs = !1, ss.sort(((ss, ds) => (ss.material?.uniqueId ?? -1) - (ds.material?.uniqueId ?? -1))));
-         const Es = new Array,
- ... (35 more removed lines; see GitHub link above)
+       addAnimationGroup(FF) {
+         this._blockEntityCollection || (this.animationGroups.push(FF), sF.b.SetImmediate((() => {
+           this.onNewAnimationGroupAddedObservable.notifyObservers(FF)
+         })))
+       }
+       addMultiMaterial(FF) {
+         this._blockEntityCollection || (this.multiMaterials.push(FF), sF.b.SetImmediate((() => {
+           this.onNewMultiMaterialAddedObservable.notifyObservers(FF)
+         })))
+       }
+       addMaterial(FF) {
+         this._blockEntityCollection || FF.vN() === this && -1 !== FF._indexInSceneMaterialArray || (FF._indexInSceneMaterialArray = this.materials.length, this.materials.push(FF), sF.b.SetImmediate((() => {
+           this.onNewMaterialAddedObservable.notifyObservers(FF)
+         })))
+       }
+       addMorphTargetManager(FF) {
+ ... (52 more added lines; see GitHub link above)
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6160-L6165` → after: `L8555-L8558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8555-L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8555-L8558) · [Before (L6160-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6160-L6165)

```diff
-         if (Ys && Ns.length > 1) {
-           let ss = 0;
-           for (let ds = 1; ds < Ns.length; ds++) {
-             const xs = Ns[ss],
-               fs = Ns[ds];
-             qs[ds] === qs[ss] && xs.start + xs.count === fs.start ? xs.count += fs.count : (ss++, Ns[ss] = fs, qs[ss] = qs[ds])
+         if (FF)
+           for (let IF = 0; IF < this.multiMaterials.length; IF++) {
+             const FF = this.multiMaterials[IF];
+             if (cF(FF)) return FF
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6167` → after: `L8560-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8560-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8560-L8616) · [Before (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6167)

```diff
-           Ns.length = ss + 1, qs.length = ss + 1
+         return null
+       }
+       getMaterialByUniqueID(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(FF, cF)
+       }
+       getMaterialByUniqueId(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(cF, (cF => cF.uniqueId === FF))
+       }
+       getMaterialById(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(cF, (cF => cF.id === FF))
+       }
+       getMaterialByName(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (41 more added lines; see GitHub link above)
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6169-L6196` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8618-L8624) · [Before (L6169-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6169-L6196)

```diff
-         const ws = ss => {
-             const ds = ss.computeWorldMatrix(!0);
-             return {
-               vertexData: Hs.d.ExtractFromMesh(ss, !1, !1),
-               transform: ds
-             }
-           },
-           {
-             vertexData: Ls,
-             transform: Vs
-           } = ws(ss[0]);
-         Xs && (yield);
-         const Fs = new Array(ss.length - 1);
-         for (let es = 1; es < ss.length; es++) Fs[es - 1] = ws(ss[es]), Xs && (yield);
-         const is = Ls._mergeCoroutine(Vs, Fs, fs, Xs, !xs);
-         let Os = is.next();
- ... (12 more removed lines; see GitHub link above)
+         return null
+       }
+       getBoneByName(FF) {
+         for (let cF = 0; cF < this.skeletons.length; cF++) {
+           const IF = this.skeletons[cF];
+           for (let cF = 0; cF < IF.bones.length; cF++)
+             if (IF.bones[cF].name === FF) return IF.bones[cF]
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6198-L6204` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8626) · [Before (L6198-L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6198-L6204)

```diff
-         if (Ys) {
-           const ss = new Cs.e(rs.name + "_merged", rs.x_());
-           ss.dfs = Es;
-           for (let ds = 0; ds < Bs.KU.length; ds++) Bs.KU[ds].materialIndex = qs[ds];
-           Bs.material = ss
-         } else Bs.material = rs.material;
-         return Bs
+         return null
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6206-L6207` → after: `L8628-L8631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8628-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8628-L8631) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6206-L6207)

```diff
-       oxs(ss) {
-         ss._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ss)
+       getLightByName(FF) {
+         for (let cF = 0; cF < this.lights.length; cF++)
+           if (this.lights[cF].name === FF) return this.lights[cF];
+         return null
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6209-L6216` → after: `L8633-L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8633-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8633-L8679) · [Before (L6209-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6209-L6216)

```diff
-       Ixs(ss) {
-         const ds = ss._indexInSourceMeshInstanceArray;
-         if (-1 != ds) {
-           if (ds !== this.instances.length - 1) {
-             const ss = this.instances[this.instances.length - 1];
-             this.instances[ds] = ss, ss._indexInSourceMeshInstanceArray = ds
-           }
-           ss._indexInSourceMeshInstanceArray = -1, this.instances.pop()
+       getLightById(FF) {
+         for (let cF = 0; cF < this.lights.length; cF++)
+           if (this.lights[cF].id === FF) return this.lights[cF];
+         return null
+       }
+       getLightByUniqueId(FF) {
+         for (let cF = 0; cF < this.lights.length; cF++)
+           if (this.lights[cF].uniqueId === FF) return this.lights[cF];
+         return null
+       }
+       getParticleSystemById(FF) {
+         for (let cF = 0; cF < this.uC.length; cF++)
+           if (this.uC[cF].id === FF) return this.uC[cF];
+         return null
+       }
+       getGeometryById(FF) {
+ ... (31 more added lines; see GitHub link above)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6219-L6220` → after: `L8711-L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8711-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8711-L8714) · [Before (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6219-L6220)

```diff
-       _shouldConvertRHS() {
-         return this._scene.useRightHandedSystem && this.sideOrientation === ys.d.CounterClockWiseSideOrientation
+       getMeshByUniqueId(FF) {
+         for (let cF = 0; cF < this.meshes.length; cF++)
+           if (this.meshes[cF].uniqueId === FF) return this.meshes[cF];
+         return null
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6222-L6224` → after: `L8716-L8719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8716-L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8716-L8719) · [Before (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6222-L6224)

```diff
-       _getRenderingFillMode(ss) {
-         const ds = this.x_();
-         return ds.forcePointsCloud ? ys.d.PointFillMode : ds.forceWireframe ? ys.d.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
+       getLastMeshById(FF) {
+         for (let cF = this.meshes.length - 1; cF >= 0; cF--)
+           if (this.meshes[cF].id === FF) return this.meshes[cF];
+         return null
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6226-L6227` → after: `L8721-L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8721-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8721-L8724) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6226-L6227)

```diff
-       setMaterialByID(ss) {
-         return this.setMaterialById(ss)
+       getLastTransformNodeById(FF) {
+         for (let cF = this.transformNodes.length - 1; cF >= 0; cF--)
+           if (this.transformNodes[cF].id === FF) return this.transformNodes[cF];
+         return null
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6229-L6230` → after: `L8726-L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8726-L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8726-L8741) · [Before (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6229-L6230)

```diff
-       static CreateRibbon(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getLastEntryById(FF) {
+         let cF;
+         for (cF = this.meshes.length - 1; cF >= 0; cF--)
+           if (this.meshes[cF].id === FF) return this.meshes[cF];
+         for (cF = this.transformNodes.length - 1; cF >= 0; cF--)
+           if (this.transformNodes[cF].id === FF) return this.transformNodes[cF];
+         for (cF = this.cameras.length - 1; cF >= 0; cF--)
+           if (this.cameras[cF].id === FF) return this.cameras[cF];
+         for (cF = this.lights.length - 1; cF >= 0; cF--)
+           if (this.lights[cF].id === FF) return this.lights[cF];
+         for (cF = this.skeletons.length - 1; cF >= 0; cF--) {
+           const IF = this.skeletons[cF];
+           for (let cF = IF.bones.length - 1; cF >= 0; cF--)
+             if (IF.bones[cF].id === FF) return IF.bones[cF]
+         }
+         return null
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6232-L6233` → after: `L8743-L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8743-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8743-L8770) · [Before (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6232-L6233)

```diff
-       static CreateDisc(ss, ds, xs, fs, Bs, Gs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getNodeById(FF) {
+         const cF = this.getMeshById(FF);
+         if (cF) return cF;
+         const IF = this.getTransformNodeById(FF);
+         if (IF) return IF;
+         const KF = this.getLightById(FF);
+         if (KF) return KF;
+         const sF = this.getCameraById(FF);
+         if (sF) return sF;
+         const AF = this.getBoneById(FF);
+         return AF || null
+       }
+       getNodeByName(FF) {
+         const cF = this.getMeshByName(FF);
+         if (cF) return cF;
+         const IF = this.getTransformNodeByName(FF);
+ ... (12 more added lines; see GitHub link above)
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6235-L6236` → after: `L8772-L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8772-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8772-L8775) · [Before (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6235-L6236)

```diff
-       static CreateBox(ss, ds, xs, fs, Bs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getTransformNodeByName(FF) {
+         for (let cF = 0; cF < this.transformNodes.length; cF++)
+           if (this.transformNodes[cF].name === FF) return this.transformNodes[cF];
+         return null
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6238-L6239` → after: `L8777-L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8777-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8777-L8780) · [Before (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6238-L6239)

```diff
-       static CreateSphere(ss, ds, xs, fs, Bs, Gs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getLastSkeletonById(FF) {
+         for (let cF = this.skeletons.length - 1; cF >= 0; cF--)
+           if (this.skeletons[cF].id === FF) return this.skeletons[cF];
+         return null
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6241-L6242` → after: `L8782-L8785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8782-L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8782-L8785) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6241-L6242)

```diff
-       static CreateHemisphere(ss, ds, xs, fs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getSkeletonByUniqueId(FF) {
+         for (let cF = 0; cF < this.skeletons.length; cF++)
+           if (this.skeletons[cF].uniqueId === FF) return this.skeletons[cF];
+         return null
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6244-L6245` → after: `L8787-L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8787-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8787-L8790) · [Before (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6244-L6245)

```diff
-       static CreateCylinder(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getSkeletonById(FF) {
+         for (let cF = 0; cF < this.skeletons.length; cF++)
+           if (this.skeletons[cF].id === FF) return this.skeletons[cF];
+         return null
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6247-L6248` → after: `L8792-L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8792-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8792-L8795) · [Before (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6247-L6248)

```diff
-       static CreateTorus(ss, ds, xs, fs, Bs, Gs, Ys) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getSkeletonByName(FF) {
+         for (let cF = 0; cF < this.skeletons.length; cF++)
+           if (this.skeletons[cF].name === FF) return this.skeletons[cF];
+         return null
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6250-L6251` → after: `L8797-L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8797-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8797-L8800) · [Before (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6250-L6251)

```diff
-       static CreateTorusKnot(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getMorphTargetManagerById(FF) {
+         for (let cF = 0; cF < this.morphTargetManagers.length; cF++)
+           if (this.morphTargetManagers[cF].uniqueId === FF) return this.morphTargetManagers[cF];
+         return null
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6253-L6254` → after: `L8802-L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8802-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8802-L8810) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6253-L6254)

```diff
-       static CreateLines(ss, ds, xs, fs, Bs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getMorphTargetById(FF) {
+         for (let cF = 0; cF < this.morphTargetManagers.length; ++cF) {
+           const IF = this.morphTargetManagers[cF];
+           for (let cF = 0; cF < IF.numTargets; ++cF) {
+             const KF = IF.getTarget(cF);
+             if (KF.id === FF) return KF
+           }
+         }
+         return null
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6256-L6257` → after: `L8812-L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8812-L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8812-L8820) · [Before (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6256-L6257)

```diff
-       static CreateDashedLines(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getMorphTargetByName(FF) {
+         for (let cF = 0; cF < this.morphTargetManagers.length; ++cF) {
+           const IF = this.morphTargetManagers[cF];
+           for (let cF = 0; cF < IF.numTargets; ++cF) {
+             const KF = IF.getTarget(cF);
+             if (KF.name === FF) return KF
+           }
+         }
+         return null
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6259-L6260` → after: `L8822-L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8822-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8822-L8827) · [Before (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6259-L6260)

```diff
-       static CreatePolygon(ss, ds, xs, fs, Bs, Gs, Ys) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getPostProcessByName(FF) {
+         for (let cF = 0; cF < this.postProcesses.length; ++cF) {
+           const IF = this.postProcesses[cF];
+           if (IF.name === FF) return IF
+         }
+         return null
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6262-L6263` → after: `L8829-L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8829-L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8829-L8830) · [Before (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6262-L6263)

```diff
-       static ExtrudePolygon(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       isActiveMesh(FF) {
+         return -1 !== this._activeMeshes.indexOf(FF)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6265-L6266` → after: `L8832-L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8832-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8832-L8833) · [Before (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6265-L6266)

```diff
-       static ExtrudeShape(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
-         throw new Error("Import MeshBuilder to populate this function")
+       get uid() {
+         return this._uid || (this._uid = KF.l.RandomId()), this._uid
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6268-L6269` → after: `L8835-L8836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8835-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8835-L8836) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6268-L6269)

```diff
-       static ExtrudeShapeCustom(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns) {
-         throw new Error("Import MeshBuilder to populate this function")
+       addExternalData(FF, cF) {
+         return this._externalData || (this._externalData = new bF), this._externalData.add(FF, cF)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6271-L6272` → after: `L8838-L8839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8838-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8838-L8839) · [Before (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6271-L6272)

```diff
-       static CreateLathe(ss, ds, xs, fs, Bs, Gs, Ys) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getExternalData(FF) {
+         return this._externalData ? this._externalData.get(FF) : null
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6274-L6275` → after: `L8841-L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8841-L8842) · [Before (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6274-L6275)

```diff
-       static CreatePlane(ss, ds, xs, fs, Bs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       getOrAddExternalDataWithFactory(FF, cF) {
+         return this._externalData || (this._externalData = new bF), this._externalData.getOrAddWithFactory(FF, cF)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6277-L6278` → after: `L8844-L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8844-L8845) · [Before (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6277-L6278)

```diff
-       static CreateGround(ss, ds, xs, fs, Bs, Gs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       removeExternalData(FF) {
+         return this._externalData.remove(FF)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6280-L6281` → after: `L8847-L8854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8847-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8847-L8854) · [Before (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6280-L6281)

```diff
-       static CreateTiledGround(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _evaluateSubMesh(FF, cF, IF, KF) {
+         if (KF || FF.isInFrustum(this._frustumPlanes)) {
+           for (let KF = 0, sF = this._evaluateSubMeshStage; KF < sF.length; KF++) {
+             sF[KF].action(cF, FF)
+           }
+           const IF = FF.Kz();
+           null !== IF && void 0 !== IF && (IF.hasRenderTargetTextures && null != IF.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(IF) && (this._processedMaterials.push(IF), this._materialsRenderTargets.concatWithNoDuplicate(IF.getRenderTargetTextures())), thi … [truncated]
+         }
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6283-L6284` → after: `L8856-L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8856-L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8856-L8857) · [Before (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6283-L6284)

```diff
-       static CreateGroundFromHeightMap(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6286-L6287` → after: `L8859-L8860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8859-L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8859-L8860) · [Before (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6286-L6287)

```diff
-       static CreateTube(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
-         throw new Error("Import MeshBuilder to populate this function")
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6289-L6290` → after: `L8862-L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8862-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8862-L8863) · [Before (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6289-L6290)

```diff
-       static CreatePolyhedron(ss, ds, xs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       set blockfreeActiveMeshesAndRenderingGroups(FF) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== FF && (FF && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = FF)
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6292-L6293` → after: `L8865-L8870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8865-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8865-L8870) · [Before (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6292-L6293)

```diff
-       static CreateIcoSphere(ss, ds, xs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let FF = 0; FF < this.activeCameras.length; FF++) {
+             const cF = this.activeCameras[FF];
+             cF && cF._activeMeshes && cF._activeMeshes.dispose()
+           }
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6295-L6296` → after: `L8872-L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8872-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8872-L8877) · [Before (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6295-L6296)

```diff
-       static CreateDecal(ss, ds, xs, fs, Bs, Gs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let FF = 0; FF < this.textures.length; FF++) {
+             const cF = this.textures[FF];
+             cF && cF.renderList && cF.freeRenderingGroups()
+           }
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6298-L6299` → after: `L8879-L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8879-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8879-L8880) · [Before (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6298-L6299)

```diff
-       static CreateCapsule(ss, ds, xs) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _isInIntermediateRendering() {
+         return this._intermediateRendering
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6301-L6302` → after: `L8882-L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8882-L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8882-L8883) · [Before (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6301-L6302)

```diff
-       static ExtendToGoldberg(ss) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _isInRenderingMeshEvaluation() {
+         return this._renderingMeshEvaluationDepth > 0
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6304-L6465` → after: `L8885-L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8885-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8885-L8910) · [Before (L6304-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6304-L6465)

```diff
-     }
-     Ds.FRONTSIDE = Hs.d.FRONTSIDE, Ds.BACKSIDE = Hs.d.BACKSIDE, Ds.DOUBLESIDE = Hs.d.DOUBLESIDE, Ds.DEFAULTSIDE = Hs.d.DEFAULTSIDE, Ds.NO_CAP = 0, Ds.CAP_START = 1, Ds.CAP_END = 2, Ds.CAP_ALL = 3, Ds.NO_FLIP = 0, Ds.FLIP_TILE = 1, Ds.ROTATE_TILE = 2, Ds.FLIP_ROW = 3, Ds.ROTATE_RO … [truncated]
-       throw (0, os.h)("GroundMesh")
-     }, Ds._GoldbergMeshParser = (ss, ds) => {
-       throw (0, os.h)("GoldbergMesh")
-     }, Ds._LinesMeshParser = (ss, ds) => {
-       throw (0, os.h)("LinesMesh")
-     }, Ds._GreasedLineMeshParser = (ss, ds) => {
-       throw (0, os.h)("GreasedLineMesh")
-     }, Ds._GreasedLineRibbonMeshParser = (ss, ds) => {
-       throw (0, os.h)("GreasedLineRibbonMesh")
-     }, Ds._TrailMeshParser = (ss, ds) => {
-       throw (0, os.h)("TrailMesh")
-     }, Ds._GaussianSplattingMeshParser = (ss, ds) => {
-       throw (0, os.h)("GaussianSplattingMesh")
-     }, Ds._GaussianSplattingPartProxyMeshParser = (ss, ds) => {
- ... (146 more removed lines; see GitHub link above)
+       freezeActiveMeshes() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           cF = arguments.length > 1 ? arguments[1] : void 0,
+           IF = arguments.length > 2 ? arguments[2] : void 0,
+           KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (this.frameGraph) {
+           this._renderWithFrameGraph(!0, !1, !0);
+           const uF = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const FF of uF) FF.objectRenderer._freezeActiveMeshes(KF);
+           return this._freezeActiveMeshesCancel = (0, sF.c)((() => {
+             let FF = !0,
+               cF = !0;
+             for (const IF of uF) FF && (FF = IF.objectRenderer._isFrozen), cF && (cF = null !== IF.objectRenderer._freezeActiveMeshesCancel);
+             if (FF) return !0;
+             if (!cF) throw new Error("Freezing active meshes was cancelled");
+ ... (10 more added lines; see GitHub link above)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6467-L6470` → after: `L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8912) · [Before (L6467-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6467-L6470)

```diff
-             const Bs = new ws;
-             Bs.indexStart = 0, Bs.indexCount = fs.indices ? fs.indices.length : 0, Bs.materialIndex = xs.materialIndex, Bs.verticesStart = 0, Bs.verticesCount = (fs.positions ? fs.positions.length : 0) / 3, fs.materialInfos = [Bs], ds.push(fs)
-           }
-           return ds
+           })), this
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6472-L6541` → after: `L8914-L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8914-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8914-L8943) · [Before (L6472-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6472-L6541)

```diff
-         merge(ss) {
-           let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           const Gs = Array.isArray(ss) ? ss.map((ss => ({
-             vertexData: ss
-           }))) : [{
-             vertexData: ss
-           }];
-           return (0, qs.l)(this._mergeCoroutine(void 0, Gs, ds, !1, xs, fs, Bs))
-         }* _mergeCoroutine(ds, xs) {
-           let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             Bs = arguments.length > 3 ? arguments[3] : void 0,
-             Ys = arguments.length > 4 ? arguments[4] : void 0,
-             Xs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
- ... (54 more removed lines; see GitHub link above)
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = AF, this._skipEvaluateActiveMeshesCompletely = FF, KF)
+               for (let FF = 0; FF < this._activeMeshes.length; FF++) this._activeMeshes.data[FF]._freeze();
+             cF && cF()
+           } else IF && IF("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let FF = 0; FF < this.meshes.length; FF++) {
+           const cF = this.meshes[FF];
+           cF._internalAbstractMeshDataInfo && (cF._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const FF = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const cF of FF) cF.objectRenderer._unfreezeActiveMeshes()
+ ... (14 more added lines; see GitHub link above)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6554-L6577` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8946-L8948) · [Before (L6554-L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6554-L6577)

```diff
-           return this.indices = Ks, this.positions = ss._MergeElement(Gs.l.PositionKind, qs.positions, ds, xs.map((ss => [ss.vertexData.positions, ss.transform]))), Bs && (yield), qs.normals && (this.normals = ss._MergeElement(Gs.l.NormalKind, qs.normals, ds, xs.map((ss => [ss.ve … [truncated]
-         }
-         static _MergeElement(ds, xs, fs, Bs) {
-           const Ys = Bs.filter((ss => null !== ss[0] && void 0 !== ss[0]));
-           if (!xs && 0 == Ys.length) return xs;
-           if (!xs) return this._MergeElement(ds, Ys[0][0], Ys[0][1], Ys.slice(1));
-           const Xs = Ys.reduce(((ss, ds) => ss + ds[0].length), xs.length),
-             rs = ds === Gs.l.PositionKind ? ss._TransformVector3Coordinates : ds === Gs.l.NormalKind ? ss._TransformVector3Normals : ds === Gs.l.TangentKind ? ss._TransformVector4Normals : () => {};
-           if (xs instanceof Float32Array) {
-             const ss = new Float32Array(Xs);
-             ss.set(xs), fs && rs(ss, fs, 0, xs.length);
-             let ds = xs.length;
-             for (const [xs, fs] of Ys) ss.set(xs, ds), fs && rs(ss, fs, ds, xs.length), ds += xs.length;
-             return ss
-           } {
-             const ss = new Array(Xs);
- ... (8 more removed lines; see GitHub link above)
+           if (this._activeParticleSystems) {
+             const FF = this._activeParticleSystems.length;
+             for (let cF = 0; cF < FF; cF++) this._activeParticleSystems.data[cF].animate()
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6580-L6596` → after: `L8952-L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8952-L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8952-L8955) · [Before (L6580-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6580-L6596)

```diff
-         _validate() {
-           if (!this.positions) throw new Ns.i("Positions are required", Ns.e.MeshInvalidPositionsError);
-           const ss = (ss, ds) => {
-               const xs = (0, Gs.h)(ss);
-               if (ds.length % xs !== 0) throw new Error("The " + ss + "s array count must be a multiple of " + xs);
-               return ds.length / xs
-             },
-             ds = ss(Gs.l.PositionKind, this.positions),
-             xs = (xs, fs) => {
-               const Bs = ss(xs, fs);
-               if (Bs !== ds) throw new Error("The " + xs + "s element count (" + Bs + ") does not match the positions count (" + ds + ")")
-             };
-           this.normals && xs(Gs.l.NormalKind, this.normals), this.tangents && xs(Gs.l.TangentKind, this.tangents), this.uvs && xs(Gs.l.UVKind, this.uvs), this.uvs2 && xs(Gs.l.UV2Kind, this.uvs2), this.uvs3 && xs(Gs.l.UV3Kind, this.uvs3), this.uvs4 && xs(Gs.l.UV4Kind, this.uvs4),  … [truncated]
-         }
-         clone() {
-           const ds = this.serialize();
- ... (1 more removed lines; see GitHub link above)
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let sF = 0, AF = this._beforeEvaluateActiveMeshStage; sF < AF.length; sF++) {
+           AF[sF].action()
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6598-L6610` → after: `L8957-L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8957-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8957-L8973) · [Before (L6598-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6598-L6610)

```diff
-         serialize() {
-           const ss = {};
-           if (this.positions && (ss.positions = Array.from(this.positions)), this.normals && (ss.normals = Array.from(this.normals)), this.tangents && (ss.tangents = Array.from(this.tangents)), this.uvs && (ss.uvs = Array.from(this.uvs)), this.uvs2 && (ss.uvs2 = Array.from(this.u … [truncated]
-             ss.materialInfos = [];
-             for (const ds of this.materialInfos) {
-               const xs = {
-                 indexStart: ds.indexStart,
-                 indexCount: ds.indexCount,
-                 materialIndex: ds.materialIndex,
-                 verticesStart: ds.verticesStart,
-                 verticesCount: ds.verticesCount
-               };
-               ss.materialInfos.push(xs)
+         const FF = this.getActiveMeshCandidates(),
+           cF = FF.length,
+           IF = nF.c.Enabled,
+           KF = this.customLODSelector;
+         for (let sF = 0; sF < cF; sF++) {
+           const cF = FF.data[sF],
+             AF = !KF && !cF.Gw && !cF._internalMeshDataInfo?._LODLevels.length;
+           let uF, iF;
+           if ((AF || (uF = cF._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), uF ? uF[1] = -1 : (uF = [cF, -1], cF._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, uF))), !cF.isBlocked) && (IF && this._totalVertices.addCount(cF.getTotalVertices() … [truncated]
+             if (cF.computeWorldMatrix(), cF.actionManager && cF.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(cF), AF) iF = cF;
+             else if (iF = KF ? KF(cF, this.activeCamera) : cF.getLOD(this.activeCamera), uF[0] = iF, uF[1] = this._frameId, void 0 === iF || null === iF) continue;
+             if (iF !== cF && 0 !== iF.billboardMode && iF.computeWorldMatrix(), cF._preActivate(), cF.isVisible && cF.visibility > 0 && 0 !== (cF.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || cF.WY || cF.isInFrustum(this._frustumPlanes))) {
+               this._activeMeshes.push(cF), this.activeCamera._activeMeshes.push(cF), iF !== cF && iF._activate(this._renderId, !1);
+               for (let FF = 0, IF = this._preActiveMeshStage; FF < IF.length; FF++) {
+                 IF[FF].action(cF)
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6618-L6634` → after: `L8977-L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8977-L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8977-L8983) · [Before (L6618-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6618-L6634)

```diff
-         static ExtractFromGeometry(ds, xs, fs) {
-           return ss._ExtractFrom(ds, xs, fs)
-         }
-         static _ExtractFrom(ds, xs, fs) {
-           const Bs = new ss;
-           if (ds.isVerticesDataPresent(Gs.l.PositionKind) && (Bs.positions = ds.getVerticesData(Gs.l.PositionKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.NormalKind) && (Bs.normals = ds.getVerticesData(Gs.l.NormalKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.TangentKind) && (Bs. … [truncated]
-             const ss = ds.geometry || ds,
-               Ys = ss.getVertexBuffer(Gs.l.ColorKind),
-               Xs = ss.getVerticesData(Gs.l.ColorKind, xs, fs);
-             if (3 === Ys.getSize()) {
-               const ss = new Float32Array(4 * Xs.length / 3);
-               for (let ds = 0, xs = 0; ds < Xs.length; ds += 3, xs += 4) ss[xs] = Xs[ds], ss[xs + 1] = Xs[ds + 1], ss[xs + 2] = Xs[ds + 2], ss[xs + 3] = 1;
-               Bs.colors = ss
-             } else {
-               if (4 !== Ys.getSize()) throw new Error(`Unexpected number of color components: ${Ys.getSize()}`);
-               Bs.colors = Xs
- ... (1 more removed lines; see GitHub link above)
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let FF = 0; FF < this.uC.length; FF++) {
+             const cF = this.uC[FF];
+             if (!cF.isStarted() || !cF.emitter) continue;
+             const IF = cF.emitter;
+             IF.position && !IF.isEnabled() || (this._activeParticleSystems.push(cF), cF.animate(), this._renderingManager.dispatchParticles(cF))
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6636-L6666` → after: `L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8985) · [Before (L6636-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6636-L6666)

```diff
-           return ds.isVerticesDataPresent(Gs.l.MatricesIndicesKind) && (Bs.matricesIndices = ds.getVerticesData(Gs.l.MatricesIndicesKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.MatricesWeightsKind) && (Bs.matricesWeights = ds.getVerticesData(Gs.l.MatricesWeightsKind, xs, fs)), d … [truncated]
-         }
-         static CreateRibbon(ss) {
-           throw (0, Ys.h)("ribbonBuilder")
-         }
-         static CreateBox(ss) {
-           throw (0, Ys.h)("boxBuilder")
-         }
-         static CreateTiledBox(ss) {
-           throw (0, Ys.h)("tiledBoxBuilder")
-         }
-         static CreateTiledPlane(ss) {
-           throw (0, Ys.h)("tiledPlaneBuilder")
-         }
-         static CreateSphere(ss) {
-           throw (0, Ys.h)("sphereBuilder")
- ... (15 more removed lines; see GitHub link above)
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6668-L6735` → after: `L8987-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8987-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L8987-L9000) · [Before (L6668-L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6668-L6735)

```diff
-         static CreateTiledGround(ss) {
-           throw (0, Ys.h)("groundBuilder")
-         }
-         static CreateGroundFromHeightMap(ss) {
-           throw (0, Ys.h)("groundBuilder")
-         }
-         static CreatePlane(ss) {
-           throw (0, Ys.h)("planeBuilder")
-         }
-         static CreateDisc(ss) {
-           throw (0, Ys.h)("discBuilder")
-         }
-         static CreatePolygon(ss, ds, xs, fs, Bs, Gs, Xs) {
-           throw (0, Ys.h)("polygonBuilder")
-         }
-         static CreateIcoSphere(ss) {
- ... (52 more removed lines; see GitHub link above)
+       }
+       _prepareSkeleton(FF) {
+         this._skeletonsEnabled && FF.skeleton && (this._activeSkeletons.pushNoDuplicate(FF.skeleton) && (FF.skeleton.prepare(), this._activeBones.addCount(FF.skeleton.bones.length, !1)), FF.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(FF) && this.frameG … [truncated]
+       }
+       _activeMesh(FF, cF) {
+         this._prepareSkeleton(cF);
+         let IF = FF.noF || FF.Gw || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || cF.WY;
+         if (cF && cF.dL && cF.dL.length > 0) {
+           const KF = this.getActiveSubMeshCandidates(cF),
+             sF = KF.length;
+           IF = IF || 1 === sF;
+           for (let AF = 0; AF < sF; AF++) {
+             const sF = KF.data[AF];
+             this._evaluateSubMesh(sF, cF, FF, IF)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6739-L6749` → after: `L9003-L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9003-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9003-L9053) · [Before (L6739-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6739-L6749)

```diff
-         static _ComputeSides(ds, xs, fs, Gs, Ys, Xs, rs) {
-           const Es = fs.length,
-             qs = Gs.length;
-           let Ns, Ks;
-           switch (ds = ds || ss.DEFAULTSIDE) {
-             case ss.FRONTSIDE:
-               break;
-             case ss.BACKSIDE:
-               for (Ns = 0; Ns < Es; Ns += 3) {
-                 const ss = fs[Ns];
-                 fs[Ns] = fs[Ns + 2], fs[Ns + 2] = ss
+       }
+       updateTransformMatrix(FF) {
+         const cF = this.activeCamera;
+         if (cF)
+           if (cF._renderingMultiview) {
+             const IF = cF._rigCameras[0],
+               KF = cF._rigCameras[1];
+             this.setTransformMatrix(IF.getViewMatrix(), IF.getProjectionMatrix(FF), KF.getViewMatrix(), KF.getProjectionMatrix(FF))
+           } else this.setTransformMatrix(cF.getViewMatrix(), cF.getProjectionMatrix(FF))
+       }
+       _bindFrameBuffer(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (FF && FF._multiviewTexture ? FF._multiviewTexture._bindFrameBuffer() : FF && FF.outputRenderTarget ? FF.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(FF) {
+         if (FF && FF._multiviewTexture);
+ ... (35 more added lines; see GitHub link above)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6766-L6800` → after: `L9058-L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9058-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9058-L9062) · [Before (L6766-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6766-L6800)

```diff
-         }
-         static Parse(ds) {
-           const xs = new ss,
-             fs = ds.positions;
-           fs && xs.set(fs, Gs.l.PositionKind);
-           const Bs = ds.normals;
-           Bs && xs.set(Bs, Gs.l.NormalKind);
-           const Ys = ds.tangents;
-           Ys && xs.set(Ys, Gs.l.TangentKind);
-           const rs = ds.uvs;
-           rs && xs.set(rs, Gs.l.UVKind);
-           const Es = ds.uvs2;
-           Es && xs.set(Es, Gs.l.UV2Kind);
-           const qs = ds.uvs3;
-           qs && xs.set(qs, Gs.l.UV3Kind);
-           const Ns = ds.uvs4;
- ... (19 more removed lines; see GitHub link above)
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const cF = this.getBoundingBoxRenderer?.();
+             cF && !FF && (FF = cF.renderList.length > 0 ? cF.renderList.data.slice() : [], FF.length = cF.renderList.length);
+             for (let FF = 0, IF = this._cameraDrawRenderTargetStage; FF < IF.length; FF++) {
+               AF = IF[FF].action(this.activeCamera) || AF
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6803-L7147` → after: `L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9066) · [Before (L6803-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L6803-L7147)

```diff
-           return xs
-         }
-         static ImportVertexData(ds, xs) {
-           const fs = ss.Parse(ds);
-           xs.setAllVerticesData(fs, ds.updatable)
-         }
-       }, (() => {
-         const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ds = [Es.h.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], xs = [Es.h.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], Ls = [Es.h.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], Vs = [Es.h.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
- ... (329 more removed lines; see GitHub link above)
+           this._intermediateRendering = !1
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7149-L7150` → after: `L9068-L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9068-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9068-L9070) · [Before (L7149-L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7149-L7150)

```diff
-         get rotationQuaternion() {
-           return this._rotationQuaternion
+         AF && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || FF._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let KF = 0, iF = this._beforeCameraDrawStage; KF < iF.length; KF++) {
+           iF[KF].action(this.activeCamera)
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7152-L7153` → after: `L9072-L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9072-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9072-L9076) · [Before (L7152-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7152-L7153)

```diff
-         set rotationQuaternion(ss) {
-           this._rotationQuaternion = ss, ss && this._rotation.vxs(0), this._markAsDirtyInternal()
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const uF = sF.snapshotRendering && 1 === sF.snapshotRenderingMode;
+         uF && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !uF), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let KF = 0, iF = this._afterCameraDrawStage; KF < iF.length; KF++) {
+           iF[KF].action(this.activeCamera)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7155-L7156` → after: `L9078-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9078-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9078-L9080) · [Before (L7155-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7155-L7156)

```diff
-         _markAsDirtyInternal() {
-           this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
+         if (this.postProcessManager && !FF._multiviewTexture) {
+           const cF = FF.outputRenderTarget ? FF.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(FF.isIntermediate, cF)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7158-L7159` → after: `L9082-L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9082-L9083) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7158-L7159)

```diff
-         get forward() {
-           return Ns.o.TransformNormalFromFloatsToRef(0, 0, this.x_().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+         for (let KF = 0, iF = this._afterCameraPostProcessStage; KF < iF.length; KF++) {
+           iF[KF].action(this.activeCamera)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7161-L7196` → after: `L9085-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9085-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9085-L9113) · [Before (L7161-L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7161-L7196)

```diff
-         get up() {
-           return Ns.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
-         }
-         get right() {
-           return Ns.o.TransformNormalFromFloatsToRef(this.x_().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
-         }
-         updatePoseMatrix(ss) {
-           return this._poseMatrix ? (this._poseMatrix.Xk(ss), this) : (this._poseMatrix = ss.clone(), this)
-         }
-         getPoseMatrix() {
-           return this._poseMatrix || (this._poseMatrix = Ns.d.Identity()), this._poseMatrix
-         }
-         _isSynchronized() {
-           const ds = this._cache;
-           return this._billboardMode === ds.billboardMode && this._billboardMode === ss.BILLBOARDMODE_NONE && (!ds.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._is … [truncated]
-         }
- ... (20 more removed lines; see GitHub link above)
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
+       }
+       _processSubCameras(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === FF.cameraRigMode || FF._renderingMultiview) return FF._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(FF, void 0, cF), void this.onAfterRenderCameraObservable.notifyObservers(FF);
+         if (FF._useMultiviewToSingleView) this._renderMultiviewToSingleView(FF);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(FF);
+           for (let cF = 0; cF < FF._rigCameras.length; cF++) this._renderForCamera(FF._rigCameras[cF], FF)
+         }
+         this._activeCamera = FF, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(FF)
+       }
+       _checkIntersections() {
+         for (let FF = 0; FF < this._meshesForIntersections.length; FF++) {
+           const cF = this._meshesForIntersections.data[FF];
+           if (cF.actionManager)
+ ... (13 more added lines; see GitHub link above)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7198-L7199` → after: `L9115-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9115-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9115-L9130) · [Before (L7198-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7198-L7199)

```diff
-         getPivotMatrix() {
-           return this._pivotMatrix
+       }
+       _advancePhysicsEngineStep(FF) {}
+       _animate(FF) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let FF = Math.max(AI.MinDeltaTime, Math.min(this._engine.getDeltaTime(), AI.MaxDeltaTime)) + this._timeAccumulator;
+           const cF = this._engine.getTimeStep(),
+             IF = 1e3 / cF / 1e3;
+           let KF = 0;
+           const sF = this._engine.getLockstepMaxSteps();
+           let AF = Math.floor(FF / cF);
+           for (AF = Math.min(AF, sF); FF > 0 && KF < AF;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = cF * IF, this._animate(cF), this.onAfterAnimationsObservable.notifyObservers(this), this.r_ && this._advancePhysicsEngineStep(cF), this.onAfterStepO … [truncated]
+           this._timeAccumulator = FF < 0 ? 0 : FF
+         } else {
+           const FF = this.useConstantAnimationDeltaTime ? 16 : Math.max(AI.MinDeltaTime, Math.min(this._engine.getDeltaTime(), AI.MaxDeltaTime));
+           this._animationRatio = .06 * FF, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.r_ && this._advancePhysicsEngineStep(FF)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7201-L7208` → after: `L9132-L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9132-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9132-L9158) · [Before (L7201-L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7201-L7208)

```diff
-         instantiateHierarchy() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-             ds = arguments.length > 1 ? arguments[1] : void 0,
-             xs = arguments.length > 2 ? arguments[2] : void 0;
-           const fs = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0);
-           fs && xs && xs(this, fs);
-           for (const Bs of this.getChildTransformNodes(!0)) Bs.instantiateHierarchy(fs, ds, xs);
-           return fs
+       }
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       }
+       _checkCameraRenderTarget(FF) {
+         if (FF?.outputRenderTarget && !FF?.isRigCamera && (FF.outputRenderTarget._cleared = !1), FF?.rigCameras?.length)
+           for (let cF = 0; cF < FF.rigCameras.length; ++cF) {
+             const IF = FF.rigCameras[cF].outputRenderTarget;
+             IF && (IF._cleared = !1)
+           }
+       }
+       resetDrawCache(FF) {
+         if (this.meshes)
+           for (const cF of this.meshes) cF.resetDrawCache(FF)
+       }
+       _renderWithFrameGraph() {
+ ... (11 more added lines; see GitHub link above)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7210-L7379` → after: `L9160-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9160-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9160-L9169) · [Before (L7210-L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7210-L7379)

```diff
-         r_() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.vxs(0), this._rotationQuaternion = this._rotationQuaternion || Ns.f.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(! … [truncated]
-         }
-         unfreezeWorldMatrix() {
-           return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
-         }
-         get SEs() {
-           return this._isWorldMatrixFrozen
-         }
-         getAbsolutePosition() {
-           return this.computeWorldMatrix(), this._absolutePosition
-         }
-         setAbsolutePosition(ss) {
-           if (!ss) return this;
-           let ds, xs, fs;
- ... (154 more removed lines; see GitHub link above)
+       }
+       _renderWithFrameGraphAfterBeforeRender(FF) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const cF = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), KF.l.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let FF = 0; FF < this._renderTargets.length; FF++) {
+             const IF = this._renderTargets.data[FF],
+               KF = IF.activeCamera || cF;
+             this._renderRenderTarget(IF, KF, !0, this.dumpNextRenderTargets)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7381` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9171) · [Before (L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7381)

```diff
-           return this
+           KF.l.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7383-L7477` → after: `L9173-L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9173-L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9173-L9185) · [Before (L7383-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7383-L7477)

```diff
-         addRotation(ss, ds, xs) {
-           let fs;
-           this.rotationQuaternion ? fs = this.rotationQuaternion : (fs = Ns.k.Quaternion[1], Ns.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, fs));
-           const Bs = Ns.k.Quaternion[0];
-           return Ns.f.RotationYawPitchRollToRef(ds, ss, xs, Bs), fs.multiplyInPlace(Bs), this.rotationQuaternion || fs.toEulerAnglesToRef(this.rotation), this
-         }
-         _getEffectiveParent() {
-           return this.parent
-         }
-         isWorldMatrixCameraDependent() {
-           return this._infiniteDistance && !this.parent || this._billboardMode !== ss.BILLBOARDMODE_NONE
-         }
-         computeWorldMatrix() {
-           let ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-             xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
- ... (79 more removed lines; see GitHub link above)
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let IF = 0, KF = this._beforeClearStage; IF < KF.length; IF++) {
+           KF[IF].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const cF = this.getActiveMeshCandidates(),
+             IF = cF.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let FF = 0; FF < IF; FF++) {
+                 const IF = cF.data[FF];
+                 IF._internalAbstractMeshDataInfo._wasActiveLastFrame && IF.computeWorldMatrix()
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7487-L7488` → after: `L9206-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9206-L9213) · [Before (L7487-L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7487-L7488)

```diff
-         unregisterAfterWorldMatrixUpdate(ss) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(ss), this
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, FF._shouldRender()) {
+           if (this._renderId++, this.activeCamera = cF, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), FF.render(IF, KF)
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7490-L7492` → after: `L9215-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9215-L9225) · [Before (L7490-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7490-L7492)

```diff
-         getPositionInCameraSpace() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return ss || (ss = this.x_().activeCamera), Ns.o.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
+         this._intermediateRendering = !1
+       }
+       render() {
+         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.Ix) return;
+         const IF = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(FF, cF)
+         } finally {
+           this._renderingMeshEvaluationDepth = IF
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7494-L7496` → after: `L9227-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9227-L9233) · [Before (L7494-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7494-L7496)

```diff
-         getDistanceToCamera() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return ss || (ss = this.x_().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
+       }
+       _renderFrame(FF, cF) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), BF.e.vN = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const IF of this.activeCameras) this._checkCameraRenderTarget(IF);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let IF = 0, KF = this._beforeCameraUpdateStage; IF < KF.length; IF++) {
+           KF[IF].action()
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7498-L7504` → after: `L9235-L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9235-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9235-L9252) · [Before (L7498-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7498-L7504)

```diff
-         clone(ds, xs, fs) {
-           const Bs = Es.b.Clone((() => new ss(ds, this.x_())), this);
-           if (Bs.name = ds, Bs.id = ds, xs && (Bs.parent = xs), !fs) {
-             const ss = this.getDescendants(!0);
-             for (let xs = 0; xs < ss.length; xs++) {
-               const fs = ss[xs];
-               fs.clone && fs.clone(ds + "." + fs.name, Bs)
+         if (FF)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let IF = 0; IF < this.activeCameras.length; IF++) {
+               const FF = this.activeCameras[IF];
+               if (FF.update(), 0 !== FF.cameraRigMode)
+                 for (let cF = 0; cF < FF._rigCameras.length; cF++) FF._rigCameras[cF].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let IF = 0; IF < this.activeCamera._rigCameras.length; IF++) this.activeCamera._rigCameras[IF].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(FF, cF);
+         else {
+           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
+           const FF = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
+           if (this.renderTargetsEnabled) {
+             KF.l.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             for (let cF = 0; cF < this.customRenderTargets.length; cF++) {
+               const IF = this.customRenderTargets[cF],
+ ... (2 more added lines; see GitHub link above)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7513-L7515` → after: `L9271-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9271-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9271-L9273) · [Before (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7513-L7515)

```diff
-         getChildTransformNodes(ds, xs) {
-           const fs = [];
-           return this._getDescendants(fs, ds, (ds => (!xs || xs(ds)) && ds instanceof ss)), fs
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let IF = 0, KF = this._afterRenderStage; IF < KF.length; IF++) {
+           KF[IF].action()
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7517-L7521` → after: `L9275-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9275-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9275-L9278) · [Before (L7517-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7517-L7521)

```diff
-         dispose(ss) {
-           let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.x_().stopAnimation(this), this.x_().removeTransformNode(this), this._parentContainer) {
-             const ss = this._parentContainer.transformNodes.indexOf(this);
-             ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let FF = 0; FF < this._toBeDisposed.length; FF++) {
+             const cF = this._toBeDisposed[FF];
+             cF && cF.dispose()
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7523-L7525` → after: `L9280-L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9280-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9280-L9322) · [Before (L7523-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7523-L7525)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
-             const ss = this.getChildTransformNodes(!0);
-             for (const ds of ss) ds.parent = null, ds.computeWorldMatrix(!0)
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let FF = 0; FF < this.materials.length; FF++) this.materials[FF].freeze()
+       }
+       unfreezeMaterials() {
+         for (let FF = 0; FF < this.materials.length; FF++) this.materials[FF].unfreeze()
+       }
+       dispose() {
+         if (this.Ix) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const FF of this._activeAnimatables) FF.onAnimationEndObservable.clear(), FF.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7529-L7541` → after: `L9325-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9325-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9325-L9339) · [Before (L7529-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7529-L7541)

```diff
-         normalizeToUnitCube() {
-           let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             xs = arguments.length > 2 ? arguments[2] : void 0,
-             fs = null,
-             Bs = null;
-           ds && (this.rotationQuaternion ? (Bs = this.rotationQuaternion.clone(), this.rotationQuaternion.Bfs(0, 0, 0, 1)) : this.rotation && (fs = this.rotation.clone(), this.rotation.Bfs(0, 0, 0)));
-           const Gs = this.getHierarchyBoundingVectors(ss, xs),
-             Ys = Gs.max.subtract(Gs.min),
-             Xs = Math.max(Ys.x, Ys.y, Ys.z);
-           if (0 === Xs) return this;
-           const rs = 1 / Xs;
-           return this.yE.scaleInPlace(rs), ds && (this.rotationQuaternion && Bs ? this.rotationQuaternion.Xk(Bs) : this.rotation && fs && this.rotation.Xk(fs)), this
+         KF = this._engine._virtualScenes.indexOf(this), KF > -1 && this._engine._virtualScenes.splice(KF, 1), this._engine.wipeCaches(!0), this.Iw.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(FF, cF) {
+         const IF = FF.slice(0);
+         cF = cF ?? (FF => FF.dispose());
+         for (const KF of IF) cF(KF);
+         FF.length = 0
+       }
+       get Ix() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let FF = 0; FF < this.meshes.length; FF++) {
+           const cF = this.meshes[FF].geometry;
+           cF && cF.clearCachedData()
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7543-L7544` → after: `L9341-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9341-L9344) · [Before (L7543-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7543-L7544)

```diff
-         _syncAbsoluteScalingAndRotation() {
-           this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
+       }
+       cleanCachedTextureBuffer() {
+         for (const FF of this.textures) {
+           FF._buffer && (FF._buffer = null)
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7546-L7680` → after: `L9346-L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9346-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9346-L9420) · [Before (L7546-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7546-L7680)

```diff
-       }, (() => {
-         const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
-         ds = [(0, rs.H)("position")], xs = [(0, rs.H)("rotation")], fs = [(0, rs.y)("rotationQuaternion")], Bs = [(0, rs.H)("yE")], Gs = [(0, rs.I)("billboardMode")], Ys = [(0, rs.I)()], ws = [(0, rs.I)("infiniteDistance")], Ls = [(0, rs.I)()], Vs = [(0, rs.I)()], (0, Xs.h)(null, … [truncated]
-           kind: "field",
-           name: "_position",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_position" in ss,
-             get: ss => ss._position,
-             set: (ss, ds) => {
-               ss._position = ds
-             }
-           },
-           metadata: Es
-         }, is, Os), (0, Xs.h)(null, null, xs, {
- ... (119 more removed lines; see GitHub link above)
+       }
+       getWorldExtends(FF) {
+         const cF = new rF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           IF = new rF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         FF = FF || (() => !0);
+         const KF = this.meshes.filter(FF);
+         for (const sF of KF) {
+           if (sF.computeWorldMatrix(!0), !sF.dL || 0 === sF.dL.length || sF.infiniteDistance) continue;
+           const FF = sF.iW(),
+             KF = FF.boundingBox.minimumWorld,
+             AF = FF.boundingBox.maximumWorld;
+           rF.o.CheckExtends(KF, cF, IF), rF.o.CheckExtends(AF, cF, IF)
+         }
+         return cF.x === Number.MAX_VALUE ? {
+           min: rF.o.Zero(),
+           max: rF.o.Zero()
+ ... (59 more added lines; see GitHub link above)
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7682` → after: `L9422-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9422-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9422-L9591) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7682)

```diff
-         Ks.e.ParseAnimationRanges(fs, ss, ds)
+         return KF
+       }
+       getMeshesByTags(FF, cF) {
+         return this._getByTags(this.meshes, FF, cF)
+       }
+       getCamerasByTags(FF, cF) {
+         return this._getByTags(this.cameras, FF, cF)
+       }
+       getLightsByTags(FF, cF) {
+         return this._getByTags(this.lights, FF, cF)
+       }
+       getMaterialByTags(FF, cF) {
+         return this._getByTags(this.materials, FF, cF).concat(this._getByTags(this.multiMaterials, FF, cF))
+       }
+       getTransformNodesByTags(FF, cF) {
+         return this._getByTags(this.transformNodes, FF, cF)
+ ... (154 more added lines; see GitHub link above)
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7689-L7690` → after: `L9598-L9599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9598-L9599) · [Before (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7689-L7690)

```diff
-       is || (is = !0, Vs.Parse = Fs)
-     }(fs = Vs.prototype).Uss ?? (fs.Uss = (0, Ls.g)("TransformNode", "Uss")), (Bs = Vs.prototype).applyImpulse ?? (Bs.applyImpulse = (0, Ls.g)("TransformNode", "applyImpulse")), (Gs = Vs.prototype).applyAngularImpulse ?? (Gs.applyAngularImpulse = (0, Ls.g)("TransformNode", "apply … [truncated]
+       uI || (uI = !0, (0, cI.i)("BABYLON.Scene", AI))
+     }(vF = AI.prototype).sortActiveAnimatables ?? (vF.sortActiveAnimatables = (0, RF.h)("Scene", "sortActiveAnimatables")), (Fc = AI.prototype).beginWeightedAnimation ?? (Fc.beginWeightedAnimation = (0, RF.h)("Scene", "beginWeightedAnimation")), (cc = AI.prototype).beginAnimation … [truncated]
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7692-L7700` → after: `L9601-L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9601-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9601-L9627) · [Before (L7692-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7692-L7700)

```diff
-   44143: (ss, ds, xs) => {
-     function fs(ss, ds, xs) {
-       try {
-         const fs = ss.next();
-         fs.done ? ds(fs) : fs.value ? fs.value.then((() => {
-           fs.value = void 0, ds(fs)
-         }), xs) : ds(fs)
-       } catch (fs) {
-         xs(fs)
+   43620: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => KF,
+       f: () => sF
+     });
+     class KF {}
+     KF.NAME_EFFECTLAYER = "EffectLayer", KF.NAME_LAYER = "Layer", KF.NAME_LENSFLARESYSTEM = "LensFlareSystem", KF.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", KF.NAME_PARTICLESYSTEM = "ParticleSystem", KF.NAME_GAMEPAD = "Gamepad", KF.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class sF extends Array {
+       constructor(FF) {
+         super(...FF)
+       }
+       static Create() {
+         return Object.create(sF.prototype)
+       }
+       registerStep(FF, cF, IF) {
+         let KF, sF = 0;
+ ... (11 more added lines; see GitHub link above)
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7704-L7710` → after: `L9640-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9640-L9643) · [Before (L7704-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7704-L7710)

```diff
-     function Bs() {
-       let ss, ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (xs, Bs, Gs) => {
-         const Ys = performance.now();
-         void 0 === ss || Ys - ss > ds ? (ss = Ys, setTimeout((() => {
-           fs(xs, Bs, Gs)
-         }), 0)) : fs(xs, Bs, Gs)
+     function KF(FF, cF, IF, KF, sF, AF) {
+       function uF(FF) {
+         if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
+         return FF
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7714-L7724` → after: `L9666-L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9666-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9666-L9668) · [Before (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7714-L7724)

```diff
-     function Gs(ss, ds, xs, fs, Bs) {
-       const Gs = () => {
-         let Ys;
-         const Xs = ss => {
-           ss.done ? xs(ss.value) : void 0 === Ys ? Ys = !0 : Gs()
-         };
-         do {
-           Ys = void 0, Bs && Bs.aborted ? fs(new Error("Aborted")) : ds(ss, Xs, fs), void 0 === Ys && (Ys = !1)
-         } while (Ys)
-       };
-       Gs()
+     function sF(FF, cF, IF) {
+       for (var KF = arguments.length > 2, sF = 0; sF < cF.length; sF++) IF = KF ? cF[sF].call(FF, IF) : cF[sF].call(FF);
+       return KF ? IF : void 0
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7727-L7731` → after: `L9671-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9671-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9671-L9675) · [Before (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7727-L7731)

```diff
-     function Ys(ss, ds) {
-       let xs;
-       return Gs(ss, fs, (ss => xs = ss), (ss => {
-         throw ss
-       }), ds), xs
+     function AF(FF, cF, IF) {
+       return "symbol" === typeof cF && (cF = cF.description ? "[".concat(cF.description, "]") : ""), Object.defineProperty(FF, "name", {
+         configurable: !0,
+         value: IF ? "".concat(IF, " ", cF) : cF
+       })
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7733-L7736` → after: `L9677-L9683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9677-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9677-L9683) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7733-L7736)

```diff
-     async function Xs(ss, ds, xs) {
-       return await new Promise(((fs, Bs) => {
-         Gs(ss, ds, fs, Bs, xs)
-       }))
+     Object.create;
+     Object.create;
+ 
+     function uF(FF, cF, IF, KF) {
+       if ("a" === IF && !KF) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof cF ? FF !== cF || !KF : !cF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === IF ? KF : "a" === IF ? KF.call(FF) : KF ? KF.value : cF.get(FF)
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7739-L7742` → after: `L9686-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9686-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9686-L9690) · [Before (L7739-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7739-L7742)

```diff
-     function rs(ss, ds) {
-       return function() {
-         return Ys(ss(...arguments), ds)
-       }
+     function iF(FF, cF, IF, KF, sF) {
+       if ("m" === KF) throw new TypeError("Private method is not writable");
+       if ("a" === KF && !sF) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof cF ? FF !== cF || !sF : !cF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === KF ? sF.call(FF, IF) : sF ? sF.value = IF : cF.set(FF, IF), IF
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7744-L7749` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/313.js#L9692) · [Before (L7744-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/313.js#L7744-L7749)

```diff
-     xs.d(ds, {
-       b: () => Bs,
-       f: () => rs,
-       h: () => Xs,
-       l: () => Ys
-     })
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L2)

```diff
- export const ids = [314];
+ export const ids = [314, 705];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L232` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L232)

```diff
-   43867: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Xs,
-       d: () => Vs,
-       h: () => Es,
-       l: () => rs
-     });
-     var fs = xs(43648),
-       Bs = xs(42004),
-       Gs = xs(43784),
-       Ys = xs(43690);
-     class Xs {
-       get vy() {
-         return this._isDisposed
-       }
-       constructor(ss, ds, xs) {
- ... (213 more removed lines; see GitHub link above)
+   43316: (FF, cF, IF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L237-L358` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L10) · [Before (L237-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L237-L358)

```diff
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = fs._Counter++
-       }
-     }
-     fs._Counter = 0
-   },
-   43862: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Gs
-     });
-     var fs = xs(40273),
-       Bs = xs(43867);
-     class Gs {
- ... (106 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersRepository : KF.ShadersRepositoryWGSL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L360-L362` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L12-L13) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L360-L362)

```diff
-       getMSAARenderBuffer() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[ss] ?? null
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersStore : KF.ShadersStoreWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L364-L365` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L15-L16) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L364-L365)

```diff
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.IncludesShadersStore : KF.IncludesShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L369-L371` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L21-L23) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L369-L371)

```diff
-   43623: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Os
+   67034: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       postprocessVertexShader: () => uF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L373-L9690` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/314.js#L25-L31) · [Before (L373-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/314.js#L373-L9690)

```diff
-     var fs = xs(40298),
-       Bs = xs(43576),
-       Gs = xs(40293),
-       Ys = xs(42004),
-       Xs = xs(40288),
-       rs = xs(43625);
-     class Es {
-       constructor() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, ss && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
- ... (9302 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "postprocessVertexShader",
+       AF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L2)

```diff
- export const ids = [315, 706];
+ export const ids = [315];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   43583: (ss, ds, xs) => {
+   43527: (FF, cF, IF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L6)

```diff
-       d: () => fs
+       d: () => kF,
+       e: () => GF,
+       g: () => bF,
+       k: () => QF,
+       l: () => oF,
+       n: () => iF,
+       o: () => rF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L9-L10` → after: `L278-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L278-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L278-L724) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersRepository : fs.ShadersRepositoryWGSL
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(FF) {
+         this._lines.length = 0;
+         for (const cF of FF) {
+           if (!cF || "\r" === cF) continue;
+           if ("#" === cF[0]) {
+             this._lines.push(cF);
+             continue
+ ... (431 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L12-L13` → after: `L726-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L726-L773) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersStore : fs.ShadersStoreWGSL
+       const sF = new Uint8Array(cF);
+       return KF && sF.set(new Uint8Array(KF)), sF
+     }
+   },
+   43351: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => oF,
+       e: () => rF,
+       h: () => bF,
+       j: () => sF
+     });
+     const KF = {};
+ 
+     function sF(FF) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !KF[FF]) return KF[FF] = !0, `${FF} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L16` → after: `L775-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L775-L822) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.IncludesShadersStore : fs.IncludesShadersStoreWGSL
+     }
+   },
+   43328: (FF, cF, IF) => {
+     function KF() {
+       return "undefined" !== typeof window
+     }
+ 
+     function sF() {
+       return "undefined" !== typeof navigator
+     }
+ 
+     function AF() {
+       return "undefined" !== typeof document
+     }
+ 
+     function uF(FF) {
+ ... (32 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L21-L23` → after: `L826-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L826-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L826-L837) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L21-L23)

```diff
-   67190: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       postprocessVertexShader: () => Ys
+   43507: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => aF,
+       e: () => VF,
+       h: () => DF,
+       k: () => CF,
+       m: () => MF,
+       o: () => pF,
+       s: () => fF,
+       w: () => XF,
+       z: () => eF,
+       C: () => tF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L25-L28` → after: `L839-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L839-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L839-L867) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L25-L28)

```diff
-     var fs = xs(43583);
-     const Bs = "postprocessVertexShader",
-       Gs = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43511),
+       sF = IF(43328),
+       AF = IF(40097);
+     class uF {}
+     uF.FilesToLoad = {};
+     var iF = IF(43513),
+       bF = IF(43518),
+       oF = IF(40093),
+       rF = IF(43343),
+       GF = IF(43353),
+       kF = IF(41720),
+       QF = IF(43358),
+       YF = IF(43527);
+     const zF = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
+     class BF extends iF.m {
+       constructor(FF, cF) {
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L30-L31` → after: `L869-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L869-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/315.js#L869-L1506) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/315.js#L30-L31)

```diff
-       name: Bs,
-       shader: Gs
+         DefaultRetryStrategy: class {
+           static ExponentialBackoff() {
+             let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
+               cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
+             return (IF, KF, sF) => 0 !== KF.status || sF >= FF || -1 !== IF.indexOf("file:") ? -1 : Math.pow(2, sF) * cF
+           }
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: FF => FF,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: FF => FF,
+         CleanUrl: FF => FF = FF.replace(/#/gm, "%23")
+       },
+       tF = (FF, cF) => {
+         if ((!FF || 0 !== FF.indexOf("data:")) && VF.CorsBehavior)
+ ... (622 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   43784: (ss, ds, xs) => {
+   43566: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L12)

```diff
-       e: () => Ks,
-       h: () => Ns,
-       l: () => rs,
-       o: () => ws,
-       r: () => Es,
-       s: () => Xs,
-       u: () => qs
+       b: () => AF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L14-L75` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L31) · [Before (L14-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L14-L75)

```diff
-     var fs = xs(42004),
-       Bs = xs(43787);
- 
-     function Gs(ss, ds, xs, fs) {
-       switch (ds) {
-         case 5120: {
-           let ds = ss.getInt8(xs);
-           return fs && (ds = Math.max(ds / 127, -1)), ds
-         }
-         case 5121: {
-           let ds = ss.getUint8(xs);
-           return fs && (ds /= 255), ds
-         }
-         case 5122: {
-           let ds = ss.getInt16(xs, !0);
-           return fs && (ds = Math.max(ds / 32767, -1)), ds
- ... (46 more removed lines; see GitHub link above)
+     var KF = IF(41720),
+       sF = IF(40111);
+     class AF {
+       static Instantiate(FF) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[FF]) return this.RegisteredExternalClasses[FF];
+         const cF = (0, sF.e)(FF);
+         if (cF) return cF;
+         KF.e.Warn(FF + " not found, you may have missed an import.");
+         const IF = FF.split(".");
+         let AF = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let KF = 0, sF = IF.length; KF < sF; KF++) AF = AF[IF[KF]];
+         return "function" !== typeof AF ? null : AF
+       }
+     }
+     AF.RegisteredExternalClasses = {}
+   },
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L78` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L34-L35) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L78)

```diff
- 
+   },
+   43402: (FF, cF, IF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L80-L118` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L37-L41) · [Before (L80-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L80-L118)

```diff
-       switch (ss) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${ss}'`)
-       }
-     }
- ... (23 more removed lines; see GitHub link above)
+       let cF = 1;
+       do {
+         cF *= 2
+       } while (cF < FF);
+       return cF === FF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L121-L141` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L44-L45) · [Before (L121-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L121-L141)

```diff
-     function Es(ss, ds, xs, Bs, Gs, Ys, Es, qs) {
-       const Ns = ds * Xs(xs),
-         Ks = Es * ds;
-       if (5126 !== xs || Gs !== Ns) {
-         const fs = new Float32Array(Ks);
-         return rs(ss, Bs, Gs, ds, xs, Ks, Ys, ((ss, xs) => {
-           for (let Bs = 0; Bs < ds; Bs++) fs[xs + Bs] = ss[Bs]
-         })), fs
-       }
-       if (!(ss instanceof Array || ss instanceof Float32Array) || 0 !== Bs || ss.length !== Ks) {
-         if (ss instanceof Array) {
-           const ds = Bs / 4;
-           return ss.slice(ds, ds + Ks)
-         }
-         if (ArrayBuffer.isView(ss)) {
-           const ds = ss.byteOffset + Bs;
- ... (5 more removed lines; see GitHub link above)
+     function sF(FF, cF, IF) {
+       return FF * (1 - IF) + cF * IF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L144` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L48) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L144)

```diff
-     function qs(ss, ds, xs, Bs, Gs, Ys, Es) {
+     function AF(FF) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L146-L195` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L50-L51) · [Before (L146-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L146-L195)

```diff
-         Ns = function(ss) {
-           switch (ss) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
-               return Uint32Array;
-             case 5126:
- ... (34 more removed lines; see GitHub link above)
+         IF = iF(FF);
+       return cF - FF > FF - IF ? IF : cF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L198-L216` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L54-L55) · [Before (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L198-L216)

```diff
-     function Ns(ss, ds, xs, Bs, Gs, Ys, Es, qs) {
-       const Ns = ds * Xs(xs),
-         Ks = Es * ds;
-       if (qs.length !== Ks) throw new Error("Output length is not valid");
-       if (5126 === xs && Gs === Ns)
-         if (ss instanceof Array) {
-           const ds = Bs / 4;
-           qs.set(ss, ds)
-         } else if (ArrayBuffer.isView(ss)) {
-         const ds = ss.byteOffset + Bs;
-         if (0 !== (3 & ds)) return fs.d.Warn("Float array must be aligned to 4-bytes border"), void qs.set(new Float32Array(ss.buffer.slice(ds, ds + Ks * Float32Array.BYTES_PER_ELEMENT)));
-         const xs = new Float32Array(ss.buffer, ds, Ks);
-         qs.set(xs)
-       } else {
-         const ds = new Float32Array(ss, Bs, Ks);
-         qs.set(ds)
- ... (3 more removed lines; see GitHub link above)
+     function uF(FF) {
+       return FF--, FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, FF |= FF >> 16, ++FF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L219-L227` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L58-L59) · [Before (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L219-L227)

```diff
-     function Ks(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(ss)) {
-         for (let Bs = 0; Bs < ds; Bs++)
-           if (ss[xs + Bs] - fs > 65535) return !0;
-         return !1
-       }
-       return 4 === ss.BYTES_PER_ELEMENT
+     function iF(FF) {
+       return FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, (FF |= FF >> 16) - (FF >> 1)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L230-L234` → after: `L62-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L62-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L62-L74) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L230-L234)

```diff
-     function ws(ss) {
-       const ds = ss.buffer;
-       if (ds instanceof ArrayBuffer) return ss;
-       const xs = new ArrayBuffer(ss.byteLength);
-       return new Uint8Array(xs).set(new Uint8Array(ds, ss.byteOffset, ss.byteLength)), xs
+     function bF(FF, cF) {
+       let IF;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           IF = iF(FF);
+           break;
+         case 2:
+           IF = AF(FF);
+           break;
+         default:
+           IF = uF(FF)
+       }
+       return Math.min(IF, cF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L237` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L84) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L237)

```diff
-   43617: (ss, ds, xs) => {
+   43558: (FF, cF, IF) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L243` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L89) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L243)

```diff
-       t: () => ys
+       n: () => SF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L246-L247` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L105-L106) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L246-L247)

```diff
-       constructor() {
-         this.children = []
+       static get BaseUrl() {
+         return kF.e.BaseUrl
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L249-L250` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L108-L109) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L249-L250)

```diff
-       isValid(ss) {
-         return !0
+       static set BaseUrl(FF) {
+         kF.e.BaseUrl = FF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L252-L274` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L111-L112) · [Before (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L252-L274)

```diff
-       process(ss, ds, xs) {
-         let fs = "";
-         if (this.line) {
-           let xs = this.line;
-           const Bs = ds.processor;
-           if (Bs) {
-             Bs.lineProcessor && (xs = Bs.lineProcessor(xs, ds.isFragment, ds.processingContext));
-             const fs = ds.processor?.attributeKeywordName ?? "attribute",
-               Gs = ds.isFragment && ds.processor?.varyingFragmentKeywordName ? ds.processor?.varyingFragmentKeywordName : !ds.isFragment && ds.processor?.varyingVertexKeywordName ? ds.processor?.varyingVertexKeywordName : "varying";
-             if (!ds.isFragment && Bs.attributeProcessor && this.line.startsWith(fs)) xs = Bs.attributeProcessor(this.line, ss, ds.processingContext);
-             else if (Bs.varyingProcessor && (Bs.varyingCheck?.(this.line, ds.isFragment) || !Bs.varyingCheck && this.line.startsWith(Gs))) xs = Bs.varyingProcessor(this.line, ds.isFragment, ss, ds.processingContext);
-             else if (Bs.uniformProcessor && Bs.uniformRegexp && Bs.uniformRegexp.test(this.line)) ds.lookForClosingBracketForUniformBuffer || (xs = Bs.uniformProcessor(this.line, ds.isFragment, ss, ds.processingContext));
-             else if (Bs.uniformBufferProcessor && Bs.uniformBufferRegexp && Bs.uniformBufferRegexp.test(this.line)) ds.lookForClosingBracketForUniformBuffer || (xs = Bs.uniformBufferProcessor(this.line, ds.isFragment, ds.processingContext), ds.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (Bs.textureProcessor && Bs.textureRegexp && Bs.textureRegexp.test(this.line)) xs = Bs.textureProcessor(this.line, ds.isFragment, ss, ds.processingContext);
-             else if ((Bs.uniformProcessor || Bs.uniformBufferProcessor) && this.line.startsWith("uniform") && !ds.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Bs.uniformProcessor && (xs = Bs.uniformProcessor(this.line, ds.isFragment, ss, ds.processingContext)) : Bs.uniformBufferProcessor && (xs = Bs.uniformBufferProcessor(this.line, ds.isFragment,  … [truncated]
- ... (7 more removed lines; see GitHub link above)
+       static get CleanUrl() {
+         return kF.e.CleanUrl
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L276-L311` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L114-L115) · [Before (L276-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L276-L311)

```diff
-     }
-     class Bs {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
-       set lines(ss) {
-         this._lines.length = 0;
-         for (const ds of ss) {
-           if (!ds || "\r" === ds) continue;
-           if ("#" === ds[0]) {
- ... (20 more removed lines; see GitHub link above)
+       static set CleanUrl(FF) {
+         kF.e.CleanUrl = FF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L313-L320` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L117-L118) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L313-L320)

```diff
-     }
-     class Gs extends fs {
-       process(ss, ds, xs) {
-         for (let fs = 0; fs < this.children.length; fs++) {
-           const Bs = this.children[fs];
-           if (Bs.isValid(ss)) return Bs.process(ss, ds, xs)
-         }
-         return ""
+       static IsAbsoluteUrl(FF) {
+         return 0 === FF.indexOf("//") || -1 !== FF.indexOf("://") && (-1 !== FF.indexOf(".") && (-1 !== FF.indexOf("/") && (!(FF.indexOf(":") > FF.indexOf("/")) && (FF.indexOf("://") < FF.indexOf(".") || (0 === FF.indexOf("data:") || 0 === FF.indexOf("blob:"))))))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L322-L325` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L120-L121) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L322-L325)

```diff
-     }
-     class Ys extends fs {
-       isValid(ss) {
-         return this.testExpression.isTrue(ss)
+       static set ScriptBaseUrl(FF) {
+         kF.e.ScriptBaseUrl = FF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L327-L330` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L123-L124) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L327-L330)

```diff
-     }
-     class Xs {
-       isTrue(ss) {
-         return !0
+       static get ScriptBaseUrl() {
+         return kF.e.ScriptBaseUrl
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L332-L375` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L126-L127) · [Before (L332-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L332-L375)

```diff
-       static postfixToInfix(ss) {
-         const ds = [];
-         for (const xs of ss)
-           if (void 0 === Xs._OperatorPriority[xs]) ds.push(xs);
-           else {
-             const ss = ds[ds.length - 1],
-               fs = ds[ds.length - 2];
-             ds.length -= 2, ds.push(`(${fs}${xs}${ss})`)
-           } return ds[ds.length - 1]
-       }
-       static infixToPostfix(ss) {
-         const ds = Xs._InfixToPostfixCache.get(ss);
-         if (ds) return ds.accessTime = Date.now(), ds.result;
-         if (!ss.includes("&&") && !ss.includes("||") && !ss.includes(")") && !ss.includes("(")) return [ss];
-         const xs = [];
-         let fs = -1;
- ... (28 more removed lines; see GitHub link above)
+       static set CDNBaseUrl(FF) {
+         KF.ScriptBaseUrl = FF, KF.AssetBaseUrl = FF
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L377-L379` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L129-L130) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L377-L379)

```diff
-       static ClearCache() {
-         const ss = Array.from(Xs._InfixToPostfixCache.entries()).sort(((ss, ds) => ss[1].accessTime - ds[1].accessTime));
-         for (let ds = 0; ds < Xs.InfixToPostfixCacheCleanupSize; ds++) Xs._InfixToPostfixCache.delete(ss[ds][0])
+       static set ScriptPreprocessUrl(FF) {
+         kF.e.ScriptPreprocessUrl = FF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L381-L391` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L132-L133) · [Before (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L381-L391)

```diff
-     }
-     Xs.InfixToPostfixCacheLimitSize = 5e4, Xs.InfixToPostfixCacheCleanupSize = 25e3, Xs._InfixToPostfixCache = new Map, Xs._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, Xs._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class rs extends Xs {
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = ss, this.not = ds
+       static get ScriptPreprocessUrl() {
+         return kF.e.ScriptPreprocessUrl
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L393-L395` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L135-L136) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L393-L395)

```diff
-       isTrue(ss) {
-         let ds = void 0 !== ss[this.define];
-         return this.not && (ds = !ds), ds
+       static get DefaultRetryStrategy() {
+         return kF.e.DefaultRetryStrategy
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L397-L400` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L138-L139) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L397-L400)

```diff
-     }
-     class Es extends Xs {
-       isTrue(ss) {
-         return this.leftOperand.isTrue(ss) || this.rightOperand.isTrue(ss)
+       static set DefaultRetryStrategy(FF) {
+         kF.e.DefaultRetryStrategy = FF
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L402-L405` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L141-L142) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L402-L405)

```diff
-     }
-     class qs extends Xs {
-       isTrue(ss) {
-         return this.leftOperand.isTrue(ss) && this.rightOperand.isTrue(ss)
+       static get CorsBehavior() {
+         return kF.e.CorsBehavior
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L407-L439` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L144-L145) · [Before (L407-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L407-L439)

```diff
-     }
-     class Ns extends Xs {
-       constructor(ss, ds, xs) {
-         super(), this.define = ss, this.operand = ds, this.testValue = xs
-       }
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
-       }
-       isTrue(ss) {
-         let ds = !1;
-         const xs = parseInt(void 0 != ss[this.define] ? ss[this.define] : this.define),
-           fs = parseInt(void 0 != ss[this.testValue] ? ss[this.testValue] : this.testValue);
-         if (isNaN(xs) || isNaN(fs)) return !1;
-         switch (this.operand) {
-           case ">":
-             ds = xs > fs;
- ... (17 more removed lines; see GitHub link above)
+       static set CorsBehavior(FF) {
+         kF.e.CorsBehavior = FF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L441-L485` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L147-L148) · [Before (L441-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L441-L485)

```diff
-     }
-     var Ks = xs(43610),
-       ws = xs(43603);
-     const Ls = /defined\s*?\((.+?)\)/g,
-       Vs = /defined\s*?\[(.+?)\]/g,
-       Fs = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       is = /__decl__/,
-       Os = /light\{X\}.(\w*)/g,
-       ps = /\{X\}/g,
-       us = [],
-       gs = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
- 
-     function es(ss) {
-       ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
-     }
- 
- ... (29 more removed lines; see GitHub link above)
+       static get UseFallbackTexture() {
+         return GF.e.UseFallbackTexture
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L487-L537` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L150-L151) · [Before (L487-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L487-L537)

```diff
-     }
- 
-     function bs(ss) {
-       const ds = /defined\((.+)\)/.exec(ss);
-       if (ds && ds.length) return new rs(ds[1].trim(), "!" === ss[0]);
-       const xs = ["==", "!=", ">=", "<=", "<", ">"];
-       let fs = "",
-         Bs = 0;
-       for (fs of xs)
-         if (Bs = ss.indexOf(fs), Bs > -1) break;
-       if (-1 === Bs) return new rs(ss);
-       const Gs = ss.substring(0, Bs).trim(),
-         Ys = ss.substring(Bs + fs.length).trim();
-       return new Ns(Gs, fs, Ys)
-     }
- 
- ... (35 more removed lines; see GitHub link above)
+       static set UseFallbackTexture(FF) {
+         GF.e.UseFallbackTexture = FF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L539-L582` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L153-L154) · [Before (L539-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L539-L582)

```diff
-     }
- 
-     function Hs(ss, ds, xs) {
-       for (; ss.canRead;) {
-         ss.lineIndex++;
-         const Bs = ss.currentLine;
-         if (Bs.indexOf("#") >= 0) {
-           const fs = gs.exec(Bs);
-           if (fs && fs.length) {
-             switch (fs[0]) {
-               case "#ifdef": {
-                 const fs = new Gs;
-                 ds.children.push(fs);
-                 const Ys = Ws(Bs, 6);
-                 fs.children.push(Ys), cs(ss, fs, Ys, xs);
-                 break
- ... (28 more removed lines; see GitHub link above)
+       static get RegisteredExternalClasses() {
+         return YF.b.RegisteredExternalClasses
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L584-L598` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L156-L157) · [Before (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L584-L598)

```diff
-       return !1
-     }
- 
-     function vs(ss, ds, xs, Gs) {
-       const Ys = new fs,
-         Xs = new Bs;
-       return Xs.lineIndex = -1, Xs.lines = ss.split("\n"), Hs(Xs, Ys, Gs), Ys.process(ds, xs, Gs)
-     }
- 
-     function Us(ss, ds) {
-       const xs = ss.defines,
-         fs = {};
-       for (const Bs of xs) {
-         const ss = Bs.replace("#define", "").replace(";", "").trim().split(" ");
-         fs[ss[0]] = ss.length > 1 ? ss[1] : ""
+       static set RegisteredExternalClasses(FF) {
+         YF.b.RegisteredExternalClasses = FF
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L600-L643` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L159-L160) · [Before (L600-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L600-L643)

```diff
-       return 0 === ss.processor?.shaderLanguage && (fs.GL_ES = "true"), fs.__VERSION__ = ss.version, fs[ss.platformName] = "true", (0, ws.h)(fs, ds?.isNDCHalfZRange, ds?.bGs, ds?.useExactSrgbConversions), fs
-     }
- 
-     function Ts(ss, ds, xs) {
-       let fs;
-       for (us.length = 0; null !== (fs = Fs.exec(ss));) us.push(fs);
-       let Bs = [ss],
-         Gs = !1;
-       for (const Xs of us) {
-         let ss = Xs[1];
-         if (-1 !== ss.indexOf("__decl__") && (ss = ss.replace(is, ""), ds.supportsUniformBuffers && (ss = ss.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), ss += "Declaration"), !ds.includesShadersStore[ss]) {
-           const fs = ds.shadersRepository + "ShadersInclude/" + ss + ".fx";
-           return void ys.loadFile(fs, (fs => {
-             ds.includesShadersStore[ss] = fs, Ts(Bs.join(""), ds, xs)
-           }))
-         } {
- ... (28 more removed lines; see GitHub link above)
+       static get fallbackTexture() {
+         return GF.e.FallbackTexture
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L645-L651` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L162-L163) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L645-L651)

```diff
-       us.length = 0;
-       const Ys = Bs.join("");
-       Gs ? Ts(Ys.toString(), ds, xs) : xs(Ys)
-     }
-     const ys = {
-       loadFile: (ss, ds, xs, fs, Bs, Gs) => {
-         throw (0, Ks.h)("FileTools")
+       static set fallbackTexture(FF) {
+         GF.e.FallbackTexture = FF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L653-L680` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L165-L167) · [Before (L653-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L653-L680)

```diff
-     }
-   },
-   43603: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Bs,
-       g: () => Gs,
-       h: () => Xs,
-       l: () => Ys,
-       o: () => rs
-     });
-     var fs = xs(43610);
-     const Bs = {};
- 
-     function Gs(ss, ds) {
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (ds ? ds + "\n" : "") + ss
-     }
- ... (12 more removed lines; see GitHub link above)
+       static FetchToRef(FF, cF, IF, KF, sF, AF) {
+         const uF = 4 * ((Math.abs(FF) * IF % IF | 0) + (Math.abs(cF) * KF % KF | 0) * IF);
+         AF.r = sF[uF] / 255, AF.g = sF[uF + 1] / 255, AF.b = sF[uF + 2] / 255, AF.a = sF[uF + 3] / 255
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L682-L724` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L169-L170) · [Before (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L682-L724)

```diff
-     }
- 
-     function rs(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         fs = arguments.length > 3 ? arguments[3] : void 0;
-       switch (ss) {
-         case 3: {
-           const ss = new Int8Array(ds);
-           return fs && ss.set(new Int8Array(fs)), ss
-         }
-         case 0: {
-           const ss = new Uint8Array(ds);
-           return fs && ss.set(new Uint8Array(fs)), ss
-         }
-         case 4: {
-           const ss = "number" !== typeof ds ? new Int16Array(ds) : new Int16Array(xs ? ds / 2 : ds);
- ... (27 more removed lines; see GitHub link above)
+       static Mix(FF, cF, IF) {
+         return 0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L726-L773` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L172-L173) · [Before (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L726-L773)

```diff
-       const Bs = new Uint8Array(ds);
-       return fs && Bs.set(new Uint8Array(fs)), Bs
-     }
-   },
-   43610: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Es,
-       f: () => qs,
-       g: () => rs,
-       h: () => Bs
-     });
-     const fs = {};
- 
-     function Bs(ss) {
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !fs[ss]) return fs[ss] = !0, `${ss} needs to be imported before as it contains a side-effect required by your code.`
-     }
- ... (32 more removed lines; see GitHub link above)
+       static Instantiate(FF) {
+         return YF.b.Instantiate(FF)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L775-L822` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L175-L176) · [Before (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L775-L822)

```diff
-     }
-   },
-   43592: (ss, ds, xs) => {
-     function fs() {
-       return "undefined" !== typeof window
-     }
- 
-     function Bs() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function Gs() {
-       return "undefined" !== typeof document
-     }
- 
-     function Ys(ss) {
- ... (32 more removed lines; see GitHub link above)
+       static SetImmediate(FF) {
+         QF.b.SetImmediate(FF)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L824-L855` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L178-L179) · [Before (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L824-L855)

```diff
-     }
-   },
-   43763: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Us,
-       d: () => ps,
-       h: () => Ws,
-       i: () => Hs,
-       l: () => Ss,
-       n: () => es,
-       r: () => Rs,
-       s: () => As,
-       u: () => bs,
-       w: () => us
-     });
-     var fs = xs(43769),
- ... (16 more removed lines; see GitHub link above)
+       static IsExponentOfTwo(FF) {
+         return !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L857-L860` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L181-L182) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L857-L860)

```diff
-     }
-     class is extends Xs.i {
-       constructor(ss, ds) {
-         super(ss, Xs.e.RequestFileError), this.request = ds, this.name = "RequestFileError", Xs.b._setPrototypeOf(this, is.prototype)
+       static FloatRound(FF) {
+         return Math.fround(FF)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L862-L865` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L184-L186) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L862-L865)

```diff
-     }
-     class Os extends Xs.i {
-       constructor(ss, ds) {
-         super(ss, Xs.e.ReadFileError), this.file = ds, this.name = "ReadFileError", Xs.b._setPrototypeOf(this, Os.prototype)
+       static GetFilename(FF) {
+         const cF = FF.lastIndexOf("/");
+         return cF < 0 ? FF : FF.substring(cF + 1)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L867-L941` → after: `L188-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L188-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L188-L235) · [Before (L867-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L867-L941)

```diff
-     }
-     const ps = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (xs, fs, Bs) => 0 !== fs.status || Bs >= ss || -1 !== xs.indexOf("file:") ? -1 : Math.pow(2, Bs) * ds
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: ss => ss,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: ss => ss,
-         CleanUrl: ss => ss = ss.replace(/#/gm, "%23")
-       },
- ... (59 more removed lines; see GitHub link above)
+       static GetFolderPath(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const IF = FF.lastIndexOf("/");
+         return IF < 0 ? cF ? FF : "" : FF.substring(0, IF + 1)
+       }
+       static ToDegrees(FF) {
+         return 180 * FF / Math.PI
+       }
+       static ToRadians(FF) {
+         return FF * Math.PI / 180
+       }
+       static SmoothAngleChange(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const KF = this.ToRadians(FF),
+           sF = this.ToRadians(cF);
+         return this.ToDegrees(Math.atan2((1 - IF) * Math.sin(sF) + IF * Math.sin(KF), (1 - IF) * Math.cos(sF) + IF * Math.cos(KF)))
+ ... (32 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L943-L949` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L237-L243) · [Before (L943-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L943-L949)

```diff
-         }), void 0, Bs || void 0, !0, ((ss, ds) => {
-           ws(ds)
-         })), null;
-         const Vs = new Image;
-         if (gs.getRequiredSize) {
-           const ds = gs.getRequiredSize(ss);
-           ds.width && (Vs.width = ds.width), ds.height && (Vs.height = ds.height)
+         }))
+       }
+       static GetAssetUrl(FF) {
+         if (!FF) return "";
+         if (KF.AssetBaseUrl && FF.startsWith(KF._DefaultAssetsUrl)) {
+           const cF = KF.AssetBaseUrl.endsWith("/") ? KF.AssetBaseUrl.slice(0, -1) : KF.AssetBaseUrl;
+           return FF.replace(KF._DefaultAssetsUrl, cF)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L951-L976` → after: `L245-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L245-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L245-L269) · [Before (L951-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L951-L976)

```diff
-         us(Gs, Vs);
-         const Fs = [],
-           is = () => {
-             for (const ss of Fs) ss.target.removeEventListener(ss.name, ss.handler);
-             Fs.length = 0
-           };
-         Fs.push({
-           target: Vs,
-           name: "load",
-           handler: () => {
-             is(), ds(Vs), Ks && Vs.src && URL.revokeObjectURL(Vs.src)
-           }
-         }), Fs.push({
-           target: Vs,
-           name: "error",
-           handler: ss => {
- ... (10 more removed lines; see GitHub link above)
+         return FF
+       }
+       static GetBabylonScriptURL(FF, cF) {
+         if (!FF) return "";
+         if (FF.startsWith(KF._DefaultCdnUrl))
+           if (KF.ScriptBaseUrl) {
+             const cF = KF.ScriptBaseUrl.endsWith("/") ? KF.ScriptBaseUrl.slice(0, -1) : KF.ScriptBaseUrl;
+             FF = FF.replace(KF._DefaultCdnUrl, cF)
+           } else if (KF._CdnVersion) {
+           const cF = `${KF._DefaultCdnUrl}/v${KF._CdnVersion}`;
+           FF.startsWith(cF) || (FF = FF.replace(KF._DefaultCdnUrl, cF))
+         }
+         return FF = KF.ScriptPreprocessUrl(FF), cF && !KF.IsAbsoluteUrl(FF) && (FF = KF.GetAbsoluteUrl(FF)), FF
+       }
+       static LoadBabylonScript(FF, cF, IF, sF) {
+         FF = KF.GetBabylonScriptURL(FF), KF.LoadScript(FF, cF, IF)
+ ... (9 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L978-L1013` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L271-L275) · [Before (L978-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L978-L1013)

```diff
-         }), (() => {
-           for (const ss of Fs) ss.target.addEventListener(ss.name, ss.handler)
-         })();
-         const Os = "blob:" === Gs.substring(0, 5),
-           es = "data:" === Gs.substring(0, 5),
-           Rs = () => {
-             Os || es || !fs.e.IsCustomRequestAvailable ? Vs.src = Gs : Ss(Gs, ((ss, ds, xs) => {
-               const fs = new Blob([ss], {
-                   type: !Xs && xs ? xs : Xs
-                 }),
-                 Bs = URL.createObjectURL(fs);
-               Ks = !0, Vs.src = Bs
-             }), void 0, Bs || void 0, !0, ((ss, ds) => {
-               ws(ds)
-             }))
-           },
- ... (20 more removed lines; see GitHub link above)
+           KF.LoadFile(FF, (FF => {
+             try {
+               Function(FF).apply(null), cF && cF()
+             } catch (KF) {
+               IF && IF("LoadScript Error", KF)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1015-L1016` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L277-L279) · [Before (L1015-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1015-L1016)

```diff
-           }
-           Rs()
+           }), void 0, void 0, !1, ((FF, cF) => {
+             IF && IF("LoadScript Error", cF)
+           }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1018-L1020` → after: `L281-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L281-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L281-L310) · [Before (L1018-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1018-L1020)

```diff
-         return Vs
-       },
-       Rs = (ss, ds, xs, fs, Bs) => {
+       }
+       static _LoadScriptWeb(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(FF), cF && cF()
+           } catch (bF) {
+             IF?.(`Unable to load script '${FF}' in worker`, bF)
+           }
+           return
+         }
+         if (!(0, AF.k)()) return void IF?.(`Cannot load script '${FF}' outside of a window or a worker`);
+         const uF = document.getElementsByTagName("head")[0],
+           iF = document.createElement("script");
+         sF ? (iF.setAttribute("type", "module"), iF.innerText = FF) : (iF.setAttribute("type", "text/javascript"), iF.setAttribute("src", FF)), KF && (iF.id = KF), iF.onload = () => {
+           cF && cF()
+ ... (14 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1026-L1028` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L316-L318) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1026-L1028)

```diff
-         return Ys.onloadend = () => Xs.onCompleteObservable.notifyObservers(Xs), Bs && (Ys.onerror = () => {
-           Bs(new Os(`Unable to read ${ss.name}`, ss))
-         }), Ys.onload = ss => {
+         return KF.onloadend = () => {
+           AF.onCompleteObservable.notifyObservers(AF)
+         }, KF.onload = FF => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1030-L1051` → after: `L320-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L320-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L320-L344) · [Before (L1030-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1030-L1051)

```diff
-         }, xs && (Ys.onprogress = xs), fs ? Ys.readAsArrayBuffer(ss) : Ys.readAsText(ss), Xs
-       },
-       Ss = (ss, ds, xs, fs, Bs, rs, Es) => {
-         if (ss.name) return Rs(ss, ds, xs, Bs, rs ? ss => {
-           rs(void 0, ss)
-         } : void 0);
-         const qs = ss;
-         if (-1 !== qs.indexOf("file:")) {
-           let ss = decodeURIComponent(qs.substring(5).toLowerCase());
-           0 === ss.indexOf("./") && (ss = ss.substring(2));
-           const fs = Ys.FilesToLoad[ss];
-           if (fs) return Rs(fs, ds, xs, Bs, rs ? ss => rs(void 0, new Fs(ss.message, ss.file)) : void 0)
-         }
-         const {
-           match: Ns,
-           type: Ls
- ... (6 more removed lines; see GitHub link above)
+         }, KF.onprogress = IF, KF.readAsDataURL(FF), AF
+       }
+       static ReadFile(FF, cF, IF, KF, sF) {
+         return (0, kF.s)(FF, cF, IF, KF, sF)
+       }
+       static FileAsURL(FF) {
+         const cF = new Blob([FF]);
+         return window.URL.createObjectURL(cF)
+       }
+       static Format(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         return FF.toFixed(cF)
+       }
+       static DeepCopy(FF, cF, IF, KF) {
+         iF.d.DeepCopy(FF, cF, IF, KF)
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1053-L1060` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L346-L347) · [Before (L1053-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1053-L1060)

```diff
-             const ss = Bs ? Us(qs) : Ts(qs);
-             ds(ss, void 0, Ls)
-           } catch (Xs) {
-             rs ? rs(void 0, Xs) : Ks.d.Error(Xs.message || "Failed to parse the Data URL")
-           }
-           return ws.b.SetImmediate((() => {
-             ss.onCompleteObservable.notifyObservers(ss)
-           })), ss
+             window.parent && window.parent.addEventListener(sF.name, sF.handler, !1)
+           } catch (IF) {}
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1062-L1231` → after: `L349-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L349-L356) · [Before (L1062-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1062-L1231)

```diff
-         return bs(qs, ((ss, xs) => {
-           ds(ss, xs?.responseURL, xs?.getResponseHeader("content-type"))
-         }), xs, fs, Bs, rs ? ss => {
-           rs(ss.request, new Fs(ss.message, ss.request))
-         } : void 0, Es)
-       },
-       bs = (ss, ds, xs, Ys, Xs, rs, qs) => {
-         null !== Ys && (Ys ?? (Ys = Es.c.LastCreatedScene?.offlineProvider)), ss = ps.CleanUrl(ss), ss = ps.PreprocessUrl(ss);
-         const Ns = ps.BaseUrl + ss;
-         let ws = !1;
-         const Ls = {
-             onCompleteObservable: new Gs.c,
-             abort: () => ws = !0
-           },
-           Vs = () => {
-             let ss, Gs = new fs.e,
- ... (154 more removed lines; see GitHub link above)
+       }
+       static UnregisterTopRootEvents(FF, cF) {
+         for (let KF = 0; KF < cF.length; KF++) {
+           const sF = cF[KF];
+           FF.removeEventListener(sF.name, sF.handler);
+           try {
+             FF.parent && FF.parent.removeEventListener(sF.name, sF.handler)
+           } catch (IF) {}
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1339-L1345` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L359-L360) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1339-L1345)

```diff
-     }
- 
-     function Gs(ss, ds, xs) {
-       try {
-         if (ss()) return ds(), !0
-       } catch (fs) {
-         return xs?.(fs), !0
+       static async DumpFramebuffer(FF, cF, IF, KF) {
+         throw (0, oF.j)("DumpTools")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1347-L1391` → after: `L362-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L362-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L362-L393) · [Before (L1347-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1347-L1391)

```diff
-       return !1
-     }
-     const Ys = function(ss, ds, xs) {
-       let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         Ys = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Gs(ss, ds, xs)) return null;
-       const Xs = setInterval((() => {
-         Gs(ss, ds, xs) ? clearInterval(Xs) : (Bs -= fs, Bs < 0 && (clearInterval(Xs), xs?.(new Error("Operation timed out after maximum retries. " + (Ys || "")), !0)))
-       }), fs);
-       return () => clearInterval(Xs)
-     }
-   },
-   43769: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => fs
- ... (29 more removed lines; see GitHub link above)
+       static DumpData(FF, cF, IF, KF) {
+         throw (0, oF.j)("DumpTools")
+       }
+       static async DumpDataAsync(FF, cF, IF) {
+         throw (0, oF.j)("DumpTools")
+       }
+       static _IsOffScreenCanvas(FF) {
+         return void 0 !== FF.convertToBlob
+       }
+       static ToBlob(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           sF = arguments.length > 3 ? arguments[3] : void 0;
+         KF._IsOffScreenCanvas(FF) || FF.toBlob || (FF.toBlob = function(FF, cF, IF) {
+           setTimeout((() => {
+             const KF = atob(this.toDataURL(cF, IF).split(",")[1]),
+               sF = KF.length,
+ ... (16 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1393-L1402` → after: `L395-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L395-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L395-L427) · [Before (L1393-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1393-L1402)

```diff
-         };
-         for (const Bs of fs.CustomRequestModifiers) {
-           if (fs._ShouldSkipRequestModifications(ss)) break;
-           const ds = Bs(xs, ss);
-           "string" === typeof ds && (ss = ds)
-         }
-         return {
-           url: ss,
-           headers: ds
-         }
+           KF.Download(FF, cF)
+         } else if (FF && "undefined" !== typeof URL) {
+           const cF = URL.createObjectURL(FF),
+             IF = window.open("");
+           if (!IF) return;
+           const KF = IF.document.createElement("img");
+           KF.onload = function() {
+             URL.revokeObjectURL(cF)
+           }, KF.src = cF, IF.document.body.appendChild(KF)
+         }
+       }
+       static EncodeScreenshotCanvasData(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           sF = arguments.length > 3 ? arguments[3] : void 0,
+           AF = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof sF && cF) {
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1404-L1440` → after: `L429-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L429-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L429-L438) · [Before (L1404-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1404-L1440)

```diff
-       static async FetchAsync(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const xs = ds.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: Bs,
-             headers: Gs
-           } = fs._CollectCustomizations(fs._CleanUrl(ss), ds.headers ?? {});
-           return await fetch(Bs, {
-             method: xs,
-             headers: Gs,
-             body: ds.body ?? void 0
-           })
-         }
-         return await new Promise(((Bs, Gs) => {
-           const Ys = new fs;
- ... (21 more removed lines; see GitHub link above)
+       static Download(FF, cF) {
+         if ("undefined" === typeof URL) return;
+         const IF = window.URL.createObjectURL(FF),
+           KF = document.createElement("a");
+         document.body.appendChild(KF), KF.style.display = "none", KF.href = IF, KF.download = cF, KF.addEventListener("click", (() => {
+           KF.parentElement && KF.parentElement.removeChild(KF)
+         })), KF.click(), window.URL.revokeObjectURL(IF)
+       }
+       static BackCompatCameraNoPreventDefault(FF) {
+         return "boolean" === typeof FF[0] ? FF[0] : "boolean" === typeof FF[1] && FF[1]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1442-L1443` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L440-L441) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+       static CreateScreenshot(FF, cF, IF, KF) {
+         throw (0, oF.j)("ScreenshotTools")
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1445-L1446` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L443-L444) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+       static async CreateScreenshotAsync(FF, cF, IF) {
+         throw (0, oF.j)("ScreenshotTools")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1448-L1449` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L446-L447) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1448-L1449)

```diff
-       set onprogress(ss) {
-         this._xhr.onprogress = ss
+       static CreateScreenshotUsingRenderTarget(FF, cF, IF, KF) {
+         throw (0, oF.j)("ScreenshotTools")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1451-L1452` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L449-L450) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+       static async CreateScreenshotUsingRenderTargetAsync(FF, cF, IF) {
+         throw (0, oF.j)("ScreenshotTools")
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1454-L1455` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L452-L453) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+       static RandomId() {
+         return (0, zF.c)()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1457-L1458` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L455-L456) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       static IsBase64(FF) {
+         return (0, kF.k)(FF)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1460-L1461` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L458-L459) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       static DecodeBase64(FF) {
+         return (0, kF.b)(FF)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1463-L1464` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L461-L462) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       static get errorsCount() {
+         return uF.e.errorsCount
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1466-L1467` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L464-L465) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+       static Log(FF) {
+         uF.e.Log(FF)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1469-L1470` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L467-L468) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       static Warn(FF) {
+         uF.e.Warn(FF)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1472-L1473` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L470-L471) · [Before (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1472-L1473)

```diff
-       set responseType(ss) {
-         this._xhr.responseType = ss
+       static Error(FF) {
+         uF.e.Error(FF)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1475-L1476` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L473-L474) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1475-L1476)

```diff
-       get timeout() {
-         return this._xhr.timeout
+       static get LogCache() {
+         return uF.e.LogCache
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1478-L1479` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L476-L477) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1478-L1479)

```diff
-       set timeout(ss) {
-         this._xhr.timeout = ss
+       static ClearLogCache() {
+         uF.e.ClearLogCache()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1481-L1482` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L479-L480) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1481-L1482)

```diff
-       addEventListener(ss, ds, xs) {
-         this._xhr.addEventListener(ss, ds, xs)
+       static set LogLevels(FF) {
+         uF.e.LogLevels = FF
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1484-L1485` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L482-L483) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1484-L1485)

```diff
-       removeEventListener(ss, ds, xs) {
-         this._xhr.removeEventListener(ss, ds, xs)
+       static set PerformanceLogLevel(FF) {
+         (FF & KF.PerformanceUserMarkLogLevel) !== KF.PerformanceUserMarkLogLevel ? (FF & KF.PerformanceConsoleLogLevel) !== KF.PerformanceConsoleLogLevel ? (KF.StartPerformanceCounter = KF._StartPerformanceCounterDisabled, KF.EndPerformanceCounter = KF._EndPerformanceCounterDisab … [truncated]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1487-L1488` → after: `L485-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L485-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L485-L500) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+       static _StartPerformanceCounterDisabled(FF, cF) {}
+       static _EndPerformanceCounterDisabled(FF, cF) {}
+       static _StartUserMark(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!KF._Performance) {
+           if (!(0, AF.k)()) return;
+           KF._Performance = window.performance
+         }
+         cF && KF._Performance.mark && KF._Performance.mark(FF + "-Begin")
+       }
+       static _EndUserMark(FF) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && KF._Performance.mark && (KF._Performance.mark(FF + "-End"), KF._Performance.measure(FF, FF + "-Begin", FF + "-End"))
+       }
+       static _StartPerformanceConsole(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         cF && (KF._StartUserMark(FF, cF), console.time && console.time(FF))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1490-L1491` → after: `L502-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L502-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L502-L512) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1490-L1491)

```diff
-       send(ss) {
-         this._xhr.send(ss)
+       static _EndPerformanceConsole(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         cF && (KF._EndUserMark(FF, cF), console.timeEnd(FF))
+       }
+       static _StartMarkNative(FF) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (KF._NativePerformanceCounterHandles.has(FF)) KF.Warn(`Performance counter with name ${FF} is already started.`);
+           else {
+             const cF = _native.startPerformanceCounter(FF);
+             KF._NativePerformanceCounterHandles.set(FF, cF)
+           }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1493-L1499` → after: `L514-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L514-L518) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1493-L1499)

```diff
-       open(ss, ds, xs) {
-         const {
-           url: Bs,
-           headers: Gs
-         } = fs._CollectCustomizations(ds, xs);
-         this._requestURL = fs._CleanUrl(Bs), this._xhr.open(ss, this._requestURL, !0);
-         for (const fs in Gs) this._xhr.setRequestHeader(fs, Gs[fs])
+       static _EndMarkNative(FF) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const cF = KF._NativePerformanceCounterHandles.get(FF);
+           cF ? (_native.endPerformanceCounter(cF), KF._NativePerformanceCounterHandles.delete(FF)) : KF.Warn(`Performance counter with name ${FF} was not started.`)
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1501-L1502` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L520-L521) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1501-L1502)

```diff
-       setRequestHeader(ss, ds) {
-         this._xhr.setRequestHeader(ss, ds)
+       static get Now() {
+         return bF.e.Now
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1504-L1505` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/316.js#L523-L533) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/316.js#L1504-L1505)

```diff
-       getResponseHeader(ss) {
-         return this._xhr.getResponseHeader(ss)
+       static GetClassName(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           IF = null;
+         if (!cF && FF.getClassName) IF = FF.getClassName();
+         else {
+           if (FF instanceof Object) {
+             IF = (cF ? FF : Object.getPrototypeOf(FF)).constructor.__bjsclassName__
+           }
+           IF || (IF = typeof FF)
+         }
+         return IF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   43828: (ss, ds, xs) => {
+   43894: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L26` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L6) · [Before (L6-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L26)

```diff
-       b: () => Gs
-     });
-     var fs = xs(42004),
-       Bs = xs(40317);
-     class Gs {
-       static Instantiate(ss) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
-         const ds = (0, Bs.c)(ss);
-         if (ds) return ds;
-         fs.d.Warn(ss + " not found, you may have missed an import.");
-         const xs = ss.split(".");
-         let Gs = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let fs = 0, Bs = xs.length; fs < Bs; fs++) Gs = Gs[xs[fs]];
-         return "function" !== typeof Gs ? null : Gs
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       e: () => KF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L28-L82` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L8) · [Before (L28-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L28-L82)

```diff
-     var fs = xs(43592);
-     class Bs {
-       static get Now() {
-         return (0, fs.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
-     }
-   },
-   43652: (ss, ds, xs) => {
-     function fs(ss) {
-       let ds = 1;
-       do {
-         ds *= 2
-       } while (ds < ss);
-       return ds === ss
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+     let KF = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L84` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L10) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L84)

```diff
-   43823: (ss, ds, xs) => {
+   43454: (FF, cF, IF) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L86-L89` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L12) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L86-L89)

```diff
-       b: () => ps,
-       e: () => gs,
-       f: () => is,
-       j: () => Os
+       e: () => YF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L91-L103` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L20) · [Before (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L91-L103)

```diff
-     var fs, Bs = xs(40298),
-       Gs = xs(43592),
-       Ys = xs(42004),
-       Xs = xs(42002),
-       rs = xs(43625),
-       Es = xs(43610),
-       qs = xs(43769),
-       Ns = xs(40293),
-       Ks = xs(43763),
-       ws = xs(43621),
-       Ls = xs(43828),
-       Vs = xs(41150),
-       Fs = xs(43652);
+     var KF = IF(43459),
+       sF = IF(43467),
+       AF = IF(40097),
+       uF = IF(40071),
+       iF = IF(40093),
+       bF = IF(40896),
+       oF = IF(43478);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L105-L115` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L22-L23) · [Before (L105-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L105-L115)

```diff
-       static get BaseUrl() {
-         return Ks.d.BaseUrl
-       }
-       static set BaseUrl(ss) {
-         Ks.d.BaseUrl = ss
-       }
-       static get CleanUrl() {
-         return Ks.d.CleanUrl
-       }
-       static set CleanUrl(ss) {
-         Ks.d.CleanUrl = ss
+       get wrapU() {
+         return this._wrapU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L117-L118` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L25-L26) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L117-L118)

```diff
-       static IsAbsoluteUrl(ss) {
-         return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
+       set wrapU(FF) {
+         this._wrapU = FF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L120-L121` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L28-L29) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L120-L121)

```diff
-       static set ScriptBaseUrl(ss) {
-         Ks.d.ScriptBaseUrl = ss
+       get wrapV() {
+         return this._wrapV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L123-L124` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L31-L32) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L123-L124)

```diff
-       static get ScriptBaseUrl() {
-         return Ks.d.ScriptBaseUrl
+       set wrapV(FF) {
+         this._wrapV = FF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L126-L133` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L34-L35) · [Before (L126-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L126-L133)

```diff
-       static set CDNBaseUrl(ss) {
-         fs.ScriptBaseUrl = ss, fs.AssetBaseUrl = ss
-       }
-       static set ScriptPreprocessUrl(ss) {
-         Ks.d.ScriptPreprocessUrl = ss
-       }
-       static get ScriptPreprocessUrl() {
-         return Ks.d.ScriptPreprocessUrl
+       get coordinatesMode() {
+         return 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L135-L136` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L37-L38) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L135-L136)

```diff
-       static get DefaultRetryStrategy() {
-         return Ks.d.DefaultRetryStrategy
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L138-L139` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L40-L41) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L138-L139)

```diff
-       static set DefaultRetryStrategy(ss) {
-         Ks.d.DefaultRetryStrategy = ss
+       set isCube(FF) {
+         this._texture && (this._texture.isCube = FF)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L141-L142` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L43-L44) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L141-L142)

```diff
-       static get CorsBehavior() {
-         return Ks.d.CorsBehavior
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L144-L145` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L46-L47) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L144-L145)

```diff
-       static set CorsBehavior(ss) {
-         Ks.d.CorsBehavior = ss
+       set is3D(FF) {
+         this._texture && (this._texture.is3D = FF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L147-L148` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L49-L50) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L147-L148)

```diff
-       static get UseFallbackTexture() {
-         return Ns.c.UseFallbackTexture
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L150-L151` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L52-L53) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L150-L151)

```diff
-       static set UseFallbackTexture(ss) {
-         Ns.c.UseFallbackTexture = ss
+       set is2DArray(FF) {
+         this._texture && (this._texture.is2DArray = FF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L153-L154` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L55-L56) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return Ls.b.RegisteredExternalClasses
+       getClassName() {
+         return "ThinTexture"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L156-L157` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L58-L59) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(ss) {
-         Ls.b.RegisteredExternalClasses = ss
+       static _IsRenderTargetWrapper(FF) {
+         return void 0 !== FF?.shareDepth
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L159-L160` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L61-L62) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return Ns.c.FallbackTexture
+       constructor(FF) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = oF.b.Zero(), this._cachedBaseSize = oF.b.Zero(), this._initialSamplingMode = 2, this._texture = rF. … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L162-L163` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L64-L65) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L162-L163)

```diff
-       static set fallbackTexture(ss) {
-         Ns.c.FallbackTexture = ss
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L165-L167` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L67-L69) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L165-L167)

```diff
-       static FetchToRef(ss, ds, xs, fs, Bs, Gs) {
-         const Ys = 4 * ((Math.abs(ss) * xs % xs | 0) + (Math.abs(ds) * fs % fs | 0) * xs);
-         Gs.r = Bs[Ys] / 255, Gs.g = Bs[Ys + 1] / 255, Gs.b = Bs[Ys + 2] / 255, Gs.a = Bs[Ys + 3] / 255
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L169-L170` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L71-L76) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L169-L170)

```diff
-       static Mix(ss, ds, xs) {
-         return 0
+       getSize() {
+         if (this._texture) {
+           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
+           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
+         }
+         return this._cachedSize
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L172-L173` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L78-L79) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L172-L173)

```diff
-       static Instantiate(ss) {
-         return Ls.b.Instantiate(ss)
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L175-L176` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L81-L82) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L175-L176)

```diff
-       static SetImmediate(ss) {
-         ws.b.SetImmediate(ss)
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L178-L179` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L84-L86) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L178-L179)

```diff
-       static IsExponentOfTwo(ss) {
-         return !0
+       updateSamplingMode(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(FF, this._texture, this._texture.generateMipMaps && cF)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L181-L182` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L88-L89) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L181-L182)

```diff
-       static FloatRound(ss) {
-         return Math.fround(ss)
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L184-L186` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L91-L92) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L184-L186)

```diff
-       static GetFilename(ss) {
-         const ds = ss.lastIndexOf("/");
-         return ds < 0 ? ss : ss.substring(ds + 1)
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L188-L269` → after: `L94-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L94-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L94-L195) · [Before (L188-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L188-L269)

```diff
-       static GetFolderPath(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const xs = ss.lastIndexOf("/");
-         return xs < 0 ? ds ? ss : "" : ss.substring(0, xs + 1)
-       }
-       static ToDegrees(ss) {
-         return 180 * ss / Math.PI
-       }
-       static ToRadians(ss) {
-         return ss * Math.PI / 180
-       }
-       static SmoothAngleChange(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const fs = this.ToRadians(ss),
-           Bs = this.ToRadians(ds);
-         return this.ToDegrees(Math.atan2((1 - xs) * Math.sin(Bs) + xs * Math.sin(fs), (1 - xs) * Math.cos(Bs) + xs * Math.cos(fs)))
- ... (66 more removed lines; see GitHub link above)
+     }
+     var GF, kF = IF(43481),
+       QF = IF(43351);
+     let YF = (() => {
+       var FF;
+       let cF, IF, oF, GF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF = rF,
+         XF = [],
+         yF = [],
+         lF = [],
+         HF = [],
+         OF = [],
+         UF = [],
+         hF = [],
+         mF = [],
+         nF = [],
+         ZF = [],
+ ... (86 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L271-L279` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L197) · [Before (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L271-L279)

```diff
-           fs.LoadFile(ss, (ss => {
-             try {
-               Function(ss).apply(null), ds && ds()
-             } catch (fs) {
-               xs && xs("LoadScript Error", fs)
-             }
-           }), void 0, void 0, !1, ((ss, ds) => {
-             xs && xs("LoadScript Error", ds)
-           }))
+           this.vN()?.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L281-L284` → after: `L199-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L199-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L199-L320) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L281-L284)

```diff
-       }
-       static _LoadScriptWeb(ss, ds, xs, fs) {
-         let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
+         }
+         set isRGBD(FF) {
+           FF !== this.isRGBD && (this._texture && (this._texture._isRGBD = FF), this.vN()?.markAllMaterialsAsDirty(1, (FF => FF.hasTexture(this))))
+         }
+         get noMipmap() {
+           return !1
+         }
+         get lodGenerationOffset() {
+           return this._texture ? this._texture._lodGenerationOffset : 0
+         }
+         set lodGenerationOffset(FF) {
+           this._texture && (this._texture._lodGenerationOffset = FF)
+         }
+         get lodGenerationScale() {
+ ... (106 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L286` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L322) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L286)

```diff
-             importScripts(ss), ds && ds()
+             return this._texture.isCube || this._texture.is2DArray ? oF._readTexturePixels(this._texture, iF, bF, FF, cF, IF, KF, sF, AF, uF) : oF._readTexturePixels(this._texture, iF, bF, -1, cF, IF, KF, sF, AF, uF)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L288` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L324) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L288)

```diff
-             xs?.(`Unable to load script '${ss}' in worker`, rs)
+             return null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L349-L353` → after: `L327-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L327-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L327-L339) · [Before (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L349-L353)

```diff
-       }
-       static UnregisterTopRootEvents(ss, ds) {
-         for (let fs = 0; fs < ds.length; fs++) {
-           const Bs = ds[fs];
-           ss.removeEventListener(Bs.name, Bs.handler);
+         _readPixelsSync() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           if (!this._texture) return null;
+           const AF = this.getSize();
+           let uF = AF.width,
+             iF = AF.height;
+           const bF = this._getEngine();
+           if (!bF) return null;
+           0 != cF && (uF /= Math.pow(2, cF), iF /= Math.pow(2, cF), uF = Math.round(uF), iF = Math.round(iF));
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L355-L393` → after: `L341-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L341-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L341-L362) · [Before (L355-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L355-L393)

```diff
-             ss.parent && ss.parent.removeEventListener(Bs.name, Bs.handler)
-           } catch (xs) {}
-         }
-       }
-       static async DumpFramebuffer(ss, ds, xs, fs) {
-         throw (0, Es.h)("DumpTools")
-       }
-       static DumpData(ss, ds, xs, fs) {
-         throw (0, Es.h)("DumpTools")
-       }
-       static async DumpDataAsync(ss, ds, xs) {
-         throw (0, Es.h)("DumpTools")
-       }
-       static _IsOffScreenCanvas(ss) {
-         return void 0 !== ss.convertToBlob
-       }
- ... (23 more removed lines; see GitHub link above)
+             return this._texture.isCube ? bF._readTexturePixelsSync(this._texture, uF, iF, FF, cF, IF, KF, sF) : bF._readTexturePixelsSync(this._texture, uF, iF, -1, cF, IF, KF, sF)
+           } catch (oF) {
+             return null
+           }
+         }
+         get _lodTextureHigh() {
+           return this._texture ? this._texture._lodTextureHigh : null
+         }
+         get _lodTextureMid() {
+           return this._texture ? this._texture._lodTextureMid : null
+         }
+         get _lodTextureLow() {
+           return this._texture ? this._texture._lodTextureLow : null
+         }
+         dispose() {
+           if (this._scene) {
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L395-L419` → after: `L364-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L364-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L364-L382) · [Before (L395-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L395-L419)

```diff
-           fs.Download(ss, ds)
-         } else if (ss && "undefined" !== typeof URL) {
-           const ds = URL.createObjectURL(ss),
-             xs = window.open("");
-           if (!xs) return;
-           const fs = xs.document.createElement("img");
-           fs.onload = function() {
-             URL.revokeObjectURL(ds)
-           }, fs.src = ds, xs.document.body.appendChild(fs)
-         }
-       }
-       static EncodeScreenshotCanvasData(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           Bs = arguments.length > 3 ? arguments[3] : void 0,
-           Gs = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof Bs && ds) {
- ... (9 more removed lines; see GitHub link above)
+           this.Iw.notifyObservers(this), this.Iw.clear(), this.metadata = null, super.dispose()
+         }
+         serialize() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !FF) return null;
+           const cF = kF.b.Serialize(this);
+           return kF.b.AppendSerializedAnimations(this, cF), cF
+         }
+         static WhenAllReady(FF, cF) {
+           let IF = FF.length;
+           if (0 !== IF)
+             for (let KF = 0; KF < FF.length; KF++) {
+               const sF = FF[KF];
+               if (sF.isReady()) 0 === --IF && cF();
+               else {
+                 const FF = sF.onLoadObservable;
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L421-L423` → after: `L384-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L384-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L384-L789) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L421-L423)

```diff
-             }));
-             const Bs = ss.toDataURL(xs, Gs);
-             ds(Bs)
+             } else cF()
+         }
+         static _IsScene(FF) {
+           return "Scene" === FF.getClassName()
+         }
+       }, (() => {
+         const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(dF[Symbol.metadata] ?? null) : void 0;
+         cF = [(0, sF.K)()], IF = [(0, sF.K)()], oF = [(0, sF.K)()], GF = [(0, sF.K)()], QF = [(0, sF.K)("hasAlpha")], YF = [(0, sF.K)("getAlphaFromRGB")], zF = [(0, sF.K)()], BF = [(0, sF.K)("coordinatesIndex")], JF = [(0, sF.K)()], SF = [(0, sF.K)("coordinatesMode")], VF = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
+           static: !1,
+           private: !1,
+           access: {
+             has: FF => "wrapU" in FF,
+             get: FF => FF.wrapU
+           },
+ ... (390 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L425-L474` → after: `L791-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L791-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L791-L1240) · [Before (L425-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L425-L474)

```diff
-         } else this.ToBlob(ss, (function(ss) {
-           ss && fs.DownloadBlob(ss, Bs), ds && ds("")
-         }), xs, Gs)
-       }
-       static Download(ss, ds) {
-         if ("undefined" === typeof URL) return;
-         const xs = window.URL.createObjectURL(ss),
-           fs = document.createElement("a");
-         document.body.appendChild(fs), fs.style.display = "none", fs.href = xs, fs.download = ds, fs.addEventListener("click", (() => {
-           fs.parentElement && fs.parentElement.removeChild(fs)
-         })), fs.click(), window.URL.revokeObjectURL(xs)
-       }
-       static BackCompatCameraNoPreventDefault(ss) {
-         return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
-       }
-       static CreateScreenshot(ss, ds, xs, fs) {
- ... (34 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
+           }
+           get mimeType() {
+             return this._mimeType
+           }
+           set isBlocking(FF) {
+             this._isBlocking = FF
+           }
+           get isBlocking() {
+             return this._isBlocking
+           }
+           get invertY() {
+             return this._invertY
+           }
+           constructor(cF, IF, sF, uF) {
+ ... (434 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L476-L477` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1242-L1243) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L476-L477)

```diff
-       static ClearLogCache() {
-         Ys.d.ClearLogCache()
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L479-L480` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1245-L1246) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L479-L480)

```diff
-       static set LogLevels(ss) {
-         Ys.d.LogLevels = ss
+       getClassName() {
+         return "Size"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L482-L483` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1248-L1250) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L482-L483)

```diff
-       static set PerformanceLogLevel(ss) {
-         (ss & fs.PerformanceUserMarkLogLevel) !== fs.PerformanceUserMarkLogLevel ? (ss & fs.PerformanceConsoleLogLevel) !== fs.PerformanceConsoleLogLevel ? (fs.StartPerformanceCounter = fs._StartPerformanceCounterDisabled, fs.EndPerformanceCounter = fs._EndPerformanceCounterDisab … [truncated]
+       getHashCode() {
+         let FF = 0 | this.width;
+         return FF = 397 * FF ^ this.height, FF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L485-L493` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1252-L1253) · [Before (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L485-L493)

```diff
-       static _StartPerformanceCounterDisabled(ss, ds) {}
-       static _EndPerformanceCounterDisabled(ss, ds) {}
-       static _StartUserMark(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!fs._Performance) {
-           if (!(0, Gs.i)()) return;
-           fs._Performance = window.performance
-         }
-         ds && fs._Performance.mark && fs._Performance.mark(ss + "-Begin")
+       vy(FF) {
+         this.width = FF.width, this.height = FF.height
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L495-L496` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1255-L1256) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L495-L496)

```diff
-       static _EndUserMark(ss) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && fs._Performance.mark && (fs._Performance.mark(ss + "-End"), fs._Performance.measure(ss, ss + "-Begin", ss + "-End"))
+       gIF(FF, cF) {
+         return this.width = FF, this.height = cF, this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L498-L500` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1258-L1259) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L498-L500)

```diff
-       static _StartPerformanceConsole(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         ds && (fs._StartUserMark(ss, ds), console.time && console.time(ss))
+       set(FF, cF) {
+         return this.gIF(FF, cF)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L502-L504` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1261-L1262) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L502-L504)

```diff
-       static _EndPerformanceConsole(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         ds && (fs._EndUserMark(ss, ds), console.timeEnd(ss))
+       multiplyByFloats(FF, cF) {
+         return new KF(this.width * FF, this.height * cF)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L506-L512` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1264-L1265) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L506-L512)

```diff
-       static _StartMarkNative(ss) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (fs._NativePerformanceCounterHandles.has(ss)) fs.Warn(`Performance counter with name ${ss} is already started.`);
-           else {
-             const ds = _native.startPerformanceCounter(ss);
-             fs._NativePerformanceCounterHandles.set(ss, ds)
-           }
+       clone() {
+         return new KF(this.width, this.height)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L514-L518` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1267-L1268) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L514-L518)

```diff
-       static _EndMarkNative(ss) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const ds = fs._NativePerformanceCounterHandles.get(ss);
-           ds ? (_native.endPerformanceCounter(ds), fs._NativePerformanceCounterHandles.delete(ss)) : fs.Warn(`Performance counter with name ${ss} was not started.`)
-         }
+       equals(FF) {
+         return !!FF && (this.width === FF.width && this.height === FF.height)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L520-L521` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1270-L1271) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L520-L521)

```diff
-       static get Now() {
-         return rs.c.Now
+       get surface() {
+         return this.width * this.height
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L523-L552` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1273-L1274) · [Before (L523-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L523-L552)

```diff
-       static GetClassName(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = null;
-         if (!ds && ss.getClassName) xs = ss.getClassName();
-         else {
-           if (ss instanceof Object) {
-             xs = (ds ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
-           }
-           xs || (xs = typeof ss)
-         }
-         return xs
-       }
-       static First(ss, ds) {
-         for (const xs of ss)
-           if (ds(xs)) return xs;
-         return null
- ... (14 more removed lines; see GitHub link above)
+       static Zero() {
+         return new KF(0, 0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L554-L559` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1276-L1277) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L554-L559)

```diff
-       static async DelayAsync(ss) {
-         await new Promise((ds => {
-           setTimeout((() => {
-             ds()
-           }), ss)
-         }))
+       add(FF) {
+         return new KF(this.width + FF.width, this.height + FF.height)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L561-L562` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1279-L1280) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, Gs.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       subtract(FF) {
+         return new KF(this.width - FF.width, this.height - FF.height)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L564-L568` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1282-L1283) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L564-L568)

```diff
-     }
- 
-     function Os(ss, ds) {
-       return xs => {
-         xs.__bjsclassName__ = ss, xs.__bjsmoduleName__ = null != ds ? ds : null
+       scale(FF) {
+         return new KF(this.width * FF, this.height * FF)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L570-L606` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/317.js#L1285-L1288) · [Before (L570-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/317.js#L570-L606)

```diff
-     }
-     fs = is, is.AssetBaseUrl = "", is.UseCustomRequestHeaders = !1, is.CustomRequestHeaders = qs.e.CustomRequestHeaders, is.GetDOMTextContent = Gs.e, is._DefaultCdnUrl = "https://cdn.babylonjs.com", is._CdnVersion = "9.28.0", is._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const ds = document.createElement("a");
-       return ds.href = ss, ds.href
-     } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, is.NoneLogLevel = Ys.d.NoneLogLevel, is.MessageLogLevel = Ys.d.MessageLogLevel, is.WarningLogLevel = Ys.d.WarningLogLevel, is.ErrorLogLevel = Ys.d.ErrorLogLevel, is.AllLogLevel = Ys.d.AllLogLevel, is.IsWindowObjectExist = Gs.i, is.PerformanceNoneLogLevel = 0, is.Performanc … [truncated]
-     class ps {
-       constructor(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = ss, this.index = fs - 1, this._done = !1, this._fn = ds, this._successCallback = xs
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
- ... (21 more removed lines; see GitHub link above)
+       static Lerp(FF, cF, IF) {
+         const sF = FF.width + (cF.width - FF.width) * IF,
+           AF = FF.height + (cF.height - FF.height) * IF;
+         return new KF(sF, AF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   44170: (ss, ds, xs) => {
+   43700: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L12)

```diff
-       b: () => fs
-     });
-     let fs = !1
-   },
-   43715: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ls
+       d: () => uF,
+       f: () => iF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L14-L20` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L9-L12) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L14-L20)

```diff
-     var fs = xs(43720),
-       Bs = xs(43723),
-       Gs = xs(40298),
-       Ys = xs(40273),
-       Xs = xs(40293),
-       rs = xs(41150),
-       Es = xs(43732);
+     var KF = IF(41720),
+       sF = IF(43481),
+       AF = IF(43672),
+       uF = {};
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L62` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L15) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L62)

```diff
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Es.c.Zero(), this._cachedBaseSize = Es.c.Zero(), this._initialSamplingMode = 2, this._texture = qs. … [truncated]
+         this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L64-L65` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L17-L19) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       add(FF) {
+         const cF = FF.getSimpleName();
+         this.attached[cF] ? KF.e.Warn("camera input of type " + cF + " already exists on camera") : (this.attached[cF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(t … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L67-L69` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L21-L25) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       remove(FF) {
+         for (const cF in this.attached) {
+           const IF = this.attached[cF];
+           if (IF === FF) return IF.detachControl(), IF.camera = null, delete this.attached[cF], void this.rebuildInputCheck()
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L71-L74` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L27-L30) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L71-L74)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
+       removeByType(FF) {
+         for (const cF in this.attached) {
+           const IF = this.attached[cF];
+           IF.getClassName() === FF && (IF.detachControl(), IF.camera = null, delete this.attached[cF], this.rebuildInputCheck())
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L78-L79` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L33-L37) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       _addCheckInputs(FF) {
+         const cF = this.checkInputs;
+         return () => {
+           cF(), FF()
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L81-L82` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L39-L40) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       attachInput(FF) {
+         this.attachedToElement && FF.attachControl(this.noPreventDefault)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L84-L86` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L42-L47) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L84-L86)

```diff
-       updateSamplingMode(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(ss, this._texture, this._texture.generateMipMaps && ds)
+       attachElement() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           FF = !AF.d.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
+           for (const cF in this.attached) this.attached[cF].attachControl(FF)
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L88-L89` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L49-L52) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       detachElement() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const cF in this.attached) this.attached[cF].detachControl(), FF && (this.attached[cF].camera = null);
+         this.attachedToElement = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L91-L242` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L54-L58) · [Before (L91-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L91-L242)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
-       }
-     }
-     var Ns, Ks = xs(43740),
-       ws = xs(43610);
-     let Ls = (() => {
-       var ss;
-       let ds, xs, Es, Ns, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs = qs,
-         As = [],
-         zs = [],
-         as = [],
-         ls = [],
-         os = [],
-         ms = [],
-         Is = [],
- ... (136 more removed lines; see GitHub link above)
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const FF in this.attached) {
+           const cF = this.attached[FF];
+           cF.checkInputs && (this.checkInputs = this._addCheckInputs(cF.checkInputs.bind(cF)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L244-L277` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L60-L69) · [Before (L244-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L244-L277)

```diff
-         get isBlocking() {
-           return !0
-         }
-         get loadingError() {
-           return this._loadingError
-         }
-         get errorObject() {
-           return this._errorObject
-         }
-         constructor(ds) {
-           let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, fs.l)(this, As), (0, fs.l)(this, zs, void 0)), this.name = ((0, fs.l)(this, as), (0, fs.l)(this, ls, void 0)), this.displayName = ((0, fs.l)(this, os), (0, fs.l)(this, ms, void 0)), this.metadata = ((0, fs.l)(this, Is), (0, fs.l)(this,  … [truncated]
-         }
-         x_() {
-           return this._scene
-         }
- ... (18 more removed lines; see GitHub link above)
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(FF) {
+         const cF = {};
+         for (const IF in this.attached) {
+           const FF = this.attached[IF],
+             KF = sF.b.Serialize(FF);
+           cF[FF.getClassName()] = KF
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L279-L284` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L71-L77) · [Before (L279-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L279-L284)

```diff
-         _getFromCache(ss, ds, xs, fs, Bs, Gs) {
-           const Ys = this._getEngine();
-           if (!Ys) return null;
-           const Xs = Ys._getUseSRGBBuffer(!!Bs, ds),
-             rs = Ys.getLoadedTexturesCache();
-           for (let Es = 0; Es < rs.length; Es++) {
+         FF.inputsmgr = cF
+       }
+       parse(FF) {
+         const cF = FF.inputsmgr;
+         if (cF) {
+           this.clear();
+           for (const FF in cF) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L286-L361` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L79-L82) · [Before (L286-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L286-L361)

```diff
-             if ((void 0 === Bs || Xs === Ys._useSRGBBuffer) && (void 0 === fs || fs === Ys.invertY) && Ys.url === ss && Ys.generateMipMaps === !ds && (!xs || xs === Ys.samplingMode) && (void 0 === Gs || Gs === Ys.isCube)) return Ys.incrementReferences(), Ys
-           }
-           return null
-         }
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const ss = this.x_();
- ... (60 more removed lines; see GitHub link above)
+             if (IF) {
+               const KF = cF[FF],
+                 AF = sF.b.Parse((() => new IF), KF, null);
+               this.add(AF)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L364-L682` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L85-L90) · [Before (L364-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L364-L682)

```diff
-           this.f_.notifyObservers(this), this.f_.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !ss) return null;
-           const ds = Ks.b.Serialize(this);
-           return Ks.b.AppendSerializedAnimations(this, ds), ds
-         }
-         static WhenAllReady(ss, ds) {
-           let xs = ss.length;
-           if (0 !== xs)
-             for (let fs = 0; fs < ss.length; fs++) {
-               const Bs = ss[fs];
-               if (Bs.isReady()) 0 === --xs && ds();
-               else {
-                 const ss = Bs.onLoadObservable;
- ... (303 more removed lines; see GitHub link above)
+         } else
+           for (const IF in this.attached) {
+             const cF = uF[this.attached[IF].getClassName()];
+             if (cF) {
+               const KF = sF.b.Parse((() => new cF), FF, null);
+               this.remove(this.attached[IF]), this.add(KF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L684-L694` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L92-L94) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L684-L694)

```diff
-           },
-           metadata: Gs
-         }, Kj, wj), Gs && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Gs
-         })
-       })(), ss.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ss
-     })();
-     (Ns = Ls.prototype).forceSphericalPolynomialsRecompute ?? (Ns.forceSphericalPolynomialsRecompute = (0, ws.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Ls.prototype, "sphericalPolynomial") || Object.defineProperty(Ls.prototype, "sph … [truncated]
+           }
+       }
+     }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L696` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L96) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L696)

```diff
-   44225: (ss, ds, xs) => {
+   44499: (FF, cF, IF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L698-L699` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L98) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L698-L699)

```diff
-       e: () => gs,
-       i: () => ps
+       e: () => VF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L701-L757` → after: `L100-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L100-L115) · [Before (L701-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L701-L757)

```diff
-     var fs = xs(43720),
-       Bs = xs(43723),
-       Gs = xs(40298),
-       Ys = xs(40273),
-       Xs = xs(43715),
-       rs = xs(40317),
-       Es = xs(43610),
-       qs = xs(43621),
-       Ns = xs(43828),
-       Ks = xs(40997),
-       ws = xs(43777);
- 
-     function Ls(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const fs = ds.width,
-         Bs = ds.height;
- ... (41 more removed lines; see GitHub link above)
+     var KF = IF(43459),
+       sF = IF(43467),
+       AF = IF(43358),
+       uF = IF(40071),
+       iF = IF(43454),
+       bF = IF(43929),
+       oF = IF(40111),
+       rF = IF(40097),
+       GF = IF(43481),
+       kF = IF(43296),
+       QF = IF(41720),
+       YF = IF(43507),
+       zF = IF(40896),
+       BF = IF(43537);
+     var JF = IF(43364);
+     let SF = !1;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L760-L770` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L118) · [Before (L760-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L760-L770)

```diff
-         let ds, xs, Ls, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs = Xs.e,
-           Us = [],
-           Ts = [],
-           ys = [],
-           Zs = [],
-           Cs = [],
-           As = [],
-           zs = [],
-           as = [],
-           ls = [],
-           os = [],
+         let cF, IF, oF, VF, tF, RF, pF, fF, MF, eF = iF.e,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L787-L789` → after: `L135-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L135-L139) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L787-L789)

```diff
-           static _CreateVideoTexture(ds, xs, fs) {
-             arguments.length > 5 && void 0 !== arguments[5] || ss.TRILINEAR_SAMPLINGMODE;
-             throw (0, Es.h)("VideoTexture")
+           set boundingBoxSize(FF) {
+             if (this._boundingBoxSize && this._boundingBoxSize.equals(FF)) return;
+             this._boundingBoxSize = FF;
+             const cF = this.vN();
+             cF && cF.markAllMaterialsAsDirty(1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L791-L792` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L141-L142) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L791-L792)

```diff
-           get noMipmap() {
-             return this._noMipmap
+           get boundingBoxSize() {
+             return this._boundingBoxSize
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L794-L795` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L144-L145) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L794-L795)

```diff
-           get mimeType() {
-             return this._mimeType
+           set rotationY(FF) {
+             this._rotationY = FF, this.setReflectionTextureMatrix(uF.e.RotationY(this._rotationY))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L797-L798` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L147-L148) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L797-L798)

```diff
-           set isBlocking(ss) {
-             this._isBlocking = ss
+           get rotationY() {
+             return this._rotationY
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L800-L801` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L150-L151) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L800-L801)

```diff
-           get isBlocking() {
-             return this._isBlocking
+           get noMipmap() {
+             return this._noMipmap
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L803-L804` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L153-L154) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L803-L804)

```diff
-           get invertY() {
-             return this._invertY
+           get forcedExtension() {
+             return this._forcedExtension
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L806-L807` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L156-L159) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L806-L807)

```diff
-           constructor(ds, xs, Bs, Ys) {
-             let Xs, rs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.TRILINEAR_SAMPLINGMODE,
+           constructor(FF, cF) {
+             let IF, sF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               AF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L810` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L162) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L810)

```diff
-               Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               VF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L812-L837` → after: `L164-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L164-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L164-L233) · [Before (L812-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L812-L837)

```diff
-               Ls = arguments.length > 9 ? arguments[9] : void 0,
-               Vs = arguments.length > 10 ? arguments[10] : void 0,
-               Fs = arguments.length > 11 ? arguments[11] : void 0,
-               Os = arguments.length > 12 ? arguments[12] : void 0,
-               ps = arguments.length > 13 ? arguments[13] : void 0;
-             super(xs), this.url = ((0, fs.l)(this, Us), (0, fs.l)(this, Ts, null)), this.uOffset = ((0, fs.l)(this, ys), (0, fs.l)(this, Zs, 0)), this.vOffset = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, 0)), this.uScale = ((0, fs.l)(this, zs), (0, fs.l)(this, as, 1)), this.vScale … [truncated]
-             let us = !1,
-               gs = null,
-               es = !0;
-             "object" === typeof Bs && null !== Bs ? (Xs = Bs.noMipmap ?? !1, Ys = Bs.invertY ?? !is.b, rs = Bs.samplingMode ?? ss.TRILINEAR_SAMPLINGMODE, Es = Bs.onLoad ?? null, Ns = Bs.onError ?? null, Ks = Bs.buffer ?? null, ws = Bs.deleteBuffer ?? !1, Ls = Bs.format, Vs = Bs.m … [truncated]
-             const Rs = this.x_(),
-               Ss = this._getEngine();
-             if (!Ss) return;
-             Ss.onBeforeTextureInitObservable.notifyObservers(this);
-             const bs = () => {
-                 this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this. … [truncated]
- ... (10 more removed lines; see GitHub link above)
+               RF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+               pF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+               fF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
+               MF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
+               eF = arguments.length > 13 ? arguments[13] : void 0,
+               hF = arguments.length > 14 ? arguments[14] : void 0;
+             super(cF), this._delayedOnLoad = (0, KF.h)(this, DF), this.onLoadObservable = new rF.c, this.url = (0, KF.h)(this, LF, void 0), this.boundingBoxPosition = ((0, KF.h)(this, CF), (0, KF.h)(this, xF, uF.o.Zero())), this._boundingBoxSize = (0, KF.h)(this, aF), this._rotat … [truncated]
+               let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+               this._loadFile(FF, (FF => {
+                 IF[cF] = FF, IF._internalCount++, 6 === IF._internalCount && KF(IF)
+               }), void 0, void 0, !0, ((FF, cF) => {
+                 sF && FF && sF(FF.status + " " + FF.statusText, cF)
+               }))
+             }, JF.e.prototype._cascadeLoadFiles = function(FF, cF, IF) {
+               let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+               const sF = [];
+ ... (54 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L839-L842` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L235-L238) · [Before (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L839-L842)

```diff
-                 const ss = this._texture.onLoadedObservable.add(bs);
-                 this._texture.onErrorObservable.add((ds => {
-                   Ws(ds.message, ds.exception), this._texture?.onLoadedObservable.remove(ss)
-                 }))
+                 if (!IF || 0 === IF.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
+                 this._cascadeLoadImgs(cF, VF, ((FF, cF) => {
+                   zF && zF(FF, cF)
+                 }), IF, fF)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L844-L852` → after: `L240-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/318.js#L240-L246) · [Before (L844-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/318.js#L844-L852)

```diff
-             else if (Rs && Rs.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = bs, this._delayedOnError = Ws;
-             else {
-               try {
-                 this._texture = Ss.createTexture(this.url, Xs, this._invertY, Rs, rs, bs, Ws, this._buffer, void 0, this._format, this._forcedExtension, Vs, Fs, Os, us)
-               } catch (cs) {
-                 throw Ws("error loading", cs), cs
-               }
-               ws && (this._buffer = null)
-             }
+               return this._internalTexturesCache.push(VF), VF
+             }), this.name = FF, this.url = FF, this._noMipmap = AF, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = uF.e.Identity(), this.coordinatesMode = bF.e.CUBIC_MODE;
+             let mF = null;
+             null === sF || Array.isArray(sF) ? (this._noMipmap = AF, this._format = VF, this._createPolynomials = pF, IF = sF, this._loaderOptions = eF, this._useSRGBBuffer = hF, this._lodScale = fF, this._lodOffset = MF) : (IF = sF.extensions ?? null, this._noMipmap = sF.noMipma … [truncated]
+           }
+           getClassName() {
+             return "CubeTexture"
```
