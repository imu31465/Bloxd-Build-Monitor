# Changed — Bundle Modifications Report (Part 017 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `17 / 76` (**312** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 86. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L634-L636` → after: `L9042-L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9042-L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9042-L9066) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L634-L636)

```diff
-         _updateCache(WW) {}
-         _isSynchronized() {
-           return !0
+         let PC = !1;
+         if (this.renderTargetsEnabled) {
+           let CC;
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             oC.j.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const DC = this.getBoundingBoxRenderer?.();
+             for (let lC = 0; lC < this._renderTargets.length; lC++) {
+               const oC = this._renderTargets.data[lC];
+               if (oC._shouldRender()) {
+                 this._renderId++;
+                 const lC = oC.activeCamera && oC.activeCamera !== this.activeCamera;
+                 DC && !CC && (CC = DC.renderList.length > 0 ? DC.renderList.data.slice() : [], CC.length = DC.renderList.length), oC.render(lC, this.dumpNextRenderTargets), PC = !0
+               }
+             }
+             DC && CC && (DC.renderList.data = CC, DC.renderList.length = CC.length), oC.j.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L638-L639` → after: `L9068-L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9068-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9068-L9070) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L638-L639)

```diff
-         _markSyncedWithParent() {
-           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
+         PC && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || CC._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let oC = 0, KC = this._beforeCameraDrawStage; oC < KC.length; oC++) {
+           KC[oC].action(this.activeCamera)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L641-L642` → after: `L9072-L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9072-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9072-L9076) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L641-L642)

```diff
-         isSynchronizedWithParent() {
-           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const AC = aC.snapshotRendering && 1 === aC.snapshotRenderingMode;
+         AC && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !AC), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let oC = 0, KC = this._afterCameraDrawStage; oC < KC.length; oC++) {
+           KC[oC].action(this.activeCamera)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L644-L645` → after: `L9078-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9078-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9078-L9080) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L644-L645)

```diff
-         isSynchronized() {
-           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
+         if (this.postProcessManager && !CC._multiviewTexture) {
+           const DC = CC.outputRenderTarget ? CC.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(CC.isIntermediate, DC)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L647-L648` → after: `L9082-L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9082-L9083) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L647-L648)

```diff
-         isReady() {
-           return this._nodeDataStorage._isReady
+         for (let oC = 0, KC = this._afterCameraPostProcessStage; oC < KC.length; oC++) {
+           KC[oC].action(this.activeCamera)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L650-L651` → after: `L9085-L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9085-L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9085-L9093) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L650-L651)

```diff
-         xOW(WW) {
-           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
+       }
+       _processSubCameras(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === CC.cameraRigMode || CC._renderingMultiview) return CC._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(CC, void 0, DC), void this.onAfterRenderCameraObservable.notifyObservers(CC);
+         if (CC._useMultiviewToSingleView) this._renderMultiviewToSingleView(CC);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(CC);
+           for (let DC = 0; DC < CC._rigCameras.length; DC++) this._renderForCamera(CC._rigCameras[DC], CC)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L653-L654` → after: `L9095-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9095-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9095-L9113) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L653-L654)

```diff
-         isEnabled() {
-           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
+         this._activeCamera = CC, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(CC)
+       }
+       _checkIntersections() {
+         for (let CC = 0; CC < this._meshesForIntersections.length; CC++) {
+           const DC = this._meshesForIntersections.data[CC];
+           if (DC.actionManager)
+             for (let CC = 0; DC.actionManager && CC < DC.actionManager.actions.length; CC++) {
+               const lC = DC.actionManager.actions[CC];
+               if (12 === lC.trigger || 13 === lC.trigger) {
+                 const CC = lC.getTriggerParameter(),
+                   oC = CC.mesh ? CC.mesh : CC,
+                   aC = oC.QLC(DC, CC.usePreciseIntersection),
+                   PC = DC._intersectionsInProgress.indexOf(oC);
+                 aC && -1 === PC ? 12 === lC.trigger ? (lC._executeCurrent(QC.CreateNew(DC, void 0, oC)), DC._intersectionsInProgress.push(oC)) : 13 === lC.trigger && DC._intersectionsInProgress.push(oC) : !aC && PC > -1 && (13 === lC.trigger && lC._executeCurrent(QC.CreateNew(DC, … [truncated]
+                   const DC = CC.mesh ? CC.mesh : CC;
+                   return oC === DC
+ ... (3 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L656-L658` → after: `L9115-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9115-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9115-L9130) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L656-L658)

```diff
-         _hasEffectiveEnabledStateObservers() {
-           const WW = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
-           return !!WW && WW.hasObservers()
+       }
+       _advancePhysicsEngineStep(CC) {}
+       _animate(CC) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let CC = Math.max(Pl.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Pl.MaxDeltaTime)) + this._timeAccumulator;
+           const DC = this._engine.getTimeStep(),
+             lC = 1e3 / DC / 1e3;
+           let oC = 0;
+           const aC = this._engine.getLockstepMaxSteps();
+           let PC = Math.floor(CC / DC);
+           for (PC = Math.min(PC, aC); CC > 0 && oC < PC;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = DC * lC, this._animate(DC), this.onAfterAnimationsObservable.notifyObservers(this), this.JG && this._advancePhysicsEngineStep(DC), this.onAfterStepO … [truncated]
+           this._timeAccumulator = CC < 0 ? 0 : CC
+         } else {
+           const CC = this.useConstantAnimationDeltaTime ? 16 : Math.max(Pl.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Pl.MaxDeltaTime));
+           this._animationRatio = .06 * CC, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.JG && this._advancePhysicsEngineStep(CC)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L660-L667` → after: `L9132-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9132-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9132-L9140) · [Before (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L660-L667)

```diff
-         _syncParentEnabledState() {
-           const WW = this._hasEffectiveEnabledStateObservers(),
-             iW = WW ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
-             for (const OW of this._children) OW._syncParentEnabledState();
-           if (WW) {
-             const WW = this.isEnabled();
-             WW !== iW && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(WW)
+       }
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       }
+       _checkCameraRenderTarget(CC) {
+         if (CC?.outputRenderTarget && !CC?.isRigCamera && (CC.outputRenderTarget._cleared = !1), CC?.rigCameras?.length)
+           for (let DC = 0; DC < CC.rigCameras.length; ++DC) {
+             const lC = CC.rigCameras[DC].outputRenderTarget;
+             lC && (lC._cleared = !1)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L670-L676` → after: `L9160-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9160-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9160-L9169) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L670-L676)

```diff
-         WK(WW) {
-           if (this._nodeDataStorage._isEnabled === WW) return;
-           const iW = this._hasEffectiveEnabledStateObservers(),
-             OW = iW ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = WW, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(WW), iW) {
-             const WW = this.isEnabled();
-             WW !== OW && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(WW)
+       }
+       _renderWithFrameGraphAfterBeforeRender(CC) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const DC = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), oC.j.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let CC = 0; CC < this._renderTargets.length; CC++) {
+             const lC = this._renderTargets.data[CC],
+               oC = lC.activeCamera || DC;
+             this._renderRenderTarget(lC, oC, !0, this.dumpNextRenderTargets)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L679-L680` → after: `L9173-L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9173-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9173-L9175) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L679-L680)

```diff
-         isDescendantOf(WW) {
-           return !!this.parent && (this.parent === WW || this.parent.isDescendantOf(WW))
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let lC = 0, oC = this._beforeClearStage; lC < oC.length; lC++) {
+           oC[lC].action()
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L682-L688` → after: `L9177-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9177-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9177-L9189) · [Before (L682-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L682-L688)

```diff
-         _getDescendants(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             OW = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let mW = 0; mW < this._children.length; mW++) {
-               const EW = this._children[mW];
-               OW && !OW(EW) || WW.push(EW), iW || EW._getDescendants(WW, !1, OW)
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const DC = this.getActiveMeshCandidates(),
+             lC = DC.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let CC = 0; CC < lC; CC++) {
+                 const lC = DC.data[CC];
+                 lC._internalAbstractMeshDataInfo._wasActiveLastFrame && lC.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const CC = this._activeParticleSystems.length;
+               for (let DC = 0; DC < CC; DC++) this._activeParticleSystems.data[DC].animate()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L691-L697` → after: `L9206-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9206-L9213) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L691-L697)

```diff
-         getDescendants(WW, iW) {
-           const OW = [];
-           return this._getDescendants(OW, WW, iW), OW
-         }
-         getChildMeshes(WW, iW) {
-           const OW = [];
-           return this._getDescendants(OW, WW, (WW => (!iW || iW(WW)) && void 0 !== WW.cullingStrategy)), OW
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, CC._shouldRender()) {
+           if (this._renderId++, this.activeCamera = DC, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), CC.render(lC, oC)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L699-L701` → after: `L9215-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9215-L9225) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L699-L701)

```diff
-         getChildren(WW) {
-           let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(iW, WW)
+         this._intermediateRendering = !1
+       }
+       render() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.jT) return;
+         const lC = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(CC, DC)
+         } finally {
+           this._renderingMeshEvaluationDepth = lC
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L703-L704` → after: `L9227-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9227-L9233) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L703-L704)

```diff
-         _setReady(WW) {
-           WW !== this._nodeDataStorage._isReady && (WW ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
+       }
+       _renderFrame(CC, DC) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), yC.c.YV = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const lC of this.activeCameras) this._checkCameraRenderTarget(lC);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let lC = 0, oC = this._beforeCameraUpdateStage; lC < oC.length; lC++) {
+           oC[lC].action()
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L706-L709` → after: `L9235-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9235-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9235-L9262) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L706-L709)

```diff
-         getAnimationByName(WW) {
-           for (let iW = 0; iW < this.animations.length; iW++) {
-             const OW = this.animations[iW];
-             if (OW.name === WW) return OW
+         if (CC)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let lC = 0; lC < this.activeCameras.length; lC++) {
+               const CC = this.activeCameras[lC];
+               if (CC.update(), 0 !== CC.cameraRigMode)
+                 for (let DC = 0; DC < CC._rigCameras.length; DC++) CC._rigCameras[DC].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let lC = 0; lC < this.activeCamera._rigCameras.length; lC++) this.activeCamera._rigCameras[lC].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(CC, DC);
+         else {
+           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
+           const CC = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
+           if (this.renderTargetsEnabled) {
+             oC.j.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             for (let DC = 0; DC < this.customRenderTargets.length; DC++) {
+               const lC = this.customRenderTargets[DC],
+ ... (12 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L711` → after: `L9264-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9264-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9264-L9273) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L711)

```diff
-           return null
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let DC = 0; DC < this.activeCameras.length; DC++) this._processSubCameras(this.activeCameras[DC], DC > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let lC = 0, oC = this._afterRenderStage; lC < oC.length; lC++) {
+           oC[lC].action()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L713-L716` → after: `L9275-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9275-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9275-L9278) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L713-L716)

```diff
-         createAnimationRange(iW, OW, mW) {
-           if (!this._ranges[iW]) {
-             this._ranges[iW] = WW._AnimationRangeFactory(iW, OW, mW);
-             for (let WW = 0, EW = this.animations.length; WW < EW; WW++) this.animations[WW] && this.animations[WW].createRange(iW, OW, mW)
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let CC = 0; CC < this._toBeDisposed.length; CC++) {
+             const DC = this._toBeDisposed[CC];
+             DC && DC.dispose()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L719-L722` → after: `L9282-L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9282-L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9282-L9294) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L719-L722)

```diff
-         deleteAnimationRange(WW) {
-           let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let OW = 0, mW = this.animations.length; OW < mW; OW++) this.animations[OW] && this.animations[OW].deleteRange(WW, iW);
-           this._ranges[WW] = null
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let CC = 0; CC < this.materials.length; CC++) this.materials[CC].freeze()
+       }
+       unfreezeMaterials() {
+         for (let CC = 0; CC < this.materials.length; CC++) this.materials[CC].unfreeze()
+       }
+       dispose() {
+         if (this.jT) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const CC of this._activeAnimatables) CC.onAnimationEndObservable.clear(), CC.onAnimationEnd = null;
+           this.stopAllAnimations()
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L724-L725` → after: `L9296-L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9296-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9296-L9303) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L724-L725)

```diff
-         getAnimationRange(WW) {
-           return this._ranges[WW] || null
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const CC = this._activeRequests.slice();
+         for (const PC of CC) PC.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.DH.notifyObservers(this)
+         } catch (aC) {
+           Cl.c.Error("An error occurred while calling onDisposeObservable!", aC)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L727-L733` → after: `L9305-L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9305-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9305-L9320) · [Before (L727-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L727-L733)

```diff
-         clone(iW, OW, mW) {
-           const EW = wW.d.Clone((() => new WW(iW, this.bD())), this);
-           if (OW && (EW.parent = OW), !mW) {
-             const WW = this.getDescendants(!0);
-             for (let OW = 0; OW < WW.length; OW++) {
-               const mW = WW[OW];
-               mW.clone(iW + "." + mW.name, EW)
+         this.detachControl();
+         const DC = this._engine.getInputElement?.();
+         if (DC)
+           for (let PC = 0; PC < this.cameras.length; PC++) this.cameras[PC].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (CC => CC.dispose(!0))), this._disp … [truncated]
+         const lC = this.cameras;
+         this._disposeList(lC), this._disposeList(this.KU), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         let oC = this._engine.scenes.indexOf(this);
+         if (oC > -1 && this._engine.scenes.splice(oC, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, yC.j)(), EC.b._LastCreatedScene === this) {
+           EC.b._LastCreatedScene = null;
+           let CC = EC.b.Instances.length - 1;
+           for (; CC >= 0;) {
+             const DC = EC.b.Instances[CC];
+             if (DC.scenes.length > 0) {
+               EC.b._LastCreatedScene = DC.scenes[this._engine.scenes.length - 1];
+               break
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L738-L742` → after: `L9325-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9325-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9325-L9339) · [Before (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L738-L742)

```diff
-         getAnimationRanges() {
-           const WW = [];
-           let iW;
-           for (iW in this._ranges) WW.push(this._ranges[iW]);
-           return WW
+         oC = this._engine._virtualScenes.indexOf(this), oC > -1 && this._engine._virtualScenes.splice(oC, 1), this._engine.wipeCaches(!0), this.DH.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(CC, DC) {
+         const lC = CC.slice(0);
+         DC = DC ?? (CC => CC.dispose());
+         for (const oC of lC) DC(oC);
+         CC.length = 0
+       }
+       get jT() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let CC = 0; CC < this.meshes.length; CC++) {
+           const DC = this.meshes[CC].geometry;
+           DC && DC.clearCachedData()
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L744-L746` → after: `L9341-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9341-L9344) · [Before (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L744-L746)

```diff
-         beginAnimation(WW, iW, OW, mW) {
-           const EW = this.getAnimationRange(WW);
-           return EW ? this._scene.beginAnimation(this, EW.from, EW.to, iW, OW, mW) : null
+       }
+       cleanCachedTextureBuffer() {
+         for (const CC of this.textures) {
+           CC._buffer && (CC._buffer = null)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L748-L756` → after: `L9346-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9346-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9346-L9357) · [Before (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L748-L756)

```diff
-         serializeAnimationRanges() {
-           const WW = [];
-           for (const iW in this._ranges) {
-             const OW = this._ranges[iW];
-             if (!OW) continue;
-             const mW = {};
-             mW.name = iW, mW.from = OW.from, mW.to = OW.to, WW.push(mW)
-           }
-           return WW
+       }
+       getWorldExtends(CC) {
+         const DC = new bC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           lC = new bC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         CC = CC || (() => !0);
+         const oC = this.meshes.filter(CC);
+         for (const aC of oC) {
+           if (aC.computeWorldMatrix(!0), !aC.PU || 0 === aC.PU.length || aC.infiniteDistance) continue;
+           const CC = aC.cW(),
+             oC = CC.boundingBox.minimumWorld,
+             PC = CC.boundingBox.maximumWorld;
+           bC.k.CheckExtends(oC, DC, lC), bC.k.CheckExtends(PC, DC, lC)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L758-L802` → after: `L9359-L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9359-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9359-L9364) · [Before (L758-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L758-L802)

```diff
-         computeWorldMatrix(WW) {
-           return this._worldMatrix || (this._worldMatrix = EW.d.Identity()), this._worldMatrix
-         }
-         dispose(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !WW) {
-             const OW = this.getDescendants(!0);
-             for (const mW of OW) mW.dispose(WW, iW)
-           }
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.jD.notifyObservers(this), this.jD.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const OW of this._behaviors) OW.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(WW, iW, OW) {
-           if (iW.kj)
-             for (let mW = 0; mW < iW.kj.length; mW++) {
- ... (29 more removed lines; see GitHub link above)
+         return DC.x === Number.MAX_VALUE ? {
+           min: bC.k.Zero(),
+           max: bC.k.Zero()
+         } : {
+           min: DC,
+           max: lC
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L804-L875` → after: `L9366-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9366-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9366-L9623) · [Before (L804-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L804-L875)

```diff
-       }, (() => {
-         const EW = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         iW = [(0, NW.M)()], OW = [(0, NW.M)()], ZW = [(0, NW.M)()], xW = [(0, NW.M)()], lW = [(0, NW.M)()], (0, mW.e)(null, null, iW, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "name" in WW,
-             get: WW => WW.name,
-             set: (WW, iW) => {
-               WW.name = iW
-             }
-           },
-           metadata: EW
-         }, AW, bW), (0, mW.e)(null, null, OW, {
- ... (56 more removed lines; see GitHub link above)
+       }
+       createPickingRay(CC, DC, lC, oC) {
+         throw (0, xC.l)("Ray")
+       }
+       createPickingRayToRef(CC, DC, lC, oC, aC) {
+         throw (0, xC.l)("Ray")
+       }
+       createPickingRayInCameraSpace(CC, DC, lC) {
+         throw (0, xC.l)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(CC, DC, lC, oC) {
+         throw (0, xC.l)("Ray")
+       }
+       yk(CC, DC, lC, oC, aC, PC) {
+         const AC = (0, xC.l)("Ray", !0);
+         return AC && Cl.c.Warn(AC), new kC.d
+ ... (242 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L877-L880` → after: `L9625-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9625-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/294.js#L9625-L9692) · [Before (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/294.js#L877-L880)

```diff
-       })(), WW._AnimationRangeFactory = (WW, iW, OW) => {
-         throw (0, cW.o)("AnimationRange")
-       }, WW._NodeConstructors = {}, WW
-     })()
+       }
+       clear() {
+         this.length = 0
+       }
+     }
+   },
+   42530: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC,
+       f: () => KC,
+       g: () => oC,
+       k: () => aC,
+       l: () => PC
+     });
+ 
+     function oC(CC, DC, lC, oC, aC, PC) {
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [295, 677];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   42569: (WW, iW, OW) => {
+   42376: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L6)

```diff
-       b: () => fW
+       d: () => oC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L19-L20` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L10) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L19-L20)

```diff
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L22-L23` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L12-L13) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L22-L23)

```diff
-       get name() {
-         return "AutoRotation"
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L25-L343` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L15-L16) · [Before (L25-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L25-L343)

```diff
-       set zoomStopsAnimation(WW) {
-         this._zoomStopsAnimation = WW
-       }
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
-       }
-       set idleRotationSpeed(WW) {
-         this._idleRotationSpeed = WW
-       }
-       get idleRotationSpeed() {
-         return this._idleRotationSpeed
-       }
-       set idleRotationWaitTime(WW) {
-         this._idleRotationWaitTime = WW
-       }
-       get idleRotationWaitTime() {
- ... (303 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L346-L2135` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L19) · [Before (L346-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L346-L2135)

```diff
-     UW.EasingFunction = new class extends AW {
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = WW
-       }
-       easeInCore(WW) {
-         return this.exponent <= 0 ? WW : (Math.exp(this.exponent * WW) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, UW.EasingMode = AW.EASINGMODE_EASEINOUT, UW.IgnoreBoundsSizeMode = 0, UW.FitFrustumSidesMode = 1;
-     var kW = OW(41723),
-       sW = OW(41719),
-       MW = OW(41753),
-       KW = OW(41620);
-     let SW = (() => {
-         var WW;
-         let iW, OW = [],
- ... (1774 more removed lines; see GitHub link above)
+     oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2137-L2147` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L21-L23) · [Before (L2137-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L2137-L2147)

```diff
-   41760: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW.c
-     });
-     var mW = OW(41765);
-     (0, mW.e)()
-   },
-   41765: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => tW,
-       e: () => xW
+   65051: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       postprocessVertexShader: () => AC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2149-L2235` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/295.js#L25-L31) · [Before (L2149-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/295.js#L2149-L2235)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38241),
-       PW = OW(38372),
-       LW = OW(41773),
-       cW = OW(41732),
-       wW = OW(38299);
-     let tW = (() => {
-         var WW;
-         let iW, OW, cW = LW.b,
-           wW = [],
-           tW = [],
-           ZW = [],
-           xW = [];
-         return WW = class extends cW {
-           constructor(WW, iW, OW, EW) {
- ... (71 more removed lines; see GitHub link above)
+     var oC = lC(42376);
+     const aC = "postprocessVertexShader",
+       PC = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   41912: (WW, iW, OW) => {
+   42614: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L6)

```diff
-       b: () => EW
+       b: () => hC,
+       e: () => cC,
+       f: () => LC,
+       j: () => kC,
+       m: () => vC,
+       o: () => KC,
+       p: () => bC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L14-L15) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L8)

```diff
-     var mW = OW(41523);
+     var oC = lC(40814),
+       aC = lC(42619);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L10-L34` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L17-L21) · [Before (L10-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L10-L34)

```diff
-     function EW(WW) {
-       return class extends WW {
-         constructor() {
-           super(...arguments);
-           const WW = new.target;
-           if (!WW[Symbol.metadata]) {
-             const iW = Object.getPrototypeOf(WW)?.[Symbol.metadata];
-             WW[Symbol.metadata] = iW ? Object.create(iW) : {}
-           }
-           const iW = (0, mW.b)(WW[Symbol.metadata]);
-           iW._imageProcessingConfiguration || (iW._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
-         }
-         get imageProcessingConfiguration() {
- ... (9 more removed lines; see GitHub link above)
+     function PC(CC, DC, lC, oC) {
+       switch (DC) {
+         case 5120: {
+           let DC = CC.getInt8(lC);
+           return oC && (DC = Math.max(DC / 127, -1)), DC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L36-L37` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L23-L25) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L36-L37)

```diff
-         get cameraColorCurvesEnabled() {
-           return this.imageProcessingConfiguration.colorCurvesEnabled
+         case 5121: {
+           let DC = CC.getUint8(lC);
+           return oC && (DC /= 255), DC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L39-L40` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L27-L29) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L39-L40)

```diff
-         set cameraColorCurvesEnabled(WW) {
-           this.imageProcessingConfiguration.colorCurvesEnabled = WW
+         case 5122: {
+           let DC = CC.getInt16(lC, !0);
+           return oC && (DC = Math.max(DC / 32767, -1)), DC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L42-L43` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L31-L33) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L42-L43)

```diff
-         get cameraColorGradingEnabled() {
-           return this.imageProcessingConfiguration.colorGradingEnabled
+         case 5123: {
+           let DC = CC.getUint16(lC, !0);
+           return oC && (DC /= 65535), DC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L45-L67` → after: `L35-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L35-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L35-L107) · [Before (L45-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L45-L67)

```diff
-         set cameraColorGradingEnabled(WW) {
-           this.imageProcessingConfiguration.colorGradingEnabled = WW
-         }
-         get cameraToneMappingEnabled() {
-           return this._imageProcessingConfiguration.toneMappingEnabled
-         }
-         set cameraToneMappingEnabled(WW) {
-           this._imageProcessingConfiguration.toneMappingEnabled = WW
-         }
-         get cameraExposure() {
-           return this._imageProcessingConfiguration.exposure
-         }
-         set cameraExposure(WW) {
-           this._imageProcessingConfiguration.exposure = WW
-         }
-         get cameraContrast() {
- ... (7 more removed lines; see GitHub link above)
+         case 5131:
+           return (0, aC.d)(CC.getUint16(lC, !0));
+         case 5124:
+           return CC.getInt32(lC, !0);
+         case 5125:
+           return CC.getUint32(lC, !0);
+         case 5126:
+           return CC.getFloat32(lC, !0);
+         default:
+           throw new Error(`Invalid component type ${DC}`)
+       }
+     }
+ 
+     function AC(CC, DC, lC, oC, PC) {
+       switch (DC) {
+         case 5120:
+ ... (57 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L69-L70` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L109-L116) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L69-L70)

```diff
-         set cameraColorGradingTexture(WW) {
-           this._imageProcessingConfiguration.colorGradingTexture = WW
+       } else {
+         const kC = ArrayBuffer.isView(CC) ? new DataView(CC.buffer, CC.byteOffset, CC.byteLength) : new DataView(CC),
+           QC = KC(aC);
+         for (let CC = 0; CC < LC; CC += oC) {
+           for (let CC = 0, lC = DC; CC < oC; CC++, lC += QC) cC[CC] = hC[CC] = PC(kC, aC, lC, vC);
+           bC(hC, CC);
+           for (let CC = 0, lC = DC; CC < oC; CC++, lC += QC) cC[CC] !== hC[CC] && AC(kC, aC, lC, vC, hC[CC]);
+           DC += lC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L72-L73` → after: `L118-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L118-L133) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L72-L73)

```diff
-         get cameraColorCurves() {
-           return this._imageProcessingConfiguration.colorCurves
+       }
+     }
+ 
+     function vC(CC, DC, lC, aC, PC, AC, vC, bC) {
+       const cC = DC * KC(lC),
+         hC = vC * DC;
+       if (5126 !== lC || PC !== cC) {
+         const oC = new Float32Array(hC);
+         return LC(CC, aC, PC, DC, lC, hC, AC, ((CC, lC) => {
+           for (let aC = 0; aC < DC; aC++) oC[lC + aC] = CC[aC]
+         })), oC
+       }
+       if (!(CC instanceof Array || CC instanceof Float32Array) || 0 !== aC || CC.length !== hC) {
+         if (CC instanceof Array) {
+           const DC = aC / 4;
+           return CC.slice(DC, DC + hC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L75-L76` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L135-L137) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L75-L76)

```diff
-         set cameraColorCurves(WW) {
-           this._imageProcessingConfiguration.colorCurves = WW
+         if (ArrayBuffer.isView(CC)) {
+           const DC = CC.byteOffset + aC;
+           return 0 !== (3 & DC) && (oC.c.Warn("Float array must be aligned to 4-bytes border"), bC = !0), bC ? new Float32Array(CC.buffer.slice(DC, DC + hC * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(CC.buffer, DC, hC)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L88-L91` → after: `L144-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L144-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L144-L178) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L88-L91)

```diff
-     function EW(WW) {
-       return class extends WW {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
+     function bC(CC, DC, lC, aC, PC, AC, vC) {
+       const bC = KC(lC),
+         cC = function(CC) {
+           switch (CC) {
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
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L95-L97` → after: `L197-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L197-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L197-L225) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L95-L97)

```diff
-     class NW extends mW.c {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
+ 
+     function cC(CC, DC, lC, aC, PC, AC, vC, bC) {
+       const cC = DC * KC(lC),
+         hC = vC * DC;
+       if (bC.length !== hC) throw new Error("Output length is not valid");
+       if (5126 === lC && PC === cC)
+         if (CC instanceof Array) {
+           const DC = aC / 4;
+           bC.set(CC, DC)
+         } else if (ArrayBuffer.isView(CC)) {
+         const DC = CC.byteOffset + aC;
+         if (0 !== (3 & DC)) return oC.c.Warn("Float array must be aligned to 4-bytes border"), void bC.set(new Float32Array(CC.buffer.slice(DC, DC + hC * Float32Array.BYTES_PER_ELEMENT)));
+         const lC = new Float32Array(CC.buffer, DC, hC);
+         bC.set(lC)
+       } else {
+         const DC = new Float32Array(CC, aC, hC);
+ ... (13 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L101` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L237) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L101)

```diff
-   41873: (WW, iW, OW) => {
+   42411: (CC, DC, lC) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L103` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L239-L243) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L103)

```diff
-       c: () => ZW
+       e: () => uC,
+       i: () => nC,
+       q: () => wC,
+       m: () => TC,
+       u: () => dC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L105-L112` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L245) · [Before (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L105-L112)

```diff
-     var mW = OW(41516),
-       EW = OW(41805),
-       NW = OW(41519),
-       PW = OW(41857),
-       LW = OW(41801),
-       cW = OW(41877),
-       wW = OW(41845);
-     class tW extends LW.c {
+     class oC {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L114` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L247) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L114)

```diff
-         super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
+         this.children = []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L116-L204` → after: `L249-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L249-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L249-L269) · [Before (L116-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L116-L204)

```diff
-     }
-     let ZW = (() => {
-       var WW, iW, OW, LW;
-       let ZW, xW, lW, AW, bW, jW, UW = cW.e,
-         kW = [],
-         sW = [],
-         MW = [],
-         KW = [],
-         SW = [],
-         YW = [],
-         yW = [],
-         TW = [],
-         JW = [],
-         hW = [],
-         HW = [],
-         nW = [];
- ... (73 more removed lines; see GitHub link above)
+       isValid(CC) {
+         return !0
+       }
+       process(CC, DC, lC) {
+         let oC = "";
+         if (this.line) {
+           let lC = this.line;
+           const aC = DC.processor;
+           if (aC) {
+             aC.lineProcessor && (lC = aC.lineProcessor(lC, DC.isFragment, DC.processingContext));
+             const oC = DC.processor?.attributeKeywordName ?? "attribute",
+               PC = DC.isFragment && DC.processor?.varyingFragmentKeywordName ? DC.processor?.varyingFragmentKeywordName : !DC.isFragment && DC.processor?.varyingVertexKeywordName ? DC.processor?.varyingVertexKeywordName : "varying";
+             if (!DC.isFragment && aC.attributeProcessor && this.line.startsWith(oC)) lC = aC.attributeProcessor(this.line, CC, DC.processingContext);
+             else if (aC.varyingProcessor && (aC.varyingCheck?.(this.line, DC.isFragment) || !aC.varyingCheck && this.line.startsWith(PC))) lC = aC.varyingProcessor(this.line, DC.isFragment, CC, DC.processingContext);
+             else if (aC.uniformProcessor && aC.uniformRegexp && aC.uniformRegexp.test(this.line)) DC.lookForClosingBracketForUniformBuffer || (lC = aC.uniformProcessor(this.line, DC.isFragment, CC, DC.processingContext));
+             else if (aC.uniformBufferProcessor && aC.uniformBufferRegexp && aC.uniformBufferRegexp.test(this.line)) DC.lookForClosingBracketForUniformBuffer || (lC = aC.uniformBufferProcessor(this.line, DC.isFragment, DC.processingContext), DC.lookForClosingBracketForUniformBuffe … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L207-L299` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L273-L276) · [Before (L207-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L207-L299)

```diff
-       }, iW = new WeakMap, OW = new WeakMap, LW = new WeakMap, (() => {
-         const iW = "function" === typeof Symbol && Symbol.metadata ? Object.create(UW[Symbol.metadata] ?? null) : void 0;
-         ZW = [(0, NW.F)("detailTexture"), (0, NW.h)("_markAllSubMeshesAsTexturesDirty")], xW = [(0, NW.M)()], lW = [(0, NW.M)()], AW = [(0, NW.M)()], bW = [(0, NW.M)(), (0, NW.h)("_markAllSubMeshesAsTexturesDirty")], jW = [(0, NW.M)(), (0, NW.h)("_markAllSubMeshesAsTexturesDirty" … [truncated]
-           kind: "accessor",
-           name: "texture",
-           static: !1,
-           private: !1,
-           access: {
-             has: WW => "texture" in WW,
-             get: WW => WW.texture,
-             set: (WW, iW) => {
-               WW.texture = iW
-             }
-           },
-           metadata: iW
-         }, kW, sW), (0, mW.e)(WW, null, bW, {
- ... (77 more removed lines; see GitHub link above)
+         for (const aC of this.children) oC += aC.process(CC, DC, lC);
+         return this.additionalDefineKey && (CC[this.additionalDefineKey] = this.additionalDefineValue || "true", lC[this.additionalDefineKey] = CC[this.additionalDefineKey]), oC
+       }
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L301-L303` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L278-L279) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L301-L303)

```diff
-       constructor(WW) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const iW in WW) Object.prototype.hasOwnProperty.call(WW, iW) && this._setDefaultValue(iW)
+       constructor() {
+         this._lines = []
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L305-L306` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L281-L282) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L305-L306)

```diff
-       get isDirty() {
-         return this._isDirty
+       get currentLine() {
+         return this._lines[this.lineIndex]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L308-L309` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L284-L285) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L308-L309)

```diff
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L311-L312` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L287-L311) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L311-L312)

```diff
-       markAsUnprocessed() {
-         this._isDirty = !0
+       set lines(CC) {
+         this._lines.length = 0;
+         for (const DC of CC) {
+           if (!DC || "\r" === DC) continue;
+           if ("#" === DC[0]) {
+             this._lines.push(DC);
+             continue
+           }
+           const CC = DC.trim();
+           if (!CC) continue;
+           if (CC.startsWith("//")) {
+             this._lines.push(DC);
+             continue
+           }
+           const lC = CC.indexOf(";");
+           if (-1 === lC) this._lines.push(CC);
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L314-L315` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L313-L320) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L314-L315)

```diff
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+     }
+     class PC extends oC {
+       process(CC, DC, lC) {
+         for (let oC = 0; oC < this.children.length; oC++) {
+           const aC = this.children[oC];
+           if (aC.isValid(CC)) return aC.process(CC, DC, lC)
+         }
+         return ""
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L317-L318` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L322-L325) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L317-L318)

```diff
-       markAsImageProcessingDirty() {
-         this._areImageProcessingDirty = !0, this._isDirty = !0
+     }
+     class AC extends oC {
+       isValid(CC) {
+         return this.testExpression.isTrue(CC)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L320-L322` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L327-L330) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L320-L322)

```diff
-       markAsLightDirty() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || WW, this._isDirty = !0
+     }
+     class KC {
+       isTrue(CC) {
+         return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L324-L325` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L332-L340) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L324-L325)

```diff
-       markAsAttributesDirty() {
-         this._areAttributesDirty = !0, this._isDirty = !0
+       static postfixToInfix(CC) {
+         const DC = [];
+         for (const lC of CC)
+           if (void 0 === KC._OperatorPriority[lC]) DC.push(lC);
+           else {
+             const CC = DC[DC.length - 1],
+               oC = DC[DC.length - 2];
+             DC.length -= 2, DC.push(`(${oC}${lC}${CC})`)
+           } return DC[DC.length - 1]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L327-L328` → after: `L342-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L342-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L342-L375) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L327-L328)

```diff
-       markAsTexturesDirty() {
-         this._areTexturesDirty = !0, this._isDirty = !0
+       static infixToPostfix(CC) {
+         const DC = KC._InfixToPostfixCache.get(CC);
+         if (DC) return DC.accessTime = Date.now(), DC.result;
+         if (!CC.includes("&&") && !CC.includes("||") && !CC.includes(")") && !CC.includes("(")) return [CC];
+         const lC = [];
+         let oC = -1;
+         const aC = () => {
+             bC = bC.trim(), "" !== bC && (lC.push(bC), bC = "")
+           },
+           PC = CC => {
+             oC < KC._Stack.length - 1 && (KC._Stack[++oC] = CC)
+           },
+           AC = () => KC._Stack[oC],
+           LC = () => -1 === oC ? "!!INVALID EXPRESSION!!" : KC._Stack[oC--];
+         let vC = 0,
+           bC = "";
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L330-L331` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L377-L379) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L330-L331)

```diff
-       markAsFresnelDirty() {
-         this._areFresnelDirty = !0, this._isDirty = !0
+       static ClearCache() {
+         const CC = Array.from(KC._InfixToPostfixCache.entries()).sort(((CC, DC) => CC[1].accessTime - DC[1].accessTime));
+         for (let DC = 0; DC < KC.InfixToPostfixCacheCleanupSize; DC++) KC._InfixToPostfixCache.delete(CC[DC][0])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L333-L334` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L381-L391) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L333-L334)

```diff
-       markAsMiscDirty() {
-         this._areMiscDirty = !0, this._isDirty = !0
+     }
+     KC.InfixToPostfixCacheLimitSize = 5e4, KC.InfixToPostfixCacheCleanupSize = 25e3, KC._InfixToPostfixCache = new Map, KC._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, KC._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class LC extends KC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = CC, this.not = DC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L336-L337` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L393-L395) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L336-L337)

```diff
-       markAsPrePassDirty() {
-         this._arePrePassDirty = !0, this._isDirty = !0
+       isTrue(CC) {
+         let DC = void 0 !== CC[this.define];
+         return this.not && (DC = !DC), DC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L339-L343` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L397-L400) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const WW of Object.keys(this)) "_" !== WW[0] && this._keys.push(WW);
-         if (this._externalProperties)
-           for (const WW in this._externalProperties) - 1 === this._keys.indexOf(WW) && this._keys.push(WW)
+     }
+     class vC extends KC {
+       isTrue(CC) {
+         return this.leftOperand.isTrue(CC) || this.rightOperand.isTrue(CC)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L345-L351` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L402-L405) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L345-L351)

```diff
-       isEqual(WW) {
-         if (this._keys.length !== WW._keys.length) return !1;
-         for (let iW = 0; iW < this._keys.length; iW++) {
-           const OW = this._keys[iW];
-           if (this[OW] !== WW[OW]) return !1
-         }
-         return !0
+     }
+     class bC extends KC {
+       isTrue(CC) {
+         return this.leftOperand.isTrue(CC) && this.rightOperand.isTrue(CC)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L353-L358` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L407-L410) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L353-L358)

```diff
-       cloneTo(WW) {
-         this._keys.length !== WW._keys.length && (WW._keys = this._keys.slice(0));
-         for (let iW = 0; iW < this._keys.length; iW++) {
-           const OW = this._keys[iW];
-           WW[OW] = this[OW]
-         }
+     }
+     class cC extends KC {
+       constructor(CC, DC, lC) {
+         super(), this.define = CC, this.operand = DC, this.testValue = lC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L360-L361` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L412-L413) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L360-L361)

```diff
-       reset() {
-         for (const WW of this._keys) this._setDefaultValue(WW)
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L363-L368` → after: `L415-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L415-L422) · [Before (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L363-L368)

```diff
-       _setDefaultValue(WW) {
-         const iW = this._externalProperties?.[WW]?.type ?? typeof this[WW],
-           OW = this._externalProperties?.[WW]?.default;
-         switch (iW) {
-           case "number":
-             this[WW] = OW ?? 0;
+       isTrue(CC) {
+         let DC = !1;
+         const lC = parseInt(void 0 != CC[this.define] ? CC[this.define] : this.define),
+           oC = parseInt(void 0 != CC[this.testValue] ? CC[this.testValue] : this.testValue);
+         if (isNaN(lC) || isNaN(oC)) return !1;
+         switch (this.operand) {
+           case ">":
+             DC = lC > oC;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L370-L371` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L424-L425) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L370-L371)

```diff
-           case "string":
-             this[WW] = OW ?? "";
+           case "<":
+             DC = lC < oC;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L373-L389` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L427-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L427-L437) · [Before (L373-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L373-L389)

```diff
-           default:
-             this[WW] = OW ?? !1
-         }
-       }
-       toString() {
-         let WW = "";
-         for (let iW = 0; iW < this._keys.length; iW++) {
-           const OW = this._keys[iW],
-             mW = this[OW];
-           switch (typeof mW) {
-             case "number":
-             case "string":
-               WW += "#define " + OW + " " + mW + "\n";
-               break;
-             default:
-               mW && (WW += "#define " + OW + "\n")
- ... (1 more removed lines; see GitHub link above)
+           case "<=":
+             DC = lC <= oC;
+             break;
+           case ">=":
+             DC = lC >= oC;
+             break;
+           case "==":
+             DC = lC === oC;
+             break;
+           case "!=":
+             DC = lC !== oC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L394-L401` → after: `L442-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L442-L451) · [Before (L394-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L394-L401)

```diff
-   },
-   41892: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => LW,
-       e: () => PW,
-       i: () => NW
-     });
-     var mW, EW = OW(38241);
+     var hC = lC(42405),
+       kC = lC(42401);
+     const QC = /defined\s*?\((.+?)\)/g,
+       rC = /defined\s*?\[(.+?)\]/g,
+       yC = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       iC = /__decl__/,
+       XC = /light\{X\}.(\w*)/g,
+       RC = /\{X\}/g,
+       EC = [],
+       xC = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L403-L407` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L453-L454) · [Before (L403-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L403-L407)

```diff
-     function NW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const mW = iW(WW);
-       if (!Number.isInteger(mW) || mW < 0 || mW > OW) throw new Error(`Invalid geometry object ID ${mW} for mesh "${WW.name}". Object IDs must be integers between 0 and 0x${OW.toString(16).toUpperCase()}.`);
-       return mW
+     function nC(CC) {
+       CC.processor && CC.processor.initializeShaders && CC.processor.initializeShaders(CC.processingContext)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L410-L475` → after: `L457-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L457-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L457-L485) · [Before (L410-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L410-L475)

```diff
-     function PW(WW, iW) {
-       const OW = iW(WW);
-       if (!Number.isInteger(OW) || OW < 0 || OW > 255 || 0 !== OW && 0 === (63 & OW)) throw new Error(`Invalid geometry mesh-blending tag ${OW} for mesh "${WW.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
-       return OW
-     }! function(WW) {
-       WW[WW.Zero = 0] = "Zero", WW[WW.One = 1] = "One", WW[WW.MaxViewZ = 2] = "MaxViewZ", WW[WW.NoClear = 3] = "NoClear"
-     }(mW || (mW = {}));
-     class LW {
-       static CreateConfiguration(WW) {
-         return LW._Configurations[WW] = {
-           defines: {},
-           previousWorldMatrices: {},
-           previousViewProjection: EW.d.Zero(),
-           currentViewProjection: EW.d.Zero(),
-           previousBones: {},
-           lastUpdateFrameId: -1,
- ... (50 more removed lines; see GitHub link above)
+     function wC(CC, DC, lC, oC) {
+       DC.processor?.preProcessShaderCode && (CC = DC.processor.preProcessShaderCode(CC, DC.isFragment)), TC(CC, DC, (CC => {
+         DC.processCodeAfterIncludes && (CC = DC.processCodeAfterIncludes(DC.isFragment ? "fragment" : "vertex", CC, DC.defines));
+         const aC = function(CC, DC, lC) {
+           let oC = function(CC, DC) {
+             if (DC.processor?.noPrecision) return CC;
+             const lC = DC.shouldUseHighPrecisionShader; - 1 === CC.indexOf("precision highp float") ? CC = lC ? "precision highp float;\n" + CC : "precision mediump float;\n" + CC : lC || (CC = CC.replace("precision highp float", "precision mediump float"));
+             return CC
+           }(CC, DC);
+           if (!DC.processor) return oC;
+           if (0 === DC.processor.shaderLanguage && -1 !== oC.indexOf("#version 3") && (oC = oC.replace("#version 300 es", ""), !DC.processor.parseGLES3)) return oC;
+           const aC = DC.defines,
+             PC = UC(DC, lC);
+           DC.processor.preProcessor && (oC = DC.processor.preProcessor(oC, aC, PC, DC.isFragment, DC.processingContext));
+           const AC = {};
+           oC = ZC(oC, PC, DC, AC), DC.processor.postProcessor && (oC = DC.processor.postProcessor(oC, aC, DC.isFragment, DC.processingContext, lC ? {
+ ... (13 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L477` → after: `L487-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L487-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L487-L510) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L477)

```diff
-       static MarkAsDirty(WW, iW) {
+     }
+ 
+     function jC(CC) {
+       const DC = /defined\((.+)\)/.exec(CC);
+       if (DC && DC.length) return new LC(DC[1].trim(), "!" === CC[0]);
+       const lC = ["==", "!=", ">=", "<=", "<", ">"];
+       let oC = "",
+         aC = 0;
+       for (oC of lC)
+         if (aC = CC.indexOf(oC), aC > -1) break;
+       if (-1 === aC) return new LC(CC);
+       const PC = CC.substring(0, aC).trim(),
+         AC = CC.substring(aC + oC.length).trim();
+       return new cC(PC, oC, AC)
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L479-L493` → after: `L512-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L512-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L512-L518) · [Before (L479-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L479-L493)

```diff
-           if (OW.hY)
-             for (const iW of OW.hY) iW._removeDrawWrapper(WW)
-       }
-       static PrepareDefines(WW, iW, OW) {
-         if (!OW._arePrePassDirty) return;
-         const mW = LW._Configurations[WW];
-         if (!mW) return;
-         OW.PREPASS = !0;
-         let EW = 0;
-         for (let NW = 0; NW < LW.GeometryTextureDescriptions.length; NW++) {
-           const WW = LW.GeometryTextureDescriptions[NW],
-             iW = WW.define,
-             PW = WW.defineIndex,
-             cW = mW.defines[PW];
-           void 0 !== cW ? (OW[iW] = !0, OW[PW] = cW, EW++) : (OW[iW] = !1, delete OW[PW])
+           if ("||" !== aC && "&&" !== aC) lC.push(aC);
+           else if (lC.length >= 2) {
+           let CC = lC[lC.length - 1],
+             DC = lC[lC.length - 2];
+           lC.length -= 2;
+           const oC = "&&" == aC ? new bC : new vC;
+           "string" === typeof CC && (CC = CC.replace(rC, "defined($1)")), "string" === typeof DC && (DC = DC.replace(rC, "defined($1)")), oC.leftOperand = "string" === typeof DC ? jC(DC) : DC, oC.rightOperand = "string" === typeof CC ? jC(CC) : CC, lC.push(oC)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L495-L511` → after: `L520-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L520-L532) · [Before (L495-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L495-L511)

```diff
-         OW.PREPASS_OBJECT_ID_R8 = mW.objectIdIsRedFormat, OW.SCENE_MRT_COUNT = mW._mrtCount ?? EW, OW.BONES_VELOCITY_ENABLED = iW.useBones && iW.computeBonesUsingShaders && iW.skeleton && !iW.skeleton.isUsingTextureForMatrices && -1 === mW.excludedSkinnedMesh.indexOf(iW)
-       }
-       static Bind(WW, iW, OW, mW, EW) {
-         const cW = LW._Configurations[WW];
-         if (!cW) return;
-         const wW = OW.bD(),
-           tW = wW.VA();
-         if (cW.reverseCulling && tW.setStateCullFaceType(wW._mirroredCameraPosition ? EW.cullBackFaces : !EW.cullBackFaces), void 0 !== cW.defines.PREPASS_OBJECT_ID_INDEX) {
-           const WW = cW.objectIdIsRedFormat ? 255 : 16777215;
-           let mW = OW.uniqueId;
-           if (cW.objectIdProvider) mW = NW(OW, cW.objectIdProvider, WW);
-           else if (mW > WW) throw new Error(`Invalid geometry object ID ${mW} for mesh "${OW.name}". Object IDs must be integers between 0 and 0x${WW.toString(16).toUpperCase()}.`);
-           iW.setFloat("objectId", mW)
-         }
-         if (void 0 !== cW.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
-           const WW = cW.meshBlendTagProvider ? PW(OW, cW.meshBlendTagProvider) : OW.meshBlendingTag;
- ... (1 more removed lines; see GitHub link above)
+         let oC = lC[lC.length - 1];
+         return "string" === typeof oC && (oC = oC.replace(rC, "defined($1)")), "string" === typeof oC ? jC(oC) : oC
+       }(aC), lC
+     }
+ 
+     function BC(CC, DC, lC, aC) {
+       let PC;
+       for (; sC(CC, lC, aC);) {
+         PC = CC.currentLine;
+         const AC = PC.substring(0, 5).toLowerCase();
+         if ("#else" === AC) {
+           const lC = new oC;
+           return DC.children.push(lC), void sC(CC, lC, aC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L513-L522` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L534-L536) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L513-L522)

```diff
-         if (void 0 !== cW.defines.PREPASS_VELOCITY_INDEX || void 0 !== cW.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
-           const WW = cW._currentWorldMatrices ?? (cW._currentWorldMatrices = {}),
-             EW = cW._worldMatrixFrameIds ?? (cW._worldMatrixFrameIds = {});
-           if (WW[OW.uniqueId] || (WW[OW.uniqueId] = mW.clone(), cW.previousWorldMatrices[OW.uniqueId] = mW.clone()), EW[OW.uniqueId] !== tW.frameId && (cW.previousWorldMatrices[OW.uniqueId].HJ(WW[OW.uniqueId]), EW[OW.uniqueId] = tW.frameId), WW[OW.uniqueId].HJ(mW), -1 === cW.last … [truncated]
-             const WW = OW.skeleton;
-             if (!WW.isUsingTextureForMatrices || -1 === iW.getUniformIndex("boneTextureInfo")) {
-               const mW = WW.getTransformMatrices(OW);
-               mW && (cW.previousBones[OW.uniqueId] || (cW.previousBones[OW.uniqueId] = mW.slice()), iW.setMatrices("mPreviousBones", cW.previousBones[OW.uniqueId]), cW.previousBones[OW.uniqueId].set(mW))
-             }
-           }
+         if ("#elif" === AC) {
+           const CC = SC(PC, 5);
+           DC.children.push(CC), lC = CC
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L526-L754` → after: `L540-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L540-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L540-L572) · [Before (L526-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L526-L754)

```diff
-     LW.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
-       name: "Velocity",
-       clearType: 0,
- ... (213 more removed lines; see GitHub link above)
+ 
+     function sC(CC, DC, lC) {
+       for (; CC.canRead;) {
+         CC.lineIndex++;
+         const aC = CC.currentLine;
+         if (aC.indexOf("#") >= 0) {
+           const oC = xC.exec(aC);
+           if (oC && oC.length) {
+             switch (oC[0]) {
+               case "#ifdef": {
+                 const oC = new PC;
+                 DC.children.push(oC);
+                 const AC = SC(aC, 6);
+                 oC.children.push(AC), BC(CC, oC, AC, lC);
+                 break
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L758` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L575) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L758)

```diff
-             break
+             continue
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L761-L817` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L578-L581) · [Before (L761-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L761-L817)

```diff
-       }
-       _collectPointNames(WW, iW) {
-         if (iW)
-           for (const OW in iW) this._codeInjectionPoints[WW] || (this._codeInjectionPoints[WW] = {}), this._codeInjectionPoints[WW][OW] = !0
-       }
-       _injectCustomCode(WW, iW) {
-         return (OW, mW) => {
-           iW && (mW = iW(OW, mW)), this._uboDeclaration && (mW = mW.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (mW = mW.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const EW = this._codeInjectionPoints?.[OW];
-           if (!EW) return mW;
-           let cW = null;
-           for (let iW in EW) {
-             let EW = "";
-             for (const mW of this._activePlugins) {
-               const LW = this._material.shaderLanguage;
-               let wW = mW.getCustomCode(OW, LW)?.[iW];
- ... (41 more removed lines; see GitHub link above)
+         const AC = new oC;
+         if (AC.line = aC, DC.children.push(AC), "#" === aC[0] && "d" === aC[1]) {
+           const CC = aC.replace(";", "").split(" ");
+           AC.additionalDefineKey = CC[1], 3 === CC.length && (AC.additionalDefineValue = CC[2])
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L823-L827` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L587-L590) · [Before (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L823-L827)

```diff
-     function wW(WW, iW) {
-       return WW.replace(/\$(\d+)/g, ((WW, OW) => {
-         const mW = Number(OW);
-         return mW < iW.length ? iW[mW] : ""
-       }))
+     function ZC(CC, DC, lC, PC) {
+       const AC = new oC,
+         KC = new aC;
+       return KC.lineIndex = -1, KC.lines = CC.split("\n"), sC(KC, AC, PC), AC.process(DC, lC, PC)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L972-L985` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L593-L598) · [Before (L972-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L972-L985)

```diff
-     function AW() {
-       lW || (lW = !0, (0, ZW.h)("BABYLON.MaterialPluginBase", xW))
-     }
-   },
-   41792: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => mW
-     });
-     class mW {
-       constructor() {
-         this.previousWorldMatrices = {}, this.previousBones = {}
-       }
-       static AddUniforms(WW) {
-         WW.push("previousWorld", "previousViewProjection", "mPreviousBones")
+     function UC(CC, DC) {
+       const lC = CC.defines,
+         oC = {};
+       for (const aC of lC) {
+         const CC = aC.replace("#define", "").replace(";", "").trim().split(" ");
+         oC[CC[0]] = CC.length > 1 ? CC[1] : ""
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L987-L992` → after: `L600-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L600-L642) · [Before (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L987-L992)

```diff
-       static AddSamplers(WW) {}
-       bindForSubMesh(WW, iW, OW, mW, EW) {
-         if (iW.prePassRenderer && iW.prePassRenderer.enabled && iW.prePassRenderer.currentRTisSceneRT && (-1 !== iW.prePassRenderer.getIndex(2) || -1 !== iW.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[OW.uniqueId] || (this.previousWorldMatrices[OW.uniqueId] = mW.clone()), this.previousViewProjection || (this.previousViewProjection = iW.getTransformMatrix().clone(), this.currentViewProjection = iW.getTransformMatrix().clone());
-           const EW = iW.VA();
-           this.currentViewProjection.updateFlag !== iW.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = EW.frameId, this.previousViewProjection.HJ(this.currentViewProjection), this.currentViewProjection.HJ(iW.getTransformMatrix())) : this._lastUpdateFrameId !== EW.fra … [truncated]
+       return 0 === CC.processor?.shaderLanguage && (oC.GL_ES = "true"), oC.__VERSION__ = CC.version, oC[CC.platformName] = "true", (0, kC.l)(oC, DC?.isNDCHalfZRange, DC?.FaC, DC?.useExactSrgbConversions), oC
+     }
+ 
+     function TC(CC, DC, lC) {
+       let oC;
+       for (EC.length = 0; null !== (oC = yC.exec(CC));) EC.push(oC);
+       let aC = [CC],
+         PC = !1;
+       for (const KC of EC) {
+         let CC = KC[1];
+         if (-1 !== CC.indexOf("__decl__") && (CC = CC.replace(iC, ""), DC.supportsUniformBuffers && (CC = CC.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), CC += "Declaration"), !DC.includesShadersStore[CC]) {
+           const oC = DC.shadersRepository + "ShadersInclude/" + CC + ".fx";
+           return void dC.loadFile(oC, (oC => {
+             DC.includesShadersStore[CC] = oC, TC(aC.join(""), DC, lC)
+           }))
+         } {
+ ... (27 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L996-L1002` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L649-L651) · [Before (L996-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L996-L1002)

```diff
-   },
-   41904: (WW, iW, OW) => {
-     function mW(WW) {
-       return class extends WW {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
-         }
+     const dC = {
+       loadFile: (CC, DC, lC, oC, aC, PC) => {
+         throw (0, hC.l)("FileTools")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1016` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L655) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1016)

```diff
-   41784: (WW, iW, OW) => {
+   42401: (CC, DC, lC) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1018-L1019` → after: `L657-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L657-L661) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1018-L1019)

```diff
-       b: () => gW,
-       f: () => eW
+       e: () => aC,
+       i: () => PC,
+       l: () => KC,
+       n: () => AC,
+       p: () => LC
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1021-L1055` → after: `L663-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L663-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L663-L667) · [Before (L1021-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1021-L1055)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(41628),
-       PW = OW(41612),
-       LW = OW(38372),
-       cW = OW(41660),
-       wW = OW(41792),
-       tW = OW(41795),
-       ZW = OW(41634),
-       xW = OW(41805),
-       lW = OW(41801),
-       AW = OW(41861),
-       bW = OW(41857),
-       jW = OW(41867),
-       UW = OW(41873),
-       kW = OW(41853),
- ... (19 more removed lines; see GitHub link above)
+     var oC = lC(42405);
+     const aC = {};
+ 
+     function PC(CC, DC) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (DC ? DC + "\n" : "") + CC
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1057-L1428` → after: `L669-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L669-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L669-L928) · [Before (L1057-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1057-L1428)

```diff
-     class dW extends((0, JW.b)(AW.e)) {}
-     let eW = (() => {
-         var WW, iW, tW, lW, yW, TW, JW, hW, HW, uW, eW, vW, gW, DW, VW, pW, fW, CW, XW, BW, qW, RW, GW, IW, aW, rW, zW, FW, QW, Wi, ii, Oi, mi;
-         let Ei, Ni, Pi, Li, ci, wi, ti, Zi, xi, li, Ai, bi, ji, Ui, ki, si, Mi, Ki, Si, Yi, yi, Ti, Ji, Hi, ni, ui, oi, di, ei, vi, gi, Di, Vi, fi, Ci, Xi, Bi, qi, Ri, Gi, Ii, ai, ri, zi, Fi, Qi, WO, iO, OO, mO, EO, NO, PO, LO, cO, wO, tO, ZO, xO, lO, AO, bO, jO, UO, kO, sO, MO,  … [truncated]
-           HO = [],
-           nO = [],
-           uO = [],
-           oO = [],
-           dO = [],
-           eO = [],
-           vO = [],
-           gO = [],
-           DO = [],
-           VO = [],
-           pO = [],
-           fO = [],
- ... (356 more removed lines; see GitHub link above)
+ 
+     function AC(CC, DC, lC, PC, AC, KC, LC) {
+       const vC = LC || aC.loadFile;
+       if (!vC) throw (0, oC.l)("FileTools");
+       return vC(CC, DC, lC, PC, AC, KC)
+     }
+ 
+     function KC(CC, DC, lC, oC) {
+       if (CC) return DC ? CC.IS_NDC_HALF_ZRANGE = "" : delete CC.IS_NDC_HALF_ZRANGE, lC ? CC.USE_REVERSE_DEPTHBUFFER = "" : delete CC.USE_REVERSE_DEPTHBUFFER, void(oC ? CC.USE_EXACT_SRGB_CONVERSIONS = "" : delete CC.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let CC = "";
+         return DC && (CC += "#define IS_NDC_HALF_ZRANGE"), lC && (CC && (CC += "\n"), CC += "#define USE_REVERSE_DEPTHBUFFER"), oC && (CC && (CC += "\n"), CC += "#define USE_EXACT_SRGB_CONVERSIONS"), CC
+       }
+     }
+ 
+     function LC(CC, DC) {
+ ... (244 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1430-L1549` → after: `L930-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L930-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L930-L1013) · [Before (L1430-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1430-L1549)

```diff
-           isReadyForSubMesh(iW, OW) {
-             let mW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             this._uniformBufferLayoutBuilt || this.buildUniformLayout();
-             const EW = OW._drawWrapper;
-             if (EW.effect && this.isFrozen && EW._wasPreviouslyReady && EW._wasPreviouslyUsingInstances === mW) return !0;
-             OW.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), OW.materialDefines = new oW(this._eventInfo.defineNames));
-             const NW = this.bD(),
-               PW = OW.materialDefines;
-             if (this._isReadyForSubMesh(OW)) return !0;
-             const LW = NW.VA();
-             if (PW._needNormals = (0, MW.U)(NW, iW, PW, !0, this._maxSimultaneousLights, this._disableLighting), !(0, MW.c)(NW, iW, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, MW.$)(NW, PW);
-             const tW = this.needAlphaBlendingForMesh(iW) && this.bD().useOrderIndependentTransparency;
-             if ((0, MW.hb)(NW, PW, this.canRenderToMRT && !tW), (0, MW.db)(NW, PW, tW), YW.d.PrepareDefines(LW.currentRenderPassId, iW, PW), PW._areTexturesDirty) {
-               this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, PW._needUVs = !1;
-               for (let WW = 1; WW <= 6; ++WW) PW["MAINUV" + WW] = !1;
- ... (104 more removed lines; see GitHub link above)
+         };
+         if (cC?._features.forceBitmapOverHTMLImageElement) return uC(PC, (oC => {
+           cC.createImageBitmap(new Blob([oC], {
+             type: KC
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...bC
+           }).then((CC => {
+             DC(CC), hC && URL.revokeObjectURL(PC)
+           })).catch((DC => {
+             lC && lC("Error while trying to load image: " + CC, DC)
+           }))
+         }), void 0, aC || void 0, !0, ((CC, DC) => {
+           kC(DC)
+         })), null;
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1557-L1585` → after: `L1016-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1016-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1016-L1097) · [Before (L1557-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1557-L1585)

```diff
-           bindForSubMesh(iW, OW, mW) {
-             const EW = this.bD(),
-               NW = mW.materialDefines;
-             if (!NW) return;
-             const cW = mW.effect;
-             if (!cW) return;
-             this._activeEffect = cW, OW.getMeshUniformBuffer().bindToEffect(cW, "Mesh"), OW.transferToEffect(iW), this._uniformBuffer.bindToEffect(cW, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, EW, OW, iW, this.isFrozen), YW.d.Bind(EW.VA().currentRe … [truncated]
-             const wW = EW.activeCamera;
-             wW ? this._uniformBuffer.updateFloat4("cameraInfo", wW.minZ, wW.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
-             const tW = this.textureRepetitionHexTilingParams;
-             this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", tW[0], tW[1], tW[2], tW[3]), this._eventInfo.subMesh = mW, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), NW.OBJECTSPACE_NORMALMAP && (iW.toNormalMatrix(this._normalMatrix), this.bind … [truncated]
-             const ZW = this._mustRebind(EW, cW, mW, OW.visibility),
-               xW = EW.VA()._features.needToAlwaysBindUniformBuffers;
-             (0, MW.f)(OW, cW), this._vertexPullingMetadata && (0, sW.b)(cW, this._vertexPullingMetadata);
-             const lW = this._uniformBuffer;
-             if (ZW) {
- ... (13 more removed lines; see GitHub link above)
+           wC()
+         }
+         return rC
+       },
+       wC = (CC, DC, lC, oC, aC) => {
+         const AC = new FileReader,
+           KC = {
+             onCompleteObservable: new PC.c,
+             abort: () => AC.abort()
+           };
+         return AC.onloadend = () => KC.onCompleteObservable.notifyObservers(KC), aC && (AC.onerror = () => {
+           aC(new XC(`Unable to read ${CC.name}`, CC))
+         }), AC.onload = CC => {
+           DC(CC.target.result)
+         }, lC && (AC.onprogress = lC), oC ? AC.readAsArrayBuffer(CC) : AC.readAsText(CC), KC
+       },
+ ... (66 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1588-L2674` → after: `L1122-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1122-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1122-L1235) · [Before (L1588-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L1588-L2674)

```diff
-                 this.pointsCloud && lW.updateFloat("pointSize", this.pointSize), lW.updateColor4("vSpecularColor", this.specularColor, this.specularPower), lW.updateColor3("vEmissiveColor", WW.EmissiveTextureEnabled ? this.emissiveColor : LW.b.BlackReadOnly), lW.updateColor4("vDi … [truncated]
-               }
-               EW.texturesEnabled && (this._diffuseTexture && WW.DiffuseTextureEnabled && cW.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && WW.AmbientTextureEnabled && cW.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && WW.Op … [truncated]
-             } else xW && (this._needToBindSceneUbo = !0);
-             !ZW && this.isFrozen && !xW || !EW.lightsEnabled || this._disableLighting || (0, MW.l)(EW, OW, cW, NW, this._maxSimultaneousLights), !ZW && this.isFrozen || ((EW.fogEnabled && OW.applyFog && EW.fogMode !== PW.i.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
-           }
-           _canBindRunFollower(iW, OW, mW, EW, NW) {
-             const PW = iW.prePassRenderer;
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === WW.prototype.isReadyForSubMesh && this.bindForSubMesh === WW.prototype.bindForSubMesh && this._mustRebind === AW.e.prototy … [truncated]
-           }
-           _bindRunFollower(WW, iW, OW, mW) {
-             this._activeEffect = mW, iW.getMeshUniformBuffer().bindToEffect(mW, "Mesh"), iW.transferToEffect(WW);
-             const EW = this._uniformBuffer;
-             EW.bindToEffect(mW, "Material");
-             const NW = this._scene.activeCamera;
-             NW ? EW.updateFloat4("cameraInfo", NW.minZ, NW.maxZ, 0, 0) : EW.updateFloat4("cameraInfo", 0, 0, 0, 0);
- ... (1071 more removed lines; see GitHub link above)
+               };
+             XC(0)
+           };
+         if (AC && AC.enableSceneOffline && !CC.startsWith("blob:")) {
+           const oC = CC => {
+               CC && CC.status > 400 ? LC && LC(CC) : rC()
+             },
+             aC = () => {
+               AC && AC.loadFile(RC.BaseUrl + CC, (CC => {
+                 !kC && DC && DC(CC), QC.onCompleteObservable.notifyObservers(QC)
+               }), lC ? CC => {
+                 !kC && lC && lC(CC)
+               } : void 0, oC, KC)
+             };
+           AC.open(aC, oC)
+         } else rC();
+ ... (98 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2677` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1238) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2677)

```diff
-       vW || (vW = !0, (0, ZW.g)(), (0, hW.h)("BABYLON.StandardMaterial", eW), PW.i.DefaultMaterialFactory = WW => new eW("default material", WW))
+       IC || (IC = !0, MC(UC, TC, RC, sC, BC, uC, nC, wC, jC, EC), bC.e.loadFile = uC, bC.e.loadImage = nC, cC.u.loadFile = uC)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2681-L2686` → after: `L1241-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1241-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1241-L1267) · [Before (L2681-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2681-L2686)

```diff
-   41895: (WW, iW, OW) => {
-     function mW(WW) {
-       return class extends WW {
-         constructor() {
-           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
-         }
+   42619: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       f: () => PC,
+       g: () => AC
+     });
+     let oC = null;
+ 
+     function aC() {
+       if (oC) return oC;
+       const CC = new ArrayBuffer(4),
+         DC = new Float32Array(CC),
+         lC = new Uint32Array(CC),
+         aC = new Uint32Array(512),
+         PC = new Uint32Array(512);
+       for (let oC = 0; oC < 256; ++oC) {
+ ... (11 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2690-L2691` → after: `L1302-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1302-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1302-L1323) · [Before (L2690-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2690-L2691)

```diff
-       d: () => mW
-     })
+       e: () => PC,
+       f: () => aC,
+       g: () => oC
+     });
+     const oC = CC => {
+         const DC = ArrayBuffer.isView(CC) ? new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength) : new Uint8Array(CC);
+         return "function" === typeof DC.toBase64 ? DC.toBase64() : function(CC) {
+           const DC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
+           let lC, oC, aC, PC, AC, KC, LC, vC = "",
+             bC = 0;
+           for (; bC < CC.length;) lC = CC[bC++], oC = bC < CC.length ? CC[bC++] : Number.NaN, aC = bC < CC.length ? CC[bC++] : Number.NaN, PC = lC >> 2, AC = (3 & lC) << 4 | oC >> 4, KC = (15 & oC) << 2 | aC >> 6, LC = 63 & aC, isNaN(oC) ? KC = LC = 64 : isNaN(aC) && (LC = 64), v … [truncated]
+           return vC
+         }(DC)
+       },
+       aC = CC => atob(CC),
+       PC = CC => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(CC).buffer : function(CC) {
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2693` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1325) · [Before (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2693)

```diff
-   41889: (WW, iW, OW) => {
+   42417: (CC, DC, lC) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2695` → after: `L1327-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1327-L1328) · [Before (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2695)

```diff
-       d: () => mW
+       d: () => aC,
+       h: () => AC
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2698-L2707` → after: `L1332-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1332-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1332-L1375) · [Before (L2698-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2698-L2707)

```diff
-       constructor(WW, iW) {
-         this._webGL = {
-           load: WW,
-           loaded: !1,
-           loadPromise: null
-         }, this._webGPU = {
-           load: iW,
-           loaded: !1,
-           loadPromise: null
-         }
+       static SetImmediate(CC) {
+         0 === oC.length && setTimeout((() => {
+           const CC = oC;
+           oC = [];
+           for (const DC of CC) DC()
+         }), 1), oC.push(CC)
+       }
+     }
+ 
+     function PC(CC, DC, lC) {
+       try {
+         if (CC()) return DC(), !0
+       } catch (oC) {
+         return lC?.(oC), !0
+       }
+       return !1
+ ... (28 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2709-L2712` → after: `L1377-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1377-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1377-L1401) · [Before (L2709-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2709-L2712)

```diff
-       getLoadCallback(WW) {
-         const iW = 1 === WW ? this._webGPU : this._webGL;
-         return iW.loaded ? void 0 : async () => {
-           await this._loadAsync(iW)
+       static _CollectCustomizations(CC) {
+         const DC = {
+           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
+         };
+         if (oC._ShouldSkipRequestModifications(CC)) return {
+           url: CC,
+           headers: DC
+         };
+         for (const aC in oC.CustomRequestHeaders) {
+           const CC = oC.CustomRequestHeaders[aC];
+           CC && (DC[aC] = CC)
+         }
+         const lC = {
+           setRequestHeader: (CC, lC) => {
+             DC[CC] = lC
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2715-L2724` → after: `L1404-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1404-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1404-L1416) · [Before (L2715-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2715-L2724)

```diff
-       async _loadAsync(WW) {
-         if (WW.loaded) return;
-         let iW = WW.loadPromise;
-         const OW = null === iW;
-         OW && (iW = Promise.all(WW.load()), WW.loadPromise = iW);
-         let mW = !1;
-         try {
-           await iW, mW = !0
-         } finally {
-           OW && this._completeLoad(WW, mW)
+       static async FetchAsync(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const lC = DC.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: aC,
+             headers: PC
+           } = oC._CollectCustomizations(oC._CleanUrl(CC), DC.headers ?? {});
+           return await fetch(aC, {
+             method: lC,
+             headers: PC,
+             body: DC.body ?? void 0
+           })
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2727-L2728` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/296.js#L1504-L1505) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/296.js#L2727-L2728)

```diff
-       _completeLoad(WW, iW) {
-         WW.loaded = iW, WW.loadPromise = null
+       getResponseHeader(CC) {
+         return this._xhr.getResponseHeader(CC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   41812: (WW, iW, OW) => {
+   42660: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L6)

```diff
-       e: () => mW
+       c: () => PC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L12` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L11-L22) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L12)

```diff
-       constructor(WW, iW, OW) {
-         this.bu = WW, this.bv = iW, this.distance = OW, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
+       static Instantiate(CC) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[CC]) return this.RegisteredExternalClasses[CC];
+         const DC = (0, aC.e)(CC);
+         if (DC) return DC;
+         oC.c.Warn(CC + " not found, you may have missed an import.");
+         const lC = CC.split(".");
+         let PC = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let oC = 0, aC = lC.length; oC < aC; oC++) PC = PC[lC[oC]];
+         return "function" !== typeof PC ? null : PC
+       }
+     }
+     PC.RegisteredExternalClasses = {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L14` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L24) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L14)

```diff
-   41825: (WW, iW, OW) => {
+   42430: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L16` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L26) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L16)

```diff
-       b: () => PW
+       c: () => aC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L18-L20` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L28) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L18-L20)

```diff
-     var mW = OW(38253),
-       EW = OW(38241),
-       NW = OW(38249);
+     var oC = lC(42389);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L22-L139` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L30-L31) · [Before (L22-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L22-L139)

```diff
-       constructor(WW, iW, OW) {
-         this.vectors = (0, mW.c)(8, EW.q.Zero), this.center = EW.q.Zero(), this.centerWorld = EW.q.Zero(), this.extendSize = EW.q.Zero(), this.extendSizeWorld = EW.q.Zero(), this.directions = (0, mW.c)(3, EW.q.Zero), this.vectorsWorld = (0, mW.c)(8, EW.q.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(WW, iW, OW) {
-         const mW = WW.x,
-           NW = WW.y,
-           PW = WW.z,
-           LW = iW.x,
-           cW = iW.y,
-           wW = iW.z,
-           tW = this.vectors;
-         this.minimum.yWW(mW, NW, PW), this.maximum.yWW(LW, cW, wW), tW[0].yWW(mW, NW, PW), tW[1].yWW(LW, cW, wW), tW[2].yWW(LW, NW, PW), tW[3].yWW(mW, cW, PW), tW[4].yWW(mW, NW, wW), tW[5].yWW(LW, cW, PW), tW[6].yWW(mW, cW, wW), tW[7].yWW(LW, NW, wW), iW.addToRef(WW, this.center) … [truncated]
-       }
-       scale(WW) {
-         const iW = PW._TmpVector3,
-           OW = this.maximum.subtractToRef(this.minimum, iW[0]),
- ... (102 more removed lines; see GitHub link above)
+       static get Now() {
+         return (0, oC.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L144-L305` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L35) · [Before (L144-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L144-L305)

```diff
-   41818: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => ZW
-     });
-     var mW = OW(38253),
-       EW = OW(38241),
-       NW = OW(41825);
-     class PW {
-       constructor(WW, iW, OW) {
-         this.center = EW.q.Zero(), this.centerWorld = EW.q.Zero(), this.minimum = EW.q.Zero(), this.maximum = EW.q.Zero(), this.reConstruct(WW, iW, OW)
-       }
-       reConstruct(WW, iW, OW) {
-         this.minimum.HJ(WW), this.maximum.HJ(iW);
-         const mW = EW.q.Distance(WW, iW);
-         iW.addToRef(WW, this.center).scaleInPlace(.5), this.radius = .5 * mW, this._update(OW || EW.d.IdentityReadOnly)
-       }
- ... (146 more removed lines; see GitHub link above)
+   42459: (CC, DC, lC) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L307` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L37-L41) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L307)

```diff
-       -1 === WW.indexOf("vClipPlane") && WW.push("vClipPlane"), -1 === WW.indexOf("vClipPlane2") && WW.push("vClipPlane2"), -1 === WW.indexOf("vClipPlane3") && WW.push("vClipPlane3"), -1 === WW.indexOf("vClipPlane4") && WW.push("vClipPlane4"), -1 === WW.indexOf("vClipPlane5") &&  … [truncated]
+       let DC = 1;
+       do {
+         DC *= 2
+       } while (DC < CC);
+       return DC === CC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L311-L317` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L45) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L311-L317)

```diff
-       const mW = !!(WW.clipPlane ?? iW.clipPlane),
-         EW = !!(WW.clipPlane2 ?? iW.clipPlane2),
-         NW = !!(WW.clipPlane3 ?? iW.clipPlane3),
-         PW = !!(WW.clipPlane4 ?? iW.clipPlane4),
-         LW = !!(WW.clipPlane5 ?? iW.clipPlane5),
-         cW = !!(WW.clipPlane6 ?? iW.clipPlane6);
-       mW && OW.push("#define CLIPPLANE"), EW && OW.push("#define CLIPPLANE2"), NW && OW.push("#define CLIPPLANE3"), PW && OW.push("#define CLIPPLANE4"), LW && OW.push("#define CLIPPLANE5"), cW && OW.push("#define CLIPPLANE6")
+       return CC * (1 - lC) + DC * lC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L320-L328` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L48-L51) · [Before (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L320-L328)

```diff
-     function LW(WW, iW, OW) {
-       let mW = !1;
-       const EW = !!(WW.clipPlane ?? iW.clipPlane),
-         NW = !!(WW.clipPlane2 ?? iW.clipPlane2),
-         PW = !!(WW.clipPlane3 ?? iW.clipPlane3),
-         LW = !!(WW.clipPlane4 ?? iW.clipPlane4),
-         cW = !!(WW.clipPlane5 ?? iW.clipPlane5),
-         wW = !!(WW.clipPlane6 ?? iW.clipPlane6);
-       return OW.CLIPPLANE !== EW && (OW.CLIPPLANE = EW, mW = !0), OW.CLIPPLANE2 !== NW && (OW.CLIPPLANE2 = NW, mW = !0), OW.CLIPPLANE3 !== PW && (OW.CLIPPLANE3 = PW, mW = !0), OW.CLIPPLANE4 !== LW && (OW.CLIPPLANE4 = LW, mW = !0), OW.CLIPPLANE5 !== cW && (OW.CLIPPLANE5 = cW, mW = … [truncated]
+     function PC(CC) {
+       const DC = AC(CC),
+         lC = KC(CC);
+       return DC - CC > CC - lC ? lC : DC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L331-L333` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L54-L55) · [Before (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L331-L333)

```diff
-     function cW(WW, iW, OW) {
-       let mW = iW.clipPlane ?? OW.clipPlane;
-       wW(WW, "vClipPlane", mW), mW = iW.clipPlane2 ?? OW.clipPlane2, wW(WW, "vClipPlane2", mW), mW = iW.clipPlane3 ?? OW.clipPlane3, wW(WW, "vClipPlane3", mW), mW = iW.clipPlane4 ?? OW.clipPlane4, wW(WW, "vClipPlane4", mW), mW = iW.clipPlane5 ?? OW.clipPlane5, wW(WW, "vClipPlane5 … [truncated]
+     function AC(CC) {
+       return CC--, CC |= CC >> 1, CC |= CC >> 2, CC |= CC >> 4, CC |= CC >> 8, CC |= CC >> 16, ++CC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L336-L340` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L58-L59) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L336-L340)

```diff
-     function wW(WW, iW, OW) {
-       if (OW) {
-         const NW = mW.c.bD()?.floatingOriginOffset || EW.q.ZeroReadOnly;
-         WW.setFloat4(iW, OW.normal.x, OW.normal.y, OW.normal.z, OW.d + EW.q.Dot(OW.normal, NW))
-       }
+     function KC(CC) {
+       return CC |= CC >> 1, CC |= CC >> 2, CC |= CC >> 4, CC |= CC >> 8, (CC |= CC >> 16) - (CC >> 1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L342-L387` → after: `L61-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L61-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L61-L72) · [Before (L342-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L342-L387)

```diff
-   },
-   41867: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => mW
-     });
-     class mW {
-       constructor() {
-         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
-       }
-       unBindMesh() {
-         this._mesh = null
-       }
-       addFallback(WW, iW) {
-         this._defines[WW] || (WW < this._currentRank && (this._currentRank = WW), WW > this._maxRank && (this._maxRank = WW), this._defines[WW] = new Array), this._defines[WW].push(iW)
-       }
-       addCPUSkinningFallback(WW, iW) {
- ... (30 more removed lines; see GitHub link above)
+ 
+     function LC(CC, DC) {
+       let lC;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           lC = KC(CC);
+           break;
+         case 2:
+           lC = PC(CC);
+           break;
+         default:
+           lC = AC(CC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L393-L1557` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L77-L82) · [Before (L393-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L393-L1557)

```diff
-       d: () => kW
-     });
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(41620),
-       PW = OW(38276),
-       LW = OW(38270),
-       cW = OW(41808),
-       wW = OW(41649),
-       tW = OW(39911),
-       ZW = OW(38939),
-       xW = OW(41840),
-       lW = OW(41538);
-     let AW = (() => {
-       var WW;
-       let iW, OW, NW, PW, LW, cW, wW, tW, ZW, xW, AW, bW, jW = [];
- ... (1149 more removed lines; see GitHub link above)
+       e: () => KC,
+       i: () => LC,
+       j: () => oC,
+       n: () => aC,
+       q: () => PC
+     })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1559` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L84) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1559)

```diff
-   41857: (WW, iW, OW) => {
+   42651: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1561` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L86-L89) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1561)

```diff
-       e: () => EW
+       d: () => RC,
+       h: () => xC,
+       j: () => iC,
+       k: () => XC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1563` → after: `L91-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L91-L103) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1563)

```diff
-     var mW = OW(41423);
+     var oC, aC = lC(39174),
+       PC = lC(42389),
+       AC = lC(40814),
+       KC = lC(40806),
+       LC = lC(42430),
+       vC = lC(42405),
+       bC = lC(42594),
+       cC = lC(39165),
+       hC = lC(42585),
+       kC = lC(42417),
+       QC = lC(42660),
+       rC = lC(40003),
+       yC = lC(42459);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1565-L1569` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L105-L106) · [Before (L1565-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1565-L1569)

```diff
-       static get DiffuseTextureEnabled() {
-         return this._DiffuseTextureEnabled
-       }
-       static set DiffuseTextureEnabled(WW) {
-         this._DiffuseTextureEnabled !== WW && (this._DiffuseTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get BaseUrl() {
+         return hC.e.BaseUrl
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1571-L1572` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L108-L109) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1571-L1572)

```diff
-       static get BaseWeightTextureEnabled() {
-         return this._BaseWeightTextureEnabled
+       static set BaseUrl(CC) {
+         hC.e.BaseUrl = CC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1574-L1575` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L111-L112) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1574-L1575)

```diff
-       static set BaseWeightTextureEnabled(WW) {
-         this._BaseWeightTextureEnabled !== WW && (this._BaseWeightTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get CleanUrl() {
+         return hC.e.CleanUrl
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1577-L1578` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L114-L115) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1577-L1578)

```diff
-       static get BaseDiffuseRoughnessTextureEnabled() {
-         return this._BaseDiffuseRoughnessTextureEnabled
+       static set CleanUrl(CC) {
+         hC.e.CleanUrl = CC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1580-L1581` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L117-L118) · [Before (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1580-L1581)

```diff
-       static set BaseDiffuseRoughnessTextureEnabled(WW) {
-         this._BaseDiffuseRoughnessTextureEnabled !== WW && (this._BaseDiffuseRoughnessTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static IsAbsoluteUrl(CC) {
+         return 0 === CC.indexOf("//") || -1 !== CC.indexOf("://") && (-1 !== CC.indexOf(".") && (-1 !== CC.indexOf("/") && (!(CC.indexOf(":") > CC.indexOf("/")) && (CC.indexOf("://") < CC.indexOf(".") || (0 === CC.indexOf("data:") || 0 === CC.indexOf("blob:"))))))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1583-L1584` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L120-L121) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1583-L1584)

```diff
-       static get DetailTextureEnabled() {
-         return this._DetailTextureEnabled
+       static set ScriptBaseUrl(CC) {
+         hC.e.ScriptBaseUrl = CC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1586-L1587` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L123-L124) · [Before (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1586-L1587)

```diff
-       static set DetailTextureEnabled(WW) {
-         this._DetailTextureEnabled !== WW && (this._DetailTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get ScriptBaseUrl() {
+         return hC.e.ScriptBaseUrl
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1589-L1590` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L126-L127) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1589-L1590)

```diff
-       static get DecalMapEnabled() {
-         return this._DecalMapEnabled
+       static set CDNBaseUrl(CC) {
+         oC.ScriptBaseUrl = CC, oC.AssetBaseUrl = CC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1592-L1593` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L129-L130) · [Before (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1592-L1593)

```diff
-       static set DecalMapEnabled(WW) {
-         this._DecalMapEnabled !== WW && (this._DecalMapEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static set ScriptPreprocessUrl(CC) {
+         hC.e.ScriptPreprocessUrl = CC
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1595-L1596` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L132-L133) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1595-L1596)

```diff
-       static get AmbientTextureEnabled() {
-         return this._AmbientTextureEnabled
+       static get ScriptPreprocessUrl() {
+         return hC.e.ScriptPreprocessUrl
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1598-L1599` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L135-L136) · [Before (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1598-L1599)

```diff
-       static set AmbientTextureEnabled(WW) {
-         this._AmbientTextureEnabled !== WW && (this._AmbientTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get DefaultRetryStrategy() {
+         return hC.e.DefaultRetryStrategy
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1601-L1602` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L138-L139) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1601-L1602)

```diff
-       static get OpacityTextureEnabled() {
-         return this._OpacityTextureEnabled
+       static set DefaultRetryStrategy(CC) {
+         hC.e.DefaultRetryStrategy = CC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1604-L1605` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L141-L142) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1604-L1605)

```diff
-       static set OpacityTextureEnabled(WW) {
-         this._OpacityTextureEnabled !== WW && (this._OpacityTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get CorsBehavior() {
+         return hC.e.CorsBehavior
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1607-L1608` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L144-L145) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1607-L1608)

```diff
-       static get ReflectionTextureEnabled() {
-         return this._ReflectionTextureEnabled
+       static set CorsBehavior(CC) {
+         hC.e.CorsBehavior = CC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1610-L1611` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L147-L148) · [Before (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1610-L1611)

```diff
-       static set ReflectionTextureEnabled(WW) {
-         this._ReflectionTextureEnabled !== WW && (this._ReflectionTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get UseFallbackTexture() {
+         return cC.b.UseFallbackTexture
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1613-L1614` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L150-L151) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1613-L1614)

```diff
-       static get EmissiveTextureEnabled() {
-         return this._EmissiveTextureEnabled
+       static set UseFallbackTexture(CC) {
+         cC.b.UseFallbackTexture = CC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1616-L1617` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L153-L154) · [Before (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1616-L1617)

```diff
-       static set EmissiveTextureEnabled(WW) {
-         this._EmissiveTextureEnabled !== WW && (this._EmissiveTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get RegisteredExternalClasses() {
+         return QC.c.RegisteredExternalClasses
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1619-L1620` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L156-L157) · [Before (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1619-L1620)

```diff
-       static get SpecularTextureEnabled() {
-         return this._SpecularTextureEnabled
+       static set RegisteredExternalClasses(CC) {
+         QC.c.RegisteredExternalClasses = CC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1622-L1623` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L159-L160) · [Before (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1622-L1623)

```diff
-       static set SpecularTextureEnabled(WW) {
-         this._SpecularTextureEnabled !== WW && (this._SpecularTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static get fallbackTexture() {
+         return cC.b.FallbackTexture
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1625-L1626` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L162-L163) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1625-L1626)

```diff
-       static get BumpTextureEnabled() {
-         return this._BumpTextureEnabled
+       static set fallbackTexture(CC) {
+         cC.b.FallbackTexture = CC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1628-L1629` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L165-L167) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1628-L1629)

```diff
-       static set BumpTextureEnabled(WW) {
-         this._BumpTextureEnabled !== WW && (this._BumpTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static FetchToRef(CC, DC, lC, oC, aC, PC) {
+         const AC = 4 * ((Math.abs(CC) * lC % lC | 0) + (Math.abs(DC) * oC % oC | 0) * lC);
+         PC.r = aC[AC] / 255, PC.g = aC[AC + 1] / 255, PC.b = aC[AC + 2] / 255, PC.a = aC[AC + 3] / 255
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1631-L1632` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L169-L170) · [Before (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1631-L1632)

```diff
-       static get LightmapTextureEnabled() {
-         return this._LightmapTextureEnabled
+       static Mix(CC, DC, lC) {
+         return 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1634-L1635` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L172-L173) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1634-L1635)

```diff
-       static set LightmapTextureEnabled(WW) {
-         this._LightmapTextureEnabled !== WW && (this._LightmapTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static Instantiate(CC) {
+         return QC.c.Instantiate(CC)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1637-L1638` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L175-L176) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1637-L1638)

```diff
-       static get RefractionTextureEnabled() {
-         return this._RefractionTextureEnabled
+       static SetImmediate(CC) {
+         kC.d.SetImmediate(CC)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1640-L1686` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L178-L179) · [Before (L1640-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1640-L1686)

```diff
-       static set RefractionTextureEnabled(WW) {
-         this._RefractionTextureEnabled !== WW && (this._RefractionTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
-       }
-       static get ColorGradingTextureEnabled() {
-         return this._ColorGradingTextureEnabled
-       }
-       static set ColorGradingTextureEnabled(WW) {
-         this._ColorGradingTextureEnabled !== WW && (this._ColorGradingTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
-       }
-       static get FresnelEnabled() {
-         return this._FresnelEnabled
-       }
-       static set FresnelEnabled(WW) {
-         this._FresnelEnabled !== WW && (this._FresnelEnabled = WW, mW.b.MarkAllMaterialsAsDirty(4))
-       }
-       static get ClearCoatTextureEnabled() {
- ... (31 more removed lines; see GitHub link above)
+       static IsExponentOfTwo(CC) {
+         return !0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1688-L1689` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L181-L182) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1688-L1689)

```diff
-       static set ThicknessTextureEnabled(WW) {
-         this._ThicknessTextureEnabled !== WW && (this._ThicknessTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static FloatRound(CC) {
+         return Math.fround(CC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1691-L1692` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L184-L186) · [Before (L1691-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1691-L1692)

```diff
-       static get RefractionIntensityTextureEnabled() {
-         return this._ThicknessTextureEnabled
+       static GetFilename(CC) {
+         const DC = CC.lastIndexOf("/");
+         return DC < 0 ? CC : CC.substring(DC + 1)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1694-L1695` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L188-L191) · [Before (L1694-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1694-L1695)

```diff
-       static set RefractionIntensityTextureEnabled(WW) {
-         this._RefractionIntensityTextureEnabled !== WW && (this._RefractionIntensityTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static GetFolderPath(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const lC = CC.lastIndexOf("/");
+         return lC < 0 ? DC ? CC : "" : CC.substring(0, lC + 1)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1697-L1698` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L193-L194) · [Before (L1697-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1697-L1698)

```diff
-       static get TranslucencyIntensityTextureEnabled() {
-         return this._TranslucencyIntensityTextureEnabled
+       static ToDegrees(CC) {
+         return 180 * CC / Math.PI
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1700-L1701` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L196-L197) · [Before (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1700-L1701)

```diff
-       static set TranslucencyIntensityTextureEnabled(WW) {
-         this._TranslucencyIntensityTextureEnabled !== WW && (this._TranslucencyIntensityTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static ToRadians(CC) {
+         return CC * Math.PI / 180
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1703-L1704` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L199-L203) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1703-L1704)

```diff
-       static get TranslucencyColorTextureEnabled() {
-         return this._TranslucencyColorTextureEnabled
+       static SmoothAngleChange(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const oC = this.ToRadians(CC),
+           aC = this.ToRadians(DC);
+         return this.ToDegrees(Math.atan2((1 - lC) * Math.sin(aC) + lC * Math.sin(oC), (1 - lC) * Math.cos(aC) + lC * Math.cos(oC)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1706-L1707` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L205-L206) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1706-L1707)

```diff
-       static set TranslucencyColorTextureEnabled(WW) {
-         this._TranslucencyColorTextureEnabled !== WW && (this._TranslucencyColorTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static MakeArray(CC, DC) {
+         return !0 === DC || void 0 !== CC && null != CC ? Array.isArray(CC) ? CC : [CC] : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1709-L1710` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L208-L209) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1709-L1710)

```diff
-       static get IridescenceTextureEnabled() {
-         return this._IridescenceTextureEnabled
+       static GetPointerPrefix(CC) {
+         return (0, PC.l)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1712-L1713` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L211-L212) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1712-L1713)

```diff
-       static set IridescenceTextureEnabled(WW) {
-         this._IridescenceTextureEnabled !== WW && (this._IridescenceTextureEnabled = WW, mW.b.MarkAllMaterialsAsDirty(1))
+       static SetCorsBehavior(CC, DC) {
+         (0, hC.v)(CC, DC)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1715-L1759` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L214-L215) · [Before (L1715-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1715-L1759)

```diff
-     }
-     EW._DiffuseTextureEnabled = !0, EW._BaseWeightTextureEnabled = !0, EW._BaseDiffuseRoughnessTextureEnabled = !0, EW._DetailTextureEnabled = !0, EW._DecalMapEnabled = !0, EW._AmbientTextureEnabled = !0, EW._OpacityTextureEnabled = !0, EW._ReflectionTextureEnabled = !0, EW._Emis … [truncated]
-   },
-   41845: (WW, iW, OW) => {
-     OW.d(iW, {
-       $: () => XW,
-       B: () => hW,
-       F: () => HW,
-       I: () => lW,
-       K: () => xW,
-       M: () => CW,
-       O: () => gW,
-       R: () => eW,
-       U: () => dW,
-       W: () => sW,
-       Z: () => uW,
- ... (29 more removed lines; see GitHub link above)
+       static SetReferrerPolicyBehavior(CC, DC) {
+         DC.referrerPolicy = CC
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1761-L1799` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L217-L218) · [Before (L1761-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1761-L1799)

```diff
-     }
-     const wW = {
-         r: 0,
-         g: 0,
-         b: 0
-       },
-       tW = {
-         NUM_MORPH_INFLUENCERS: 0,
-         NORMAL: !1,
-         TANGENT: !1,
-         UV: !1,
-         UV2: !1,
-         COLOR: !1
-       };
- 
-     function ZW(WW, iW, OW) {
- ... (23 more removed lines; see GitHub link above)
+       static get PreprocessUrl() {
+         return hC.e.PreprocessUrl
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1801-L1854` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L220-L221) · [Before (L1801-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1801-L1854)

```diff
-     }
- 
-     function AW(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       WW.push("world0"), WW.push("world1"), WW.push("world2"), WW.push("world3"), iW && (WW.push("previousWorld0"), WW.push("previousWorld1"), WW.push("previousWorld2"), WW.push("previousWorld3"))
-     }
- 
-     function bW(WW, iW) {
-       const OW = WW.morphTargetManager;
-       WW && OW && iW.setFloatArray("morphTargetInfluences", OW.influences)
-     }
- 
-     function jW(WW, iW) {
-       iW.bindToEffect(WW, "Scene")
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+       static set PreprocessUrl(CC) {
+         hC.e.PreprocessUrl = CC
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1856-L1881` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L223-L224) · [Before (L1856-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1856-L1881)

```diff
-     }
- 
-     function sW(WW, iW, OW) {
-       iW._needUVs = !0, iW[OW] = !0, WW.optimizeUVAllocation && WW.getTextureMatrix().isIdentityAs3x2() ? (iW[OW + "DIRECTUV"] = WW.coordinatesIndex + 1, iW["MAINUV" + (WW.coordinatesIndex + 1)] = !0) : iW[OW + "DIRECTUV"] = 0
-     }
- 
-     function MW(WW, iW, OW) {
-       const mW = WW.getTextureMatrix();
-       iW.tWW(OW + "Matrix", mW)
-     }
- 
-     function KW(WW, iW, OW) {
-       OW.BAKED_VERTEX_ANIMATION_TEXTURE && OW.INSTANCES && WW.push("bakedVertexAnimationSettingsInstanced")
-     }
- 
-     function SW(WW, iW, OW) {
- ... (10 more removed lines; see GitHub link above)
+       static LoadImage(CC, DC, lC, oC, aC, PC) {
+         return (0, hC.n)(CC, DC, lC, oC, aC, PC)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1883-L1896` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L226-L227) · [Before (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1883-L1896)

```diff
-     }
- 
-     function YW(WW, iW, OW, mW, EW) {
-       let NW = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-       WW._bindLight(iW, OW, mW, EW, NW)
-     }
-     const yW = 4,
-       TW = new WeakMap;
- 
-     function JW(WW, iW, OW, mW) {
-       let EW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
-       const NW = Math.min(iW.lightSources.length, EW);
-       for (let PW = 0; PW < NW; PW++) {
-         YW(iW.lightSources[PW], PW, WW, OW, "boolean" === typeof mW ? mW : mW.SPECULARTERM, iW.receiveShadows)
+       static LoadFile(CC, DC, lC, oC, aC, PC) {
+         return (0, hC.k)(CC, DC, lC, oC, aC, PC)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1898-L1927` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L229-L237) · [Before (L1898-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1898-L1927)

```diff
-     }
- 
-     function hW(WW, iW, OW, mW) {
-       OW.NUM_BONE_INFLUENCERS > 0 && (mW.addCPUSkinningFallback(0, iW), WW.push("matricesIndices"), WW.push("matricesWeights"), OW.NUM_BONE_INFLUENCERS > 4 && (WW.push("matricesIndicesExtra"), WW.push("matricesWeightsExtra")))
-     }
- 
-     function HW(WW, iW) {
-       (iW.INSTANCES || iW.THIN_INSTANCES) && AW(WW, !!iW.PREPASS_VELOCITY), iW.INSTANCESCOLOR && WW.push("instanceColor")
-     }
- 
-     function nW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
-         mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         EW = 0;
-       for (let NW = 0; NW < OW && WW["LIGHT" + NW]; NW++) NW > 0 && (EW = mW + NW, iW.addFallback(EW, "LIGHT" + NW)), WW.SHADOWS || (WW["SHADOW" + NW] && iW.addFallback(mW, "SHADOW" + NW), WW["SHADOWPCF" + NW] && iW.addFallback(mW, "SHADOWPCF" + NW), WW["SHADOWPCSS" + NW] && iW.a … [truncated]
-       return EW
- ... (14 more removed lines; see GitHub link above)
+       static async LoadFileAsync(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return await new Promise(((lC, oC) => {
+           (0, hC.k)(CC, (CC => {
+             lC(CC)
+           }), void 0, void 0, DC, ((CC, DC) => {
+             oC(DC)
+           }))
+         }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1929-L2032` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L239-L243) · [Before (L1929-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L1929-L2032)

```diff
-     }
- 
-     function oW(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!WW.lightsEnabled || mW) return !0;
-       const EW = iW.lightSources,
-         NW = Math.min(EW.length, OW);
-       for (let PW = 0; PW < NW; PW++)
-         if (!EW[PW].areLightTexturesReady()) return !1;
-       return !0
-     }
- 
-     function dW(WW, iW, OW, EW) {
-       let NW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
-         PW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!OW._areLightsDirty) return OW._needNormals;
- ... (88 more removed lines; see GitHub link above)
+       static GetAssetUrl(CC) {
+         if (!CC) return "";
+         if (oC.AssetBaseUrl && CC.startsWith(oC._DefaultAssetsUrl)) {
+           const DC = oC.AssetBaseUrl.endsWith("/") ? oC.AssetBaseUrl.slice(0, -1) : oC.AssetBaseUrl;
+           return CC.replace(oC._DefaultAssetsUrl, DC)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2035-L2048` → after: `L247-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L247-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L247-L269) · [Before (L2035-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2035-L2048)

```diff
-       OW.lightmapMode != NW.e.LIGHTMAP_DEFAULT ? (LW.lightmapMode = !0, EW["LIGHTMAPEXCLUDED" + mW] = !0, EW["LIGHTMAPNOSPECULAR" + mW] = OW.lightmapMode == NW.e.LIGHTMAP_SHADOWSONLY) : (EW["LIGHTMAPEXCLUDED" + mW] = !1, EW["LIGHTMAPNOSPECULAR" + mW] = !1)
-     }
- 
-     function gW(WW, iW, OW, mW, EW) {
-       let NW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         LW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         cW = function(WW, iW) {
-           let OW = !1;
-           if (WW.activeCamera) {
-             const mW = iW.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               EW = iW.CAMERA_PERSPECTIVE ? 1 : 0,
-               NW = 1 === WW.activeCamera.mode ? 1 : 0,
-               PW = 0 === WW.activeCamera.mode ? 1 : 0;
-             (mW ^ NW || EW ^ PW) && (iW.CAMERA_ORTHOGRAPHIC = 1 === NW, iW.CAMERA_PERSPECTIVE = 1 === PW, OW = !0)
+       static GetBabylonScriptURL(CC, DC) {
+         if (!CC) return "";
+         if (CC.startsWith(oC._DefaultCdnUrl))
+           if (oC.ScriptBaseUrl) {
+             const DC = oC.ScriptBaseUrl.endsWith("/") ? oC.ScriptBaseUrl.slice(0, -1) : oC.ScriptBaseUrl;
+             CC = CC.replace(oC._DefaultCdnUrl, DC)
+           } else if (oC._CdnVersion) {
+           const DC = `${oC._DefaultCdnUrl}/v${oC._CdnVersion}`;
+           CC.startsWith(DC) || (CC = CC.replace(oC._DefaultCdnUrl, DC))
+         }
+         return CC = oC.ScriptPreprocessUrl(CC), DC && !oC.IsAbsoluteUrl(CC) && (CC = oC.GetAbsoluteUrl(CC)), CC
+       }
+       static LoadBabylonScript(CC, DC, lC, aC) {
+         CC = oC.GetBabylonScriptURL(CC), oC.LoadScript(CC, DC, lC)
+       }
+       static async LoadBabylonScriptAsync(CC) {
+ ... (7 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2050-L2093` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L271-L275) · [Before (L2050-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2050-L2093)

```diff
-           return OW
-         }(WW, mW);
-       !1 !== NW && (cW = (0, PW.j)(OW, WW, mW)), mW.DEPTHPREPASS !== !iW.getColorWrite() && (mW.DEPTHPREPASS = !mW.DEPTHPREPASS, cW = !0), mW.INSTANCES !== EW && (mW.INSTANCES = EW, cW = !0), mW.THIN_INSTANCES !== LW && (mW.THIN_INSTANCES = LW, cW = !0), cW && mW.markAsUnprocesse … [truncated]
-     }
-     const DW = 40,
-       VW = 64,
-       pW = new WeakMap,
-       fW = new WeakSet;
- 
-     function CW(WW, iW, OW, EW) {
-       let NW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         PW = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         LW = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!iW._areAttributesDirty && iW._needNormals === iW._normals && iW._needUVs === iW._uvs) return !1;
-       iW._normals = iW._needNormals, iW._uvs = iW._needUVs, iW.NORMAL = iW._needNormals && WW.isVerticesDataPresent("normal"), iW._needNormals && WW.isVerticesDataPresent("tangent") && (iW.TANGENT = !0);
-       for (let mW = 1; mW <= 6; ++mW) iW["UV" + mW] = !!iW._needUVs && WW.isVerticesDataPresent(`uv${1===mW?"":mW}`);
- ... (28 more removed lines; see GitHub link above)
+           oC.LoadFile(CC, (CC => {
+             try {
+               Function(CC).apply(null), DC && DC()
+             } catch (oC) {
+               lC && lC("LoadScript Error", oC)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2095-L2174` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L277-L279) · [Before (L2095-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2095-L2174)

```diff
-           }
-         } else iW.NUM_BONE_INFLUENCERS = 0, iW.BonesPerMesh = 0, void 0 !== iW.BONETEXTURE && (iW.BONETEXTURE = !1)
-       }(WW, iW), NW && function(WW, iW) {
-         const OW = WW.morphTargetManager;
-         OW ? (iW.MORPHTARGETS_UV = OW.supportsUVs && iW.UV1, iW.MORPHTARGETS_UV2 = OW.supportsUV2s && iW.UV2, iW.MORPHTARGETS_TANGENT = OW.supportsTangents && iW.TANGENT, iW.MORPHTARGETS_NORMAL = OW.supportsNormals && iW.NORMAL, iW.MORPHTARGETS_POSITION = OW.supportsPositions, iW … [truncated]
-       }(WW, iW), LW && function(WW, iW) {
-         const OW = WW.bakedVertexAnimationManager;
-         iW.BAKED_VERTEX_ANIMATION_TEXTURE = !(!OW || !OW.isEnabled)
-       }(WW, iW), !0
-     }
- 
-     function XW(WW, iW) {
-       if (WW.activeCamera) {
-         const OW = iW.MULTIVIEW;
-         iW.MULTIVIEW = null !== WW.activeCamera.outputRenderTarget && WW.activeCamera.outputRenderTarget.getViewCount() > 1, iW.MULTIVIEW != OW && iW.markAsUnprocessed()
-       }
- ... (64 more removed lines; see GitHub link above)
+           }), void 0, void 0, !1, ((CC, DC) => {
+             lC && lC("LoadScript Error", DC)
+           }))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2180-L2228` → after: `L282-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L282-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L282-L320) · [Before (L2180-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2180-L2228)

```diff
-       iW.PREPASS != mW && (iW.markAsUnprocessed(), iW.markAsImageProcessingDirty())
-     }
- 
-     function RW(WW, iW, OW, mW) {
-       let EW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         NW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         PW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         LW = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         cW = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         wW = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
-       EW && EW.push("Light" + WW), NW || (iW.push("vLightData" + WW, "vLightDiffuse" + WW, "vLightSpecular" + WW, "vLightDirection" + WW, "vLightWidth" + WW, "vLightHeight" + WW, "vLightFalloff" + WW, "vLightGround" + WW, "vSliceData" + WW, "vSliceRanges" + WW, "lightMatrix" + WW … [truncated]
-     }
- 
-     function GW(WW, iW, OW) {
-       const mW = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
-       OW && mW.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
- ... (33 more removed lines; see GitHub link above)
+       static _LoadScriptWeb(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(CC), DC && DC()
+           } catch (LC) {
+             lC?.(`Unable to load script '${CC}' in worker`, LC)
+           }
+           return
+         }
+         if (!(0, PC.l)()) return void lC?.(`Cannot load script '${CC}' outside of a window or a worker`);
+         const AC = document.getElementsByTagName("head")[0],
+           KC = document.createElement("script");
+         aC ? (KC.setAttribute("type", "module"), KC.innerText = CC) : (KC.setAttribute("type", "text/javascript"), KC.setAttribute("src", CC)), oC && (KC.id = oC), KC.onload = () => {
+           DC && DC()
+         }, KC.onerror = DC => {
+ ... (23 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2230-L2231` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L322-L323) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2230-L2231)

```diff
-       getEffect() {
-         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
+       static ReadFile(CC, DC, lC, oC, aC) {
+         return (0, hC.o)(CC, DC, lC, oC, aC)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2233-L2234` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L325-L327) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2233-L2234)

```diff
-       isReady(WW, iW) {
-         return !!WW && (!this._storeEffectOnSubMeshes || (!WW.hY || 0 === WW.hY.length || this.isReadyForSubMesh(WW, WW.hY[0], iW)))
+       static FileAsURL(CC) {
+         const DC = new Blob([CC]);
+         return window.URL.createObjectURL(DC)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2236-L2238` → after: `L329-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L329-L331) · [Before (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2236-L2238)

```diff
-       _isReadyForSubMesh(WW) {
-         const iW = WW.materialDefines;
-         return !(this.checkReadyOnEveryCall || !WW.effect || !iW || iW._renderId !== this.bD().getRenderId())
+       static Format(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         return CC.toFixed(DC)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2240-L2241` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L333-L334) · [Before (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2240-L2241)

```diff
-       bindOnlyWorldMatrix(WW) {
-         this._activeEffect.setMatrix("world", WW)
+       static DeepCopy(CC, DC, lC, oC) {
+         KC.c.DeepCopy(CC, DC, lC, oC)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2243-L2244` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L336-L339) · [Before (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2243-L2244)

```diff
-       bindOnlyNormalMatrix(WW) {
-         this._activeEffect.setMatrix("normalMatrix", WW)
+       static IsEmpty(CC) {
+         for (const DC in CC)
+           if (Object.prototype.hasOwnProperty.call(CC, DC)) return !1;
+         return !0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2246-L2247` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L341-L348) · [Before (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2246-L2247)

```diff
-       bind(WW, iW) {
-         iW && this.bindForSubMesh(WW, iW, iW.hY[0])
+       static RegisterTopRootEvents(CC, DC) {
+         for (let oC = 0; oC < DC.length; oC++) {
+           const aC = DC[oC];
+           CC.addEventListener(aC.name, aC.handler, !1);
+           try {
+             window.parent && window.parent.addEventListener(aC.name, aC.handler, !1)
+           } catch (lC) {}
+         }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2249-L2252` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L350-L357) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2249-L2252)

```diff
-       _afterBind(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           OW = arguments.length > 2 ? arguments[2] : void 0;
-         super._afterBind(WW, iW, OW), this.bD()._cachedEffect = iW, OW ? OW._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+       static UnregisterTopRootEvents(CC, DC) {
+         for (let oC = 0; oC < DC.length; oC++) {
+           const aC = DC[oC];
+           CC.removeEventListener(aC.name, aC.handler);
+           try {
+             CC.parent && CC.parent.removeEventListener(aC.name, aC.handler)
+           } catch (lC) {}
+         }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2254-L2256` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L359-L360) · [Before (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2254-L2256)

```diff
-       _mustRebind(WW, iW, OW) {
-         let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         return OW._drawWrapper._forceRebindOnNextCall || WW.isCachedMaterialInvalid(this, iW, mW)
+       static async DumpFramebuffer(CC, DC, lC, oC) {
+         throw (0, vC.l)("DumpTools")
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2258-L2259` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L362-L363) · [Before (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2258-L2259)

```diff
-       dispose(WW, iW, OW) {
-         this._activeEffect = void 0, super.dispose(WW, iW, OW)
+       static DumpData(CC, DC, lC, oC) {
+         throw (0, vC.l)("DumpTools")
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2261-L2295` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L365-L366) · [Before (L2261-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2261-L2295)

```diff
-     }
-   },
-   41886: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => NW,
-       c: () => EW
-     });
-     const mW = new WeakMap;
- 
-     function EW(WW) {
-       const iW = WW.getVertexBuffers();
-       if (!iW) return null;
-       let OW = mW.get(WW);
-       if (OW) {
-         let WW = !1;
-         for (const mW in iW)
- ... (19 more removed lines; see GitHub link above)
+       static async DumpDataAsync(CC, DC, lC) {
+         throw (0, vC.l)("DumpTools")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2297-L2325` → after: `L368-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L368-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L368-L393) · [Before (L2297-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2297-L2325)

```diff
-       return OW
-     }
- 
-     function NW(WW, iW) {
-       iW.forEach(((iW, OW) => {
-         const mW = `vp_${OW}_info`;
-         WW.setFloat4(mW, iW.offset, iW.stride, iW.type, iW.normalized ? 1 : 0)
-       }))
-     }
-   },
-   41834: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => LW,
-       d: () => cW
-     });
-     var mW = OW(41516),
- ... (13 more removed lines; see GitHub link above)
+       static _IsOffScreenCanvas(CC) {
+         return void 0 !== CC.convertToBlob
+       }
+       static ToBlob(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           aC = arguments.length > 3 ? arguments[3] : void 0;
+         oC._IsOffScreenCanvas(CC) || CC.toBlob || (CC.toBlob = function(CC, DC, lC) {
+           setTimeout((() => {
+             const oC = atob(this.toDataURL(DC, lC).split(",")[1]),
+               aC = oC.length,
+               PC = new Uint8Array(aC);
+             for (let CC = 0; CC < aC; CC++) PC[CC] = oC.charCodeAt(CC);
+             CC(new Blob([PC]))
+           }))
+         }), oC._IsOffScreenCanvas(CC) ? CC.convertToBlob({
+           type: lC,
+ ... (10 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2328-L2333` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L405-L423) · [Before (L2328-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2328-L2333)

```diff
-         static extractMinAndMax(WW, iW, OW, mW, EW, NW) {
-           for (let PW = iW, LW = iW * mW; PW < iW + OW; PW++, LW += mW) {
-             const iW = WW[LW],
-               OW = WW[LW + 1],
-               mW = WW[LW + 2];
-             EW.minimizeInPlaceFromFloats(iW, OW, mW), NW.maximizeInPlaceFromFloats(iW, OW, mW)
+       }
+       static EncodeScreenshotCanvasData(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           aC = arguments.length > 3 ? arguments[3] : void 0,
+           PC = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof aC && DC) {
+           if (DC) {
+             if (oC._IsOffScreenCanvas(CC)) return void CC.convertToBlob({
+               type: lC,
+               quality: PC
+             }).then((CC => {
+               const lC = new FileReader;
+               lC.readAsDataURL(CC), lC.onloadend = () => {
+                 const CC = lC.result;
+                 DC(CC)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2335-L2377` → after: `L425-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L425-L427) · [Before (L2335-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2335-L2377)

```diff
-         }
-       }, (() => {
-         const PW = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         iW = [NW.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
-         }))], OW = [NW.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, mW.e)(WW, null, iW, {
-           kind: "method",
-           name: "extractMinAndMaxIndexed",
-           static: !0,
-           private: !1,
-           access: {
-             has: WW => "extractMinAndMaxIndexed" in WW,
-             get: WW => WW.extractMinAndMaxIndexed
-           },
- ... (27 more removed lines; see GitHub link above)
+         } else this.ToBlob(CC, (function(CC) {
+           CC && oC.DownloadBlob(CC, aC), DC && DC("")
+         }), lC, PC)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2379-L2388` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L429-L435) · [Before (L2379-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2379-L2388)

```diff
-     }
- 
-     function cW(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         NW = arguments.length > 4 ? arguments[4] : void 0;
-       const LW = new EW.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         cW = new EW.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return NW || (NW = 3), PW.extractMinAndMax(WW, iW, OW, NW, LW, cW), mW && (LW.x -= LW.x * mW.x + mW.y, LW.y -= LW.y * mW.x + mW.y, LW.z -= LW.z * mW.x + mW.y, cW.x += cW.x * mW.x + mW.y, cW.y += cW.y * mW.x + mW.y, cW.z += cW.z * mW.x + mW.y), {
-         minimum: LW,
-         maximum: cW
+       static Download(CC, DC) {
+         if ("undefined" === typeof URL) return;
+         const lC = window.URL.createObjectURL(CC),
+           oC = document.createElement("a");
+         document.body.appendChild(oC), oC.style.display = "none", oC.href = lC, oC.download = DC, oC.addEventListener("click", (() => {
+           oC.parentElement && oC.parentElement.removeChild(oC)
+         })), oC.click(), window.URL.revokeObjectURL(lC)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2390-L2405` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L437-L438) · [Before (L2390-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2390-L2405)

```diff
-     }
-   },
-   41808: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => tW
-     });
-     var mW, EW = OW(41660),
-       NW = OW(41812),
-       PW = OW(41818),
-       LW = OW(41834),
-       cW = OW(41840),
-       wW = OW(41415);
-     class tW {
-       get materialDefines() {
-         const WW = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof WW ? null : WW
+       static BackCompatCameraNoPreventDefault(CC) {
+         return "boolean" === typeof CC[0] ? CC[0] : "boolean" === typeof CC[1] && CC[1]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2407-L2408` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L440-L441) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2407-L2408)

```diff
-       set materialDefines(WW) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = WW
+       static CreateScreenshot(CC, DC, lC, oC) {
+         throw (0, vC.l)("ScreenshotTools")
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2410-L2414` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L443-L444) · [Before (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2410-L2414)

```diff
-       _getDrawWrapper(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         WW = WW ?? this._engine.currentRenderPassId;
-         let OW = this._drawWrappers[WW];
-         return !OW && iW && (this._drawWrappers[WW] = OW = new cW.d(this._mesh.bD().VA())), OW
+       static async CreateScreenshotAsync(CC, DC, lC) {
+         throw (0, vC.l)("ScreenshotTools")
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2416-L2418` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L446-L447) · [Before (L2416-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2416-L2418)

```diff
-       _removeDrawWrapper(WW) {
-         let iW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[WW]?.dispose(iW), this._drawWrappers[WW] = void 0
+       static CreateScreenshotUsingRenderTarget(CC, DC, lC, oC) {
+         throw (0, vC.l)("ScreenshotTools")
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2420-L2421` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L449-L450) · [Before (L2420-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2420-L2421)

```diff
-       get effect() {
-         return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
+       static async CreateScreenshotUsingRenderTargetAsync(CC, DC, lC) {
+         throw (0, vC.l)("ScreenshotTools")
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2423-L2424` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L452-L453) · [Before (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2423-L2424)

```diff
-       get _drawWrapper() {
-         return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
+       static RandomId() {
+         return (0, rC.e)()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2426-L2427` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L455-L456) · [Before (L2426-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2426-L2427)

```diff
-       get _drawWrapperOverride() {
-         return this._mainDrawWrapperOverride
+       static IsBase64(CC) {
+         return (0, hC.j)(CC)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2429-L2430` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L458-L459) · [Before (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2429-L2430)

```diff
-       _setMainDrawWrapperOverride(WW) {
-         this._mainDrawWrapperOverride = WW
+       static DecodeBase64(CC) {
+         return (0, hC.d)(CC)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2432-L2437` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L461-L462) · [Before (L2432-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2432-L2437)

```diff
-       setEffect(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           OW = arguments.length > 2 ? arguments[2] : void 0,
-           mW = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const EW = this._drawWrapper;
-         EW.setEffect(WW, iW, mW), void 0 !== OW && (EW.materialContext = OW), WW || (EW.defines = null, EW.materialContext = void 0)
+       static get errorsCount() {
+         return AC.c.errorsCount
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2439-L2445` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L464-L465) · [Before (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2439-L2445)

```diff
-       resetDrawCache(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._drawWrappers) {
-           if (void 0 !== WW) return void this._removeDrawWrapper(WW, !0, iW);
-           for (const WW of this._drawWrappers) WW?.dispose(iW)
-         }
-         this._drawWrappers = []
+       static Log(CC) {
+         AC.c.Log(CC)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2447-L2448` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L467-L468) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2447-L2448)

```diff
-       static AddToMesh(WW, iW, OW, mW, EW, NW, PW) {
-         return new tW(WW, iW, OW, mW, EW, NW, PW, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
+       static Warn(CC) {
+         AC.c.Warn(CC)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2450-L2453` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L470-L471) · [Before (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2450-L2453)

```diff
-       constructor(WW, iW, OW, mW, EW, NW, PW) {
-         let LW = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
-           cW = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
-         this.materialIndex = WW, this.verticesStart = iW, this.verticesCount = OW, this.indexStart = mW, this.indexCount = EW, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+       static Error(CC) {
+         AC.c.Error(CC)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2455-L2456` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L473-L474) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2455-L2456)

```diff
-       get IsGlobal() {
-         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
+       static get LogCache() {
+         return AC.c.LogCache
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2458-L2459` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L476-L477) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2458-L2459)

```diff
-       KV() {
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.KV() : this._boundingInfo
+       static ClearLogCache() {
+         AC.c.ClearLogCache()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2461-L2462` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L479-L480) · [Before (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2461-L2462)

```diff
-       setBoundingInfo(WW) {
-         return this._boundingInfo = WW, this
+       static set LogLevels(CC) {
+         AC.c.LogLevels = CC
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2464-L2465` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L482-L483) · [Before (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2464-L2465)

```diff
-       getMesh() {
-         return this._mesh
+       static set PerformanceLogLevel(CC) {
+         (CC & oC.PerformanceUserMarkLogLevel) !== oC.PerformanceUserMarkLogLevel ? (CC & oC.PerformanceConsoleLogLevel) !== oC.PerformanceConsoleLogLevel ? (oC.StartPerformanceCounter = oC._StartPerformanceCounterDisabled, oC.EndPerformanceCounter = oC._EndPerformanceCounterDisab … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2467-L2468` → after: `L485-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L485-L493) · [Before (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2467-L2468)

```diff
-       getRenderingMesh() {
-         return this._renderingMesh
+       static _StartPerformanceCounterDisabled(CC, DC) {}
+       static _EndPerformanceCounterDisabled(CC, DC) {}
+       static _StartUserMark(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!oC._Performance) {
+           if (!(0, PC.l)()) return;
+           oC._Performance = window.performance
+         }
+         DC && oC._Performance.mark && oC._Performance.mark(CC + "-Begin")
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2470-L2471` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L495-L496) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2470-L2471)

```diff
-       getReplacementMesh() {
-         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
+       static _EndUserMark(CC) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && oC._Performance.mark && (oC._Performance.mark(CC + "-End"), oC._Performance.measure(CC, CC + "-Begin", CC + "-End"))
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2473-L2475` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L498-L500) · [Before (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2473-L2475)

```diff
-       getEffectiveMesh() {
-         const WW = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
-         return WW || this._renderingMesh
+       static _StartPerformanceConsole(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         DC && (oC._StartUserMark(CC, DC), console.time && console.time(CC))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2477-L2485` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L502-L504) · [Before (L2477-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2477-L2485)

```diff
-       BA() {
-         let WW = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         const iW = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
-         if (!iW) return WW && this._mesh.bD()._hasDefaultMaterial ? this._mesh.bD().defaultMaterial : null;
-         if (this._isMultiMaterial(iW)) {
-           const WW = iW.getSubMaterial(this.materialIndex);
-           return this._currentMaterial !== WW && (this._currentMaterial = WW, this.resetDrawCache()), WW
-         }
-         return iW
+       static _EndPerformanceConsole(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         DC && (oC._EndUserMark(CC, DC), console.timeEnd(CC))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2487-L2500` → after: `L506-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L506-L511) · [Before (L2487-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2487-L2500)

```diff
-       _isMultiMaterial(WW) {
-         return void 0 !== WW.getSubMaterial
-       }
-       refreshBoundingInfo() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
-         if (WW || (WW = this._renderingMesh.getVerticesData(EW.k.PositionKind)), !WW) return this._boundingInfo = this._mesh.KV(), this;
-         const iW = this._renderingMesh.IEW();
-         let OW;
-         if (0 === this.indexStart && this.indexCount === iW.length) {
-           const WW = this._renderingMesh.KV();
-           OW = {
-             minimum: WW.minimum.clone(),
-             maximum: WW.maximum.clone()
+       static _StartMarkNative(CC) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (oC._NativePerformanceCounterHandles.has(CC)) oC.Warn(`Performance counter with name ${CC} is already started.`);
+           else {
+             const DC = _native.startPerformanceCounter(CC);
+             oC._NativePerformanceCounterHandles.set(CC, DC)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2566-L2572` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L514-L517) · [Before (L2566-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2566-L2572)

```diff
-       _intersectUnIndexedLines(WW, iW, OW, mW, EW) {
-         let PW = null;
-         for (let LW = this.verticesStart; LW < this.verticesStart + this.verticesCount; LW += 2) {
-           const OW = iW[LW],
-             cW = iW[LW + 1],
-             wW = WW.intersectionSegment(OW, cW, mW);
-           if (!(wW < 0) && ((EW || !PW || wW < PW.distance) && (PW = new NW.e(null, null, wW), PW.faceId = LW / 2, EW))) break
+       static _EndMarkNative(CC) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const DC = oC._NativePerformanceCounterHandles.get(CC);
+           DC ? (_native.endPerformanceCounter(DC), oC._NativePerformanceCounterHandles.delete(CC)) : oC.Warn(`Performance counter with name ${CC} was not started.`)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2576-L2596` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L520-L529) · [Before (L2576-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2576-L2596)

```diff
-       _intersectTriangles(WW, iW, OW, mW, EW, NW, PW) {
-         let LW = null,
-           cW = -1;
-         for (let wW = this.indexStart; wW < this.indexStart + this.indexCount - (3 - mW); wW += mW) {
-           cW++;
-           const mW = OW[wW],
-             tW = OW[wW + 1],
-             ZW = OW[wW + 2];
-           if (EW && 4294967295 === ZW) {
-             wW += 2;
-             continue
-           }
-           const xW = iW[mW],
-             lW = iW[tW],
-             AW = iW[ZW];
-           if (!xW || !lW || !AW) continue;
- ... (5 more removed lines; see GitHub link above)
+       static get Now() {
+         return LC.c.Now
+       }
+       static GetClassName(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = null;
+         if (!DC && CC.getClassName) lC = CC.getClassName();
+         else {
+           if (CC instanceof Object) {
+             lC = (DC ? CC : Object.getPrototypeOf(CC)).constructor.__bjsclassName__
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2601-L2611` → after: `L535-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L535-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L535-L548) · [Before (L2601-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2601-L2611)

```diff
-       _intersectUnIndexedTriangles(WW, iW, OW, mW, EW) {
-         let NW = null;
-         for (let PW = this.verticesStart; PW < this.verticesStart + this.verticesCount; PW += 3) {
-           const OW = iW[PW],
-             LW = iW[PW + 1],
-             cW = iW[PW + 2];
-           if (EW && !EW(OW, LW, cW, WW, -1, -1, -1)) continue;
-           const wW = WW.intersectsTriangle(OW, LW, cW);
-           if (wW) {
-             if (wW.distance < 0) continue;
-             if ((mW || !NW || wW.distance < NW.distance) && (NW = wW, NW.faceId = PW / 3, mW)) break
+       static First(CC, DC) {
+         for (const lC of CC)
+           if (DC(lC)) return lC;
+         return null
+       }
+       static getFullClassName(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = null,
+           oC = null;
+         if (!DC && CC.getClassName) lC = CC.getClassName();
+         else {
+           if (CC instanceof Object) {
+             const aC = DC ? CC : Object.getPrototypeOf(CC);
+             lC = aC.constructor.__bjsclassName__, oC = aC.constructor.__bjsmoduleName__
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2614` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L552) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2614)

```diff
-         return NW
+         return lC ? (null != oC ? oC + "." : "") + lC : null
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2616-L2617` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L554-L559) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2616-L2617)

```diff
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       static async DelayAsync(CC) {
+         await new Promise((DC => {
+           setTimeout((() => {
+             DC()
+           }), CC)
+         }))
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2619-L2626` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L561-L562) · [Before (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2619-L2626)

```diff
-       clone(WW, iW) {
-         const OW = new tW(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, WW, iW, !1);
-         if (!this.IsGlobal) {
-           const WW = this.KV();
-           if (!WW) return OW;
-           OW._boundingInfo = new PW.b(WW.minimum, WW.maximum)
-         }
-         return OW
+       static IsSafari() {
+         return !!(0, PC.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2628-L2646` → after: `L564-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L564-L568) · [Before (L2628-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2628-L2646)

```diff
-       dispose() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.bD().VA()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const iW = this._mesh.hY.indexOf(this);
-         this._mesh.hY.splice(iW, 1), this.resetDrawCache(void 0, WW)
-       }
-       getClassName() {
-         return "SubMesh"
-       }
-       static CreateFromIndices(WW, iW, OW, mW, EW) {
-         let NW = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           PW = Number.MAX_VALUE,
-           LW = -Number.MAX_VALUE;
-         const cW = (EW || mW).IEW();
-         for (let wW = iW; wW < iW + OW; wW++) {
-           const WW = cW[wW];
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function XC(CC, DC) {
+       return lC => {
+         lC.__bjsclassName__ = CC, lC.__bjsmoduleName__ = null != DC ? DC : null
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2648` → after: `L570-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L570-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/297.js#L570-L613) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/297.js#L2648)

```diff
-     }(mW = tW.prototype).projectToRef ?? (mW.projectToRef = (0, wW.k)("SubMesh", "projectToRef"))
+     }
+     oC = iC, iC.AssetBaseUrl = "", iC.UseCustomRequestHeaders = !1, iC.CustomRequestHeaders = bC.e.CustomRequestHeaders, iC.GetDOMTextContent = PC.b, iC._DefaultCdnUrl = "https://cdn.babylonjs.com", iC._CdnVersion = "9.28.0", iC._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+       const DC = document.createElement("a");
+       return DC.href = CC, DC.href
+     } : "function" === typeof URL && "object" === typeof location ? CC => new URL(CC, location.origin).href : () => {
+       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
+     }, iC.NoneLogLevel = AC.c.NoneLogLevel, iC.MessageLogLevel = AC.c.MessageLogLevel, iC.WarningLogLevel = AC.c.WarningLogLevel, iC.ErrorLogLevel = AC.c.ErrorLogLevel, iC.AllLogLevel = AC.c.AllLogLevel, iC.IsWindowObjectExist = PC.l, iC.PerformanceNoneLogLevel = 0, iC.Performanc … [truncated]
+     class RC {
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.iterations = CC, this.index = oC - 1, this._done = !1, this._fn = DC, this._successCallback = lC
+       }
+       executeNext() {
+         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+       }
+       breakLoop() {
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   53769: (WW, iW, OW) => {
+   42964: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L6)

```diff
-       e: () => mW
+       d: () => oC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L9)

```diff
-     class mW {}
-     mW.AUTOSAMPLERSUFFIX = "Sampler", mW.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", mW.ALPHA_DISABLE = 0, mW.ALPHA_ADD = 1, mW.ALPHA_COMBINE = 2, mW.ALPHA_SUBTRACT = 3, mW.ALPHA_MULTIPLY = 4, mW.ALPHA_MAXIMIZED = 5, mW.ALPHA_ONEONE = 6, mW.ALPHA_PREMULTIPLIED = 7, mW.ALPH … [truncated]
+     let oC = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L10) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L11)

```diff
-   53745: (WW, iW, OW) => {
+   42521: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L13` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L12) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L13)

```diff
-       e: () => cW
+       b: () => QC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L15-L19` → after: `L14-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L14-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L14-L96) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L15-L19)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38241),
-       PW = OW(41773),
-       LW = OW(41739);
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(39165),
+       LC = lC(40003),
+       vC = lC(42552);
+     class bC {
+       get wrapU() {
+         return this._wrapU
+       }
+       set wrapU(CC) {
+         this._wrapU = CC
+       }
+       get wrapV() {
+         return this._wrapV
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L22` → after: `L99-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L99-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L99-L129) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L22)

```diff
-       let iW, OW, cW, wW, tW = PW.b,
+       let DC, lC, vC, cC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC = bC,
+         eC = [],
+         qC = [],
+         tC = [],
+         FC = [],
+         JC = [],
+         OC = [],
+         VC = [],
+         HC = [],
+         WC = [],
+         mC = [],
+         fC = [],
+         GC = [],
+         gC = [],
+         zC = [],
+         YC = [],
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L25-L26` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L132-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L132-L148) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L25-L26)

```diff
-         constructor() {
-           super(...arguments), this._position = (0, mW.g)(this, ZW), this._needProjectionMatrixCompute = !0, this._viewMatrix = NW.d.Identity(), this._projectionMatrix = NW.d.Identity()
+         set hasAlpha(CC) {
+           this._hasAlpha = CC
+         }
+         get hasAlpha() {
+           return this._hasAlpha
+         }
+         set getAlphaFromRGB(CC) {
+           this._getAlphaFromRGB !== CC && (this._getAlphaFromRGB = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
+         }
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
+         }
+         set coordinatesIndex(CC) {
+           this._coordinatesIndex !== CC && (this._coordinatesIndex = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
+         }
+         get coordinatesIndex() {
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L28-L29` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L150-L151) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L28-L29)

```diff
-         _setPosition(WW) {
-           this._position = WW
+         set coordinatesMode(CC) {
+           this._coordinatesMode !== CC && (this._coordinatesMode = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L31-L32` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L153-L154) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L31-L32)

```diff
-         get position() {
-           return this._position
+         get coordinatesMode() {
+           return this._coordinatesMode
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L34-L35` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L156-L157) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L34-L35)

```diff
-         set position(WW) {
-           this._setPosition(WW)
+         get wrapU() {
+           return this._wrapU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L37-L38` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L159-L160) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L37-L38)

```diff
-         _setDirection(WW) {
-           this._direction = WW
+         set wrapU(CC) {
+           this._wrapU = CC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L40-L41` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L162-L163) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         get wrapV() {
+           return this._wrapV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L43-L44` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L165-L166) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L43-L44)

```diff
-         set direction(WW) {
-           this._setDirection(WW)
+         set wrapV(CC) {
+           this._wrapV = CC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L46-L47` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L168-L169) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         get isCube() {
+           return this._texture ? this._texture.isCube : this._isCube
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L49-L50` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L171-L172) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L49-L50)

```diff
-         set shadowMinZ(WW) {
-           this._shadowMinZ = WW, this.forceProjectionMatrixCompute()
+         set isCube(CC) {
+           this._texture ? this._texture.isCube = CC : this._isCube = CC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L52-L53` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L174-L175) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+         get is3D() {
+           return !!this._texture && this._texture.is3D
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L55-L56` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L177-L178) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L55-L56)

```diff
-         set shadowMaxZ(WW) {
-           this._shadowMaxZ = WW, this.forceProjectionMatrixCompute()
+         set is3D(CC) {
+           this._texture && (this._texture.is3D = CC)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L58-L59` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L180-L181) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = NW.q.Zero()), NW.q.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         get is2DArray() {
+           return !!this._texture && this._texture.is2DArray
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L61-L62` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L183-L184) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         set is2DArray(CC) {
+           this._texture && (this._texture.is2DArray = CC)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L64-L65` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L186-L187) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L64-L65)

```diff
-         getShadowDirection(WW) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         get gammaSpace() {
+           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L67-L68` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L189-L197) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         set gammaSpace(CC) {
+           if (this._texture) {
+             if (this._texture._gammaSpace === CC) return;
+             this._texture._gammaSpace = CC
+           } else {
+             if (this._gammaSpace === CC) return;
+             this._gammaSpace = CC
+           }
+           this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L70-L71` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L199-L200) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L70-L71)

```diff
-         setDirectionToTarget(WW) {
-           return this.direction = NW.q.Normalize(WW.subtract(this.position)), this.direction
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L73-L77` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L202-L203) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const WW = NW.q.Cross(this.direction, LW.c.Y),
-             iW = NW.q.Cross(WW, this.direction);
-           return NW.q.RotationFromAxis(WW, iW, this.direction)
+         set isRGBD(CC) {
+           CC !== this.isRGBD && (this._texture && (this._texture._isRGBD = CC), this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L79` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L205) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L79)

```diff
-         needCube() {
+         get noMipmap() {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L82-L83` → after: `L208-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L208-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L208-L230) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
+         get lodGenerationOffset() {
+           return this._texture ? this._texture._lodGenerationOffset : 0
+         }
+         set lodGenerationOffset(CC) {
+           this._texture && (this._texture._lodGenerationOffset = CC)
+         }
+         get lodGenerationScale() {
+           return this._texture ? this._texture._lodGenerationScale : 0
+         }
+         set lodGenerationScale(CC) {
+           this._texture && (this._texture._lodGenerationScale = CC)
+         }
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
+         }
+         set linearSpecularLOD(CC) {
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L85-L86` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L232-L233) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         get uid() {
+           return this._uid || (this._uid = (0, LC.e)()), this._uid
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L88-L89` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L235-L236) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L88-L89)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = NW.q.Zero()
+         toString() {
+           return this.name
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L91-L92` → after: `L238-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L238-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L238-L277) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L91-L92)

```diff
-         _isSynchronized() {
-           return !!this._cache.position.equals(this.position)
+         getClassName() {
+           return "BaseTexture"
+         }
+         set onDispose(CC) {
+           this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
+         }
+         get isBlocking() {
+           return !0
+         }
+         get loadingError() {
+           return this._loadingError
+         }
+         get errorObject() {
+           return this._errorObject
+         }
+         constructor(DC) {
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L94-L95` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L279-L288) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L94-L95)

```diff
-         computeWorldMatrix(WW) {
-           return !WW && this.isSynchronized() ? (this._currentRenderId = this.bD().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.HJ(this.position), this._worldMatrix || (this._worldMatrix = NW.d.Identity()), NW.d.TranslationToRef(this.position.x,  … [truncated]
+         _getFromCache(CC, DC, lC, oC, aC, PC) {
+           const AC = this._getEngine();
+           if (!AC) return null;
+           const KC = AC._getUseSRGBBuffer(!!aC, DC),
+             LC = AC.getLoadedTexturesCache();
+           for (let vC = 0; vC < LC.length; vC++) {
+             const AC = LC[vC];
+             if ((void 0 === aC || KC === AC._useSRGBBuffer) && (void 0 === oC || oC === AC.invertY) && AC.url === CC && AC.generateMipMaps === !DC && (!lC || lC === AC.samplingMode) && (void 0 === PC || PC === AC.isCube)) return AC.incrementReferences(), AC
+           }
+           return null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L97-L98` → after: `L290-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L290-L292) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L97-L98)

```diff
-         getDepthMinZ(WW) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : WW?.minZ || 0
+         _rebuild() {}
+         clone() {
+           return null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L100-L101` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L294-L295) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L100-L101)

```diff
-         getDepthMaxZ(WW) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : WW?.maxZ || 1e4
+         get textureType() {
+           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L103-L104` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L297-L298) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L103-L104)

```diff
-         setShadowProjectionMatrix(WW, iW, OW) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(iW, OW, WW) : this._setDefaultShadowProjectionMatrix(WW, iW, OW), this
+         get textureFormat() {
+           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L106-L107` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L300-L302) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         _markAllSubMeshesAsTexturesDirty() {
+           const CC = this.YV();
+           CC && CC.markAllMaterialsAsDirty(1)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L109-L114` → after: `L304-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L304-L325) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L109-L114)

```diff
-         getViewMatrix(WW) {
-           const iW = NW.l.fA[0];
-           let OW = this.position;
-           this.computeTransformedInformation() && (OW = this.transformedPosition), NW.q.NormalizeToRef(this.getShadowDirection(WW), iW), 1 === Math.abs(NW.q.Dot(iW, NW.q.Up())) && (iW.z = 1e-13);
-           const mW = NW.l.fA[1];
-           return OW.addToRef(iW, mW), NW.d.LookAtLHToRef(OW, mW, NW.q.Up(), this._viewMatrix), this._viewMatrix
+         readPixels() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+             PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+             AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Number.MAX_VALUE,
+             LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Number.MAX_VALUE;
+           if (!this._texture) return null;
+           const vC = this._getEngine();
+           if (!vC) return null;
+           const bC = this.getSize();
+           let cC = bC.width,
+             hC = bC.height;
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L116-L117` → after: `L327-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L327-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L327-L387) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L116-L117)

```diff
-         getProjectionMatrix(WW, iW) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, WW ?? this._viewMatrix, iW ?? []), this._projectionMatrix
+         _readPixelsSync() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           if (!this._texture) return null;
+           const PC = this.getSize();
+           let AC = PC.width,
+             KC = PC.height;
+           const LC = this._getEngine();
+           if (!LC) return null;
+           0 != DC && (AC /= Math.pow(2, DC), KC /= Math.pow(2, DC), AC = Math.round(AC), KC = Math.round(KC));
+           try {
+             return this._texture.isCube ? LC._readTexturePixelsSync(this._texture, AC, KC, CC, DC, lC, oC, aC) : LC._readTexturePixelsSync(this._texture, AC, KC, -1, DC, lC, oC, aC)
+           } catch (vC) {
+ ... (45 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L121` → after: `L391-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L391-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L391-L441) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L121)

```diff
-         iW = [(0, EW.K)()], OW = [(0, EW.K)()], cW = [(0, EW.M)()], wW = [(0, EW.M)()], (0, mW.e)(WW, null, iW, {
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], vC = [(0, aC.J)()], cC = [(0, aC.J)()], kC = [(0, aC.J)("hasAlpha")], QC = [(0, aC.J)("getAlphaFromRGB")], rC = [(0, aC.J)()], yC = [(0, aC.J)("coordinatesIndex")], iC = [(0, aC.J)()], XC = [(0, aC.J)("coordinatesMode")], RC = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wrapU" in CC,
+             get: CC => CC.wrapU
+           },
+           metadata: PC
+         }, null, eC), (0, oC.g)(CC, null, EC, {
+           kind: "getter",
+           name: "wrapV",
+           static: !1,
+           private: !1,
+           access: {
+ ... (35 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L123` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L443) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L123)

```diff
-           name: "position",
+           name: "gammaSpace",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L127-L128` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L447-L448) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L127-L128)

```diff
-             has: WW => "position" in WW,
-             get: WW => WW.position
+             has: CC => "gammaSpace" in CC,
+             get: CC => CC.gammaSpace
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L131` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L451) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L131)

```diff
-         }, null, ZW), (0, mW.e)(WW, null, OW, {
+         }, null, eC), (0, oC.g)(CC, null, ZC, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L133` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L453) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L133)

```diff
-           name: "direction",
+           name: "lodGenerationOffset",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L137-L138` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L457-L458) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L137-L138)

```diff
-             has: WW => "direction" in WW,
-             get: WW => WW.direction
+             has: CC => "lodGenerationOffset" in CC,
+             get: CC => CC.lodGenerationOffset
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L141` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L461) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L141)

```diff
-         }, null, ZW), (0, mW.e)(WW, null, cW, {
+         }, null, eC), (0, oC.g)(CC, null, UC, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L143` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L463) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L143)

```diff
-           name: "shadowMinZ",
+           name: "lodGenerationScale",
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L147-L148` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L467-L468) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L147-L148)

```diff
-             has: WW => "shadowMinZ" in WW,
-             get: WW => WW.shadowMinZ
+             has: CC => "lodGenerationScale" in CC,
+             get: CC => CC.lodGenerationScale
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L151` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L471) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L151)

```diff
-         }, null, ZW), (0, mW.e)(WW, null, wW, {
+         }, null, eC), (0, oC.g)(CC, null, TC, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L153` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L473) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L153)

```diff
-           name: "shadowMaxZ",
+           name: "linearSpecularLOD",
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L157-L158` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L477-L478) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L157-L158)

```diff
-             has: WW => "shadowMaxZ" in WW,
-             get: WW => WW.shadowMaxZ
+             has: CC => "linearSpecularLOD" in CC,
+             get: CC => CC.linearSpecularLOD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L161` → after: `L481-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L481-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L481-L686) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L161)

```diff
-         }, null, ZW), NW && Object.defineProperty(WW, Symbol.metadata, {
+         }, null, eC), (0, oC.g)(CC, null, dC, {
+           kind: "getter",
+           name: "irradianceTexture",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "irradianceTexture" in CC,
+             get: CC => CC.irradianceTexture
+           },
+           metadata: PC
+         }, null, eC), (0, oC.g)(null, null, DC, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+ ... (190 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L167-L168` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L692-L694) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L167-L168)

```diff
-       })(), WW
-     })()
+       })(), CC.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, CC
+     })();
+     (cC = QC.prototype).forceSphericalPolynomialsRecompute ?? (cC.forceSphericalPolynomialsRecompute = (0, kC.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(QC.prototype, "sphericalPolynomial") || Object.defineProperty(QC.prototype, "sph … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L170` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L696) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L170)

```diff
-   53763: (WW, iW, OW) => {
+   43006: (CC, DC, lC) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L172` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L698-L699) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L172)

```diff
-       b: () => EW
+       b: () => xC,
+       c: () => RC
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L174-L199` → after: `L701-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L701-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L701-L724) · [Before (L174-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L174-L199)

```diff
-     var mW = OW(41992);
-     class EW extends mW.h {
-       constructor(WW, iW, OW, EW, NW) {
-         let PW = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           LW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           cW = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           wW = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           tW = arguments.length > 9 ? arguments[9] : void 0,
-           ZW = arguments.length > 10 ? arguments[10] : void 0,
-           xW = arguments.length > 11 ? arguments[11] : void 0,
-           lW = arguments.length > 12 ? arguments[12] : void 0;
-         super(null, NW, !PW, LW, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, tW), this.format = EW, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== wW || (cW = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== wW || (cW = … [truncated]
-       }
-       update(WW) {
-         this.updateMipLevel(WW, 0)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(42521),
+       LC = lC(39182),
+       vC = lC(42405),
+       bC = lC(42417),
+       cC = lC(42660),
+       hC = lC(39854),
+       kC = lC(42605);
+ 
+     function QC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const oC = DC.width,
+         aC = DC.height;
+ ... (8 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L201-L202` → after: `L726-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L726-L735) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L201-L202)

```diff
-       static CreateLuminanceTexture(WW, iW, OW, mW) {
-         return new EW(WW, iW, OW, 1, mW, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       const PC = document.createElement("canvas");
+       PC.width = oC, PC.height = aC;
+       const AC = PC.getContext("2d");
+       if (!AC) return null;
+       const KC = AC.createImageData(oC, aC);
+       if (KC.data.set(CC), AC.putImageData(KC, 0, 0), lC) {
+         const CC = document.createElement("canvas");
+         CC.width = oC, CC.height = aC;
+         const DC = CC.getContext("2d");
+         return DC ? (DC.translate(0, aC), DC.scale(1, -1), DC.drawImage(PC, 0, 0), CC.toDataURL("image/png")) : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L204-L205` → after: `L737-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L737-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L737-L1240) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L204-L205)

```diff
-       static CreateLuminanceAlphaTexture(WW, iW, OW, mW) {
-         return new EW(WW, iW, OW, 2, mW, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       return PC.toDataURL("image/png")
+     }
+ 
+     function rC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const oC = CC.getInternalTexture();
+       if (!oC) return null;
+       const aC = CC._readPixelsSync(DC, lC);
+       return aC ? QC(aC, CC.getSize(), oC.invertY) : null
+     }
+     async function yC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const oC = CC.getInternalTexture();
+       if (!oC) return null;
+ ... (488 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L207-L208` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1242-L1243) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L207-L208)

```diff
-       static CreateAlphaTexture(WW, iW, OW, mW) {
-         return new EW(WW, iW, OW, 0, mW, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L210-L211` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1245-L1246) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L210-L211)

```diff
-       static CreateRGBTexture(WW, iW, OW, mW) {
-         return new EW(WW, iW, OW, 4, mW, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       getClassName() {
+         return "Size"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L213-L214` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1248-L1250) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L213-L214)

```diff
-       static CreateRGBATexture(WW, iW, OW, mW) {
-         return new EW(WW, iW, OW, 5, mW, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       getHashCode() {
+         let CC = 0 | this.width;
+         return CC = 397 * CC ^ this.height, CC
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L216-L217` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1252-L1253) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L216-L217)

```diff
-       static CreateRGBAStorageTexture(WW, iW, OW, mW) {
-         return new EW(WW, iW, OW, 5, mW, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       mF(CC) {
+         this.width = CC.width, this.height = CC.height
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L219-L223` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1255-L1256) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L219-L223)

```diff
-       static CreateRTexture(WW, iW, OW, NW) {
-         let PW = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           LW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           cW = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mW.h.TRILINEAR_SAMPLINGMODE;
-         return new EW(WW, iW, OW, 6, NW, PW, LW, cW, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
+       ZDC(CC, DC) {
+         return this.width = CC, this.height = DC, this
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L225-L229` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1258-L1259) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L225-L229)

```diff
-       static CreateRStorageTexture(WW, iW, OW, NW) {
-         let PW = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           LW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           cW = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mW.h.TRILINEAR_SAMPLINGMODE;
-         return new EW(WW, iW, OW, 6, NW, PW, LW, cW, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
+       set(CC, DC) {
+         return this.ZDC(CC, DC)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L231-L261` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1261-L1262) · [Before (L231-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L231-L261)

```diff
-     }
-   },
-   53801: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW.b
-     });
-     var mW = OW(41942);
-     (0, mW.d)()
-   },
-   53752: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW.c
-     });
-     var mW = OW(41969);
-     (0, mW.d)()
-   },
- ... (15 more removed lines; see GitHub link above)
+       multiplyByFloats(CC, DC) {
+         return new oC(this.width * CC, this.height * DC)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L263-L284` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1264-L1265) · [Before (L263-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L263-L284)

```diff
-       constructor(WW) {
-         let iW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           mW = arguments.length > 5 ? arguments[5] : void 0,
-           EW = arguments.length > 6 ? arguments[6] : void 0,
-           LW = arguments.length > 7 ? arguments[7] : void 0;
-         super(WW, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, iW, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = mW, this.useVertexAlpha = EW, this.color = new  … [truncated]
-         const cW = {
-           attributes: [PW.k.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? cW.defines.push("#define VERTEXALPHA") : cW.needAlphaBlending = !1, this.useVertexColor ? (cW.defines.push("#define VERTEXCOLOR"), cW.attributes.push(PW.k.ColorKind)) : (cW.uniforms.push("color"), this._color4 = new NW.d), LW) this.material = LW;
-         else {
- ... (6 more removed lines; see GitHub link above)
+       clone() {
+         return new oC(this.width, this.height)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L286-L325` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1267-L1268) · [Before (L286-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L286-L325)

```diff
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(WW) {
-         const iW = this.material;
-         if (iW === WW) return;
-         const OW = iW && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(WW), OW && iW?.dispose()
-       }
-       _setInternalMaterial(WW) {
-         this._setMaterial(WW), this.material && (this.material.fillMode = wW.d.LineListDrawMode, this.material.disableLighting = !0)
-       }
-       get checkCollisions() {
- ... (24 more removed lines; see GitHub link above)
+       equals(CC) {
+         return !!CC && (this.width === CC.width && this.height === CC.height)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L327-L334` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1270-L1271) · [Before (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L327-L334)

```diff
-       clone(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           OW = arguments.length > 2 ? arguments[2] : void 0;
-         if (iW && void 0 === iW._addToSceneRootNodes) {
-           const OW = iW;
-           return OW.source = this, new xW(WW, this.bD(), OW.parent, OW.source, OW.doNotCloneChildren)
-         }
-         return new xW(WW, this.bD(), iW, this, OW)
+       get surface() {
+         return this.width * this.height
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L336-L342` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1273-L1274) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L336-L342)

```diff
-       createInstance(WW) {
-         const iW = new lW(WW, this);
-         if (this.bV) {
-           iW.bV = {};
-           for (const WW in this.bV) iW.bV[WW] = this.bV[WW]
-         }
-         return iW
+       static Zero() {
+         return new oC(0, 0)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L344-L345` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1276-L1277) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L344-L345)

```diff
-       serialize(WW) {
-         super.serialize(WW), WW.color = this.color.wEW(), WW.alpha = this.alpha
+       add(CC) {
+         return new oC(this.width + CC.width, this.height + CC.height)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L347-L349` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1279-L1280) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L347-L349)

```diff
-       static Parse(WW, iW) {
-         const OW = new xW(WW.name, iW);
-         return OW.color = NW.b.FromArray(WW.color), OW.alpha = WW.alpha, OW
+       subtract(CC) {
+         return new oC(this.width - CC.width, this.height - CC.height)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L351-L355` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1282-L1283) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L351-L355)

```diff
-     }
-     xW.ForceGLSL = !1;
-     class lW extends cW.e {
-       constructor(WW, iW) {
-         super(WW, iW), this.intersectionThreshold = iW.intersectionThreshold
+       scale(CC) {
+         return new oC(this.width * CC, this.height * CC)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L357-L358` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/298.js#L1285-L1288) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/298.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       static Lerp(CC, DC, lC) {
+         const aC = CC.width + (DC.width - CC.width) * lC,
+           PC = CC.height + (DC.height - CC.height) * lC;
+         return new oC(aC, PC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   41985: (WW, iW, OW) => {
+   42781: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7-L11` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L7) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L7-L11)

```diff
-       d: () => KW,
-       h: () => sW,
-       i: () => MW,
-       k: () => kW,
-       o: () => UW
+       d: () => KC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L13-L45` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L9-L24) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L13-L45)

```diff
-     var mW = OW(41538),
-       EW = OW(41612),
-       NW = OW(38241),
-       PW = OW(41660),
-       LW = OW(41992),
-       cW = OW(41867),
-       wW = OW(41564),
-       tW = OW(41861),
-       ZW = OW(38270),
-       xW = OW(41853),
-       lW = OW(41845),
-       AW = OW(41886),
-       bW = OW(38299);
-     const jW = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var oC = lC(40814),
+       aC = lC(42557),
+       PC = lC(42756),
+       AC = {};
+     class KC {
+       constructor(CC) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
+       }
+       add(CC) {
+         const DC = CC.getSimpleName();
+         this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(t … [truncated]
+       }
+       remove(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L48-L76` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L27-L31) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L48-L76)

```diff
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(WW) {
-         this._shaderPath = WW
-       }
-       get options() {
-         return this._options
-       }
-       get isMultiview() {
-         return this._multiview
-       }
-       getClassName() {
-         return "ShaderMaterial"
-       }
-       needAlphaBlending() {
- ... (13 more removed lines; see GitHub link above)
+       removeByType(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L78-L79` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L33-L37) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L78-L79)

```diff
-       removeTexture(WW) {
-         delete this._textures[WW]
+       _addCheckInputs(CC) {
+         const DC = this.checkInputs;
+         return () => {
+           DC(), CC()
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L81-L82` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L39-L40) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L81-L82)

```diff
-       setTextureArray(WW, iW) {
-         return -1 === this._options.samplers.indexOf(WW) && this._options.samplers.push(WW), this._checkUniform(WW), this._textureArrays[WW] = iW, this
+       attachInput(CC) {
+         this.attachedToElement && CC.attachControl(this.noPreventDefault)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L84-L85` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L42-L47) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L84-L85)

```diff
-       setExternalTexture(WW, iW) {
-         return -1 === this._options.externalTextures.indexOf(WW) && this._options.externalTextures.push(WW), this._externalTextures[WW] = iW, this
+       attachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
+           for (const DC in this.attached) this.attached[DC].attachControl(CC)
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L87-L88` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L49-L52) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L87-L88)

```diff
-       setFloat(WW, iW) {
-         return this._checkUniform(WW), this._floats[WW] = iW, this
+       detachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
+         this.attachedToElement = !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L90-L91` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L54-L59) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L90-L91)

```diff
-       setInt(WW, iW) {
-         return this._checkUniform(WW), this._ints[WW] = iW, this
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const CC in this.attached) {
+           const DC = this.attached[CC];
+           DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L93-L94` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L61-L62) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L93-L94)

```diff
-       setUInt(WW, iW) {
-         return this._checkUniform(WW), this._uints[WW] = iW, this
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L96-L97` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L64-L71) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L96-L97)

```diff
-       setFloats(WW, iW) {
-         return this._checkUniform(WW), this._floatsArrays[WW] = iW, this
+       serialize(CC) {
+         const DC = {};
+         for (const lC in this.attached) {
+           const CC = this.attached[lC],
+             oC = aC.e.Serialize(CC);
+           DC[CC.getClassName()] = oC
+         }
+         CC.inputsmgr = DC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L99-L100` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L73-L92) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L99-L100)

```diff
-       setColor3(WW, iW) {
-         return this._checkUniform(WW), this._colors3[WW] = iW, this
+       parse(CC) {
+         const DC = CC.inputsmgr;
+         if (DC) {
+           this.clear();
+           for (const CC in DC) {
+             const lC = AC[CC];
+             if (lC) {
+               const oC = DC[CC],
+                 PC = aC.e.Parse((() => new lC), oC, null);
+               this.add(PC)
+             }
+           }
+         } else
+           for (const lC in this.attached) {
+             const DC = AC[this.attached[lC].getClassName()];
+             if (DC) {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L102-L103` → after: `L94-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L94-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L94-L511) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L102-L103)

```diff
-       setColor3Array(WW, iW) {
-         return this._checkUniform(WW), this._colors3Arrays[WW] = iW.reduce(((WW, iW) => (WW.push(iW.r, iW.g, iW.b), WW)), []), this
+     }
+   },
+   43464: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => RC
+     });
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(42417),
+       AC = lC(39144),
+       KC = lC(42521),
+       LC = lC(43006),
+       vC = lC(39182),
+       bC = lC(39174),
+       cC = lC(42557),
+       hC = lC(42360),
+ ... (402 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L105-L106` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L513-L514) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L105-L106)

```diff
-       setColor4(WW, iW) {
-         return this._checkUniform(WW), this._colors4[WW] = iW, this
+       getClassName() {
+         return "DynamicTexture"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L108-L109` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L516-L517) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L108-L109)

```diff
-       setColor4Array(WW, iW) {
-         return this._checkUniform(WW), this._colors4Arrays[WW] = iW.reduce(((WW, iW) => (WW.push(iW.r, iW.g, iW.b, iW.a), WW)), []), this
+       get canRescale() {
+         return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L111-L112` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L519-L520) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L111-L112)

```diff
-       setVector2(WW, iW) {
-         return this._checkUniform(WW), this._vectors2[WW] = iW, this
+       _recreate(CC) {
+         this._canvas.width = CC.width, this._canvas.height = CC.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(CC.width, CC.height, this._generateMipMaps, this.samplingMode)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L114-L115` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L522-L524) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L114-L115)

```diff
-       setVector3(WW, iW) {
-         return this._checkUniform(WW), this._vectors3[WW] = iW, this
+       scale(CC) {
+         const DC = this.getSize();
+         DC.width *= CC, DC.height *= CC, this._recreate(DC)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L117-L118` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L526-L528) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L117-L118)

```diff
-       setVector4(WW, iW) {
-         return this._checkUniform(WW), this._vectors4[WW] = iW, this
+       scaleTo(CC, DC) {
+         const lC = this.getSize();
+         lC.width = CC, lC.height = DC, this._recreate(lC)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L120-L121` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L530-L531) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L120-L121)

```diff
-       setQuaternion(WW, iW) {
-         return this._checkUniform(WW), this._quaternions[WW] = iW, this
+       getContext() {
+         return this._context
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L123-L124` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L533-L535) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L123-L124)

```diff
-       setQuaternionArray(WW, iW) {
-         return this._checkUniform(WW), this._quaternionsArrays[WW] = iW.reduce(((WW, iW) => (iW.toArray(WW, WW.length), WW)), []), this
+       clear(CC) {
+         const DC = this.getSize();
+         CC && (this._context.fillStyle = CC), this._context.clearRect(0, 0, DC.width, DC.height)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L126-L127` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L537-L540) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L126-L127)

```diff
-       setMatrix(WW, iW) {
-         return this._checkUniform(WW), this._matrices[WW] = iW, this
+       update(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === CC || CC, DC, this._format || void 0, void 0, lC)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L129-L133` → after: `L542-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L542-L547) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L129-L133)

```diff
-       setMatrices(WW, iW) {
-         this._checkUniform(WW);
-         const OW = new Float32Array(16 * iW.length);
-         for (let mW = 0; mW < iW.length; mW++) {
-           iW[mW].copyToArray(OW, 16 * mW)
+       drawText(CC, DC, lC, oC, aC, PC, AC) {
+         let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const LC = this.getSize();
+         if (PC && (this._context.fillStyle = PC, this._context.fillRect(0, 0, LC.width, LC.height)), this._context.font = oC, null === DC || void 0 === DC) {
+           const lC = this._context.measureText(CC);
+           DC = (LC.width - lC.width) / 2
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L135-L147` → after: `L549-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L549-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L549-L553) · [Before (L135-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L135-L147)

```diff
-         return this._matrixArrays[WW] = OW, this
-       }
-       setMatrix3x3(WW, iW) {
-         return this._checkUniform(WW), this._matrices3x3[WW] = iW, this
-       }
-       setMatrix2x2(WW, iW) {
-         return this._checkUniform(WW), this._matrices2x2[WW] = iW, this
-       }
-       setArray2(WW, iW) {
-         return this._checkUniform(WW), this._vectors2Arrays[WW] = iW, this
-       }
-       setArray3(WW, iW) {
-         return this._checkUniform(WW), this._vectors3Arrays[WW] = iW, this
+         if (null === lC || void 0 === lC) {
+           const CC = parseInt(oC.replace(/\D/g, ""));
+           lC = LC.height / 2 + CC / 3.65
+         }
+         this._context.fillStyle = aC || "", this._context.fillText(CC, DC, lC), KC && this.update(AC)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L149-L150` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L555-L556) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L149-L150)

```diff
-       setArray4(WW, iW) {
-         return this._checkUniform(WW), this._vectors4Arrays[WW] = iW, this
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L152-L153` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L558-L563) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L152-L153)

```diff
-       setUniformBuffer(WW, iW) {
-         return -1 === this._options.uniformBuffers.indexOf(WW) && this._options.uniformBuffers.push(WW), this._uniformBuffers[WW] = iW, this
+       clone() {
+         const CC = this.YV();
+         if (!CC) return this;
+         const DC = this.getSize(),
+           lC = new vC(this.name, DC, CC, this._generateMipMaps);
+         return lC.hasAlpha = this.hasAlpha, lC.level = this.level, lC.wrapU = this.wrapU, lC.wrapV = this.wrapV, lC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L155-L156` → after: `L565-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L565-L569) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L155-L156)

```diff
-       setTextureSampler(WW, iW) {
-         return -1 === this._options.samplerObjects.indexOf(WW) && this._options.samplerObjects.push(WW), this._textureSamplers[WW] = iW, this
+       serialize() {
+         const CC = this.YV();
+         CC && !CC.isReady() && oC.c.Warn("The scene must be ready before serializing the dynamic texture");
+         const DC = super.serialize();
+         return vC._IsCanvasElement(this._canvas) && (DC.base64String = this._canvas.toDataURL()), DC.invertY = this._invertY, DC.samplingMode = this.samplingMode, DC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L158-L159` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L571-L572) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L158-L159)

```diff
-       setStorageBuffer(WW, iW) {
-         return -1 === this._options.storageBuffers.indexOf(WW) && this._options.storageBuffers.push(WW), this._storageBuffers[WW] = iW, this
+       static _IsCanvasElement(CC) {
+         return void 0 !== CC.toDataURL
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L161-L164` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L574-L575) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L161-L164)

```diff
-       setDefine(WW, iW) {
-         const OW = WW.trimEnd() + " ",
-           mW = this.options.defines.findIndex((iW => iW === WW || iW.startsWith(OW)));
-         return mW >= 0 && this.options.defines.splice(mW, 1), ("boolean" !== typeof iW || iW) && this.options.defines.push(OW + iW), this
+       _rebuild() {
+         this.update()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L166-L167` → after: `L577-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L577-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L577-L586) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L166-L167)

```diff
-       isReadyForSubMesh(WW, iW, OW) {
-         return this.isReady(WW, OW, iW)
+     }
+   },
+   43485: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC
+     });
+     var oC = lC(43006);
+     class aC extends oC.c {
+       get depth() {
+         return this._depth
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L169-L249` → after: `L588-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L588-L595) · [Before (L169-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L169-L249)

```diff
-       isReady(WW, iW, OW) {
-         const mW = OW && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const WW = mW ? OW._drawWrapper : this._drawWrapper;
-           if (WW.effect && WW._wasPreviouslyReady && WW._wasPreviouslyUsingInstances === iW) return !0
-         }
-         const NW = this.bD(),
-           LW = NW.VA(),
-           wW = [],
-           tW = [];
-         let ZW = null,
-           bW = this._shaderPath,
-           UW = this._options.uniforms,
-           kW = this._options.uniformBuffers,
-           sW = this._options.samplers;
-         LW.getCaps().multiview && NW.activeCamera && NW.activeCamera.outputRenderTarget && NW.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, wW.push("#define MULTIVIEW"), -1 !== UW.indexOf("viewProjection") && -1 === UW.indexOf("viewProjectionR") &&  … [truncated]
- ... (65 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC, aC, PC, AC) {
+         let KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : oC.c.TRILINEAR_SAMPLINGMODE,
+           bC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           cC = arguments.length > 10 ? arguments[10] : void 0,
+           hC = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, AC, !KC, LC), this.format = PC, this._texture = AC.eQ().createRawTexture2DArray(CC, DC, lC, aC, PC, KC, LC, vC, null, bC, cC ?? 0, hC), this._depth = aC, this.is2DArray = !0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L251-L252` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L597-L598) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L251-L252)

```diff
-       bindForSubMesh(WW, iW, OW) {
-         this.bind(WW, iW, OW._drawWrapperOverride?.effect, OW)
+       update(CC) {
+         this.updateMipLevel(CC, 0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L254-L401` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L600-L601) · [Before (L254-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L254-L401)

```diff
-       bind(WW, iW, OW, mW) {
-         const EW = mW && this._storeEffectOnSubMeshes,
-           NW = OW ?? (EW ? mW.effect : this.getEffect());
-         if (!NW) return;
-         const PW = this.bD();
-         this._activeEffect = NW, this.bindOnlyWorldMatrix(WW, OW);
-         const LW = this._options.uniformBuffers;
-         let cW = !1;
-         if (NW && LW && LW.length > 0 && PW.VA().supportsUniformBuffers)
-           for (let tW = 0; tW < LW.length; ++tW) {
-             switch (LW[tW]) {
-               case "Mesh":
-                 iW && (iW.getMeshUniformBuffer().bindToEffect(NW, "Mesh"), iW.transferToEffect(WW));
-                 break;
-               case "Scene":
-                 (0, lW.s)(NW, PW.getSceneUniformBuffer()), PW.finalizeSceneUbo(), cW = !0
- ... (132 more removed lines; see GitHub link above)
+       updateMipLevel(CC, DC) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, CC, this._texture.format, this._texture.invertY, null, this._texture.type, DC)
```
