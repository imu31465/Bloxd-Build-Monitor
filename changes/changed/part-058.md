# Changed — Bundle Modifications Report (Part 058 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `58 / 134` (**342** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 057](part-057.md) · [Part 059 →](part-059.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (522 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 502. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9197-L9202` → after: `L7415-L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7415-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7415-L7461) · [Before (L9197-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9197-L9202)

```diff
-             if (this.particlesEnabled)
-               for (let ee = 0; ee < this.GJ.length; ee++) {
-                 const Me = this.GJ[ee];
-                 if (!Me.isStarted() || !Me.emitter) continue;
-                 const Pe = Me.emitter;
-                 Pe.position && !Pe.isEnabled() || (this._activeParticleSystems.push(Me), Me.animate())
+           } else br = rr._TmpRotation, Nr.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, br);
+           if (this._usePivotMatrix) {
+             const rr = Nr.k.Matrix[1];
+             Nr.c.ScalingToRef(Cr.x, Cr.y, Cr.z, rr);
+             const Lr = Nr.k.Matrix[0];
+             br.toRotationMatrix(Lr), this._pivotMatrix.multiplyToRef(rr, Nr.k.Matrix[4]), Nr.k.Matrix[4].multiplyToRef(Lr, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
+           } else Nr.c.ComposeToRef(Cr, br, kr, this._localMatrix);
+           if (Kr && Kr.getWorldMatrix) {
+             if (Lr && Kr.computeWorldMatrix(Lr), this.billboardMode) {
+               if (this._transformToBoneReferal) {
+                 const rr = this.parent;
+                 rr.getSkeleton().prepare(), rr.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Nr.k.Matrix[7])
+               } else Nr.k.Matrix[7].gJ(Kr.getWorldMatrix());
+               const Lr = Nr.k.ra[5],
+                 tr = Nr.k.ra[6],
+                 pr = Nr.k.Quaternion[0];
+ ... (31 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9206-L9213` → after: `L7483-L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7483-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7483-L7485) · [Before (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9206-L9213)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, ee._shouldRender()) {
-           if (this._renderId++, this.activeCamera = Me, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ee.render(Pe, Be)
+         _afterComputeWorldMatrix() {}
+         registerAfterWorldMatrixUpdate(rr) {
+           return this.onAfterWorldMatrixUpdateObservable.add(rr), this
```

#### 504. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9215-L9225` → after: `L7487-L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7487-L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7487-L7488) · [Before (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9215-L9225)

```diff
-         this._intermediateRendering = !1
-       }
-       render() {
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.mG) return;
-         const Pe = this._renderingMeshEvaluationDepth;
-         try {
-           this._renderFrame(ee, Me)
-         } finally {
-           this._renderingMeshEvaluationDepth = Pe
+         unregisterAfterWorldMatrixUpdate(rr) {
+           return this.onAfterWorldMatrixUpdateObservable.removeCallback(rr), this
```

#### 505. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9227-L9233` → after: `L7490-L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7490-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7490-L7492) · [Before (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9227-L9233)

```diff
-       }
-       _renderFrame(ee, Me) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Oe.b.oW = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
-           for (const Pe of this.activeCameras) this._checkCameraRenderTarget(Pe);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let Pe = 0, Be = this._beforeCameraUpdateStage; Pe < Be.length; Pe++) {
-           Be[Pe].action()
+         getPositionInCameraSpace() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return rr || (rr = this.rM().activeCamera), Nr.r.TransformCoordinates(this.getAbsolutePosition(), rr.getViewMatrix())
```

#### 506. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9235-L9252` → after: `L7494-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7494-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7494-L7504) · [Before (L9235-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9235-L9252)

```diff
-         if (ee)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Pe = 0; Pe < this.activeCameras.length; Pe++) {
-               const ee = this.activeCameras[Pe];
-               if (ee.update(), 0 !== ee.cameraRigMode)
-                 for (let Me = 0; Me < ee._rigCameras.length; Me++) ee._rigCameras[Me].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let Pe = 0; Pe < this.activeCamera._rigCameras.length; Pe++) this.activeCamera._rigCameras[Pe].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ee, Me);
-         else {
-           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
-           const ee = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
-           if (this.renderTargetsEnabled) {
-             Be.f.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
-             for (let Me = 0; Me < this.customRenderTargets.length; Me++) {
-               const Pe = this.customRenderTargets[Me],
- ... (2 more removed lines; see GitHub link above)
+         getDistanceToCamera() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return rr || (rr = this.rM().activeCamera), this.getAbsolutePosition().subtract(rr.globalPosition).length()
+         }
+         clone(Lr, tr, pr) {
+           const sr = Sr.e.Clone((() => new rr(Lr, this.rM())), this);
+           if (sr.name = Lr, sr.id = Lr, tr && (sr.parent = tr), !pr) {
+             const rr = this.getDescendants(!0);
+             for (let tr = 0; tr < rr.length; tr++) {
+               const pr = rr[tr];
+               pr.clone && pr.clone(Lr + "." + pr.name, sr)
```

#### 507. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9260-L9273` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7507) · [Before (L9260-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9260-L9273)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let Me = 0, Pe = this._gatherRenderTargetsStage; Me < Pe.length; Me++) {
-             Pe[Me].action(this._renderTargets)
-           }
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Me = 0; Me < this.activeCameras.length; Me++) this._processSubCameras(this.activeCameras[Me], Me > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
-           }
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Pe = 0, Be = this._afterRenderStage; Pe < Be.length; Pe++) {
-           Be[Pe].action()
+           return sr
```

#### 508. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9275-L9280` → after: `L7509-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7509-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7509-L7511) · [Before (L9275-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9275-L9280)

```diff
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let ee = 0; ee < this._toBeDisposed.length; ee++) {
-             const Me = this._toBeDisposed[ee];
-             Me && Me.dispose()
-           }
-           this._toBeDisposed.length = 0
+         serialize(rr) {
+           const Lr = Sr.e.Serialize(this, rr);
+           return Lr.type = this.getClassName(), Lr.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Lr), Lr.localMatrix = this.getPivotMatrix().VKr(), Lr.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Lr.qm = !0), Sr.e.AppendSerializedAnimation … [truncated]
```

#### 509. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9282-L9303` → after: `L7513-L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7513-L7515) · [Before (L9282-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9282-L9303)

```diff
-         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
-       }
-       freezeMaterials() {
-         for (let ee = 0; ee < this.materials.length; ee++) this.materials[ee].freeze()
-       }
-       unfreezeMaterials() {
-         for (let ee = 0; ee < this.materials.length; ee++) this.materials[ee].unfreeze()
-       }
-       dispose() {
-         if (this.mG) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const ee of this._activeAnimatables) ee.onAnimationEndObservable.clear(), ee.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const ee = this._activeRequests.slice();
- ... (6 more removed lines; see GitHub link above)
+         getChildTransformNodes(Lr, tr) {
+           const pr = [];
+           return this._getDescendants(pr, Lr, (Lr => (!tr || tr(Lr)) && Lr instanceof rr)), pr
```

#### 510. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9305-L9322` → after: `L7517-L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7517-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7517-L7521) · [Before (L9305-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9305-L9322)

```diff
-         this.detachControl();
-         const Me = this._engine.getInputElement?.();
-         if (Me)
-           for (let Ee = 0; Ee < this.cameras.length; Ee++) this.cameras[Ee].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ee => ee.dispose(!0))), this._disp … [truncated]
-         const Pe = this.cameras;
-         this._disposeList(Pe), this._disposeList(this.GJ), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
-         let Be = this._engine.scenes.indexOf(this);
-         if (Be > -1 && this._engine.scenes.splice(Be, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Oe.j)(), Se.c._LastCreatedScene === this) {
-           Se.c._LastCreatedScene = null;
-           let ee = Se.c.Instances.length - 1;
-           for (; ee >= 0;) {
-             const Me = Se.c.Instances[ee];
-             if (Me.scenes.length > 0) {
-               Se.c._LastCreatedScene = Me.scenes[this._engine.scenes.length - 1];
-               break
- ... (2 more removed lines; see GitHub link above)
+         dispose(rr) {
+           let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this.rM().stopAnimation(this), this.rM().removeTransformNode(this), this._parentContainer) {
+             const rr = this._parentContainer.transformNodes.indexOf(this);
+             rr > -1 && this._parentContainer.transformNodes.splice(rr, 1), this._parentContainer = null
```

#### 511. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9325-L9344` → after: `L7529-L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7529-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7529-L7541) · [Before (L9325-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9325-L9344)

```diff
-         Be = this._engine._virtualScenes.indexOf(this), Be > -1 && this._engine._virtualScenes.splice(Be, 1), this._engine.wipeCaches(!0), this.zW.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
-       }
-       _disposeList(ee, Me) {
-         const Pe = ee.slice(0);
-         Me = Me ?? (ee => ee.dispose());
-         for (const Be of Pe) Me(Be);
-         ee.length = 0
-       }
-       get mG() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let ee = 0; ee < this.meshes.length; ee++) {
-           const Me = this.meshes[ee].geometry;
-           Me && Me.clearCachedData()
-         }
- ... (4 more removed lines; see GitHub link above)
+         normalizeToUnitCube() {
+           let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             tr = arguments.length > 2 ? arguments[2] : void 0,
+             pr = null,
+             sr = null;
+           Lr && (this.rotationQuaternion ? (sr = this.rotationQuaternion.clone(), this.rotationQuaternion.jtr(0, 0, 0, 1)) : this.rotation && (pr = this.rotation.clone(), this.rotation.jtr(0, 0, 0)));
+           const Kr = this.getHierarchyBoundingVectors(rr, tr),
+             Cr = Kr.max.subtract(Kr.min),
+             br = Math.max(Cr.x, Cr.y, Cr.z);
+           if (0 === br) return this;
+           const kr = 1 / br;
+           return this.JN.scaleInPlace(kr), Lr && (this.rotationQuaternion && sr ? this.rotationQuaternion.gJ(sr) : this.rotation && pr && this.rotation.gJ(pr)), this
```

#### 512. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9346-L9364` → after: `L7543-L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7543-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7543-L7544) · [Before (L9346-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9346-L9364)

```diff
-       }
-       getWorldExtends(ee) {
-         const Me = new Ue.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           Pe = new Ue.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         ee = ee || (() => !0);
-         const Be = this.meshes.filter(ee);
-         for (const fe of Be) {
-           if (fe.computeWorldMatrix(!0), !fe.aJ || 0 === fe.aJ.length || fe.infiniteDistance) continue;
-           const ee = fe.TY(),
-             Be = ee.boundingBox.minimumWorld,
-             Ee = ee.boundingBox.maximumWorld;
-           Ue.v.CheckExtends(Be, Me, Pe), Ue.v.CheckExtends(Ee, Me, Pe)
-         }
-         return Me.x === Number.MAX_VALUE ? {
-           min: Ue.v.Zero(),
-           max: Ue.v.Zero()
- ... (3 more removed lines; see GitHub link above)
+         _syncAbsoluteScalingAndRotation() {
+           this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
```

#### 513. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9366-L9420` → after: `L7546-L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7546-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7546-L7680) · [Before (L9366-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9366-L9420)

```diff
-       }
-       createPickingRay(ee, Me, Pe, Be) {
-         throw (0, re.j)("Ray")
-       }
-       createPickingRayToRef(ee, Me, Pe, Be, fe) {
-         throw (0, re.j)("Ray")
-       }
-       createPickingRayInCameraSpace(ee, Me, Pe) {
-         throw (0, re.j)("Ray")
-       }
-       createPickingRayInCameraSpaceToRef(ee, Me, Pe, Be) {
-         throw (0, re.j)("Ray")
-       }
-       ki(ee, Me, Pe, Be, fe, Ee) {
-         const Ne = (0, re.j)("Ray", !0);
-         return Ne && eP.d.Warn(Ne), new ie.e
- ... (39 more removed lines; see GitHub link above)
+       }, (() => {
+         const Sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(er[Symbol.metadata] ?? null) : void 0;
+         Lr = [(0, kr.P)("position")], tr = [(0, kr.P)("rotation")], pr = [(0, kr.E)("rotationQuaternion")], sr = [(0, kr.P)("JN")], Kr = [(0, kr.T)("billboardMode")], Cr = [(0, kr.T)()], qr = [(0, kr.T)("infiniteDistance")], Br = [(0, kr.T)()], ar = [(0, kr.T)()], (0, br.h)(null, … [truncated]
+           kind: "field",
+           name: "_position",
+           static: !1,
+           private: !1,
+           access: {
+             has: rr => "_position" in rr,
+             get: rr => rr._position,
+             set: (rr, Lr) => {
+               rr._position = Lr
+             }
+           },
+           metadata: Sr
+         }, Zr, vr), (0, br.h)(null, null, tr, {
+ ... (119 more added lines; see GitHub link above)
```

#### 514. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9422-L9591` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7682) · [Before (L9422-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9422-L9591)

```diff
-         return Be
-       }
-       getMeshesByTags(ee, Me) {
-         return this._getByTags(this.meshes, ee, Me)
-       }
-       getCamerasByTags(ee, Me) {
-         return this._getByTags(this.cameras, ee, Me)
-       }
-       getLightsByTags(ee, Me) {
-         return this._getByTags(this.lights, ee, Me)
-       }
-       getMaterialByTags(ee, Me) {
-         return this._getByTags(this.materials, ee, Me).concat(this._getByTags(this.multiMaterials, ee, Me))
-       }
-       getTransformNodesByTags(ee, Me) {
-         return this._getByTags(this.transformNodes, ee, Me)
- ... (154 more removed lines; see GitHub link above)
+         yr.d.ParseAnimationRanges(pr, rr, Lr)
```

#### 515. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9598-L9599` → after: `L7689-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7689-L7690) · [Before (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9598-L9599)

```diff
-       NP || (NP = !0, (0, MP.h)("BABYLON.Scene", EP))
-     }(te = EP.prototype).sortActiveAnimatables ?? (te.sortActiveAnimatables = (0, re.g)("Scene", "sortActiveAnimatables")), (eM = EP.prototype).beginWeightedAnimation ?? (eM.beginWeightedAnimation = (0, re.g)("Scene", "beginWeightedAnimation")), (MM = EP.prototype).beginAnimation … [truncated]
+       Zr || (Zr = !0, ar.Parse = er)
+     }(pr = ar.prototype).y_ ?? (pr.y_ = (0, Br.h)("TransformNode", "y_")), (sr = ar.prototype).applyImpulse ?? (sr.applyImpulse = (0, Br.h)("TransformNode", "applyImpulse")), (Kr = ar.prototype).applyAngularImpulse ?? (Kr.applyAngularImpulse = (0, Br.h)("TransformNode", "applyAng … [truncated]
```

#### 516. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9601-L9627` → after: `L7692-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7692-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7692-L7700) · [Before (L9601-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9601-L9627)

```diff
-   43174: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Be,
-       h: () => fe
-     });
-     class Be {}
-     Be.NAME_EFFECTLAYER = "EffectLayer", Be.NAME_LAYER = "Layer", Be.NAME_LENSFLARESYSTEM = "LensFlareSystem", Be.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Be.NAME_PARTICLESYSTEM = "ParticleSystem", Be.NAME_GAMEPAD = "Gamepad", Be.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class fe extends Array {
-       constructor(ee) {
-         super(...ee)
-       }
-       static Create() {
-         return Object.create(fe.prototype)
-       }
-       registerStep(ee, Me, Pe) {
-         let Be, fe = 0;
- ... (11 more removed lines; see GitHub link above)
+   43191: (rr, Lr, tr) => {
+     function pr(rr, Lr, tr) {
+       try {
+         const pr = rr.next();
+         pr.done ? Lr(pr) : pr.value ? pr.value.then((() => {
+           pr.value = void 0, Lr(pr)
+         }), tr) : Lr(pr)
+       } catch (pr) {
+         tr(pr)
```

#### 517. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9640-L9643` → after: `L7704-L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7704-L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7704-L7710) · [Before (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9640-L9643)

```diff
-     function Be(ee, Me, Pe, Be, fe, Ee) {
-       function Ne(ee) {
-         if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
-         return ee
+     function sr() {
+       let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
+       return (tr, sr, Kr) => {
+         const Cr = performance.now();
+         void 0 === rr || Cr - rr > Lr ? (rr = Cr, setTimeout((() => {
+           pr(tr, sr, Kr)
+         }), 0)) : pr(tr, sr, Kr)
```

#### 518. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9666-L9668` → after: `L7714-L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7714-L7724) · [Before (L9666-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9666-L9668)

```diff
-     function fe(ee, Me, Pe) {
-       for (var Be = arguments.length > 2, fe = 0; fe < Me.length; fe++) Pe = Be ? Me[fe].call(ee, Pe) : Me[fe].call(ee);
-       return Be ? Pe : void 0
+     function Kr(rr, Lr, tr, pr, sr) {
+       const Kr = () => {
+         let Cr;
+         const br = rr => {
+           rr.done ? tr(rr.value) : void 0 === Cr ? Cr = !0 : Kr()
+         };
+         do {
+           Cr = void 0, sr && sr.aborted ? pr(new Error("Aborted")) : Lr(rr, br, pr), void 0 === Cr && (Cr = !1)
+         } while (Cr)
+       };
+       Kr()
```

#### 519. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9671-L9675` → after: `L7727-L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7727-L7731) · [Before (L9671-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9671-L9675)

```diff
-     function Ee(ee, Me, Pe) {
-       return "symbol" === typeof Me && (Me = Me.description ? "[".concat(Me.description, "]") : ""), Object.defineProperty(ee, "name", {
-         configurable: !0,
-         value: Pe ? "".concat(Pe, " ", Me) : Me
-       })
+     function Cr(rr, Lr) {
+       let tr;
+       return Kr(rr, pr, (rr => tr = rr), (rr => {
+         throw rr
+       }), Lr), tr
```

#### 520. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9677-L9683` → after: `L7733-L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7733-L7736) · [Before (L9677-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9677-L9683)

```diff
-     Object.create;
-     Object.create;
- 
-     function Ne(ee, Me, Pe, Be) {
-       if ("a" === Pe && !Be) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof Me ? ee !== Me || !Be : !Me.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === Pe ? Be : "a" === Pe ? Be.call(ee) : Be ? Be.value : Me.get(ee)
+     async function br(rr, Lr, tr) {
+       return await new Promise(((pr, sr) => {
+         Kr(rr, Lr, pr, sr, tr)
+       }))
```

#### 521. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9686-L9690` → after: `L7739-L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7739-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7739-L7742) · [Before (L9686-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9686-L9690)

```diff
-     function Qe(ee, Me, Pe, Be, fe) {
-       if ("m" === Be) throw new TypeError("Private method is not writable");
-       if ("a" === Be && !fe) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof Me ? ee !== Me || !fe : !Me.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === Be ? fe.call(ee, Pe) : fe ? fe.value = Pe : Me.set(ee, Pe), Pe
+     function kr(rr, Lr) {
+       return function() {
+         return Cr(rr(...arguments), Lr)
+       }
```

#### 522. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9692` → after: `L7744-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7744-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7744-L7749) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9692)

```diff
-     "function" === typeof SuppressedError && SuppressedError
+     tr.d(Lr, {
+       e: () => sr,
+       f: () => kr,
+       g: () => br,
+       k: () => Cr
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301, 687];
+ export const ids = [301];
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   42872: (ee, Me, Pe) => {
+   42911: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L6)

```diff
-       d: () => Be
+       e: () => br,
+       h: () => ar,
+       k: () => Sr,
+       m: () => kr
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L10` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L16-L17) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
+       get fn() {
+         return this._isDisposed
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L12-L13` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L19-L26) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersStore : Be.ShadersStoreWGSL
+       constructor(rr, Lr, tr) {
+         let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           kr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           Sr = arguments.length > 7 ? arguments[7] : void 0,
+           Rr = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Cr.e)(), rr && rr.rM ? this._engine = rr.rM().zB() : this._engine = rr, this._updatable = tr, this._instanced = br, this._divisor = Sr || 1, this._label = Rr, Lr instanceof pr.b ? (this._data = null, this._buffer = Lr) … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L15-L16` → after: `L28-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L28-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L28-L365) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.IncludesShadersStore : Be.IncludesShadersStoreWGSL
+       createVertexBuffer(rr, Lr, tr, pr, sr) {
+         let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Cr = arguments.length > 6 ? arguments[6] : void 0;
+         const br = Kr ? Lr : Lr * Float32Array.BYTES_PER_ELEMENT,
+           Sr = pr ? Kr ? pr : pr * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new kr(this._engine, this, rr, this._updatable, !0, Sr, void 0 === sr ? this._instanced : sr, br, tr, void 0, void 0, !0, this._divisor || Cr)
+       }
+       isUpdatable() {
+         return this._updatable
+       }
+       getData() {
+         return this._data
+       }
+       getBuffer() {
+         return this._buffer
+       }
+ ... (322 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L21-L23` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L369-L371) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L21-L23)

```diff
-   66012: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       postprocessVertexShader: () => Ne
+   42680: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => vr
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L25-L31` → after: `L373-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L373-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/301.js#L373-L9690) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/301.js#L25-L31)

```diff
-     var Be = Pe(42872);
-     const fe = "postprocessVertexShader",
-       Ee = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
-     const Ne = {
-       name: fe,
-       shader: Ee
+     var pr = tr(39312),
+       sr = tr(42631),
+       Kr = tr(39303),
+       Cr = tr(41029),
+       br = tr(39301),
+       kr = tr(42683);
+     class Sr {
+       constructor() {
+         let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, rr && this.reset()
+       }
+       get isDirty() {
+         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
+       }
+       get zOffset() {
+         return this._zOffset
+ ... (9302 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302];
+ export const ids = [302, 687];
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L4)

```diff
-   43080: (ee, Me, Pe) => {
+   42634: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6-L243` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L6) · [Before (L6-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L6-L243)

```diff
-       d: () => ke,
-       f: () => Ke,
-       j: () => Fe,
-       k: () => ie,
-       l: () => ge,
-       o: () => Qe,
-       r: () => Ue
-     });
-     var Be = Pe(41287),
-       fe = Pe(43083);
- 
-     function Ee(ee, Me, Pe, Be) {
-       switch (Me) {
-         case 5120: {
-           let Me = ee.getInt8(Pe);
-           return Be && (Me = Math.max(Me / 127, -1)), Me
- ... (222 more removed lines; see GitHub link above)
+       b: () => pr
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L246-L724` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L9-L10) · [Before (L246-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L246-L724)

```diff
-       constructor() {
-         this.children = []
-       }
-       isValid(ee) {
-         return !0
-       }
-       process(ee, Me, Pe) {
-         let Be = "";
-         if (this.line) {
-           let Pe = this.line;
-           const fe = Me.processor;
-           if (fe) {
-             fe.lineProcessor && (Pe = fe.lineProcessor(Pe, Me.isFragment, Me.processingContext));
-             const Be = Me.processor?.attributeKeywordName ?? "attribute",
-               Ee = Me.isFragment && Me.processor?.varyingFragmentKeywordName ? Me.processor?.varyingFragmentKeywordName : !Me.isFragment && Me.processor?.varyingVertexKeywordName ? Me.processor?.varyingVertexKeywordName : "varying";
-             if (!Me.isFragment && fe.attributeProcessor && this.line.startsWith(Be)) Pe = fe.attributeProcessor(this.line, ee, Me.processingContext);
- ... (463 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L726-L773` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L12-L13) · [Before (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L726-L773)

```diff
-       const fe = new Uint8Array(Me);
-       return Be && fe.set(new Uint8Array(Be)), fe
-     }
-   },
-   42895: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => ge,
-       f: () => Ue,
-       g: () => Fe,
-       j: () => fe
-     });
-     const Be = {};
- 
-     function fe(ee) {
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !Be[ee]) return Be[ee] = !0, `${ee} needs to be imported before as it contains a side-effect required by your code.`
-     }
- ... (32 more removed lines; see GitHub link above)
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L775-L822` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L15-L16) · [Before (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L775-L822)

```diff
-     }
-   },
-   42879: (ee, Me, Pe) => {
-     function Be() {
-       return "undefined" !== typeof window
-     }
- 
-     function fe() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function Ee() {
-       return "undefined" !== typeof document
-     }
- 
-     function Ne(ee) {
- ... (32 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L826-L837` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L21-L23) · [Before (L826-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L826-L837)

```diff
-   43056: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => we,
-       g: () => Ze,
-       i: () => ne,
-       j: () => ae,
-       m: () => be,
-       n: () => Ie,
-       p: () => De,
-       r: () => Ve,
-       u: () => ve,
-       x: () => Se
+   65512: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       postprocessVertexShader: () => Cr
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L839-L867` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L25-L28) · [Before (L839-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L839-L867)

```diff
-     var Be = Pe(43062),
-       fe = Pe(42879),
-       Ee = Pe(39579);
-     class Ne {}
-     Ne.FilesToLoad = {};
-     var Qe = Pe(43070),
-       Fe = Pe(43072),
-       ge = Pe(39574),
-       Ue = Pe(42889),
-       Ke = Pe(42900),
-       ke = Pe(41287),
-       ie = Pe(42909),
-       de = Pe(43080);
-     const me = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
-     class Oe extends Qe.j {
-       constructor(ee, Me) {
- ... (13 more removed lines; see GitHub link above)
+     var pr = tr(42634);
+     const sr = "postprocessVertexShader",
+       Kr = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L869-L1506` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/302.js#L30-L31) · [Before (L869-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/302.js#L869-L1506)

```diff
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (Pe, Be, fe) => 0 !== Be.status || fe >= ee || -1 !== Pe.indexOf("file:") ? -1 : Math.pow(2, fe) * Me
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: ee => ee,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: ee => ee,
-         CleanUrl: ee => ee = ee.replace(/#/gm, "%23")
-       },
-       Se = (ee, Me) => {
-         if ((!ee || 0 !== ee.indexOf("data:")) && Ze.CorsBehavior)
- ... (622 more removed lines; see GitHub link above)
+       name: sr,
+       shader: Kr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   43107: (ee, Me, Pe) => {
+   42830: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6-L26` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L6-L12) · [Before (L6-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L6-L26)

```diff
-       c: () => Ee
-     });
-     var Be = Pe(41287),
-       fe = Pe(39593);
-     class Ee {
-       static Instantiate(ee) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ee]) return this.RegisteredExternalClasses[ee];
-         const Me = (0, fe.e)(ee);
-         if (Me) return Me;
-         Be.d.Warn(ee + " not found, you may have missed an import.");
-         const Pe = ee.split(".");
-         let Ee = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let Be = 0, fe = Pe.length; Be < fe; Be++) Ee = Ee[Pe[Be]];
-         return "function" !== typeof Ee ? null : Ee
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       c: () => yr,
+       g: () => Nr,
+       k: () => kr,
+       n: () => qr,
+       o: () => Sr,
+       s: () => br,
+       v: () => Rr
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L28-L31` → after: `L14-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L14-L44) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L28-L31)

```diff
-     var Be = Pe(42879);
-     class fe {
-       static get Now() {
-         return (0, Be.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+     var pr = tr(41029),
+       sr = tr(42839);
+ 
+     function Kr(rr, Lr, tr, pr) {
+       switch (Lr) {
+         case 5120: {
+           let Lr = rr.getInt8(tr);
+           return pr && (Lr = Math.max(Lr / 127, -1)), Lr
+         }
+         case 5121: {
+           let Lr = rr.getUint8(tr);
+           return pr && (Lr /= 255), Lr
+         }
+         case 5122: {
+           let Lr = rr.getInt16(tr, !0);
+           return pr && (Lr = Math.max(Lr / 32767, -1)), Lr
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L34-L35` → after: `L47-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L47-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L47-L78) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L34-L35)

```diff
-   },
-   42944: (ee, Me, Pe) => {
+ 
+     function Cr(rr, Lr, tr, pr, Kr) {
+       switch (Lr) {
+         case 5120:
+           pr && (Kr = Math.round(127 * Kr)), rr.setInt8(tr, Kr);
+           break;
+         case 5121:
+           pr && (Kr = Math.round(255 * Kr)), rr.setUint8(tr, Kr);
+           break;
+         case 5122:
+           pr && (Kr = Math.round(32767 * Kr)), rr.setInt16(tr, Kr, !0);
+           break;
+         case 5123:
+           pr && (Kr = Math.round(65535 * Kr)), rr.setUint16(tr, Kr, !0);
+           break;
+         case 5131:
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L37-L41` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L80-L94) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L37-L41)

```diff
-       let Me = 1;
-       do {
-         Me *= 2
-       } while (Me < ee);
-       return Me === ee
+       switch (rr) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${rr}'`)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L44-L45` → after: `L97-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L97-L118) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L44-L45)

```diff
-     function fe(ee, Me, Pe) {
-       return ee * (1 - Pe) + Me * Pe
+     function kr(rr, Lr, tr, pr, sr, kr, Sr, Rr) {
+       const Nr = new Array(pr),
+         yr = new Array(pr);
+       if (rr instanceof Array) {
+         let sr = Lr / 4;
+         const Kr = tr / 4;
+         for (let Lr = 0; Lr < kr; Lr += pr) {
+           for (let Lr = 0; Lr < pr; Lr++) Nr[Lr] = yr[Lr] = rr[sr + Lr];
+           Rr(yr, Lr);
+           for (let Lr = 0; Lr < pr; Lr++) Nr[Lr] !== yr[Lr] && (rr[sr + Lr] = yr[Lr]);
+           sr += Kr
+         }
+       } else {
+         const qr = ArrayBuffer.isView(rr) ? new DataView(rr.buffer, rr.byteOffset, rr.byteLength) : new DataView(rr),
+           Br = br(sr);
+         for (let rr = 0; rr < kr; rr += pr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L48-L51` → after: `L121-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L121-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L121-L141) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L48-L51)

```diff
-     function Ee(ee) {
-       const Me = Ne(ee),
-         Pe = Qe(ee);
-       return Me - ee > ee - Pe ? Pe : Me
+     function Sr(rr, Lr, tr, sr, Kr, Cr, Sr, Rr) {
+       const Nr = Lr * br(tr),
+         yr = Sr * Lr;
+       if (5126 !== tr || Kr !== Nr) {
+         const pr = new Float32Array(yr);
+         return kr(rr, sr, Kr, Lr, tr, yr, Cr, ((rr, tr) => {
+           for (let sr = 0; sr < Lr; sr++) pr[tr + sr] = rr[sr]
+         })), pr
+       }
+       if (!(rr instanceof Array || rr instanceof Float32Array) || 0 !== sr || rr.length !== yr) {
+         if (rr instanceof Array) {
+           const Lr = sr / 4;
+           return rr.slice(Lr, Lr + yr)
+         }
+         if (ArrayBuffer.isView(rr)) {
+           const Lr = rr.byteOffset + sr;
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L54-L55` → after: `L144-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L144-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L144-L195) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L54-L55)

```diff
-     function Ne(ee) {
-       return ee--, ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, ee |= ee >> 16, ++ee
+     function Rr(rr, Lr, tr, sr, Kr, Cr, Sr) {
+       const Rr = br(tr),
+         Nr = function(rr) {
+           switch (rr) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L58-L59` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L198-L216) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L58-L59)

```diff
-     function Qe(ee) {
-       return ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, (ee |= ee >> 16) - (ee >> 1)
+     function Nr(rr, Lr, tr, sr, Kr, Cr, Sr, Rr) {
+       const Nr = Lr * br(tr),
+         yr = Sr * Lr;
+       if (Rr.length !== yr) throw new Error("Output length is not valid");
+       if (5126 === tr && Kr === Nr)
+         if (rr instanceof Array) {
+           const Lr = sr / 4;
+           Rr.set(rr, Lr)
+         } else if (ArrayBuffer.isView(rr)) {
+         const Lr = rr.byteOffset + sr;
+         if (0 !== (3 & Lr)) return pr.b.Warn("Float array must be aligned to 4-bytes border"), void Rr.set(new Float32Array(rr.buffer.slice(Lr, Lr + yr * Float32Array.BYTES_PER_ELEMENT)));
+         const tr = new Float32Array(rr.buffer, Lr, yr);
+         Rr.set(tr)
+       } else {
+         const Lr = new Float32Array(rr, sr, yr);
+         Rr.set(Lr)
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L63-L74` → after: `L220-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L220-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L220-L234) · [Before (L63-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L63-L74)

```diff
-       let Pe;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           Pe = Qe(ee);
-           break;
-         case 2:
-           Pe = Ee(ee);
-           break;
-         default:
-           Pe = Ne(ee)
-       }
-       return Math.min(Pe, Me)
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (Array.isArray(rr)) {
+         for (let sr = 0; sr < Lr; sr++)
+           if (rr[tr + sr] - pr > 65535) return !0;
+         return !1
+       }
+       return 4 === rr.BYTES_PER_ELEMENT
+     }
+ 
+     function qr(rr) {
+       const Lr = rr.buffer;
+       if (Lr instanceof ArrayBuffer) return rr;
+       const tr = new ArrayBuffer(rr.byteLength);
+       return new Uint8Array(tr).set(new Uint8Array(Lr, rr.byteOffset, rr.byteLength)), tr
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L84` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L237) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L84)

```diff
-   43104: (ee, Me, Pe) => {
+   42670: (rr, Lr, tr) => {
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L87-L89` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L240-L243) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L87-L89)

```diff
-       c: () => re,
-       f: () => Re,
-       g: () => ue
+       d: () => gr,
+       h: () => cr,
+       e: () => ir,
+       i: () => nr
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L105-L121` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L246-L247) · [Before (L105-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L105-L121)

```diff
-       static get BaseUrl() {
-         return ke.g.BaseUrl
-       }
-       static set BaseUrl(ee) {
-         ke.g.BaseUrl = ee
-       }
-       static get CleanUrl() {
-         return ke.g.CleanUrl
-       }
-       static set CleanUrl(ee) {
-         ke.g.CleanUrl = ee
-       }
-       static IsAbsoluteUrl(ee) {
-         return 0 === ee.indexOf("//") || -1 !== ee.indexOf("://") && (-1 !== ee.indexOf(".") && (-1 !== ee.indexOf("/") && (!(ee.indexOf(":") > ee.indexOf("/")) && (ee.indexOf("://") < ee.indexOf(".") || (0 === ee.indexOf("data:") || 0 === ee.indexOf("blob:"))))))
-       }
-       static set ScriptBaseUrl(ee) {
- ... (1 more removed lines; see GitHub link above)
+       constructor() {
+         this.children = []
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L123-L148` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L249-L250) · [Before (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L123-L148)

```diff
-       static get ScriptBaseUrl() {
-         return ke.g.ScriptBaseUrl
-       }
-       static set CDNBaseUrl(ee) {
-         Be.ScriptBaseUrl = ee, Be.AssetBaseUrl = ee
-       }
-       static set ScriptPreprocessUrl(ee) {
-         ke.g.ScriptPreprocessUrl = ee
-       }
-       static get ScriptPreprocessUrl() {
-         return ke.g.ScriptPreprocessUrl
-       }
-       static get DefaultRetryStrategy() {
-         return ke.g.DefaultRetryStrategy
-       }
-       static set DefaultRetryStrategy(ee) {
- ... (10 more removed lines; see GitHub link above)
+       isValid(rr) {
+         return !0
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L151` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L252-L274) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L150-L151)

```diff
-       static set UseFallbackTexture(ee) {
-         Ke.c.UseFallbackTexture = ee
+       process(rr, Lr, tr) {
+         let pr = "";
+         if (this.line) {
+           let tr = this.line;
+           const sr = Lr.processor;
+           if (sr) {
+             sr.lineProcessor && (tr = sr.lineProcessor(tr, Lr.isFragment, Lr.processingContext));
+             const pr = Lr.processor?.attributeKeywordName ?? "attribute",
+               Kr = Lr.isFragment && Lr.processor?.varyingFragmentKeywordName ? Lr.processor?.varyingFragmentKeywordName : !Lr.isFragment && Lr.processor?.varyingVertexKeywordName ? Lr.processor?.varyingVertexKeywordName : "varying";
+             if (!Lr.isFragment && sr.attributeProcessor && this.line.startsWith(pr)) tr = sr.attributeProcessor(this.line, rr, Lr.processingContext);
+             else if (sr.varyingProcessor && (sr.varyingCheck?.(this.line, Lr.isFragment) || !sr.varyingCheck && this.line.startsWith(Kr))) tr = sr.varyingProcessor(this.line, Lr.isFragment, rr, Lr.processingContext);
+             else if (sr.uniformProcessor && sr.uniformRegexp && sr.uniformRegexp.test(this.line)) Lr.lookForClosingBracketForUniformBuffer || (tr = sr.uniformProcessor(this.line, Lr.isFragment, rr, Lr.processingContext));
+             else if (sr.uniformBufferProcessor && sr.uniformBufferRegexp && sr.uniformBufferRegexp.test(this.line)) Lr.lookForClosingBracketForUniformBuffer || (tr = sr.uniformBufferProcessor(this.line, Lr.isFragment, Lr.processingContext), Lr.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (sr.textureProcessor && sr.textureRegexp && sr.textureRegexp.test(this.line)) tr = sr.textureProcessor(this.line, Lr.isFragment, rr, Lr.processingContext);
+             else if ((sr.uniformProcessor || sr.uniformBufferProcessor) && this.line.startsWith("uniform") && !Lr.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? sr.uniformProcessor && (tr = sr.uniformProcessor(this.line, Lr.isFragment, rr, Lr.processingContext)) : sr.uniformBufferProcessor && (tr = sr.uniformBufferProcessor(this.line, Lr.isFragment,  … [truncated]
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L153-L154` → after: `L276-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L276-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L276-L311) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return de.c.RegisteredExternalClasses
+     }
+     class sr {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(rr) {
+         this._lines.length = 0;
+         for (const Lr of rr) {
+           if (!Lr || "\r" === Lr) continue;
+           if ("#" === Lr[0]) {
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L156-L157` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L313-L320) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(ee) {
-         de.c.RegisteredExternalClasses = ee
+     }
+     class Kr extends pr {
+       process(rr, Lr, tr) {
+         for (let pr = 0; pr < this.children.length; pr++) {
+           const sr = this.children[pr];
+           if (sr.isValid(rr)) return sr.process(rr, Lr, tr)
+         }
+         return ""
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L159-L160` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L322-L325) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return Ke.c.FallbackTexture
+     }
+     class Cr extends pr {
+       isValid(rr) {
+         return this.testExpression.isTrue(rr)
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L162-L163` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L327-L330) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L162-L163)

```diff
-       static set fallbackTexture(ee) {
-         Ke.c.FallbackTexture = ee
+     }
+     class br {
+       isTrue(rr) {
+         return !0
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L165-L167` → after: `L332-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L332-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L332-L375) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L165-L167)

```diff
-       static FetchToRef(ee, Me, Pe, Be, fe, Ee) {
-         const Ne = 4 * ((Math.abs(ee) * Pe % Pe | 0) + (Math.abs(Me) * Be % Be | 0) * Pe);
-         Ee.r = fe[Ne] / 255, Ee.g = fe[Ne + 1] / 255, Ee.b = fe[Ne + 2] / 255, Ee.a = fe[Ne + 3] / 255
+       static postfixToInfix(rr) {
+         const Lr = [];
+         for (const tr of rr)
+           if (void 0 === br._OperatorPriority[tr]) Lr.push(tr);
+           else {
+             const rr = Lr[Lr.length - 1],
+               pr = Lr[Lr.length - 2];
+             Lr.length -= 2, Lr.push(`(${pr}${tr}${rr})`)
+           } return Lr[Lr.length - 1]
+       }
+       static infixToPostfix(rr) {
+         const Lr = br._InfixToPostfixCache.get(rr);
+         if (Lr) return Lr.accessTime = Date.now(), Lr.result;
+         if (!rr.includes("&&") && !rr.includes("||") && !rr.includes(")") && !rr.includes("(")) return [rr];
+         const tr = [];
+         let pr = -1;
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L169-L170` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L377-L379) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L169-L170)

```diff
-       static Mix(ee, Me, Pe) {
-         return 0
+       static ClearCache() {
+         const rr = Array.from(br._InfixToPostfixCache.entries()).sort(((rr, Lr) => rr[1].accessTime - Lr[1].accessTime));
+         for (let Lr = 0; Lr < br.InfixToPostfixCacheCleanupSize; Lr++) br._InfixToPostfixCache.delete(rr[Lr][0])
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L172-L173` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L381-L391) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L172-L173)

```diff
-       static Instantiate(ee) {
-         return de.c.Instantiate(ee)
+     }
+     br.InfixToPostfixCacheLimitSize = 5e4, br.InfixToPostfixCacheCleanupSize = 25e3, br._InfixToPostfixCache = new Map, br._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, br._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class kr extends br {
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = rr, this.not = Lr
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L175-L176` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L393-L395) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L175-L176)

```diff
-       static SetImmediate(ee) {
-         ie.e.SetImmediate(ee)
+       isTrue(rr) {
+         let Lr = void 0 !== rr[this.define];
+         return this.not && (Lr = !Lr), Lr
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L178-L179` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L397-L400) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L178-L179)

```diff
-       static IsExponentOfTwo(ee) {
-         return !0
+     }
+     class Sr extends br {
+       isTrue(rr) {
+         return this.leftOperand.isTrue(rr) || this.rightOperand.isTrue(rr)
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L181-L182` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L402-L405) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L181-L182)

```diff
-       static FloatRound(ee) {
-         return Math.fround(ee)
+     }
+     class Rr extends br {
+       isTrue(rr) {
+         return this.leftOperand.isTrue(rr) && this.rightOperand.isTrue(rr)
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L184-L186` → after: `L407-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L407-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L407-L439) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L184-L186)

```diff
-       static GetFilename(ee) {
-         const Me = ee.lastIndexOf("/");
-         return Me < 0 ? ee : ee.substring(Me + 1)
+     }
+     class Nr extends br {
+       constructor(rr, Lr, tr) {
+         super(), this.define = rr, this.operand = Lr, this.testValue = tr
+       }
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
+       }
+       isTrue(rr) {
+         let Lr = !1;
+         const tr = parseInt(void 0 != rr[this.define] ? rr[this.define] : this.define),
+           pr = parseInt(void 0 != rr[this.testValue] ? rr[this.testValue] : this.testValue);
+         if (isNaN(tr) || isNaN(pr)) return !1;
+         switch (this.operand) {
+           case ">":
+             Lr = tr > pr;
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L188-L191` → after: `L441-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L441-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L441-L485) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L188-L191)

```diff
-       static GetFolderPath(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Pe = ee.lastIndexOf("/");
-         return Pe < 0 ? Me ? ee : "" : ee.substring(0, Pe + 1)
+     }
+     var yr = tr(42666),
+       qr = tr(42664);
+     const Br = /defined\s*?\((.+?)\)/g,
+       ar = /defined\s*?\[(.+?)\]/g,
+       er = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       Zr = /__decl__/,
+       vr = /light\{X\}.(\w*)/g,
+       wr = /\{X\}/g,
+       xr = [],
+       jr = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function gr(rr) {
+       rr.processor && rr.processor.initializeShaders && rr.processor.initializeShaders(rr.processingContext)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L193-L194` → after: `L487-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L487-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L487-L537) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L193-L194)

```diff
-       static ToDegrees(ee) {
-         return 180 * ee / Math.PI
+     }
+ 
+     function fr(rr) {
+       const Lr = /defined\((.+)\)/.exec(rr);
+       if (Lr && Lr.length) return new kr(Lr[1].trim(), "!" === rr[0]);
+       const tr = ["==", "!=", ">=", "<=", "<", ">"];
+       let pr = "",
+         sr = 0;
+       for (pr of tr)
+         if (sr = rr.indexOf(pr), sr > -1) break;
+       if (-1 === sr) return new kr(rr);
+       const Kr = rr.substring(0, sr).trim(),
+         Cr = rr.substring(sr + pr.length).trim();
+       return new Nr(Kr, pr, Cr)
+     }
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L196-L197` → after: `L539-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L539-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L539-L582) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L196-L197)

```diff
-       static ToRadians(ee) {
-         return ee * Math.PI / 180
+     }
+ 
+     function Er(rr, Lr, tr) {
+       for (; rr.canRead;) {
+         rr.lineIndex++;
+         const sr = rr.currentLine;
+         if (sr.indexOf("#") >= 0) {
+           const pr = jr.exec(sr);
+           if (pr && pr.length) {
+             switch (pr[0]) {
+               case "#ifdef": {
+                 const pr = new Kr;
+                 Lr.children.push(pr);
+                 const Cr = ur(sr, 6);
+                 pr.children.push(Cr), Hr(rr, pr, Cr, tr);
+                 break
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L199-L203` → after: `L584-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L584-L598) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L199-L203)

```diff
-       static SmoothAngleChange(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const Be = this.ToRadians(ee),
-           fe = this.ToRadians(Me);
-         return this.ToDegrees(Math.atan2((1 - Pe) * Math.sin(fe) + Pe * Math.sin(Be), (1 - Pe) * Math.cos(fe) + Pe * Math.cos(Be)))
+       return !1
+     }
+ 
+     function Yr(rr, Lr, tr, Kr) {
+       const Cr = new pr,
+         br = new sr;
+       return br.lineIndex = -1, br.lines = rr.split("\n"), Er(br, Cr, Kr), Cr.process(Lr, tr, Kr)
+     }
+ 
+     function Fr(rr, Lr) {
+       const tr = rr.defines,
+         pr = {};
+       for (const sr of tr) {
+         const rr = sr.replace("#define", "").replace(";", "").trim().split(" ");
+         pr[rr[0]] = rr.length > 1 ? rr[1] : ""
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L205-L206` → after: `L600-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L600-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L600-L643) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L205-L206)

```diff
-       static MakeArray(ee, Me) {
-         return !0 === Me || void 0 !== ee && null != ee ? Array.isArray(ee) ? ee : [ee] : null
+       return 0 === rr.processor?.shaderLanguage && (pr.GL_ES = "true"), pr.__VERSION__ = rr.version, pr[rr.platformName] = "true", (0, qr.j)(pr, Lr?.isNDCHalfZRange, Lr?.GKr, Lr?.useExactSrgbConversions), pr
+     }
+ 
+     function ir(rr, Lr, tr) {
+       let pr;
+       for (xr.length = 0; null !== (pr = er.exec(rr));) xr.push(pr);
+       let sr = [rr],
+         Kr = !1;
+       for (const br of xr) {
+         let rr = br[1];
+         if (-1 !== rr.indexOf("__decl__") && (rr = rr.replace(Zr, ""), Lr.supportsUniformBuffers && (rr = rr.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), rr += "Declaration"), !Lr.includesShadersStore[rr]) {
+           const pr = Lr.shadersRepository + "ShadersInclude/" + rr + ".fx";
+           return void nr.loadFile(pr, (pr => {
+             Lr.includesShadersStore[rr] = pr, ir(sr.join(""), Lr, tr)
+           }))
+         } {
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L208-L209` → after: `L645-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L645-L651) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L208-L209)

```diff
-       static GetPointerPrefix(ee) {
-         return (0, Ee.i)() && !window.PointerEvent ? "mouse" : "pointer"
+       xr.length = 0;
+       const Cr = sr.join("");
+       Kr ? ir(Cr.toString(), Lr, tr) : tr(Cr)
+     }
+     const nr = {
+       loadFile: (rr, Lr, tr, pr, sr, Kr) => {
+         throw (0, yr.k)("FileTools")
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L211-L212` → after: `L653-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L653-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L653-L680) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L211-L212)

```diff
-       static SetCorsBehavior(ee, Me) {
-         (0, ke.x)(ee, Me)
+     }
+   },
+   42664: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => sr,
+       f: () => Kr,
+       j: () => br,
+       n: () => Cr,
+       r: () => kr
+     });
+     var pr = tr(42666);
+     const sr = {};
+ 
+     function Kr(rr, Lr) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lr ? Lr + "\n" : "") + rr
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L214-L215` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L682-L724) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(ee, Me) {
-         Me.referrerPolicy = ee
+     }
+ 
+     function kr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         pr = arguments.length > 3 ? arguments[3] : void 0;
+       switch (rr) {
+         case 3: {
+           const rr = new Int8Array(Lr);
+           return pr && rr.set(new Int8Array(pr)), rr
+         }
+         case 0: {
+           const rr = new Uint8Array(Lr);
+           return pr && rr.set(new Uint8Array(pr)), rr
+         }
+         case 4: {
+           const rr = "number" !== typeof Lr ? new Int16Array(Lr) : new Int16Array(tr ? Lr / 2 : Lr);
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L217-L218` → after: `L726-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L726-L773) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return ke.g.PreprocessUrl
+       const sr = new Uint8Array(Lr);
+       return pr && sr.set(new Uint8Array(pr)), sr
+     }
+   },
+   42666: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => Sr,
+       e: () => Rr,
+       h: () => kr,
+       k: () => sr
+     });
+     const pr = {};
+ 
+     function sr(rr) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !pr[rr]) return pr[rr] = !0, `${rr} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L220-L221` → after: `L775-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L775-L822) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L220-L221)

```diff
-       static set PreprocessUrl(ee) {
-         ke.g.PreprocessUrl = ee
+     }
+   },
+   42648: (rr, Lr, tr) => {
+     function pr() {
+       return "undefined" !== typeof window
+     }
+ 
+     function sr() {
+       return "undefined" !== typeof navigator
+     }
+ 
+     function Kr() {
+       return "undefined" !== typeof document
+     }
+ 
+     function Cr(rr) {
+ ... (32 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L223-L224` → after: `L824-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L824-L855) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L223-L224)

```diff
-       static LoadImage(ee, Me, Pe, Be, fe, Ee) {
-         return (0, ke.n)(ee, Me, Pe, Be, fe, Ee)
+     }
+   },
+   42811: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => Fr,
+       g: () => wr,
+       k: () => ur,
+       m: () => Er,
+       q: () => lr,
+       u: () => gr,
+       y: () => cr,
+       B: () => Jr,
+       C: () => fr,
+       F: () => xr
+     });
+     var pr = tr(42813),
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L226-L227` → after: `L857-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L857-L860) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L226-L227)

```diff
-       static LoadFile(ee, Me, Pe, Be, fe, Ee) {
-         return (0, ke.m)(ee, Me, Pe, Be, fe, Ee)
+     }
+     class Zr extends br.k {
+       constructor(rr, Lr) {
+         super(rr, br.i.RequestFileError), this.request = Lr, this.name = "RequestFileError", br.e._setPrototypeOf(this, Zr.prototype)
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L229-L237` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L862-L865) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L229-L237)

```diff
-       static async LoadFileAsync(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((Pe, Be) => {
-           (0, ke.m)(ee, (ee => {
-             Pe(ee)
-           }), void 0, void 0, Me, ((ee, Me) => {
-             Be(Me)
-           }))
-         }))
+     }
+     class vr extends br.k {
+       constructor(rr, Lr) {
+         super(rr, br.i.ReadFileError), this.file = Lr, this.name = "ReadFileError", br.e._setPrototypeOf(this, vr.prototype)
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L239-L243` → after: `L867-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L867-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L867-L914) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L239-L243)

```diff
-       static GetAssetUrl(ee) {
-         if (!ee) return "";
-         if (Be.AssetBaseUrl && ee.startsWith(Be._DefaultAssetsUrl)) {
-           const Me = Be.AssetBaseUrl.endsWith("/") ? Be.AssetBaseUrl.slice(0, -1) : Be.AssetBaseUrl;
-           return ee.replace(Be._DefaultAssetsUrl, Me)
+     }
+     const wr = {
+         DefaultRetryStrategy: class {
+           static ExponentialBackoff() {
+             let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
+               Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
+             return (tr, pr, sr) => 0 !== pr.status || sr >= rr || -1 !== tr.indexOf("file:") ? -1 : Math.pow(2, sr) * Lr
+           }
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: rr => rr,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: rr => rr,
+         CleanUrl: rr => rr = rr.replace(/#/gm, "%23")
+       },
+ ... (32 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L245-L269` → after: `L916-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L916-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L916-L928) · [Before (L245-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L245-L269)

```diff
-         return ee
-       }
-       static GetBabylonScriptURL(ee, Me) {
-         if (!ee) return "";
-         if (ee.startsWith(Be._DefaultCdnUrl))
-           if (Be.ScriptBaseUrl) {
-             const Me = Be.ScriptBaseUrl.endsWith("/") ? Be.ScriptBaseUrl.slice(0, -1) : Be.ScriptBaseUrl;
-             ee = ee.replace(Be._DefaultCdnUrl, Me)
-           } else if (Be._CdnVersion) {
-           const Me = `${Be._DefaultCdnUrl}/v${Be._CdnVersion}`;
-           ee.startsWith(Me) || (ee = ee.replace(Be._DefaultCdnUrl, Me))
-         }
-         return ee = Be.ScriptPreprocessUrl(ee), Me && !Be.IsAbsoluteUrl(ee) && (ee = Be.GetAbsoluteUrl(ee)), ee
-       }
-       static LoadBabylonScript(ee, Me, Pe, fe) {
-         ee = Be.GetBabylonScriptURL(ee), Be.LoadScript(ee, Me, Pe)
- ... (9 more removed lines; see GitHub link above)
+         let yr = !1;
+         if (rr instanceof ArrayBuffer || ArrayBuffer.isView(rr))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let Lr;
+             Lr = rr instanceof ArrayBuffer ? rr : (0, Br.n)(rr), Kr = URL.createObjectURL(new Blob([Lr], {
+               type: br
+             })), yr = !0
+           } else Kr = `data:${br};base64,` + (0, kr.i)(rr);
+         else rr instanceof Blob ? (Kr = URL.createObjectURL(rr), yr = !0) : (Kr = wr.CleanUrl(rr), Kr = wr.PreprocessUrl(Kr));
+         const qr = Lr => {
+           if (tr) {
+             const pr = Kr || rr.toString();
+             tr(`Error while trying to load image: ${0===pr.indexOf("http")||pr.length<=128?pr:pr.slice(0,128)+"..."}`, Lr)
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L271-L278` → after: `L930-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L930-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L930-L941) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L271-L278)

```diff
-           Be.LoadFile(ee, (ee => {
-             try {
-               Function(ee).apply(null), Me && Me()
-             } catch (Be) {
-               Pe && Pe("LoadScript Error", Be)
-             }
-           }), void 0, void 0, !1, ((ee, Me) => {
-             Pe && Pe("LoadScript Error", Me)
+         };
+         if (Nr?._features.forceBitmapOverHTMLImageElement) return lr(Kr, (pr => {
+           Nr.createImageBitmap(new Blob([pr], {
+             type: br
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...Rr
+           }).then((rr => {
+             Lr(rr), yr && URL.revokeObjectURL(Kr)
+           })).catch((Lr => {
+             tr && tr("Error while trying to load image: " + rr, Lr)
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L281-L288` → after: `L951-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L951-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L951-L961) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L281-L288)

```diff
-       }
-       static _LoadScriptWeb(ee, Me, Pe, Be) {
-         let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
-           try {
-             importScripts(ee), Me && Me()
-           } catch (Fe) {
-             Pe?.(`Unable to load script '${ee}' in worker`, Fe)
+         xr(Kr, ar);
+         const er = [],
+           Zr = () => {
+             for (const rr of er) rr.target.removeEventListener(rr.name, rr.handler);
+             er.length = 0
+           };
+         er.push({
+           target: ar,
+           name: "load",
+           handler: () => {
+             Zr(), Lr(ar), yr && ar.src && URL.revokeObjectURL(ar.src)
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L290-L310` → after: `L963-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L963-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L963-L1020) · [Before (L290-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L290-L310)

```diff
-           return
-         }
-         if (!(0, Ee.i)()) return void Pe?.(`Cannot load script '${ee}' outside of a window or a worker`);
-         const Ne = document.getElementsByTagName("head")[0],
-           Qe = document.createElement("script");
-         fe ? (Qe.setAttribute("type", "module"), Qe.innerText = ee) : (Qe.setAttribute("type", "text/javascript"), Qe.setAttribute("src", ee)), Be && (Qe.id = Be), Qe.onload = () => {
-           Me && Me()
-         }, Qe.onerror = Me => {
-           Pe && Pe(`Unable to load script '${ee}'`, Me)
-         }, Ne.appendChild(Qe)
-       }
-       static async LoadScriptAsync(ee, Me) {
-         return await new Promise(((Pe, Be) => {
-           this.LoadScript(ee, (() => {
-             Pe()
-           }), ((ee, Me) => {
- ... (5 more removed lines; see GitHub link above)
+         }), er.push({
+           target: ar,
+           name: "error",
+           handler: rr => {
+             Zr(), qr(rr), yr && ar.src && URL.revokeObjectURL(ar.src)
+           }
+         }), er.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: rr => {
+             if (rr.blockedURI !== ar.src || "jN" === rr.disposition) return;
+             Zr();
+             const Lr = new Error(`CSP violation of policy ${rr.effectiveDirective} ${rr.blockedURI}. Current policy is ${rr.originalPolicy}`);
+             Sr.c.UseFallbackTexture = !1, qr(Lr), yr && ar.src && URL.revokeObjectURL(ar.src), ar.src = ""
+           }
+         }), (() => {
+ ... (42 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L313` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1023) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L313)

```diff
-             onCompleteObservable: new fe.d,
+             onCompleteObservable: new Kr.c,
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L316-L318` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1026-L1028) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L316-L318)

```diff
-         return Be.onloadend = () => {
-           Ee.onCompleteObservable.notifyObservers(Ee)
-         }, Be.onload = ee => {
+         return Cr.onloadend = () => br.onCompleteObservable.notifyObservers(br), sr && (Cr.onerror = () => {
+           sr(new vr(`Unable to read ${rr.name}`, rr))
+         }), Cr.onload = rr => {
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L320-L347` → after: `L1030-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1030-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1030-L1041) · [Before (L320-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L320-L347)

```diff
-         }, Be.onprogress = Pe, Be.readAsDataURL(ee), Ee
-       }
-       static ReadFile(ee, Me, Pe, Be, fe) {
-         return (0, ke.p)(ee, Me, Pe, Be, fe)
-       }
-       static FileAsURL(ee) {
-         const Me = new Blob([ee]);
-         return window.URL.createObjectURL(Me)
-       }
-       static Format(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         return ee.toFixed(Me)
-       }
-       static DeepCopy(ee, Me, Pe, Be) {
-         Qe.c.DeepCopy(ee, Me, Pe, Be)
-       }
- ... (12 more removed lines; see GitHub link above)
+         }, tr && (Cr.onprogress = tr), pr ? Cr.readAsArrayBuffer(rr) : Cr.readAsText(rr), br
+       },
+       lr = (rr, Lr, tr, pr, sr, kr, Sr) => {
+         if (rr.name) return cr(rr, Lr, tr, sr, kr ? rr => {
+           kr(void 0, rr)
+         } : void 0);
+         const Rr = rr;
+         if (-1 !== Rr.indexOf("file:")) {
+           let rr = decodeURIComponent(Rr.substring(5).toLowerCase());
+           0 === rr.indexOf("./") && (rr = rr.substring(2));
+           const pr = Cr.FilesToLoad[rr];
+           if (pr) return cr(pr, Lr, tr, sr, kr ? rr => kr(void 0, new er(rr.message, rr.file)) : void 0)
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L349-L353` → after: `L1043-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1043-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1043-L1051) · [Before (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L349-L353)

```diff
-       }
-       static UnregisterTopRootEvents(ee, Me) {
-         for (let Be = 0; Be < Me.length; Be++) {
-           const fe = Me[Be];
-           ee.removeEventListener(fe.name, fe.handler);
+         const {
+           match: Nr,
+           type: Br
+         } = Yr(Rr);
+         if (Nr) {
+           const rr = {
+             onCompleteObservable: new Kr.c,
+             abort: () => () => {}
+           };
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L355-L356` → after: `L1053-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1053-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1053-L1060) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L355-L356)

```diff
-             ee.parent && ee.parent.removeEventListener(fe.name, fe.handler)
-           } catch (Pe) {}
+             const rr = sr ? Fr(Rr) : ir(Rr);
+             Lr(rr, void 0, Br)
+           } catch (br) {
+             kr ? kr(void 0, br) : yr.b.Error(br.message || "Failed to parse the Data URL")
+           }
+           return qr.c.SetImmediate((() => {
+             rr.onCompleteObservable.notifyObservers(rr)
+           })), rr
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L359-L387` → after: `L1339-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1339-L1345) · [Before (L359-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L359-L387)

```diff
-       static async DumpFramebuffer(ee, Me, Pe, Be) {
-         throw (0, ge.j)("DumpTools")
-       }
-       static DumpData(ee, Me, Pe, Be) {
-         throw (0, ge.j)("DumpTools")
-       }
-       static async DumpDataAsync(ee, Me, Pe) {
-         throw (0, ge.j)("DumpTools")
-       }
-       static _IsOffScreenCanvas(ee) {
-         return void 0 !== ee.convertToBlob
-       }
-       static ToBlob(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           fe = arguments.length > 3 ? arguments[3] : void 0;
-         Be._IsOffScreenCanvas(ee) || ee.toBlob || (ee.toBlob = function(ee, Me, Pe) {
- ... (13 more removed lines; see GitHub link above)
+     }
+ 
+     function Kr(rr, Lr, tr) {
+       try {
+         if (rr()) return Lr(), !0
+       } catch (pr) {
+         return tr?.(pr), !0
```

#### 51. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L389-L423` → after: `L1347-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1347-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1347-L1391) · [Before (L389-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L389-L423)

```diff
-       static DownloadBlob(ee, Me) {
-         if ("download" in document.createElement("a")) {
-           if (!Me) {
-             const ee = new Date;
-             Me = "screenshot_" + ((ee.getFullYear() + "-" + (ee.getMonth() + 1)).slice(2) + "-" + ee.getDate() + "_" + ee.getHours() + "-" + ("0" + ee.getMinutes()).slice(-2)) + ".png"
-           }
-           Be.Download(ee, Me)
-         } else if (ee && "undefined" !== typeof URL) {
-           const Me = URL.createObjectURL(ee),
-             Pe = window.open("");
-           if (!Pe) return;
-           const Be = Pe.document.createElement("img");
-           Be.onload = function() {
-             URL.revokeObjectURL(Me)
-           }, Be.src = Me, Pe.document.body.appendChild(Be)
-         }
- ... (19 more removed lines; see GitHub link above)
+       return !1
+     }
+     const Cr = function(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         Cr = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Kr(rr, Lr, tr)) return null;
+       const br = setInterval((() => {
+         Kr(rr, Lr, tr) ? clearInterval(br) : (sr -= pr, sr < 0 && (clearInterval(br), tr?.(new Error("Operation timed out after maximum retries. " + (Cr || "")), !0)))
+       }), pr);
+       return () => clearInterval(br)
+     }
+   },
+   42813: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr
+ ... (29 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L425-L459` → after: `L1393-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1393-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1393-L1402) · [Before (L425-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L425-L459)

```diff
-         } else this.ToBlob(ee, (function(ee) {
-           ee && Be.DownloadBlob(ee, fe), Me && Me("")
-         }), Pe, Ee)
-       }
-       static Download(ee, Me) {
-         if ("undefined" === typeof URL) return;
-         const Pe = window.URL.createObjectURL(ee),
-           Be = document.createElement("a");
-         document.body.appendChild(Be), Be.style.display = "none", Be.href = Pe, Be.download = Me, Be.addEventListener("click", (() => {
-           Be.parentElement && Be.parentElement.removeChild(Be)
-         })), Be.click(), window.URL.revokeObjectURL(Pe)
-       }
-       static BackCompatCameraNoPreventDefault(ee) {
-         return "boolean" === typeof ee[0] ? ee[0] : "boolean" === typeof ee[1] && ee[1]
-       }
-       static CreateScreenshot(ee, Me, Pe, Be) {
- ... (19 more removed lines; see GitHub link above)
+         };
+         for (const sr of pr.CustomRequestModifiers) {
+           if (pr._ShouldSkipRequestModifications(rr)) break;
+           const Lr = sr(tr, rr);
+           "string" === typeof Lr && (rr = Lr)
+         }
+         return {
+           url: rr,
+           headers: Lr
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L461-L462` → after: `L1404-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1404-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1404-L1440) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L461-L462)

```diff
-       static get errorsCount() {
-         return Ne.d.errorsCount
+       static async FetchAsync(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const tr = Lr.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: sr,
+             headers: Kr
+           } = pr._CollectCustomizations(pr._CleanUrl(rr), Lr.headers ?? {});
+           return await fetch(sr, {
+             method: tr,
+             headers: Kr,
+             body: Lr.body ?? void 0
+           })
+         }
+         return await new Promise(((sr, Kr) => {
+           const Cr = new pr;
+ ... (21 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L464-L465` → after: `L1442-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1442-L1443) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L464-L465)

```diff
-       static Log(ee) {
-         Ne.d.Log(ee)
+       get requestURL() {
+         return this._requestURL
```

#### 55. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L467-L468` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1445-L1446) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L467-L468)

```diff
-       static Warn(ee) {
-         Ne.d.Warn(ee)
+       get onprogress() {
+         return this._xhr.onprogress
```

#### 56. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L470-L471` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1448-L1449) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L470-L471)

```diff
-       static Error(ee) {
-         Ne.d.Error(ee)
+       set onprogress(rr) {
+         this._xhr.onprogress = rr
```

#### 57. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L473-L474` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1451-L1452) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L473-L474)

```diff
-       static get LogCache() {
-         return Ne.d.LogCache
+       get readyState() {
+         return this._xhr.readyState
```

#### 58. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L476-L477` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1454-L1455) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L476-L477)

```diff
-       static ClearLogCache() {
-         Ne.d.ClearLogCache()
+       get status() {
+         return this._xhr.status
```

#### 59. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L479-L480` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1457-L1458) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L479-L480)

```diff
-       static set LogLevels(ee) {
-         Ne.d.LogLevels = ee
+       get statusText() {
+         return this._xhr.statusText
```

#### 60. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L482-L483` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1460-L1461) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L482-L483)

```diff
-       static set PerformanceLogLevel(ee) {
-         (ee & Be.PerformanceUserMarkLogLevel) !== Be.PerformanceUserMarkLogLevel ? (ee & Be.PerformanceConsoleLogLevel) !== Be.PerformanceConsoleLogLevel ? (Be.StartPerformanceCounter = Be._StartPerformanceCounterDisabled, Be.EndPerformanceCounter = Be._EndPerformanceCounterDisab … [truncated]
+       get response() {
+         return this._xhr.response
```

#### 61. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L485-L493` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1463-L1464) · [Before (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L485-L493)

```diff
-       static _StartPerformanceCounterDisabled(ee, Me) {}
-       static _EndPerformanceCounterDisabled(ee, Me) {}
-       static _StartUserMark(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!Be._Performance) {
-           if (!(0, Ee.i)()) return;
-           Be._Performance = window.performance
-         }
-         Me && Be._Performance.mark && Be._Performance.mark(ee + "-Begin")
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 62. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L495-L496` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1466-L1467) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L495-L496)

```diff
-       static _EndUserMark(ee) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Be._Performance.mark && (Be._Performance.mark(ee + "-End"), Be._Performance.measure(ee, ee + "-Begin", ee + "-End"))
+       get responseText() {
+         return this._xhr.responseText
```

#### 63. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L498-L500` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1469-L1470) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L498-L500)

```diff
-       static _StartPerformanceConsole(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Me && (Be._StartUserMark(ee, Me), console.time && console.time(ee))
+       get responseType() {
+         return this._xhr.responseType
```

#### 64. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L502-L504` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1472-L1473) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L502-L504)

```diff
-       static _EndPerformanceConsole(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Me && (Be._EndUserMark(ee, Me), console.timeEnd(ee))
+       set responseType(rr) {
+         this._xhr.responseType = rr
```

#### 65. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L506-L512` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1475-L1476) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L506-L512)

```diff
-       static _StartMarkNative(ee) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (Be._NativePerformanceCounterHandles.has(ee)) Be.Warn(`Performance counter with name ${ee} is already started.`);
-           else {
-             const Me = _native.startPerformanceCounter(ee);
-             Be._NativePerformanceCounterHandles.set(ee, Me)
-           }
+       get timeout() {
+         return this._xhr.timeout
```

#### 66. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L514-L518` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1478-L1479) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L514-L518)

```diff
-       static _EndMarkNative(ee) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const Me = Be._NativePerformanceCounterHandles.get(ee);
-           Me ? (_native.endPerformanceCounter(Me), Be._NativePerformanceCounterHandles.delete(ee)) : Be.Warn(`Performance counter with name ${ee} was not started.`)
-         }
+       set timeout(rr) {
+         this._xhr.timeout = rr
```

#### 67. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L520-L521` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1481-L1482) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L520-L521)

```diff
-       static get Now() {
-         return Fe.d.Now
+       addEventListener(rr, Lr, tr) {
+         this._xhr.addEventListener(rr, Lr, tr)
```

#### 68. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L523-L533` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1484-L1485) · [Before (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L523-L533)

```diff
-       static GetClassName(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Pe = null;
-         if (!Me && ee.getClassName) Pe = ee.getClassName();
-         else {
-           if (ee instanceof Object) {
-             Pe = (Me ? ee : Object.getPrototypeOf(ee)).constructor.__bjsclassName__
-           }
-           Pe || (Pe = typeof ee)
-         }
-         return Pe
+       removeEventListener(rr, Lr, tr) {
+         this._xhr.removeEventListener(rr, Lr, tr)
```

#### 69. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L535-L552` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1487-L1488) · [Before (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L535-L552)

```diff
-       static First(ee, Me) {
-         for (const Pe of ee)
-           if (Me(Pe)) return Pe;
-         return null
-       }
-       static getFullClassName(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Pe = null,
-           Be = null;
-         if (!Me && ee.getClassName) Pe = ee.getClassName();
-         else {
-           if (ee instanceof Object) {
-             const fe = Me ? ee : Object.getPrototypeOf(ee);
-             Pe = fe.constructor.__bjsclassName__, Be = fe.constructor.__bjsmoduleName__
-           }
-           Pe || (Pe = typeof ee)
- ... (2 more removed lines; see GitHub link above)
+       abort() {
+         this._xhr.abort()
```

#### 70. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L554-L559` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1490-L1491) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L554-L559)

```diff
-       static async DelayAsync(ee) {
-         await new Promise((Me => {
-           setTimeout((() => {
-             Me()
-           }), ee)
-         }))
+       send(rr) {
+         this._xhr.send(rr)
```

#### 71. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L561-L562` → after: `L1493-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1493-L1499) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, Ee.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       open(rr, Lr, tr) {
+         const {
+           url: sr,
+           headers: Kr
+         } = pr._CollectCustomizations(Lr, tr);
+         this._requestURL = pr._CleanUrl(sr), this._xhr.open(rr, this._requestURL, !0);
+         for (const pr in Kr) this._xhr.setRequestHeader(pr, Kr[pr])
```

#### 72. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L564-L568` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1501-L1502) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L564-L568)

```diff
-     }
- 
-     function ue(ee, Me) {
-       return Pe => {
-         Pe.__bjsclassName__ = ee, Pe.__bjsmoduleName__ = null != Me ? Me : null
+       setRequestHeader(rr, Lr) {
+         this._xhr.setRequestHeader(rr, Lr)
```

#### 73. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L570-L606` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1504-L1505) · [Before (L570-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L570-L606)

```diff
-     }
-     Be = Re, Re.AssetBaseUrl = "", Re.UseCustomRequestHeaders = !1, Re.CustomRequestHeaders = Ue.b.CustomRequestHeaders, Re.GetDOMTextContent = Ee.c, Re._DefaultCdnUrl = "https://cdn.babylonjs.com", Re._CdnVersion = "9.28.0", Re._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const Me = document.createElement("a");
-       return Me.href = ee, Me.href
-     } : "function" === typeof URL && "object" === typeof location ? ee => new URL(ee, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, Re.NoneLogLevel = Ne.d.NoneLogLevel, Re.MessageLogLevel = Ne.d.MessageLogLevel, Re.WarningLogLevel = Ne.d.WarningLogLevel, Re.ErrorLogLevel = Ne.d.ErrorLogLevel, Re.AllLogLevel = Ne.d.AllLogLevel, Re.IsWindowObjectExist = Ee.i, Re.PerformanceNoneLogLevel = 0, Re.Performanc … [truncated]
-     class Ze {
-       constructor(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = ee, this.index = Be - 1, this._done = !1, this._fn = Me, this._successCallback = Pe
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
- ... (21 more removed lines; see GitHub link above)
+       getResponseHeader(rr) {
+         return this._xhr.getResponseHeader(rr)
```

#### 74. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L609-L613` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/303.js#L1508) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/303.js#L609-L613)

```diff
-     let Se = !1;
- 
-     function re() {
-       Se || (Se = !0, Re.Mix = Oe.l, Re.IsExponentOfTwo = Oe.h, Ke.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
-     }
+     pr.CustomRequestHeaders = {}, pr.CustomRequestModifiers = new Array, pr.SkipRequestModificationForBabylonCDN = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   43442: (ee, Me, Pe) => {
+   42875: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L6)

```diff
-       e: () => Be
+       d: () => Kr
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L8-L22) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L8)

```diff
-     let Be = !1
+     var pr = tr(41029),
+       sr = tr(39332);
+     class Kr {
+       static Instantiate(rr) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[rr]) return this.RegisteredExternalClasses[rr];
+         const Lr = (0, sr.d)(rr);
+         if (Lr) return Lr;
+         pr.b.Warn(rr + " not found, you may have missed an import.");
+         const tr = rr.split(".");
+         let Kr = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let pr = 0, sr = tr.length; pr < sr; pr++) Kr = Kr[tr[pr]];
+         return "function" !== typeof Kr ? null : Kr
+       }
+     }
+     Kr.RegisteredExternalClasses = {}
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L10` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L24) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L10)

```diff
-   43001: (ee, Me, Pe) => {
+   42683: (rr, Lr, tr) => {
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L14-L20` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L28) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L14-L20)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(39579),
-       Ne = Pe(39549),
-       Qe = Pe(39574),
-       Fe = Pe(40391),
-       ge = Pe(43028);
+     var pr = tr(42648);
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L22-L23` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L30-L31) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L22-L23)

```diff
-       get wrapU() {
-         return this._wrapU
+       static get Now() {
+         return (0, pr.n)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L25-L26` → after: `L33-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L33-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L33-L106) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L25-L26)

```diff
-       set wrapU(ee) {
-         this._wrapU = ee
+     }
+   },
+   42704: (rr, Lr, tr) => {
+     function pr(rr) {
+       let Lr = 1;
+       do {
+         Lr *= 2
+       } while (Lr < rr);
+       return Lr === rr
+     }
+ 
+     function sr(rr, Lr, tr) {
+       return rr * (1 - tr) + Lr * tr
+     }
+ 
+     function Kr(rr) {
+ ... (58 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L28-L29` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L108-L109) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L28-L29)

```diff
-       get wrapV() {
-         return this._wrapV
+       static set BaseUrl(rr) {
+         yr.g.BaseUrl = rr
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L31-L32` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L111-L112) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L31-L32)

```diff
-       set wrapV(ee) {
-         this._wrapV = ee
+       static get CleanUrl() {
+         return yr.g.CleanUrl
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L34-L35` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L114-L115) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L34-L35)

```diff
-       get coordinatesMode() {
-         return 0
+       static set CleanUrl(rr) {
+         yr.g.CleanUrl = rr
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L37-L38` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L117-L118) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+       static IsAbsoluteUrl(rr) {
+         return 0 === rr.indexOf("//") || -1 !== rr.indexOf("://") && (-1 !== rr.indexOf(".") && (-1 !== rr.indexOf("/") && (!(rr.indexOf(":") > rr.indexOf("/")) && (rr.indexOf("://") < rr.indexOf(".") || (0 === rr.indexOf("data:") || 0 === rr.indexOf("blob:"))))))
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L40-L41` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L120-L121) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L40-L41)

```diff
-       set isCube(ee) {
-         this._texture && (this._texture.isCube = ee)
+       static set ScriptBaseUrl(rr) {
+         yr.g.ScriptBaseUrl = rr
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L43-L44` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L123-L124) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+       static get ScriptBaseUrl() {
+         return yr.g.ScriptBaseUrl
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L46-L47` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L126-L127) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L46-L47)

```diff
-       set is3D(ee) {
-         this._texture && (this._texture.is3D = ee)
+       static set CDNBaseUrl(rr) {
+         pr.ScriptBaseUrl = rr, pr.AssetBaseUrl = rr
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L49-L50` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L129-L130) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+       static set ScriptPreprocessUrl(rr) {
+         yr.g.ScriptPreprocessUrl = rr
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L52-L53` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L132-L133) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L52-L53)

```diff
-       set is2DArray(ee) {
-         this._texture && (this._texture.is2DArray = ee)
+       static get ScriptPreprocessUrl() {
+         return yr.g.ScriptPreprocessUrl
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L55-L56` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L135-L136) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+       static get DefaultRetryStrategy() {
+         return yr.g.DefaultRetryStrategy
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L58-L59` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L138-L139) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(ee) {
-         return void 0 !== ee?.shareDepth
+       static set DefaultRetryStrategy(rr) {
+         yr.g.DefaultRetryStrategy = rr
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L61-L62` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L141-L142) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L61-L62)

```diff
-       constructor(ee) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = ge.b.Zero(), this._cachedBaseSize = ge.b.Zero(), this._initialSamplingMode = 2, this._texture = Ue. … [truncated]
+       static get CorsBehavior() {
+         return yr.g.CorsBehavior
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L64-L65` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L144-L145) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       static set CorsBehavior(rr) {
+         yr.g.CorsBehavior = rr
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L67-L69` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L147-L148) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       static get UseFallbackTexture() {
+         return Nr.c.UseFallbackTexture
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L71-L76` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L150-L151) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L71-L76)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
-         }
-         return this._cachedSize
+       static set UseFallbackTexture(rr) {
+         Nr.c.UseFallbackTexture = rr
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L78-L79` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L153-L154) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       static get RegisteredExternalClasses() {
+         return Br.d.RegisteredExternalClasses
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L81-L82` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L156-L157) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       static set RegisteredExternalClasses(rr) {
+         Br.d.RegisteredExternalClasses = rr
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L84-L86` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L159-L160) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L84-L86)

```diff
-       updateSamplingMode(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(ee, this._texture, this._texture.generateMipMaps && Me)
+       static get fallbackTexture() {
+         return Nr.c.FallbackTexture
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L88-L89` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L162-L163) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       static set fallbackTexture(rr) {
+         Nr.c.FallbackTexture = rr
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L91-L92` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L165-L167) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+       static FetchToRef(rr, Lr, tr, pr, sr, Kr) {
+         const Cr = 4 * ((Math.abs(rr) * tr % tr | 0) + (Math.abs(Lr) * pr % pr | 0) * tr);
+         Kr.r = sr[Cr] / 255, Kr.g = sr[Cr + 1] / 255, Kr.b = sr[Cr + 2] / 255, Kr.a = sr[Cr + 3] / 255
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L94-L286` → after: `L169-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L169-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L169-L269) · [Before (L94-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L94-L286)

```diff
-     }
-     var Ke, ke = Pe(43032),
-       ie = Pe(42895);
-     let de = (() => {
-       var ee;
-       let Me, Pe, ge, Ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge = Ue,
-         Ve = [],
-         ye = [],
-         Le = [],
-         Ce = [],
-         We = [],
-         Ye = [],
-         Te = [],
-         xe = [],
-         He = [],
-         qe = [],
- ... (177 more removed lines; see GitHub link above)
+       static Mix(rr, Lr, tr) {
+         return 0
+       }
+       static Instantiate(rr) {
+         return Br.d.Instantiate(rr)
+       }
+       static SetImmediate(rr) {
+         qr.c.SetImmediate(rr)
+       }
+       static IsExponentOfTwo(rr) {
+         return !0
+       }
+       static FloatRound(rr) {
+         return Math.fround(rr)
+       }
+       static GetFilename(rr) {
+ ... (85 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L288-L302` → after: `L271-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L271-L279) · [Before (L288-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L288-L302)

```diff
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
-           const ee = this.oW();
-           ee && ee.markAllMaterialsAsDirty(1)
+           pr.LoadFile(rr, (rr => {
+             try {
+               Function(rr).apply(null), Lr && Lr()
+             } catch (pr) {
+               tr && tr("LoadScript Error", pr)
+             }
+           }), void 0, void 0, !1, ((rr, Lr) => {
+             tr && tr("LoadScript Error", Lr)
+           }))
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L304-L320` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L281-L284) · [Before (L304-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L304-L320)

```diff
-         readPixels() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-             Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-             Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-             Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
-             Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
-           if (!this._texture) return null;
-           const ge = this._getEngine();
-           if (!ge) return null;
-           const Ue = this.getSize();
-           let Ke = Ue.width,
-             ke = Ue.height;
- ... (1 more removed lines; see GitHub link above)
+       }
+       static _LoadScriptWeb(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L322` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L286) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L322)

```diff
-             return this._texture.isCube || this._texture.is2DArray ? ge._readTexturePixels(this._texture, Qe, Fe, ee, Me, Pe, Be, fe, Ee, Ne) : ge._readTexturePixels(this._texture, Qe, Fe, -1, Me, Pe, Be, fe, Ee, Ne)
+             importScripts(rr), Lr && Lr()
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L324` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L288) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L324)

```diff
-             return null
+             tr?.(`Unable to load script '${rr}' in worker`, kr)
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L326-L339` → after: `L290-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L290-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L290-L344) · [Before (L326-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L326-L339)

```diff
-         }
-         _readPixelsSync() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           if (!this._texture) return null;
-           const Ee = this.getSize();
-           let Ne = Ee.width,
-             Qe = Ee.height;
-           const Fe = this._getEngine();
-           if (!Fe) return null;
-           0 != Me && (Ne /= Math.pow(2, Me), Qe /= Math.pow(2, Me), Ne = Math.round(Ne), Qe = Math.round(Qe));
+           return
+         }
+         if (!(0, Kr.n)()) return void tr?.(`Cannot load script '${rr}' outside of a window or a worker`);
+         const Cr = document.getElementsByTagName("head")[0],
+           br = document.createElement("script");
+         sr ? (br.setAttribute("type", "module"), br.innerText = rr) : (br.setAttribute("type", "text/javascript"), br.setAttribute("src", rr)), pr && (br.id = pr), br.onload = () => {
+           Lr && Lr()
+         }, br.onerror = Lr => {
+           tr && tr(`Unable to load script '${rr}'`, Lr)
+         }, Cr.appendChild(br)
+       }
+       static async LoadScriptAsync(rr, Lr) {
+         return await new Promise(((tr, pr) => {
+           this.LoadScript(rr, (() => {
+             tr()
+           }), ((rr, Lr) => {
+ ... (39 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L341-L722` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L346-L347) · [Before (L341-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L341-L722)

```diff
-             return this._texture.isCube ? Fe._readTexturePixelsSync(this._texture, Ne, Qe, ee, Me, Pe, Be, fe) : Fe._readTexturePixelsSync(this._texture, Ne, Qe, -1, Me, Pe, Be, fe)
-           } catch (ge) {
-             return null
-           }
-         }
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
-         }
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
-         }
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
-         }
-         dispose() {
-           if (this._scene) {
- ... (366 more removed lines; see GitHub link above)
+             window.parent && window.parent.addEventListener(sr.name, sr.handler, !1)
+           } catch (tr) {}
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L724-L941` → after: `L349-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L349-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L349-L393) · [Before (L724-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L724-L941)

```diff
-         ee = Pe
-       }
-       const Ee = document.createElement("canvas");
-       Ee.width = Be, Ee.height = fe;
-       const Ne = Ee.getContext("2d");
-       if (!Ne) return null;
-       const Qe = Ne.createImageData(Be, fe);
-       if (Qe.data.set(ee), Ne.putImageData(Qe, 0, 0), Pe) {
-         const ee = document.createElement("canvas");
-         ee.width = Be, ee.height = fe;
-         const Me = ee.getContext("2d");
-         return Me ? (Me.translate(0, fe), Me.scale(1, -1), Me.drawImage(Ee, 0, 0), ee.toDataURL("image/png")) : null
-       }
-       return Ee.toDataURL("image/png")
-     }
- 
- ... (202 more removed lines; see GitHub link above)
+       }
+       static UnregisterTopRootEvents(rr, Lr) {
+         for (let pr = 0; pr < Lr.length; pr++) {
+           const sr = Lr[pr];
+           rr.removeEventListener(sr.name, sr.handler);
+           try {
+             rr.parent && rr.parent.removeEventListener(sr.name, sr.handler)
+           } catch (tr) {}
+         }
+       }
+       static async DumpFramebuffer(rr, Lr, tr, pr) {
+         throw (0, Sr.k)("DumpTools")
+       }
+       static DumpData(rr, Lr, tr, pr) {
+         throw (0, Sr.k)("DumpTools")
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L943-L988` → after: `L395-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L395-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L395-L419) · [Before (L943-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L943-L988)

```diff
-           static Parse(Me, Pe, Be) {
-             if (Me.customType) {
-               const ee = Ke.c.Instantiate(Me.customType).Parse(Me, Pe, Be);
-               return Me.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Me.samplingMode && ee.updateSamplingMode(Me.samplingMode), ee
-             }
-             if (Me.isCube && !Me.isRenderTarget) return ee._CubeTextureParser(Me, Pe, Be);
-             const fe = void 0 !== Me.internalTextureUniqueId;
-             if (!Me.name && !Me.isRenderTarget && !fe) return null;
-             let Ee;
-             if (fe) {
-               const ee = Pe.xd().getLoadedTexturesCache();
-               for (const Pe of ee)
-                 if (Pe.uniqueId === Me.internalTextureUniqueId) {
-                   Ee = Pe;
-                   break
-                 }
- ... (30 more removed lines; see GitHub link above)
+           pr.Download(rr, Lr)
+         } else if (rr && "undefined" !== typeof URL) {
+           const Lr = URL.createObjectURL(rr),
+             tr = window.open("");
+           if (!tr) return;
+           const pr = tr.document.createElement("img");
+           pr.onload = function() {
+             URL.revokeObjectURL(Lr)
+           }, pr.src = Lr, tr.document.body.appendChild(pr)
+         }
+       }
+       static EncodeScreenshotCanvasData(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           sr = arguments.length > 3 ? arguments[3] : void 0,
+           Kr = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof sr && Lr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L990-L1032` → after: `L421-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L421-L423) · [Before (L990-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L990-L1032)

```diff
-               if (Me.isVideo) {
-                 const Ee = ee._CreateVideoTexture(Be + (Me.url || Me.name), Be + (Me.src || Me.url), Pe, fe, Me.invertY, Me.samplingMode, Me.settings || {});
-                 return Ne(Ee), Ee
-               } {
-                 let Qe;
-                 if ("string" === typeof Me.base64String && Me.base64String && !Ee) {
-                   const Be = {
-                       buffer: Me.base64String,
-                       noMipmap: !fe,
-                       invertY: Me.invertY,
-                       samplingMode: Me.samplingMode,
-                       useSRGBBuffer: Me._useSRGBBuffer ?? !1,
-                       creationFlags: Me._creationFlags ?? 0,
-                       onLoad: () => {
-                         Ne(Qe)
-                       }
- ... (27 more removed lines; see GitHub link above)
+             }));
+             const sr = rr.toDataURL(tr, Kr);
+             Lr(sr)
```

#### 38. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1034-L1240` → after: `L425-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L425-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L425-L444) · [Before (L1034-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1034-L1240)

```diff
-           static LoadFromDataString(Me, Pe, Be) {
-             let fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Ee = arguments.length > 4 ? arguments[4] : void 0,
-               Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-               Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.TRILINEAR_SAMPLINGMODE,
-               Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-               Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
-               Ke = arguments.length > 10 ? arguments[10] : void 0,
-               ke = arguments.length > 11 ? arguments[11] : void 0;
-             return "data:" !== Me.substring(0, 5) && (Me = "data:" + Me), new ee(Me, Be, Ee, Ne, Qe, Fe, ge, Pe, fe, Ue, void 0, void 0, Ke, ke)
-           }
-         }, (() => {
-           const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(oe[Symbol.metadata] ?? null) : void 0;
-           Me = [(0, fe.L)()], Pe = [(0, fe.L)()], de = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)()], De = [(0, fe.L)()], be = [(0, fe.L)()], ve = [(0, fe.L)()], ne = [(0, fe.L)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], (0, Be.j)( … [truncated]
-             kind: "getter",
- ... (191 more removed lines; see GitHub link above)
+         } else this.ToBlob(rr, (function(rr) {
+           rr && pr.DownloadBlob(rr, sr), Lr && Lr("")
+         }), tr, Kr)
+       }
+       static Download(rr, Lr) {
+         if ("undefined" === typeof URL) return;
+         const tr = window.URL.createObjectURL(rr),
+           pr = document.createElement("a");
+         document.body.appendChild(pr), pr.style.display = "none", pr.href = tr, pr.download = Lr, pr.addEventListener("click", (() => {
+           pr.parentElement && pr.parentElement.removeChild(pr)
+         })), pr.click(), window.URL.revokeObjectURL(tr)
+       }
+       static BackCompatCameraNoPreventDefault(rr) {
+         return "boolean" === typeof rr[0] ? rr[0] : "boolean" === typeof rr[1] && rr[1]
+       }
+       static CreateScreenshot(rr, Lr, tr, pr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1242-L1243` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L446-L447) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+       static CreateScreenshotUsingRenderTarget(rr, Lr, tr, pr) {
+         throw (0, Sr.k)("ScreenshotTools")
```

#### 40. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1245-L1246` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L449-L450) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       static async CreateScreenshotUsingRenderTargetAsync(rr, Lr, tr) {
+         throw (0, Sr.k)("ScreenshotTools")
```

#### 41. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1248-L1250` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L452-L453) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1248-L1250)

```diff
-       getHashCode() {
-         let ee = 0 | this.width;
-         return ee = 397 * ee ^ this.height, ee
+       static RandomId() {
+         return (0, ar.d)()
```

#### 42. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1252-L1253` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L455-L456) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1252-L1253)

```diff
-       tV(ee) {
-         this.width = ee.width, this.height = ee.height
+       static IsBase64(rr) {
+         return (0, yr.m)(rr)
```

#### 43. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1255-L1256` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L458-L459) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1255-L1256)

```diff
-       FPe(ee, Me) {
-         return this.width = ee, this.height = Me, this
+       static DecodeBase64(rr) {
+         return (0, yr.c)(rr)
```

#### 44. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1258-L1259` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L461-L462) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1258-L1259)

```diff
-       set(ee, Me) {
-         return this.FPe(ee, Me)
+       static get errorsCount() {
+         return Cr.b.errorsCount
```

#### 45. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1261-L1262` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L464-L465) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1261-L1262)

```diff
-       multiplyByFloats(ee, Me) {
-         return new Be(this.width * ee, this.height * Me)
+       static Log(rr) {
+         Cr.b.Log(rr)
```

#### 46. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1264-L1265` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L467-L468) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1264-L1265)

```diff
-       clone() {
-         return new Be(this.width, this.height)
+       static Warn(rr) {
+         Cr.b.Warn(rr)
```

#### 47. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1267-L1268` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L470-L471) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1267-L1268)

```diff
-       equals(ee) {
-         return !!ee && (this.width === ee.width && this.height === ee.height)
+       static Error(rr) {
+         Cr.b.Error(rr)
```

#### 48. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1270-L1271` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L473-L474) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       static get LogCache() {
+         return Cr.b.LogCache
```

#### 49. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1273-L1274` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L476-L477) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1273-L1274)

```diff
-       static Zero() {
-         return new Be(0, 0)
+       static ClearLogCache() {
+         Cr.b.ClearLogCache()
```

#### 50. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1276-L1277` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L479-L480) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1276-L1277)

```diff
-       add(ee) {
-         return new Be(this.width + ee.width, this.height + ee.height)
+       static set LogLevels(rr) {
+         Cr.b.LogLevels = rr
```

#### 51. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1279-L1280` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L482-L483) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1279-L1280)

```diff
-       subtract(ee) {
-         return new Be(this.width - ee.width, this.height - ee.height)
+       static set PerformanceLogLevel(rr) {
+         (rr & pr.PerformanceUserMarkLogLevel) !== pr.PerformanceUserMarkLogLevel ? (rr & pr.PerformanceConsoleLogLevel) !== pr.PerformanceConsoleLogLevel ? (pr.StartPerformanceCounter = pr._StartPerformanceCounterDisabled, pr.EndPerformanceCounter = pr._EndPerformanceCounterDisab … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1282-L1283` → after: `L485-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L485-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L485-L559) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1282-L1283)

```diff
-       scale(ee) {
-         return new Be(this.width * ee, this.height * ee)
+       static _StartPerformanceCounterDisabled(rr, Lr) {}
+       static _EndPerformanceCounterDisabled(rr, Lr) {}
+       static _StartUserMark(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!pr._Performance) {
+           if (!(0, Kr.n)()) return;
+           pr._Performance = window.performance
+         }
+         Lr && pr._Performance.mark && pr._Performance.mark(rr + "-Begin")
+       }
+       static _EndUserMark(rr) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && pr._Performance.mark && (pr._Performance.mark(rr + "-End"), pr._Performance.measure(rr, rr + "-Begin", rr + "-End"))
+       }
+       static _StartPerformanceConsole(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Lr && (pr._StartUserMark(rr, Lr), console.time && console.time(rr))
+ ... (59 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1285-L1288` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/304.js#L561-L562) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/304.js#L1285-L1288)

```diff
-       static Lerp(ee, Me, Pe) {
-         const fe = ee.width + (Me.width - ee.width) * Pe,
-           Ee = ee.height + (Me.height - ee.height) * Pe;
-         return new Be(fe, Ee)
+       static IsSafari() {
+         return !!(0, Kr.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (95 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   43251: (ee, Me, Pe) => {
+   43212: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L6-L7)

```diff
-       c: () => Ne,
-       e: () => Qe
+       b: () => pr
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L9-L12` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L8-L20) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L9-L12)

```diff
-     var Be = Pe(41287),
-       fe = Pe(43032),
-       Ee = Pe(43218),
-       Ne = {};
+     let pr = !1
+   },
+   42771: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => Br
+     });
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(39312),
+       Cr = tr(39282),
+       br = tr(39303),
+       kr = tr(40150),
+       Sr = tr(42790);
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L14-L15` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L22-L23) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L14-L15)

```diff
-       constructor(ee) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
+       get wrapU() {
+         return this._wrapU
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L17-L19` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L25-L26) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L17-L19)

```diff
-       add(ee) {
-         const Me = ee.getSimpleName();
-         this.attached[Me] ? Be.d.Warn("camera input of type " + Me + " already exists on camera") : (this.attached[Me] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
+       set wrapU(rr) {
+         this._wrapU = rr
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L21-L25` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L28-L29) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L21-L25)

```diff
-       remove(ee) {
-         for (const Me in this.attached) {
-           const Pe = this.attached[Me];
-           if (Pe === ee) return Pe.detachControl(), Pe.camera = null, delete this.attached[Me], void this.rebuildInputCheck()
-         }
+       get wrapV() {
+         return this._wrapV
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L27-L31` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L31-L32) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L27-L31)

```diff
-       removeByType(ee) {
-         for (const Me in this.attached) {
-           const Pe = this.attached[Me];
-           Pe.getClassName() === ee && (Pe.detachControl(), Pe.camera = null, delete this.attached[Me], this.rebuildInputCheck())
-         }
+       set wrapV(rr) {
+         this._wrapV = rr
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L33-L37` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L34-L35) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L33-L37)

```diff
-       _addCheckInputs(ee) {
-         const Me = this.checkInputs;
-         return () => {
-           Me(), ee()
-         }
+       get coordinatesMode() {
+         return 0
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L39-L40` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L37-L38) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L39-L40)

```diff
-       attachInput(ee) {
-         this.attachedToElement && ee.attachControl(this.noPreventDefault)
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L42-L47` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L40-L41) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L42-L47)

```diff
-       attachElement() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           ee = !Ee.d.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
-           for (const Me in this.attached) this.attached[Me].attachControl(ee)
-         }
+       set isCube(rr) {
+         this._texture && (this._texture.isCube = rr)
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L49-L52` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L43-L44) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L49-L52)

```diff
-       detachElement() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Me in this.attached) this.attached[Me].detachControl(), ee && (this.attached[Me].camera = null);
-         this.attachedToElement = !1
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L54-L59` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L46-L50) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L54-L59)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const ee in this.attached) {
-           const Me = this.attached[ee];
-           Me.checkInputs && (this.checkInputs = this._addCheckInputs(Me.checkInputs.bind(Me)))
-         }
+       set is3D(rr) {
+         this._texture && (this._texture.is3D = rr)
+       }
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L61-L62` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L52-L53) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       set is2DArray(rr) {
+         this._texture && (this._texture.is2DArray = rr)
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L64-L69` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L55-L74) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L64-L69)

```diff
-       serialize(ee) {
-         const Me = {};
-         for (const Pe in this.attached) {
-           const ee = this.attached[Pe],
-             Be = fe.e.Serialize(ee);
-           Me[ee.getClassName()] = Be
+       getClassName() {
+         return "ThinTexture"
+       }
+       static _IsRenderTargetWrapper(rr) {
+         return void 0 !== rr?.shareDepth
+       }
+       constructor(rr) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Sr.b.Zero(), this._cachedBaseSize = Sr.b.Zero(), this._initialSamplingMode = 2, this._texture = Rr. … [truncated]
+       }
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       }
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L71` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L76-L79) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L71)

```diff
-         ee.inputsmgr = Me
+         return this._cachedSize
+       }
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L73-L77` → after: `L81-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L81-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L81-L284) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L73-L77)

```diff
-       parse(ee) {
-         const Me = ee.inputsmgr;
-         if (Me) {
-           this.clear();
-           for (const ee in Me) {
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       }
+       updateSamplingMode(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(rr, this._texture, this._texture.generateMipMaps && Lr)
+       }
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
+       }
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
+       }
+     }
+     var Nr, yr = tr(42797),
+       qr = tr(42666);
+ ... (188 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L79-L83` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L286) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L79-L83)

```diff
-             if (Pe) {
-               const Be = Me[ee],
-                 Ee = fe.e.Parse((() => new Pe), Be, null);
-               this.add(Ee)
-             }
+             if ((void 0 === sr || br === Cr._useSRGBBuffer) && (void 0 === pr || pr === Cr.invertY) && Cr.url === rr && Cr.generateMipMaps === !Lr && (!tr || tr === Cr.samplingMode) && (void 0 === Kr || Kr === Cr.isCube)) return Cr.incrementReferences(), Cr
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L85-L90` → after: `L288-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L288-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L288-L361) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L85-L90)

```diff
-         } else
-           for (const Pe in this.attached) {
-             const Me = Ne[this.attached[Pe].getClassName()];
-             if (Me) {
-               const Be = fe.e.Parse((() => new Me), ee, null);
-               this.remove(this.attached[Pe]), this.add(Be)
+           return null
+         }
+         _rebuild() {}
+         clone() {
+           return null
+         }
+         get textureType() {
+           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
+         }
+         get textureFormat() {
+           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
+         }
+         _markAllSubMeshesAsTexturesDirty() {
+           const rr = this.rM();
+           rr && rr.markAllMaterialsAsDirty(1)
+         }
+ ... (58 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L93-L94` → after: `L364-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L364-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L364-L694) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L93-L94)

```diff
-       }
-     }
+           this.pM.notifyObservers(this), this.pM.clear(), this.metadata = null, super.dispose()
+         }
+         serialize() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !rr) return null;
+           const Lr = yr.e.Serialize(this);
+           return yr.e.AppendSerializedAnimations(this, Lr), Lr
+         }
+         static WhenAllReady(rr, Lr) {
+           let tr = rr.length;
+           if (0 !== tr)
+             for (let pr = 0; pr < rr.length; pr++) {
+               const sr = rr[pr];
+               if (sr.isReady()) 0 === --tr && Lr();
+               else {
+                 const rr = sr.onLoadObservable;
+ ... (315 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L96` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L696) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L96)

```diff
-   43926: (ee, Me, Pe) => {
+   43254: (rr, Lr, tr) => {
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L98` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L698-L699) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L98)

```diff
-       d: () => Ze
+       d: () => jr,
+       f: () => wr
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L100-L115` → after: `L701-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L701-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L701-L757) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L100-L115)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(42909),
-       Ne = Pe(39549),
-       Qe = Pe(43001),
-       Fe = Pe(43489),
-       ge = Pe(39593),
-       Ue = Pe(39579),
-       Ke = Pe(43032),
-       ke = Pe(42853),
-       ie = Pe(41287),
-       de = Pe(43056),
-       me = Pe(40391),
-       Oe = Pe(43094);
-     var Re = Pe(42912);
-     let ue = !1;
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(39312),
+       Cr = tr(39282),
+       br = tr(42771),
+       kr = tr(39332),
+       Sr = tr(42666),
+       Rr = tr(42678),
+       Nr = tr(42875),
+       yr = tr(39997),
+       qr = tr(42826);
+ 
+     function Br(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const pr = Lr.width,
+         sr = Lr.height;
+ ... (41 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L118` → after: `L760-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L760-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L760-L770) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L118)

```diff
-         let Me, Pe, ge, Ze, Se, re, Ie, De, be, ve = Qe.b,
+         let Lr, tr, Br, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr = br.c,
+           Fr = [],
+           ir = [],
+           nr = [],
+           Dr = [],
+           Tr = [],
+           Jr = [],
+           Wr = [],
+           Pr = [],
+           or = [],
+           Or = [],
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L135-L139` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L787-L789) · [Before (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L135-L139)

```diff
-           set boundingBoxSize(ee) {
-             if (this._boundingBoxSize && this._boundingBoxSize.equals(ee)) return;
-             this._boundingBoxSize = ee;
-             const Me = this.oW();
-             Me && Me.markAllMaterialsAsDirty(1)
+           static _CreateVideoTexture(Lr, tr, pr) {
+             arguments.length > 5 && void 0 !== arguments[5] || rr.TRILINEAR_SAMPLINGMODE;
+             throw (0, Sr.k)("VideoTexture")
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L141-L142` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L791-L792) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L141-L142)

```diff
-           get boundingBoxSize() {
-             return this._boundingBoxSize
+           get noMipmap() {
+             return this._noMipmap
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L144-L145` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L794-L795) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L144-L145)

```diff
-           set rotationY(ee) {
-             this._rotationY = ee, this.setReflectionTextureMatrix(Ne.e.RotationY(this._rotationY))
+           get mimeType() {
+             return this._mimeType
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L147-L148` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L797-L798) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L147-L148)

```diff
-           get rotationY() {
-             return this._rotationY
+           set isBlocking(rr) {
+             this._isBlocking = rr
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L150-L151` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L800-L801) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L150-L151)

```diff
-           get noMipmap() {
-             return this._noMipmap
+           get isBlocking() {
+             return this._isBlocking
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L153-L154` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L803-L804) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L153-L154)

```diff
-           get forcedExtension() {
-             return this._forcedExtension
+           get invertY() {
+             return this._invertY
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L156-L159` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L806-L807) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L156-L159)

```diff
-           constructor(ee, Me) {
-             let Pe, fe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               Ee = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           constructor(Lr, tr, sr, Cr) {
+             let br, kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.TRILINEAR_SAMPLINGMODE,
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L162` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L810) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L162)

```diff
-               Ze = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
+               yr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L164-L233` → after: `L812-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L812-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L812-L837) · [Before (L164-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L164-L233)

```diff
-               re = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-               Ie = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-               De = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
-               be = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
-               ve = arguments.length > 13 ? arguments[13] : void 0,
-               Te = arguments.length > 14 ? arguments[14] : void 0;
-             super(Me), this._delayedOnLoad = (0, Be.m)(this, ne), this.onLoadObservable = new Ue.d, this.url = (0, Be.m)(this, Ae, void 0), this.boundingBoxPosition = ((0, Be.m)(this, ae), (0, Be.m)(this, oe, Ne.v.Zero())), this._boundingBoxSize = (0, Be.m)(this, we), this._rotat … [truncated]
-               let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-               this._loadFile(ee, (ee => {
-                 Pe[Me] = ee, Pe._internalCount++, 6 === Pe._internalCount && Be(Pe)
-               }), void 0, void 0, !0, ((ee, Me) => {
-                 fe && ee && fe(ee.status + " " + ee.statusText, Me)
-               }))
-             }, Re.b.prototype._cascadeLoadFiles = function(ee, Me, Pe) {
-               let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-               const fe = [];
- ... (54 more removed lines; see GitHub link above)
+               Br = arguments.length > 9 ? arguments[9] : void 0,
+               ar = arguments.length > 10 ? arguments[10] : void 0,
+               er = arguments.length > 11 ? arguments[11] : void 0,
+               vr = arguments.length > 12 ? arguments[12] : void 0,
+               wr = arguments.length > 13 ? arguments[13] : void 0;
+             super(tr), this.url = ((0, pr.j)(this, Fr), (0, pr.j)(this, ir, null)), this.uOffset = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, 0)), this.vOffset = ((0, pr.j)(this, Tr), (0, pr.j)(this, Jr, 0)), this.uScale = ((0, pr.j)(this, Wr), (0, pr.j)(this, Pr, 1)), this.vScale … [truncated]
+             let xr = !1,
+               jr = null,
+               gr = !0;
+             "object" === typeof sr && null !== sr ? (br = sr.noMipmap ?? !1, Cr = sr.invertY ?? !Zr.b, kr = sr.samplingMode ?? rr.TRILINEAR_SAMPLINGMODE, Sr = sr.onLoad ?? null, Nr = sr.onError ?? null, yr = sr.buffer ?? null, qr = sr.deleteBuffer ?? !1, Br = sr.format, ar = sr.m … [truncated]
+             const cr = this.rM(),
+               lr = this._getEngine();
+             if (!lr) return;
+             lr.onBeforeTextureInitObservable.notifyObservers(this);
+             const fr = () => {
+                 this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this. … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L235-L238` → after: `L839-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L839-L842) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L235-L238)

```diff
-                 if (!Pe || 0 === Pe.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
-                 this._cascadeLoadImgs(Me, Ze, ((ee, Me) => {
-                   me && me(ee, Me)
-                 }), Pe, De)
+                 const rr = this._texture.onLoadedObservable.add(fr);
+                 this._texture.onErrorObservable.add((Lr => {
+                   ur(Lr.message, Lr.exception), this._texture?.onLoadedObservable.remove(rr)
+                 }))
```

#### 34. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L240-L246` → after: `L844-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L844-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L844-L852) · [Before (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L240-L246)

```diff
-               return this._internalTexturesCache.push(Ze), Ze
-             }), this.name = ee, this.url = ee, this._noMipmap = Ee, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Ne.e.Identity(), this.coordinatesMode = Fe.d.CUBIC_MODE;
-             let xe = null;
-             null === fe || Array.isArray(fe) ? (this._noMipmap = Ee, this._format = Ze, this._createPolynomials = Ie, Pe = fe, this._loaderOptions = ve, this._useSRGBBuffer = Te, this._lodScale = De, this._lodOffset = be) : (Pe = fe.extensions ?? null, this._noMipmap = fe.noMipma … [truncated]
-           }
-           getClassName() {
-             return "CubeTexture"
+             else if (cr && cr.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = fr, this._delayedOnError = ur;
+             else {
+               try {
+                 this._texture = lr.createTexture(this.url, br, this._invertY, cr, kr, fr, ur, this._buffer, void 0, this._format, this._forcedExtension, ar, er, vr, xr)
+               } catch (Hr) {
+                 throw ur("error loading", Hr), Hr
+               }
+               qr && (this._buffer = null)
+             }
```

#### 35. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L250-L268` → after: `L856-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L856-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L856-L869) · [Before (L250-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L250-L268)

```diff
-               Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, Me && (this._forcedExtension = Me);
-             const ge = ee.lastIndexOf("."),
-               Ue = Me || (ge > -1 ? ee.substring(ge).toLowerCase() : ""),
-               Ke = 0 === Ue.indexOf(".dds"),
-               ke = 0 === Ue.indexOf(".env"),
-               ie = 0 === Ue.indexOf(".basis");
-             if (ke ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = Be, Be && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), Qe) this._files = Qe;
-             else if (ie || ke || Ke || Ee || (Ee = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, Ee) {
-               for (let Me = 0; Me < Ee.length; Me++) this._files.push(ee + Ee[Me]);
- ... (3 more removed lines; see GitHub link above)
+               tr = arguments.length > 2 ? arguments[2] : void 0,
+               pr = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.rM().markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, this._buffer = Lr, this._forcedExtension = pr, this.delayLoadState = 4;
+             const sr = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               sr ? sr() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), tr && tr()
+             }, this.delayLoad()
+           }
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const rr = this.rM();
+             if (!rr) return;
+             let Lr = this.url;
+             !Lr && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Lr = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Lr, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L270-L271` → after: `L871-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L871-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L871-L881) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L270-L271)

```diff
-           delayLoad(ee) {
-             4 === this.delayLoadState && (ee && (this._forcedExtension = ee), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
+           _prepareRowForTextureGeneration(rr, Lr, tr, pr) {
+             rr *= this._cachedUScale, Lr *= this._cachedVScale, rr -= this.uRotationCenter * this._cachedUScale, Lr -= this.vRotationCenter * this._cachedVScale, tr -= this.wRotationCenter, Cr.r.TransformCoordinatesFromFloatsToRef(rr, Lr, tr, this._rowGenerationMatrix, pr), pr.x  … [truncated]
+           }
+           getTextureMatrix() {
+             let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * rr === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * rr, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const Lr = this.rM();
+             if (!Lr) return this._cachedTextureMatrix;
+             const tr = this._cachedIdentity3x2;
+             return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && tr !== this._cachedIdentity3x2 && Lr.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))), this._cachedTextureMatrix
```

#### 37. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L274` → after: `L884-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L884-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L884-L905) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L274)

```diff
-             return this._textureMatrix
+             const Lr = this.rM();
+             if (!Lr) return this._cachedReflectionTextureMatrix;
+             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
+               if (this.coordinatesMode !== rr.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
+               if (this._cachedReflectionProjectionMatrixId === Lr.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
+             }
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Cr.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Cr.c.Zero());
+             const tr = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
+               case rr.PLANAR_MODE:
+                 Cr.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
+                 break;
+               case rr.PROJECTION_MODE: {
+                 Cr.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 const rr = Lr.getProjectionMatrix();
+                 this._cachedReflectionProjectionMatrixId = rr.updateFlag, rr.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+ ... (6 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L276-L282` → after: `L907-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L907-L922) · [Before (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L276-L282)

```diff
-           setReflectionTextureMatrix(ee) {
-             if (ee.updateFlag === this._textureMatrix.updateFlag) return;
-             if (ee.isIdentity() !== this._textureMatrix.isIdentity() && this.oW()?.markAllMaterialsAsDirty(1, (ee => -1 !== ee.getActiveTextures().indexOf(this))), this._textureMatrix = ee, !this.oW()?.useRightHandedSystem) return;
-             const Me = Ne.o.qd[0],
-               Pe = Ne.o.Quaternion[0],
-               Be = Ne.o.qd[1];
-             this._textureMatrix.decompose(Me, Pe, Be), Pe.z *= -1, Pe.w *= -1, Ne.e.ComposeToRef(Me, Pe, Be, this._textureMatrixRefraction)
+           clone() {
+             const Lr = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return vr.e.Clone((() => new rr(this._texture ? this._texture.url : null, this.rM(), Lr)), this)
```

#### 39. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L284-L285` → after: `L924-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L924-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L924-L935) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L284-L285)

```diff
-           getRefractionTextureMatrix() {
-             return this.oW()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
+           serialize() {
+             const Lr = this.name;
+             rr.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const tr = super.serialize(rr._SerializeInternalTextureUniqueId);
+             if (!tr) return null;
+             if (rr.SerializeBuffers || rr.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) tr.base64String = this._buffer, tr.name = tr.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const rr = this.mimeType || "image/png";
+               tr.base64String = `data:${rr};base64,${(0,qr.i)(this._buffer)}`
+             } else(rr.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (tr.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? ar(this) : er(this));
+             return tr.invertY = this._invertY, tr.samplingMode = this.samplingMode, tr._creationFlags = this._creationFlags, tr._useSRGBBuffer = this._useSRGBBuffer, rr._SerializeInternalTextureUniqueId && (tr.internalTextureUniqueId = this._texture?.uniqueId), tr.internalTexture … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L287-L302` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L937-L938) · [Before (L287-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L287-L302)

```diff
-           _loadTexture() {
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-               Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             const Pe = this.oW(),
-               Be = this._texture;
-             this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
-             const fe = () => {
-                 this.onLoadObservable.notifyObservers(this), Be && (Be.dispose(), this.oW()?.markAllMaterialsAsDirty(1)), ee && ee()
-               },
-               Ne = (ee, Pe) => {
-                 this._loadingError = !0, this._errorObject = {
-                   message: ee,
-                   exception: Pe
-                 }, Me && Me(ee, Pe), Fe.d.OnTextureLoadErrorObservable.notifyObservers(this)
-               };
-             this._texture ? this._texture.isReady ? Ee.e.SetImmediate((() => fe())) : this._texture.onLoadedObservable.add((() => fe())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Pe, this._lodScale, this._lodOffset, ee, Ne, th … [truncated]
+           getClassName() {
+             return "Texture"
```

#### 41. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L304-L311` → after: `L940-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L940-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L940-L1044) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L304-L311)

```diff
-           clone() {
-             let Me = 0;
-             const Pe = this.irradianceTexture,
-               Be = Ke.e.Clone((() => {
-                 const Pe = new ee(this.url, this.oW() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return Me = Pe.uniqueId, Pe
-               }), this);
-             return Be.uniqueId = Me, Pe && !this.irradianceTexture && (this.irradianceTexture = Pe), Be
+           dispose() {
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+           }
+           static Parse(Lr, tr, pr) {
+             if (Lr.customType) {
+               const rr = Nr.d.Instantiate(Lr.customType).Parse(Lr, tr, pr);
+               return Lr.samplingMode && rr.updateSamplingMode && rr._samplingMode && rr._samplingMode !== Lr.samplingMode && rr.updateSamplingMode(Lr.samplingMode), rr
+             }
+             if (Lr.isCube && !Lr.isRenderTarget) return rr._CubeTextureParser(Lr, tr, pr);
+             const sr = void 0 !== Lr.internalTextureUniqueId;
+             if (!Lr.name && !Lr.isRenderTarget && !sr) return null;
+             let Kr;
+             if (sr) {
+               const rr = tr.zB().getLoadedTexturesCache();
+               for (const tr of rr)
+                 if (tr.uniqueId === Lr.internalTextureUniqueId) {
+ ... (89 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L315` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1048) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L315)

```diff
-           Me = [(0, fe.L)()], Pe = [(0, fe.H)()], ge = [(0, fe.H)()], Ze = [(0, fe.L)("rotationY")], Se = [(0, fe.L)("files")], re = [(0, fe.L)("forcedExtension")], Ie = [(0, fe.L)("extensions")], De = [(0, fe.q)("textureMatrix")], be = [(0, fe.q)("textureMatrixRefraction")], (0, … [truncated]
+           Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Br = [(0, sr.T)()], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr.T)()], ur = [(0, sr.T)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], (0, pr.h)( … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L317` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1050) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L317)

```diff
-             name: "boundingBoxSize",
+             name: "isBlocking",
```

#### 44. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L321-L322` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1054-L1055) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L321-L322)

```diff
-               has: ee => "boundingBoxSize" in ee,
-               get: ee => ee.boundingBoxSize
+               has: rr => "isBlocking" in rr,
+               get: rr => rr.isBlocking
```

#### 45. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L325-L327` → after: `L1058-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1058-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1058-L1060) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L325-L327)

```diff
-           }, null, ne), (0, Be.j)(ee, null, Ze, {
-             kind: "setter",
-             name: "rotationY",
+           }, null, Fr), (0, pr.h)(null, null, Lr, {
+             kind: "field",
+             name: "url",
```

#### 46. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L331` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1064-L1065) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L331)

```diff
-               has: ee => "rotationY" in ee,
+               has: rr => "url" in rr,
+               get: rr => rr.url,
```

#### 47. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L333` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1067) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L333)

```diff
-                 ee.rotationY = Me
+                 rr.url = Lr
```

#### 48. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L337` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1071) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L337)

```diff
-           }, null, ne), (0, Be.j)(null, null, Me, {
+           }, ir, nr), (0, pr.h)(null, null, tr, {
```

#### 49. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L339` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1073) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L339)

```diff
-             name: "url",
+             name: "uOffset",
```

#### 50. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L343-L344` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1077-L1078) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L343-L344)

```diff
-               has: ee => "url" in ee,
-               get: ee => ee.url,
+               has: rr => "uOffset" in rr,
+               get: rr => rr.uOffset,
```

#### 51. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L346` → after: `L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1080) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L346)

```diff
-                 ee.url = Me
+                 rr.uOffset = Lr
```

#### 52. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L350` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1084) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L350)

```diff
-           }, Ae, ae), (0, Be.j)(null, null, Pe, {
+           }, Dr, Tr), (0, pr.h)(null, null, Br, {
```

#### 53. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L352` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1086) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L352)

```diff
-             name: "boundingBoxPosition",
+             name: "vOffset",
```

#### 54. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L356-L357` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1090-L1091) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L356-L357)

```diff
-               has: ee => "boundingBoxPosition" in ee,
-               get: ee => ee.boundingBoxPosition,
+               has: rr => "vOffset" in rr,
+               get: rr => rr.vOffset,
```

#### 55. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L359` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1093) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L359)

```diff
-                 ee.boundingBoxPosition = Me
+                 rr.vOffset = Lr
```

#### 56. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L363` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1097) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L363)

```diff
-           }, oe, we), (0, Be.j)(null, null, Se, {
+           }, Jr, Wr), (0, pr.h)(null, null, wr, {
```

#### 57. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L365` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1099) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L365)

```diff
-             name: "_files",
+             name: "uScale",
```

#### 58. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L369-L370` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1103-L1104) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L369-L370)

```diff
-               has: ee => "_files" in ee,
-               get: ee => ee._files,
+               has: rr => "uScale" in rr,
+               get: rr => rr.uScale,
```

#### 59. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L372` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1106) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L372)

```diff
-                 ee._files = Me
+                 rr.uScale = Lr
```

#### 60. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L376` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1110) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L376)

```diff
-           }, Je, Xe), (0, Be.j)(null, null, re, {
+           }, Pr, or), (0, pr.h)(null, null, xr, {
```

#### 61. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L378` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1112) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L378)

```diff
-             name: "_forcedExtension",
+             name: "vScale",
```

#### 62. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L382-L383` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1116-L1117) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L382-L383)

```diff
-               has: ee => "_forcedExtension" in ee,
-               get: ee => ee._forcedExtension,
+               has: rr => "vScale" in rr,
+               get: rr => rr.vScale,
```

#### 63. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L385` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1119) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L385)

```diff
-                 ee._forcedExtension = Me
+                 rr.vScale = Lr
```

#### 64. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L389` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1123) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L389)

```diff
-           }, le, Ge), (0, Be.j)(null, null, Ie, {
+           }, Or, Ar), (0, pr.h)(null, null, jr, {
```

#### 65. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L391` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1125) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L391)

```diff
-             name: "_extensions",
+             name: "uAng",
```

#### 66. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L395-L396` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1129-L1130) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L395-L396)

```diff
-               has: ee => "_extensions" in ee,
-               get: ee => ee._extensions,
+               has: rr => "uAng" in rr,
+               get: rr => rr.uAng,
```

#### 67. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L398` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1132) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L398)

```diff
-                 ee._extensions = Me
+                 rr.uAng = Lr
```

#### 68. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L402` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1136) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L402)

```diff
-           }, Ve, ye), (0, Be.j)(null, null, De, {
+           }, dr, Ir), (0, pr.h)(null, null, gr, {
```

#### 69. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L404` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1138) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L404)

```diff
-             name: "_textureMatrix",
+             name: "vAng",
```

#### 70. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L408-L409` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1142-L1143) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L408-L409)

```diff
-               has: ee => "_textureMatrix" in ee,
-               get: ee => ee._textureMatrix,
+               has: rr => "vAng" in rr,
+               get: rr => rr.vAng,
```

#### 71. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L411` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1145) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L411)

```diff
-                 ee._textureMatrix = Me
+                 rr.vAng = Lr
```

#### 72. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L415` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1149) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L415)

```diff
-           }, Le, Ce), (0, Be.j)(null, null, be, {
+           }, Xr, Mr), (0, pr.h)(null, null, cr, {
```

#### 73. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L417` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1151) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L417)

```diff
-             name: "_textureMatrixRefraction",
+             name: "wAng",
```

#### 74. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L421-L422` → after: `L1155-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1155-L1156) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L421-L422)

```diff
-               has: ee => "_textureMatrixRefraction" in ee,
-               get: ee => ee._textureMatrixRefraction,
+               has: rr => "wAng" in rr,
+               get: rr => rr.wAng,
```

#### 75. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L424` → after: `L1158-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1158-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1158-L1210) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L424)

```diff
-                 ee._textureMatrixRefraction = Me
+                 rr.wAng = Lr
+               }
+             },
+             metadata: Kr
+           }, hr, mr), (0, pr.h)(null, null, lr, {
+             kind: "field",
+             name: "uRotationCenter",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "uRotationCenter" in rr,
+               get: rr => rr.uRotationCenter,
+               set: (rr, Lr) => {
+                 rr.uRotationCenter = Lr
+               }
+             },
+ ... (37 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L434` → after: `L1220-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1220-L1226) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L434)

```diff
-         })(), ee
+         })(), rr.SerializeBuffers = !0, rr.ForceSerializeBuffers = !1, rr.OnTextureLoadErrorObservable = new Kr.c, rr._SerializeInternalTextureUniqueId = !1, rr._CubeTextureParser = (rr, Lr, tr) => {
+           throw (0, Sr.k)("CubeTexture")
+         }, rr._CreateMirror = (rr, Lr, tr, pr) => {
+           throw (0, Sr.k)("MirrorTexture")
+         }, rr._CreateRenderTargetTexture = (rr, Lr, tr, pr, sr) => {
+           throw (0, Sr.k)("RenderTargetTexture")
+         }, rr.NEAREST_SAMPLINGMODE = 1, rr.NEAREST_NEAREST_MIPLINEAR = 8, rr.BILINEAR_SAMPLINGMODE = 2, rr.LINEAR_LINEAR_MIPNEAREST = 11, rr.TRILINEAR_SAMPLINGMODE = 3, rr.LINEAR_LINEAR_MIPLINEAR = 3, rr.NEAREST_NEAREST_MIPNEAREST = 4, rr.NEAREST_LINEAR_MIPNEAREST = 5, rr.NEAREST … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L438-L464` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1230-L1231) · [Before (L438-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L438-L464)

```diff
-     function re(ee, Me, Pe) {
-       let Be = "";
-       for (const fe of ee) Be += fe;
-       return new Ze(Be, Me, null, Pe, ee)
-     }
- 
-     function Ie(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const fe = Me.useDelayedTextureLoading;
-       Me.useDelayedTextureLoading = !1;
-       const Ee = new Ze(ee, Me, null, !1, null, null, null, void 0, !0, Pe, Be);
-       return Me.useDelayedTextureLoading = fe, Ee
-     }
- 
-     function De(ee, Me, Pe) {
- ... (11 more removed lines; see GitHub link above)
+     function jr() {
+       xr || (xr = !0, (0, kr.h)("BABYLON.Texture", wr), vr.e._TextureParser = wr.Parse)
```

#### 78. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L468` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1234) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L468)

```diff
-   43964: (ee, Me, Pe) => {
+   42790: (rr, Lr, tr) => {
```

#### 79. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L470` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1236) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L470)

```diff
-       d: () => ge
+       b: () => pr
```

#### 80. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L472-L520` → after: `L1238-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1238-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1238-L1240) · [Before (L472-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L472-L520)

```diff
-     var Be = Pe(41287),
-       fe = Pe(43489),
-       Ee = Pe(42944),
-       Ne = Pe(42864),
-       Qe = Pe(42853);
-     let Fe = !1;
-     class ge extends fe.d {
-       constructor(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           ge = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Ue = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           Ke = arguments.length > 6 ? arguments[6] : void 0;
-         const ke = !Pe || Pe._isScene;
-         super(null, ke ? Pe : Pe?.PO, ke ? !Be : Pe, Ke, ge, void 0, void 0, void 0, void 0, Ue), Fe || (Fe = !0, Ne.ThinEngine.prototype.createDynamicTexture = function(ee, Me, Pe, Be) {
-           const fe = new Qe.b(this, 4);
-           return fe.baseWidth = ee, fe.baseHeight = Me, Pe && (ee = this.needPOTTextures ? (0, Ee.f)(ee, this._caps.maxTextureSize) : ee, Me = this.needPOTTextures ? (0, Ee.f)(Me, this._caps.maxTextureSize) : Me), fe.width = ee, fe.height = Me, fe.isReady = !1, fe.generateMipMaps … [truncated]
- ... (33 more removed lines; see GitHub link above)
+     class pr {
+       constructor(rr, Lr) {
+         this.width = rr, this.height = Lr
```

#### 81. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L522-L524` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1242-L1243) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L522-L524)

```diff
-       scale(ee) {
-         const Me = this.getSize();
-         Me.width *= ee, Me.height *= ee, this._recreate(Me)
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 82. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L526-L528` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1245-L1246) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L526-L528)

```diff
-       scaleTo(ee, Me) {
-         const Pe = this.getSize();
-         Pe.width = ee, Pe.height = Me, this._recreate(Pe)
+       getClassName() {
+         return "Size"
```

#### 83. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L530-L531` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1248-L1250) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       getHashCode() {
+         let rr = 0 | this.width;
+         return rr = 397 * rr ^ this.height, rr
```

#### 84. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L533-L535` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1252-L1253) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L533-L535)

```diff
-       clear(ee) {
-         const Me = this.getSize();
-         ee && (this._context.fillStyle = ee), this._context.clearRect(0, 0, Me.width, Me.height)
+       gJ(rr) {
+         this.width = rr.width, this.height = rr.height
```

#### 85. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L537-L540` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1255-L1256) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L537-L540)

```diff
-       update(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ee || ee, Me, this._format || void 0, void 0, Pe)
+       jtr(rr, Lr) {
+         return this.width = rr, this.height = Lr, this
```

#### 86. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L542-L553` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1258-L1259) · [Before (L542-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L542-L553)

```diff
-       drawText(ee, Me, Pe, Be, fe, Ee, Ne) {
-         let Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const Fe = this.getSize();
-         if (Ee && (this._context.fillStyle = Ee, this._context.fillRect(0, 0, Fe.width, Fe.height)), this._context.font = Be, null === Me || void 0 === Me) {
-           const Pe = this._context.measureText(ee);
-           Me = (Fe.width - Pe.width) / 2
-         }
-         if (null === Pe || void 0 === Pe) {
-           const ee = parseInt(Be.replace(/\D/g, ""));
-           Pe = Fe.height / 2 + ee / 3.65
-         }
-         this._context.fillStyle = fe || "", this._context.fillText(ee, Me, Pe), Qe && this.update(Ne)
+       set(rr, Lr) {
+         return this.jtr(rr, Lr)
```

#### 87. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L555-L556` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1261-L1262) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L555-L556)

```diff
-       dispose() {
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       multiplyByFloats(rr, Lr) {
+         return new pr(this.width * rr, this.height * Lr)
```

#### 88. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L559-L569` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1265) · [Before (L559-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L559-L569)

```diff
-         const ee = this.oW();
-         if (!ee) return this;
-         const Me = this.getSize(),
-           Pe = new ge(this.name, Me, ee, this._generateMipMaps);
-         return Pe.hasAlpha = this.hasAlpha, Pe.level = this.level, Pe.wrapU = this.wrapU, Pe.wrapV = this.wrapV, Pe
-       }
-       serialize() {
-         const ee = this.oW();
-         ee && !ee.isReady() && Be.d.Warn("The scene must be ready before serializing the dynamic texture");
-         const Me = super.serialize();
-         return ge._IsCanvasElement(this._canvas) && (Me.base64String = this._canvas.toDataURL()), Me.invertY = this._invertY, Me.samplingMode = this.samplingMode, Me
+         return new pr(this.width, this.height)
```

#### 89. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L571-L572` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1267-L1268) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L571-L572)

```diff
-       static _IsCanvasElement(ee) {
-         return void 0 !== ee.toDataURL
+       equals(rr) {
+         return !!rr && (this.width === rr.width && this.height === rr.height)
```

#### 90. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L574-L575` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1270-L1271) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L574-L575)

```diff
-       _rebuild() {
-         this.update()
+       get surface() {
+         return this.width * this.height
```

#### 91. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L577-L586` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1273-L1274) · [Before (L577-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L577-L586)

```diff
-     }
-   },
-   43939: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => fe
-     });
-     var Be = Pe(43489);
-     class fe extends Be.d {
-       get depth() {
-         return this._depth
+       static Zero() {
+         return new pr(0, 0)
```

#### 92. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L588-L595` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1276-L1277) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L588-L595)

```diff
-       constructor(ee, Me, Pe, fe, Ee, Ne) {
-         let Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Be.d.TRILINEAR_SAMPLINGMODE,
-           Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           Ke = arguments.length > 10 ? arguments[10] : void 0,
-           ke = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, Ne, !Qe, Fe), this.format = Ee, this._texture = Ne.xd().createRawTexture2DArray(ee, Me, Pe, fe, Ee, Qe, Fe, ge, null, Ue, Ke ?? 0, ke), this._depth = fe, this.is2DArray = !0
+       add(rr) {
+         return new pr(this.width + rr.width, this.height + rr.height)
```

#### 93. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L597-L598` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1279-L1280) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L597-L598)

```diff
-       update(ee) {
-         this.updateMipLevel(ee, 0)
+       subtract(rr) {
+         return new pr(this.width - rr.width, this.height - rr.height)
```

#### 94. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L600-L601` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1282-L1283) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L600-L601)

```diff
-       updateMipLevel(ee, Me) {
-         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, Me)
+       scale(rr) {
+         return new pr(this.width * rr, this.height * rr)
```

#### 95. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L603-L604` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/305.js#L1285-L1288) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/305.js#L603-L604)

```diff
-       static CreateRGBATexture(ee, Me, Pe, Be, Ee) {
-         return new fe(ee, Me, Pe, Be, 5, Ee, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+       static Lerp(rr, Lr, tr) {
+         const sr = rr.width + (Lr.width - rr.width) * tr,
+           Kr = rr.height + (Lr.height - rr.height) * tr;
+         return new pr(sr, Kr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   43203: (ee, Me, Pe) => {
+   43019: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L6)

```diff
-       d: () => ne
+       d: () => Cr,
+       g: () => br
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L747` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L9-L24) · [Before (L8-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L8-L747)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(39549),
-       Ne = Pe(43212),
-       Qe = Pe(43251),
-       Fe = Pe(43179),
-       ge = Pe(43104);
-     let Ue = (() => {
-       var ee;
-       let Me, Pe, Ne, Qe, Ue, Ke, ke, ie, de, me, Oe, Re = [],
-         ue = [],
-         Ze = [],
-         Se = [],
-         re = [],
-         Ie = [],
-         De = [],
- ... (724 more removed lines; see GitHub link above)
+     var pr = tr(41029),
+       sr = tr(42797),
+       Kr = tr(42982),
+       Cr = {};
+     class br {
+       constructor(rr) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = rr, this.checkInputs = () => {}
+       }
+       add(rr) {
+         const Lr = rr.getSimpleName();
+         this.attached[Lr] ? pr.b.Warn("camera input of type " + Lr + " already exists on camera") : (this.attached[Lr] = rr, rr.camera = this.camera, rr.checkInputs && (this.checkInputs = this._addCheckInputs(rr.checkInputs.bind(rr))), this.attachedToElement && rr.attachControl(t … [truncated]
+       }
+       remove(rr) {
+         for (const Lr in this.attached) {
+           const tr = this.attached[Lr];
+           if (tr === rr) return tr.detachControl(), tr.camera = null, delete this.attached[Lr], void this.rebuildInputCheck()
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L749-L750` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L26-L30) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L749-L750)

```diff
-         getClassName() {
-           return "FreeCameraTouchInput"
+       }
+       removeByType(rr) {
+         for (const Lr in this.attached) {
+           const tr = this.attached[Lr];
+           tr.getClassName() === rr && (tr.detachControl(), tr.camera = null, delete this.attached[Lr], this.rebuildInputCheck())
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L752-L753` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L32-L36) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L752-L753)

```diff
-         getSimpleName() {
-           return "touch"
+       }
+       _addCheckInputs(rr) {
+         const Lr = this.checkInputs;
+         return () => {
+           Lr(), rr()
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L797-L798` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L39-L40) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new Ue), this
+       attachInput(rr) {
+         this.attachedToElement && rr.attachControl(this.noPreventDefault)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L800-L802` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L42-L47) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L800-L802)

```diff
-       addMouse() {
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new ie(ee), this.add(this._mouseInput)), this
+       attachElement() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           rr = !Kr.d.ForceAttachControlToAlwaysPreventDefault && rr, this.attachedToElement = !0, this.noPreventDefault = rr;
+           for (const Lr in this.attached) this.attached[Lr].attachControl(rr)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L804-L805` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L49-L52) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       detachElement() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Lr in this.attached) this.attached[Lr].detachControl(), rr && (this.attached[Lr].camera = null);
+         this.attachedToElement = !1
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L807-L808` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L54-L59) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new Re, this.add(this._mouseWheelInput)), this
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const rr in this.attached) {
+           const Lr = this.attached[rr];
+           Lr.checkInputs && (this.checkInputs = this._addCheckInputs(Lr.checkInputs.bind(Lr)))
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L810-L811` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L61-L62) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L813-L814` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L64-L71) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new ue), this
+       serialize(rr) {
+         const Lr = {};
+         for (const tr in this.attached) {
+           const rr = this.attached[tr],
+             pr = sr.e.Serialize(rr);
+           Lr[rr.getClassName()] = pr
+         }
+         rr.inputsmgr = Lr
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L816-L817` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L73-L92) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       parse(rr) {
+         const Lr = rr.inputsmgr;
+         if (Lr) {
+           this.clear();
+           for (const rr in Lr) {
+             const tr = Cr[rr];
+             if (tr) {
+               const pr = Lr[rr],
+                 Kr = sr.e.Parse((() => new tr), pr, null);
+               this.add(Kr)
+             }
+           }
+         } else
+           for (const tr in this.attached) {
+             const Lr = Cr[this.attached[tr].getClassName()];
+             if (Lr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L819-L821` → after: `L94-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L94-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L94-L115) · [Before (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L819-L821)

```diff
-     }(Ze = De.prototype).addDeviceOrientation ?? (Ze.addDeviceOrientation = (0, Ie.g)("FreeCameraInputsManager", "addDeviceOrientation")), (Se = De.prototype).addVirtualJoystick ?? (Se.addVirtualJoystick = (0, Ie.g)("FreeCameraInputsManager", "addVirtualJoystick")), (re = De.prot … [truncated]
-     var be = Pe(42912),
-       ve = Pe(39593);
+     }
+   },
+   43736: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => wr
+     });
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(42678),
+       Cr = tr(39282),
+       br = tr(42771),
+       kr = tr(43254),
+       Sr = tr(39332),
+       Rr = tr(39312),
+       Nr = tr(42797),
+       yr = tr(42611),
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L824` → after: `L118-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L118-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L118-L125) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L824)

```diff
-         let Me, Pe, Qe, Fe, Ue = Ne.c,
+         let Lr, tr, Sr, wr, xr, jr, gr, cr, lr, fr = br.c,
+           ur = [],
+           Hr = [],
+           Er = [],
+           Yr = [],
+           Fr = [],
+           ir = [],
+           nr = [],
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L834-L965` → after: `L135-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L135-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L135-L243) · [Before (L834-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L834-L965)

```diff
-           get angularSensibility() {
-             const ee = this.inputs.attached.mouse;
-             return ee ? ee.angularSensibility : 0
-           }
-           set angularSensibility(ee) {
-             const Me = this.inputs.attached.mouse;
-             Me && (Me.angularSensibility = ee)
-           }
-           get keysUp() {
-             const ee = this.inputs.attached.keyboard;
-             return ee ? ee.keysUp : []
-           }
-           set keysUp(ee) {
-             const Me = this.inputs.attached.keyboard;
-             Me && (Me.keysUp = ee)
-           }
- ... (116 more removed lines; see GitHub link above)
+           set boundingBoxSize(rr) {
+             if (this._boundingBoxSize && this._boundingBoxSize.equals(rr)) return;
+             this._boundingBoxSize = rr;
+             const Lr = this.rM();
+             Lr && Lr.markAllMaterialsAsDirty(1)
+           }
+           get boundingBoxSize() {
+             return this._boundingBoxSize
+           }
+           set rotationY(rr) {
+             this._rotationY = rr, this.setReflectionTextureMatrix(Cr.c.RotationY(this._rotationY))
+           }
+           get rotationY() {
+             return this._rotationY
+           }
+           get noMipmap() {
+ ... (93 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L968` → after: `L246-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L246-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L246-L311) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L968)

```diff
-             return "FreeCamera"
+             return "CubeTexture"
+           }
+           updateURL(rr) {
+             let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+               br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
+             this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, Lr && (this._forcedExtension = Lr);
+             const Sr = rr.lastIndexOf("."),
+               Rr = Lr || (Sr > -1 ? rr.substring(Sr).toLowerCase() : ""),
+               Nr = 0 === Rr.indexOf(".dds"),
+               yr = 0 === Rr.indexOf(".env"),
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L972` → after: `L315-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L315-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L315-L350) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L972)

```diff
-           Me = [(0, fe.H)()], Pe = [(0, fe.H)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
+           Lr = [(0, sr.T)()], tr = [(0, sr.P)()], Sr = [(0, sr.P)()], wr = [(0, sr.T)("rotationY")], xr = [(0, sr.T)("files")], jr = [(0, sr.T)("forcedExtension")], gr = [(0, sr.T)("extensions")], cr = [(0, sr.y)("textureMatrix")], lr = [(0, sr.y)("textureMatrixRefraction")], (0, … [truncated]
+             kind: "getter",
+             name: "boundingBoxSize",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "boundingBoxSize" in rr,
+               get: rr => rr.boundingBoxSize
+             },
+             metadata: Kr
+           }, null, ur), (0, pr.h)(rr, null, wr, {
+             kind: "setter",
+             name: "rotationY",
+             static: !1,
+             private: !1,
+             access: {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L974` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L352) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L974)

```diff
-             name: "ellipsoid",
+             name: "boundingBoxPosition",
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L978-L979` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L356-L357) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L978-L979)

```diff
-               has: ee => "ellipsoid" in ee,
-               get: ee => ee.ellipsoid,
+               has: rr => "boundingBoxPosition" in rr,
+               get: rr => rr.boundingBoxPosition,
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L981` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L359) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L981)

```diff
-                 ee.ellipsoid = Me
+                 rr.boundingBoxPosition = Lr
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L985` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L363) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L985)

```diff
-           }, Ke, ke), (0, Be.j)(null, null, Pe, {
+           }, Yr, Fr), (0, pr.h)(null, null, xr, {
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L987` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L365) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L987)

```diff
-             name: "ellipsoidOffset",
+             name: "_files",
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L991-L992` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L369-L370) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L991-L992)

```diff
-               has: ee => "ellipsoidOffset" in ee,
-               get: ee => ee.ellipsoidOffset,
+               has: rr => "_files" in rr,
+               get: rr => rr._files,
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L994` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L372) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L994)

```diff
-                 ee.ellipsoidOffset = Me
+                 rr._files = Lr
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L998` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L376) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L998)

```diff
-           }, ie, de), (0, Be.j)(null, null, Qe, {
+           }, ir, nr), (0, pr.h)(null, null, jr, {
```

#### 26. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1000` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L378) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1000)

```diff
-             name: "checkCollisions",
+             name: "_forcedExtension",
```

#### 27. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1004-L1005` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L382-L383) · [Before (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1004-L1005)

```diff
-               has: ee => "checkCollisions" in ee,
-               get: ee => ee.checkCollisions,
+               has: rr => "_forcedExtension" in rr,
+               get: rr => rr._forcedExtension,
```

#### 28. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1007` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L385) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1007)

```diff
-                 ee.checkCollisions = Me
+                 rr._forcedExtension = Lr
```

#### 29. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1011` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L389) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1011)

```diff
-           }, me, Oe), (0, Be.j)(null, null, Fe, {
+           }, Dr, Tr), (0, pr.h)(null, null, gr, {
```

#### 30. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1013` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L391) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1013)

```diff
-             name: "applyGravity",
+             name: "_extensions",
```

#### 31. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1017-L1018` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L395-L396) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1017-L1018)

```diff
-               has: ee => "applyGravity" in ee,
-               get: ee => ee.applyGravity,
+               has: rr => "_extensions" in rr,
+               get: rr => rr._extensions,
```

#### 32. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1020` → after: `L398-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L398-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L398-L424) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1020)

```diff
-                 ee.applyGravity = Me
+                 rr._extensions = Lr
+               }
+             },
+             metadata: Kr
+           }, Jr, Wr), (0, pr.h)(null, null, cr, {
+             kind: "field",
+             name: "_textureMatrix",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "_textureMatrix" in rr,
+               get: rr => rr._textureMatrix,
+               set: (rr, Lr) => {
+                 rr._textureMatrix = Lr
+               }
+             },
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1033` → after: `L437-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L437-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/306.js#L437-L620) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/306.js#L1033)

```diff
-     Ae || (Ae = !0, (0, ve.h)("BABYLON.FreeCamera", ne))
+ 
+     function jr(rr, Lr, tr) {
+       let pr = "";
+       for (const sr of rr) pr += sr;
+       return new wr(pr, Lr, null, tr, rr)
+     }
+ 
+     function gr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const sr = Lr.useDelayedTextureLoading;
+       Lr.useDelayedTextureLoading = !1;
+       const Kr = new wr(rr, Lr, null, !1, null, null, null, void 0, !0, tr, pr);
+       return Lr.useDelayedTextureLoading = sr, Kr
+     }
+ 
+ ... (168 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   43268: (ee, Me, Pe) => {
+   42970: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       e: () => ke
+       d: () => ur
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L16` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L8-L14) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L8-L16)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(39549),
-       Ne = Pe(39674),
-       Qe = Pe(43225),
-       Fe = Pe(43134),
-       ge = Pe(39593),
-       Ue = Pe(43197),
-       Ke = Pe(43032);
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(39282),
+       Cr = tr(42973),
+       br = tr(43019),
+       kr = tr(42942),
+       Sr = tr(42866);
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L18-L19` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L16-L17) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L18-L19)

```diff
-       var ee, Me;
-       let Pe, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be = Qe.c,
+       var rr;
+       let Lr, tr, Cr, br, Rr, Nr, yr, qr, Br, ar, er, Zr = [],
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L41-L125` → after: `L39-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L39-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L39-L76) · [Before (L41-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L41-L125)

```diff
-       return ee = class extends be {
-         get range() {
-           return this._range
-         }
-         set range(ee) {
-           this._range = ee, this._inverseSquaredRange = 1 / (this.range * this.range)
-         }
-         get intensityMode() {
-           return this._intensityMode
-         }
-         set intensityMode(ee) {
-           this._intensityMode = ee, this._computePhotometricScale()
-         }
-         get radius() {
-           return this._radius
-         }
- ... (69 more removed lines; see GitHub link above)
+       return rr = class {
+         constructor() {
+           this.keysUp = (0, pr.j)(this, Zr, [38]), this.keysUpward = ((0, pr.j)(this, vr), (0, pr.j)(this, wr, [33])), this.keysDown = ((0, pr.j)(this, xr), (0, pr.j)(this, jr, [40])), this.keysDownward = ((0, pr.j)(this, gr), (0, pr.j)(this, cr, [34])), this.keysLeft = ((0, pr.j … [truncated]
+         }
+         attachControl(rr) {
+           rr = Sr.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rM(), this._engine = this._scene.zB(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Lr => {
+             const tr = Lr.event;
+             if (!tr.metaKey)
+               if (Lr.type === kr.e.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysUpward.indexOf(tr.keyCode) || -1 !== this.keysDownward.indexOf(tr.key … [truncated]
+                   -1 === this._keys.indexOf(tr.keyCode) && this._keys.push(tr.keyCode), rr || tr.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(tr.keyCode) || -1 !== this.keysDown.indexOf(tr.keyCode) || -1 !== this.keysLeft.indexOf(tr.keyCode) || -1 !== this.keysRight.indexOf(tr.keyCode) || -1 !== this.keysUpward.indexOf(tr.keyCode) || -1 !== this.keysDownward.indexOf(t … [truncated]
+               const Lr = this._keys.indexOf(tr.keyCode);
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L130-L295` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L80) · [Before (L130-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L130-L295)

```diff
-           return "Light"
-         }
-         toString(ee) {
-           let Me = "Name: " + this.name;
-           if (Me += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-             for (let Pe = 0; Pe < this.animations.length; Pe++) Me += ", animation[0]: " + this.animations[Pe].toString(ee);
-           return Me
-         }
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.mG() || this._resyncMeshes()
-         }
-         qD(ee) {
-           super.qD(ee), this._resyncMeshes()
-         }
-         getShadowGenerator() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
- ... (150 more removed lines; see GitHub link above)
+           return "FreeCameraKeyboardMoveInput"
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L297-L299` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L82-L83) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L297-L299)

```diff
-         _reorderLightsInScene() {
-           const ee = this.oW();
-           0 != this._renderPriority && (ee.requireLightSorting = !0), this.oW().sortLightsByPriority()
+         _onLostFocus() {
+           this._keys.length = 0
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L301-L302` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L85-L86) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L301-L302)

```diff
-         areLightTexturesReady() {
-           return !0
+         getSimpleName() {
+           return "keyboard"
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L304-L305` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L88-L90) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L304-L305)

```diff
-         _isReady() {
-           return !0
+         _getLocalRotation() {
+           const rr = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * rr
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L307-L311` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L92-L96) · [Before (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L307-L311)

```diff
-       }, Me = new WeakMap, (() => {
-         const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(be[Symbol.metadata] ?? null) : void 0;
-         Pe = [(0, fe.l)()], ke = [(0, fe.l)()], ie = [(0, fe.L)()], de = [(0, fe.L)()], me = [(0, fe.L)()], Oe = [(0, fe.L)()], Re = [(0, fe.L)()], ue = [(0, fe.L)()], Ze = [(0, fe.g)("_reorderLightsInScene")], Se = [(0, fe.L)("shadowEnabled")], re = [(0, fe.L)("excludeWithLayerM … [truncated]
-           kind: "getter",
-           name: "range",
+       }, (() => {
+         const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], er = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
+           kind: "field",
+           name: "keysUp",
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L315-L316` → after: `L100-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L100-L104) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L315-L316)

```diff
-             has: ee => "range" in ee,
-             get: ee => ee.range
+             has: rr => "keysUp" in rr,
+             get: rr => rr.keysUp,
+             set: (rr, Lr) => {
+               rr.keysUp = Lr
+             }
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L319-L321` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L107-L109) · [Before (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L319-L321)

```diff
-         }, null, ve), (0, Be.j)(ee, null, Oe, {
-           kind: "getter",
-           name: "intensityMode",
+         }, Zr, vr), (0, pr.h)(null, null, tr, {
+           kind: "field",
+           name: "keysUpward",
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L325-L326` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L113-L117) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L325-L326)

```diff
-             has: ee => "intensityMode" in ee,
-             get: ee => ee.intensityMode
+             has: rr => "keysUpward" in rr,
+             get: rr => rr.keysUpward,
+             set: (rr, Lr) => {
+               rr.keysUpward = Lr
+             }
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L329-L331` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L120-L122) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L329-L331)

```diff
-         }, null, ve), (0, Be.j)(ee, null, Re, {
-           kind: "getter",
-           name: "radius",
+         }, wr, xr), (0, pr.h)(null, null, Cr, {
+           kind: "field",
+           name: "keysDown",
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L335-L336` → after: `L126-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L126-L130) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L335-L336)

```diff
-             has: ee => "radius" in ee,
-             get: ee => ee.radius
+             has: rr => "keysDown" in rr,
+             get: rr => rr.keysDown,
+             set: (rr, Lr) => {
+               rr.keysDown = Lr
+             }
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L339-L341` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L133-L135) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L339-L341)

```diff
-         }, null, ve), (0, Be.j)(ee, null, Ze, {
-           kind: "accessor",
-           name: "renderPriority",
+         }, jr, gr), (0, pr.h)(null, null, br, {
+           kind: "field",
+           name: "keysDownward",
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L345-L346` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L139-L140) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L345-L346)

```diff
-             has: ee => "renderPriority" in ee,
-             get: ee => ee.renderPriority,
+             has: rr => "keysDownward" in rr,
+             get: rr => rr.keysDownward,
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L348` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L142) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L348)

```diff
-               ee.renderPriority = Me
+               rr.keysDownward = Lr
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L352` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L146) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L352)

```diff
-         }, ye, Le), (0, Be.j)(null, null, Pe, {
+         }, cr, lr), (0, pr.h)(null, null, Rr, {
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L354` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L148) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L354)

```diff
-           name: "diffuse",
+           name: "keysLeft",
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L358-L359` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L152-L153) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L358-L359)

```diff
-             has: ee => "diffuse" in ee,
-             get: ee => ee.diffuse,
+             has: rr => "keysLeft" in rr,
+             get: rr => rr.keysLeft,
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L361` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L155) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L361)

```diff
-               ee.diffuse = Me
+               rr.keysLeft = Lr
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L365` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L159) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L365)

```diff
-         }, ne, Ae), (0, Be.j)(null, null, ke, {
+         }, fr, ur), (0, pr.h)(null, null, Nr, {
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L367` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L161) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L367)

```diff
-           name: "specular",
+           name: "keysRight",
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L371-L372` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L165-L166) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L371-L372)

```diff
-             has: ee => "specular" in ee,
-             get: ee => ee.specular,
+             has: rr => "keysRight" in rr,
+             get: rr => rr.keysRight,
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L374` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L168) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L374)

```diff
-               ee.specular = Me
+               rr.keysRight = Lr
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L378` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L172) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L378)

```diff
-         }, ae, oe), (0, Be.j)(null, null, ie, {
+         }, Hr, Er), (0, pr.h)(null, null, yr, {
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L380` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L174) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L380)

```diff
-           name: "falloffType",
+           name: "rotationSpeed",
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L384-L385` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L178-L179) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L384-L385)

```diff
-             has: ee => "falloffType" in ee,
-             get: ee => ee.falloffType,
+             has: rr => "rotationSpeed" in rr,
+             get: rr => rr.rotationSpeed,
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L387` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L181) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L387)

```diff
-               ee.falloffType = Me
+               rr.rotationSpeed = Lr
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L391` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L185) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L391)

```diff
-         }, we, Je), (0, Be.j)(null, null, de, {
+         }, Yr, Fr), (0, pr.h)(null, null, qr, {
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L393` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L187) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L393)

```diff
-           name: "intensity",
+           name: "keysRotateLeft",
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L397-L398` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L191-L192) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L397-L398)

```diff
-             has: ee => "intensity" in ee,
-             get: ee => ee.intensity,
+             has: rr => "keysRotateLeft" in rr,
+             get: rr => rr.keysRotateLeft,
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L400` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L194) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L400)

```diff
-               ee.intensity = Me
+               rr.keysRotateLeft = Lr
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L404` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L198) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L404)

```diff
-         }, Xe, le), (0, Be.j)(null, null, ue, {
+         }, ir, nr), (0, pr.h)(null, null, Br, {
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L406` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L200) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L406)

```diff
-           name: "_renderPriority",
+           name: "keysRotateRight",
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L410-L411` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L204-L205) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L410-L411)

```diff
-             has: ee => "_renderPriority" in ee,
-             get: ee => ee._renderPriority,
+             has: rr => "keysRotateRight" in rr,
+             get: rr => rr.keysRotateRight,
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L413` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L207) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L413)

```diff
-               ee._renderPriority = Me
+               rr.keysRotateRight = Lr
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L417` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L211) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L417)

```diff
-         }, Ge, Ve), (0, Be.j)(null, null, Se, {
+         }, Dr, Tr), (0, pr.h)(null, null, ar, {
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L419` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L213) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L419)

```diff
-           name: "_shadowEnabled",
+           name: "keysRotateUp",
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L423-L424` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L217-L218) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L423-L424)

```diff
-             has: ee => "_shadowEnabled" in ee,
-             get: ee => ee._shadowEnabled,
+             has: rr => "keysRotateUp" in rr,
+             get: rr => rr.keysRotateUp,
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L426` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L220) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L426)

```diff
-               ee._shadowEnabled = Me
+               rr.keysRotateUp = Lr
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L430` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L224) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L430)

```diff
-         }, Ce, We), (0, Be.j)(null, null, re, {
+         }, Jr, Wr), (0, pr.h)(null, null, er, {
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L432` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L226) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L432)

```diff
-           name: "_excludeWithLayerMask",
+           name: "keysRotateDown",
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L436-L437` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L230-L231) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L436-L437)

```diff
-             has: ee => "_excludeWithLayerMask" in ee,
-             get: ee => ee._excludeWithLayerMask,
+             has: rr => "keysRotateDown" in rr,
+             get: rr => rr.keysRotateDown,
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L439` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L233) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L439)

```diff
-               ee._excludeWithLayerMask = Me
+               rr.keysRotateDown = Lr
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L443` → after: `L237-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L237-L333) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L443)

```diff
-         }, Ye, Te), (0, Be.j)(null, null, Ie, {
+         }, Pr, or), Kr && Object.defineProperty(rr, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Kr
+         })
+       })(), rr
+     })();
+     br.d.FreeCameraKeyboardMoveInput = Rr;
+     var Nr = tr(39312),
+       yr = tr(42940);
+     let qr = (() => {
+       var rr;
+       let Lr, tr, Kr = [],
+         Cr = [],
+         br = [],
+ ... (81 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L445` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L335) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L445)

```diff
-           name: "_includeOnlyWithLayerMask",
+           name: "buttons",
```

#### 49. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L449-L450` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/307.js#L339-L340) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/307.js#L449-L450)

```diff
-             has: ee => "_includeOnlyWithLayerMask" in ee,
-             get: ee => ee._includeOnlyWithLayerMask,
+             has: rr => "buttons" in rr,
+             get: rr => rr.buttons,
```
