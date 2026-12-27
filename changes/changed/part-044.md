# Changed — Bundle Modifications Report (Part 044 / 125)

- **Updated at**: `2026-12-27T19:57 JST`
- **Part**: `44 / 125` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 043](part-043.md) · [Part 045 →](part-045.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (2315 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 751. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11563-L11565` → after: `L11563-L11565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11563-L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11563-L11565) · [Before (L11563-L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11563-L11565)

```diff
-           this.customShaderNameResolve = (0, ei.h)(this, bi), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, ei.h)(this, Ji, void 0), this.uniqueId = ((0, ei.h)(this, wi) … [truncated]
-           const vi = Ui || li.d.LastCreatedScene;
-           vi && (this._scene = vi, this._dirtyCallbacks = {}, this._forceGLSL = Gi, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
+           this.customShaderNameResolve = (0, aZ.i)(this, TZ), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, aZ.i)(this, RZ, void 0), this.uniqueId = ((0, aZ.i)(this, mZ) … [truncated]
+           const gZ = QZ || yZ.e.LastCreatedScene;
+           gZ && (this._scene = gZ, this._dirtyCallbacks = {}, this._forceGLSL = rZ, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11568-L11569` → after: `L11568-L11569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11568-L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11568-L11569) · [Before (L11568-L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11568-L11569)

```diff
-           const ii = this.aui().FX();
-           this._uniformBuffer?.dispose(), ii.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Ii.c(ii, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Ii.c(this._scene.FX(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
+           const ZZ = this.WfZ().qJ();
+           this._uniformBuffer?.dispose(), ZZ.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new NZ.e(ZZ, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new NZ.e(this._scene.qJ(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11599` → after: `L11599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11599) · [Before (L11599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11599)

```diff
-         aui() {
+         WfZ() {
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11640` → after: `L11640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11640) · [Before (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11640)

```diff
-           const Ui = this.aui().meshes;
+           const QZ = this.WfZ().meshes;
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11642-L11644` → after: `L11642-L11644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11642-L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11642-L11644) · [Before (L11642-L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11642-L11644)

```diff
-             if (ii.Mui)
-               for (const Ui of ii.Mui)
-                 if (Ui.lUi() === this)
+             if (ZZ.LfZ)
+               for (const QZ of ZZ.LfZ)
+                 if (QZ.YfZ() === this)
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11650` → after: `L11650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11650) · [Before (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11650)

```diff
-           const ei = this._scene.FX(),
+           const aZ = this._scene.qJ(),
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11653` → after: `L11653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11653) · [Before (L11653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11653)

```diff
-           return (0, Qi.e)(Wi) && Wi.materialContext && (Wi.materialContext.useVertexPulling = this.useVertexPulling), ei.enableEffect(Wi), ei.setState(this.backFaceCulling, this.zOffset, !1, Ri, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this … [truncated]
+           return (0, qZ.b)(GZ) && GZ.materialContext && (GZ.materialContext.useVertexPulling = this.useVertexPulling), aZ.enableEffect(GZ), aZ.setState(this.backFaceCulling, this.zOffset, !1, sZ, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this … [truncated]
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11666` → after: `L11666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11666) · [Before (L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11666)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : ii.setMatrix("view", this.aui().getViewMatrix())
+           this._useUBO ? this._needToBindSceneUbo = !0 : ZZ.setMatrix("view", this.WfZ().getViewMatrix())
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11669` → after: `L11669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11669) · [Before (L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11669)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : (ii.setMatrix("viewProjection", this.aui().getTransformMatrix()), ii.setMatrix("projection", this.aui().getProjectionMatrix()), ii.setMatrix("inverseProjection", this.aui().getInverseProjectionMatrix()))
+           this._useUBO ? this._needToBindSceneUbo = !0 : (ZZ.setMatrix("viewProjection", this.WfZ().getTransformMatrix()), ZZ.setMatrix("projection", this.WfZ().getProjectionMatrix()), ZZ.setMatrix("inverseProjection", this.WfZ().getInverseProjectionMatrix()))
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11676-L11677` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11676-L11677) · [Before (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11676-L11677)

```diff
-           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && ui && (this._needToBindSceneUbo = !1, (0, Xi.y)(ui, this.aui().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ii ? ii.visibility : 1, this._onBindObservable & … [truncated]
-             const ii = this._scene.FX();
+           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && fZ && (this._needToBindSceneUbo = !1, (0, uZ.r)(fZ, this.WfZ().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ZZ ? ZZ.visibility : 1, this._onBindObservable & … [truncated]
+             const ZZ = this._scene.qJ();
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11681` → after: `L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11681) · [Before (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11681)

```diff
-             const ii = this._scene.FX();
+             const ZZ = this._scene.qJ();
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11685` → after: `L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11685) · [Before (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11685)

```diff
-             const ii = this._scene.FX();
+             const ZZ = this._scene.qJ();
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11691` → after: `L11691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11691) · [Before (L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11691)

```diff
-             this._scene.FX().setDepthFunction(this._cachedDepthFunctionState)
+             this._scene.qJ().setDepthFunction(this._cachedDepthFunctionState)
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11694` → after: `L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11694) · [Before (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11694)

```diff
-             this._scene.FX().setDepthWrite(this._cachedDepthWriteState)
+             this._scene.qJ().setDepthWrite(this._cachedDepthWriteState)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11697` → after: `L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11697) · [Before (L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11697)

```diff
-             this._scene.FX().setColorWrite(this._cachedColorWriteState)
+             this._scene.qJ().setColorWrite(this._cachedColorWriteState)
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11737` → after: `L11737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11737) · [Before (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11737)

```diff
-             Wi = this.aui(),
+             GZ = this.WfZ(),
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11741` → after: `L11741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11741) · [Before (L11741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11741)

```diff
-             if (!this._scene || !this._scene.FX()) return;
+             if (!this._scene || !this._scene.qJ()) return;
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11746-L11747` → after: `L11746-L11747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11746-L11747) · [Before (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11746-L11747)

```diff
-               if (ii.Mui) {
-                 const ui = new Gi.b(0, 0, 0, 0, 0, ii, void 0, !1, !1);
+               if (ZZ.LfZ) {
+                 const fZ = new rZ.d(0, 0, 0, 0, 0, ZZ, void 0, !1, !1);
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11766` → after: `L11766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11766) · [Before (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11766)

```diff
-           this.aui().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ii._DirtyCallbackArray.length = 0, ui & ii.ImageProcessingDirtyFlag && ii._DirtyCallbackArray.push(ii._ImageProcessingDirtyCallBack), ui & ii.TextureDirtyFlag && ii._DirtyCallbackArray.push(ii._Text … [truncated]
+           this.WfZ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ZZ._DirtyCallbackArray.length = 0, fZ & ZZ.ImageProcessingDirtyFlag && ZZ._DirtyCallbackArray.push(ZZ._ImageProcessingDirtyCallBack), fZ & ZZ.TextureDirtyFlag && ZZ._DirtyCallbackArray.push(ZZ._Text … [truncated]
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11769` → after: `L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11769) · [Before (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11769)

```diff
-           const ii = this.aui().meshes;
+           const ZZ = this.WfZ().meshes;
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11771-L11772` → after: `L11771-L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11771-L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11771-L11772) · [Before (L11771-L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11771-L11772)

```diff
-             if (ui.Mui)
-               for (const ii of ui.Mui) ii.lUi() === this && ii.resetDrawCache()
+             if (fZ.LfZ)
+               for (const ZZ of fZ.LfZ) ZZ.YfZ() === this && ZZ.resetDrawCache()
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11775` → after: `L11775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11775) · [Before (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11775)

```diff
-           const ui = this.aui();
+           const fZ = this.WfZ();
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11779-L11781` → after: `L11779-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11779-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11779-L11781) · [Before (L11779-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11779-L11781)

```diff
-             if (ei.Mui)
-               for (const Ui of ei.Mui) {
-                 if ((Ui.lUi() || (ui._hasDefaultMaterial ? ui.defaultMaterial : null)) === this)
+             if (aZ.LfZ)
+               for (const QZ of aZ.LfZ) {
+                 if ((QZ.YfZ() || (fZ._hasDefaultMaterial ? fZ.defaultMaterial : null)) === this)
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11786-L11787` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11786-L11787) · [Before (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11786-L11787)

```diff
-           if (this.aui().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
-           const ii = this.aui().enablePrePassRenderer();
+           if (this.WfZ().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const ZZ = this.WfZ().enablePrePassRenderer();
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11826` → after: `L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11826) · [Before (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11826)

```diff
-             this.Aui.add((() => {
+             this.SfZ.add((() => {
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11835` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11835) · [Before (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11835)

```diff
-           const ei = this.aui();
+           const aZ = this.WfZ();
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11849` → after: `L11849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11849) · [Before (L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11849)

```diff
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.Aui.notifyObservers(this), this.Aui.clear(), this._onBindObservable && this._onBi … [truncated]
+           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.SfZ.notifyObservers(this), this.SfZ.clear(), this._onBindObservable && this._onBi … [truncated]
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11856-L11857` → after: `L11856-L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11856-L11857) · [Before (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11856-L11857)

```diff
-             if (ii.Mui && Ui)
-               for (const ei of ii.Mui) {
+             if (ZZ.LfZ && QZ)
+               for (const aZ of ZZ.LfZ) {
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11869` → after: `L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11869) · [Before (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11869)

```diff
-           const ii = Di.c.Serialize(this);
+           const ZZ = KZ.b.Serialize(this);
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11881` → after: `L11881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11881) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11881)

```diff
-             if ("BABYLON.PBRMaterial" === ui.customType && ui.overloadedAlbedo && (ui.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return vi.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+             if ("BABYLON.PBRMaterial" === fZ.customType && fZ.overloadedAlbedo && (fZ.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return gZ.b.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11883` → after: `L11883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11883) · [Before (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11883)

```diff
-           const Ri = Wi.f.Instantiate(ui.customType).Parse(ui, Ui, ei);
+           const sZ = GZ.e.Instantiate(fZ.customType).Parse(fZ, QZ, aZ);
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11892` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11892) · [Before (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11892)

```diff
-                 const ii = Wi.f.Instantiate("BABYLON." + Ri);
+                 const ZZ = GZ.e.Instantiate("BABYLON." + sZ);
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11900` → after: `L11900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11900) · [Before (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11900)

```diff
-         ui = [(0, Ri.z)()], Ui = [(0, Ri.z)()], zi = [(0, Ri.z)()], Yi = [(0, Ri.z)()], di = [(0, Ri.z)()], si = [(0, Ri.z)()], Oi = [(0, Ri.z)()], ti = [(0, Ri.z)("alpha")], Ti = [(0, Ri.z)("backFaceCulling")], qi = [(0, Ri.z)("textureRepetitionMode")], gi = [(0, Ri.z)("textureR … [truncated]
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], zZ = [(0, sZ.B)()], hZ = [(0, sZ.B)()], oZ = [(0, sZ.B)()], nZ = [(0, sZ.B)()], JZ = [(0, sZ.B)()], cZ = [(0, sZ.B)("alpha")], bZ = [(0, sZ.B)("backFaceCulling")], AZ = [(0, sZ.B)("textureRepetitionMode")], WZ = [(0, sZ.B)("textureR … [truncated]
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11910` → after: `L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11910) · [Before (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11910)

```diff
-         }, null, bi), (0, ei.g)(ii, null, xi, {
+         }, null, TZ), (0, aZ.h)(ZZ, null, DZ, {
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11920` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11920) · [Before (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11920)

```diff
-         }, null, bi), (0, ei.g)(ii, null, ai, {
+         }, null, TZ), (0, aZ.h)(ZZ, null, YZ, {
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11930` → after: `L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11930) · [Before (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11930)

```diff
-         }, null, bi), (0, ei.g)(ii, null, Mi, {
+         }, null, TZ), (0, aZ.h)(ZZ, null, FZ, {
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11940` → after: `L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11940) · [Before (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11940)

```diff
-         }, null, bi), (0, ei.g)(null, null, ui, {
+         }, null, TZ), (0, aZ.h)(null, null, fZ, {
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11953` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11953) · [Before (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11953)

```diff
-         }, Ji, wi), (0, ei.g)(null, null, Ui, {
+         }, RZ, mZ), (0, aZ.h)(null, null, QZ, {
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11966` → after: `L11966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11966) · [Before (L11966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11966)

```diff
-         }, Bi, Li), (0, ei.g)(null, null, zi, {
+         }, lZ, xZ), (0, aZ.h)(null, null, zZ, {
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11979` → after: `L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11979) · [Before (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11979)

```diff
-         }, Ci, iu), (0, ei.g)(null, null, Yi, {
+         }, wZ, jZ), (0, aZ.h)(null, null, hZ, {
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11992` → after: `L11992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L11992) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L11992)

```diff
-         }, uu, Uu), (0, ei.g)(null, null, di, {
+         }, BZ, Zf), (0, aZ.h)(null, null, oZ, {
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12005` → after: `L12005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12005) · [Before (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12005)

```diff
-         }, eu, Ru), (0, ei.g)(null, null, si, {
+         }, ff, Qf), (0, aZ.h)(null, null, nZ, {
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12018` → after: `L12018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12018) · [Before (L12018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12018)

```diff
-         }, Wu, mu), (0, ei.g)(null, null, Oi, {
+         }, af, sf), (0, aZ.h)(null, null, JZ, {
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12031` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12031) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12031)

```diff
-         }, lu, Gu), (0, ei.g)(null, null, ti, {
+         }, Gf, pf), (0, aZ.h)(null, null, cZ, {
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12044` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12044) · [Before (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12044)

```diff
-         }, Iu, vu), (0, ei.g)(null, null, Ti, {
+         }, yf, rf), (0, aZ.h)(null, null, bZ, {
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12057` → after: `L12057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12057) · [Before (L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12057)

```diff
-         }, Su, Pu), (0, ei.g)(null, null, qi, {
+         }, Nf, gf), (0, aZ.h)(null, null, AZ, {
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12070` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12070) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12070)

```diff
-         }, Du, Zu), (0, ei.g)(null, null, gi, {
+         }, If, Cf), (0, aZ.h)(null, null, WZ, {
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12083` → after: `L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12083) · [Before (L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12083)

```diff
-         }, Xu, Qu), (0, ei.g)(null, null, ri, {
+         }, Kf, vf), (0, aZ.h)(null, null, SZ, {
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12096` → after: `L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12096) · [Before (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12096)

```diff
-         }, zu, Yu), (0, ei.g)(null, null, ki, {
+         }, uf, qf), (0, aZ.h)(null, null, LZ, {
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12109` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12109) · [Before (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12109)

```diff
-         }, du, su), (0, ei.g)(null, null, ji, {
+         }, zf, hf), (0, aZ.h)(null, null, eZ, {
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12122` → after: `L12122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12122) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12122)

```diff
-         }, Ou, tu), (0, ei.g)(null, null, ni, {
+         }, of, nf), (0, aZ.h)(null, null, MZ, {
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12135` → after: `L12135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12135) · [Before (L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12135)

```diff
-         }, Tu, qu), (0, ei.g)(null, null, Vi, {
+         }, Jf, bf), (0, aZ.h)(null, null, XZ, {
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12148` → after: `L12148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12148) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12148)

```diff
-         }, hu, gu), (0, ei.g)(null, null, Hi, {
+         }, Af, Wf), (0, aZ.h)(null, null, dZ, {
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12161` → after: `L12161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12161) · [Before (L12161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12161)

```diff
-         }, ru, ku), (0, ei.g)(null, null, Ei, {
+         }, Sf, Lf), (0, aZ.h)(null, null, EZ, {
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12174` → after: `L12174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12174) · [Before (L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12174)

```diff
-         }, ju, nu), (0, ei.g)(null, null, fi, {
+         }, ef, Mf), (0, aZ.h)(null, null, tZ, {
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12187` → after: `L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12187) · [Before (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12187)

```diff
-         }, Vu, Hu), (0, ei.g)(null, null, Ni, {
+         }, Xf, df), (0, aZ.h)(null, null, iZ, {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12200` → after: `L12200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12200) · [Before (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12200)

```diff
-         }, Eu, fu), (0, ei.g)(null, null, yi, {
+         }, Ef, tf), (0, aZ.h)(null, null, HZ, {
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12213` → after: `L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12213) · [Before (L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12213)

```diff
-         }, Nu, yu), (0, ei.g)(null, null, Ki, {
+         }, Hf, Pf), (0, aZ.h)(null, null, PZ, {
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12226` → after: `L12226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12226) · [Before (L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12226)

```diff
-         }, Ku, cu), (0, ei.g)(null, null, ci, {
+         }, Uf, kf), (0, aZ.h)(null, null, UZ, {
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12239` → after: `L12239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12239) · [Before (L12239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12239)

```diff
-         }, ou, Fu), (0, ei.g)(null, null, oi, {
+         }, Vf, Df), (0, aZ.h)(null, null, kZ, {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12252` → after: `L12252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12252) · [Before (L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12252)

```diff
-         }, xu, au), (0, ei.g)(null, null, Ai, {
+         }, Yf, Of), (0, aZ.h)(null, null, OZ, {
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12271` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12271) · [Before (L12271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12271)

```diff
-       })(), ii.TriangleFillMode = 0, ii.WireFrameFillMode = 1, ii.PointFillMode = 2, ii.PointListDrawMode = 3, ii.LineListDrawMode = 4, ii.LineLoopDrawMode = 5, ii.LineStripDrawMode = 6, ii.TriangleStripDrawMode = 7, ii.TriangleFanDrawMode = 8, ii.ClockWiseSideOrientation = 0, ii … [truncated]
+       })(), ZZ.TriangleFillMode = 0, ZZ.WireFrameFillMode = 1, ZZ.PointFillMode = 2, ZZ.PointListDrawMode = 3, ZZ.LineListDrawMode = 4, ZZ.LineLoopDrawMode = 5, ZZ.LineStripDrawMode = 6, ZZ.TriangleStripDrawMode = 7, ZZ.TriangleFanDrawMode = 8, ZZ.ClockWiseSideOrientation = 0, ZZ … [truncated]
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12279` → after: `L12279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12279) · [Before (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12279)

```diff
-     Object.getOwnPropertyDescriptor(Yi.prototype, "pluginManager") || Object.defineProperty(Yi.prototype, "pluginManager", (0, zi.f)("Material", "pluginManager"))
+     Object.getOwnPropertyDescriptor(hZ.prototype, "pluginManager") || Object.defineProperty(hZ.prototype, "pluginManager", (0, zZ.e)("Material", "pluginManager"))
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12281` → after: `L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12281) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12281)

```diff
-   43727: (ii, ui, Ui) => {
+   44282: (ZZ, fZ, QZ) => {
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12283` → after: `L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12283) · [Before (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12283)

```diff
-       c: () => Ri
+       b: () => sZ
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12285` → after: `L12285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12285) · [Before (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12285)

```diff
-     var ei = Ui(43334);
+     var aZ = QZ(43878);
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12291` → after: `L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12291) · [Before (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12291)

```diff
-         this._DiffuseTextureEnabled !== ii && (this._DiffuseTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._DiffuseTextureEnabled !== ZZ && (this._DiffuseTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12297` → after: `L12297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12297) · [Before (L12297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12297)

```diff
-         this._BaseWeightTextureEnabled !== ii && (this._BaseWeightTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._BaseWeightTextureEnabled !== ZZ && (this._BaseWeightTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12303) · [Before (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12303)

```diff
-         this._BaseDiffuseRoughnessTextureEnabled !== ii && (this._BaseDiffuseRoughnessTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._BaseDiffuseRoughnessTextureEnabled !== ZZ && (this._BaseDiffuseRoughnessTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12309` → after: `L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12309) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12309)

```diff
-         this._DetailTextureEnabled !== ii && (this._DetailTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._DetailTextureEnabled !== ZZ && (this._DetailTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12315` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12315) · [Before (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12315)

```diff
-         this._DecalMapEnabled !== ii && (this._DecalMapEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._DecalMapEnabled !== ZZ && (this._DecalMapEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12321` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12321) · [Before (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12321)

```diff
-         this._AmbientTextureEnabled !== ii && (this._AmbientTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._AmbientTextureEnabled !== ZZ && (this._AmbientTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12327` → after: `L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12327) · [Before (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12327)

```diff
-         this._OpacityTextureEnabled !== ii && (this._OpacityTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._OpacityTextureEnabled !== ZZ && (this._OpacityTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12333` → after: `L12333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12333) · [Before (L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12333)

```diff
-         this._ReflectionTextureEnabled !== ii && (this._ReflectionTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._ReflectionTextureEnabled !== ZZ && (this._ReflectionTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12339` → after: `L12339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12339) · [Before (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12339)

```diff
-         this._EmissiveTextureEnabled !== ii && (this._EmissiveTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._EmissiveTextureEnabled !== ZZ && (this._EmissiveTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12345` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12345) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12345)

```diff
-         this._SpecularTextureEnabled !== ii && (this._SpecularTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._SpecularTextureEnabled !== ZZ && (this._SpecularTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12351` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12351) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12351)

```diff
-         this._BumpTextureEnabled !== ii && (this._BumpTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._BumpTextureEnabled !== ZZ && (this._BumpTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12357` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12357) · [Before (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12357)

```diff
-         this._LightmapTextureEnabled !== ii && (this._LightmapTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._LightmapTextureEnabled !== ZZ && (this._LightmapTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12363` → after: `L12363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12363) · [Before (L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12363)

```diff
-         this._RefractionTextureEnabled !== ii && (this._RefractionTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._RefractionTextureEnabled !== ZZ && (this._RefractionTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12369` → after: `L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12369) · [Before (L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12369)

```diff
-         this._ColorGradingTextureEnabled !== ii && (this._ColorGradingTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._ColorGradingTextureEnabled !== ZZ && (this._ColorGradingTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12375` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12375) · [Before (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12375)

```diff
-         this._FresnelEnabled !== ii && (this._FresnelEnabled = ii, ei.e.MarkAllMaterialsAsDirty(4))
+         this._FresnelEnabled !== ZZ && (this._FresnelEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(4))
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12381` → after: `L12381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12381) · [Before (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12381)

```diff
-         this._ClearCoatTextureEnabled !== ii && (this._ClearCoatTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTextureEnabled !== ZZ && (this._ClearCoatTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12387` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12387) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12387)

```diff
-         this._ClearCoatBumpTextureEnabled !== ii && (this._ClearCoatBumpTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatBumpTextureEnabled !== ZZ && (this._ClearCoatBumpTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12393` → after: `L12393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12393) · [Before (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12393)

```diff
-         this._ClearCoatTintTextureEnabled !== ii && (this._ClearCoatTintTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTintTextureEnabled !== ZZ && (this._ClearCoatTintTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12399` → after: `L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12399) · [Before (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12399)

```diff
-         this._SheenTextureEnabled !== ii && (this._SheenTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._SheenTextureEnabled !== ZZ && (this._SheenTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12405` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12405) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12405)

```diff
-         this._AnisotropicTextureEnabled !== ii && (this._AnisotropicTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._AnisotropicTextureEnabled !== ZZ && (this._AnisotropicTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12411` → after: `L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12411) · [Before (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12411)

```diff
-         this._ThicknessTextureEnabled !== ii && (this._ThicknessTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._ThicknessTextureEnabled !== ZZ && (this._ThicknessTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12417` → after: `L12417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12417) · [Before (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12417)

```diff
-         this._RefractionIntensityTextureEnabled !== ii && (this._RefractionIntensityTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._RefractionIntensityTextureEnabled !== ZZ && (this._RefractionIntensityTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12423` → after: `L12423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12423) · [Before (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12423)

```diff
-         this._TranslucencyIntensityTextureEnabled !== ii && (this._TranslucencyIntensityTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyIntensityTextureEnabled !== ZZ && (this._TranslucencyIntensityTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12429` → after: `L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12429) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12429)

```diff
-         this._TranslucencyColorTextureEnabled !== ii && (this._TranslucencyColorTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyColorTextureEnabled !== ZZ && (this._TranslucencyColorTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12435` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12435) · [Before (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12435)

```diff
-         this._IridescenceTextureEnabled !== ii && (this._IridescenceTextureEnabled = ii, ei.e.MarkAllMaterialsAsDirty(1))
+         this._IridescenceTextureEnabled !== ZZ && (this._IridescenceTextureEnabled = ZZ, aZ.d.MarkAllMaterialsAsDirty(1))
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12440` → after: `L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12440) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12440)

```diff
-   43716: (ii, ui, Ui) => {
+   44273: (ZZ, fZ, QZ) => {
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12442` → after: `L12442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12442) · [Before (L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12442)

```diff
-       C: () => di,
+       B: () => KZ,
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12445-L12447` → after: `L12445-L12446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12445-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12445-L12446) · [Before (L12445-L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12445-L12447)

```diff
-       I: () => ri,
-       L: () => ki,
-       M: () => Di,
+       H: () => iZ,
+       K: () => EZ,
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12453` → after: `L12450-L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12450-L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12450-L12451) · [Before (L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12453)

```diff
-       Y: () => Yi,
+       X: () => DZ,
+       Z: () => YZ,
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12457-L12461` → after: `L12458-L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12458-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12458-L12461) · [Before (L12457-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12457-L12461)

```diff
-       eb: () => xi,
-       i: () => Si,
-       ib: () => ai,
-       k: () => zi,
-       mb: () => Ai,
+       fb: () => RZ,
+       h: () => zZ,
+       jb: () => vZ,
+       l: () => WZ,
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12463` → after: `L12463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12463) · [Before (L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12463)

```diff
-       pb: () => wi,
+       p: () => uZ,
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12465-L12469` → after: `L12465-L12469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12465-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12465-L12469) · [Before (L12465-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12465-L12469)

```diff
-       rb: () => bi,
-       sb: () => Ji,
-       v: () => Xi,
-       wb: () => Zi,
-       y: () => Qi
+       t: () => oZ,
+       w: () => eZ,
+       x: () => nZ,
+       y: () => SZ,
+       z: () => LZ
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12471-L12475` → after: `L12471-L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12471-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12471-L12475) · [Before (L12471-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12471-L12475)

```diff
-     var ei = Ui(43288),
-       Ri = Ui(43266),
-       Wi = Ui(43657),
-       mi = Ui(43718),
-       li = Ui(43727);
+     var aZ = QZ(43838),
+       sZ = QZ(43821),
+       GZ = QZ(44189),
+       pZ = QZ(44279),
+       yZ = QZ(44282);
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12480` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12480) · [Before (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12480)

```diff
-         1 === ii.mode && ei.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), ui.setFloat("logarithmicDepthConstant", 2 / (Math.log(ii.maxZ + 1) / Math.LN2))
+         1 === ZZ.mode && aZ.b.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), fZ.setFloat("logarithmicDepthConstant", 2 / (Math.log(ZZ.maxZ + 1) / Math.LN2))
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12499` → after: `L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12499) · [Before (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12499)

```diff
-       Ui && ii.fogEnabled && (!ui || ui.applyFog) && 0 !== ii.fogMode && (Ui.setFloat4("vFogInfos", ii.fogMode, ii.fogStart, ii.fogEnd, ii.fogDensity), ei ? (ii.fogColor.toLinearSpaceToRef(Ii, ii.FX().useExactSrgbConversions), Ui.setColor3("vFogColor", Ii)) : Ui.setColor3("vFogCo … [truncated]
+       QZ && ZZ.fogEnabled && (!fZ || fZ.applyFog) && 0 !== ZZ.fogMode && (QZ.setFloat4("vFogInfos", ZZ.fogMode, ZZ.fogStart, ZZ.fogEnd, ZZ.fogDensity), aZ ? (ZZ.fogColor.toLinearSpaceToRef(NZ, ZZ.qJ().useExactSrgbConversions), QZ.setColor3("vFogColor", NZ)) : QZ.setColor3("vFogCo … [truncated]
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12510-L12511` → after: `L12510-L12511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12510-L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12510-L12511) · [Before (L12510-L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12510-L12511)

```diff
-       if (mi > 0 && Ri.d.LastCreatedEngine) {
-         const li = Ri.d.LastCreatedEngine.getCaps().maxVertexAttribs,
+       if (pZ > 0 && sZ.e.LastCreatedEngine) {
+         const yZ = sZ.e.LastCreatedEngine.getCaps().maxVertexAttribs,
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12520` → after: `L12520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12520) · [Before (L12520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12520)

```diff
-         for (let Ui = 0; Ui < mi; Ui++) Ii && ii.push("position" + Ui), vi && ii.push("normal" + Ui), Si && ii.push("tangent" + Ui), Pi && ii.push("uv_" + Ui), Di && ii.push("uv2_" + Ui), Zi && ii.push("color" + Ui), ii.length > li && ei.d.Error("Cannot add more vertex attributes … [truncated]
+         for (let QZ = 0; QZ < pZ; QZ++) NZ && ZZ.push("position" + QZ), gZ && ZZ.push("normal" + QZ), IZ && ZZ.push("tangent" + QZ), CZ && ZZ.push("uv_" + QZ), KZ && ZZ.push("uv2_" + QZ), vZ && ZZ.push("color" + QZ), ZZ.length > yZ && aZ.b.Error("Cannot add more vertex attributes … [truncated]
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12547` → after: `L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12547) · [Before (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12547)

```diff
-       if (ii.texturesEnabled && Ri && li.c.ReflectionTextureEnabled) {
+       if (ZZ.texturesEnabled && sZ && yZ.b.ReflectionTextureEnabled) {
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12591` → after: `L12591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12591) · [Before (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12591)

```diff
-           Wi && (ui.setMatrices("mBones", Wi), Ui && ii.aui().prePassRenderer && ii.aui().prePassRenderer.getIndex(2) && (Ui.previousBones[ii.uniqueId] || (Ui.previousBones[ii.uniqueId] = Wi.slice()), ui.setMatrices("mPreviousBones", Ui.previousBones[ii.uniqueId]), ei = Wi, Ui.pr … [truncated]
+           GZ && (fZ.setMatrices("mBones", GZ), QZ && ZZ.WfZ().prePassRenderer && ZZ.WfZ().prePassRenderer.getIndex(2) && (QZ.previousBones[ZZ.uniqueId] || (QZ.previousBones[ZZ.uniqueId] = GZ.slice()), fZ.setMatrices("mPreviousBones", QZ.previousBones[ZZ.uniqueId]), aZ = GZ, QZ.pr … [truncated]
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12607` → after: `L12607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12607) · [Before (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12607)

```diff
-         ti(ui.lightSources[mi], mi, ii, Ui, "boolean" === typeof ei ? ei : ei.SPECULARTERM, ui.receiveShadows)
+         cZ(fZ.lightSources[pZ], pZ, ZZ, QZ, "boolean" === typeof aZ ? aZ : aZ.SPECULARTERM, fZ.receiveShadows)
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12658` → after: `L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12658) · [Before (L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12658)

```diff
-         const Ui = ii.FX().getCaps().maxUniformBuffersPerShaderStage;
+         const QZ = ZZ.qJ().getCaps().maxUniformBuffersPerShaderStage;
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12674-L12675` → after: `L12674-L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12674-L12675) · [Before (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12674-L12675)

```diff
-           Wi || (Wi = new Set, qi.set(ii, Wi)), Wi.has(Ri) || (Wi.add(Ri), ei.d.Warn(`maxSimultaneousLights is ${ui} but this engine supports at most ${Ui} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Ri} lights affecting this mes … [truncated]
-         }(ii.FX(), li, Wi, Math.min(ui.lightSources.length, li));
+           GZ || (GZ = new Set, AZ.set(ZZ, GZ)), GZ.has(sZ) || (GZ.add(sZ), aZ.b.Warn(`maxSimultaneousLights is ${fZ} but this engine supports at most ${QZ} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${sZ} lights affecting this mes … [truncated]
+         }(ZZ.qJ(), yZ, GZ, Math.min(fZ.lightSources.length, yZ));
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12683` → after: `L12683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12683) · [Before (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12683)

```diff
-       const Si = ii.FX().getCaps();
+       const IZ = ZZ.qJ().getCaps();
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12691` → after: `L12691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12691) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12691)

```diff
-       if (ui && li.c.ReflectionTextureEnabled) {
+       if (fZ && yZ.b.ReflectionTextureEnabled) {
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12693-L12694` → after: `L12693-L12694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12693-L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12693-L12694) · [Before (L12693-L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12693-L12694)

```diff
-         Ui._needNormals = !0, Ui.REFLECTION = !0, Ui.GAMMAREFLECTION = ui.gammaSpace, Ui.RGBDREFLECTION = ui.isRGBD, Ui.LODINREFLECTIONALPHA = ui.lodLevelInAlpha, Ui.LINEARSPECULARREFLECTION = ui.linearSpecularLOD, Ui.USEIRRADIANCEMAP = !1, Ui.LODBASEDMICROSFURACE = ii.FX().getCa … [truncated]
-         const mi = ii.FX();
+         QZ._needNormals = !0, QZ.REFLECTION = !0, QZ.GAMMAREFLECTION = fZ.gammaSpace, QZ.RGBDREFLECTION = fZ.isRGBD, QZ.LODINREFLECTIONALPHA = fZ.lodLevelInAlpha, QZ.LINEARSPECULARREFLECTION = fZ.linearSpecularLOD, QZ.USEIRRADIANCEMAP = !1, QZ.LODBASEDMICROSFURACE = ZZ.qJ().getCa … [truncated]
+         const pZ = ZZ.qJ();
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12763` → after: `L12763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12763) · [Before (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12763)

```diff
-       !1 !== Wi && (Gi = (0, mi.e)(Ui, ii, ei)), ei.DEPTHPREPASS !== !ui.getColorWrite() && (ei.DEPTHPREPASS = !ei.DEPTHPREPASS, Gi = !0), ei.INSTANCES !== Ri && (ei.INSTANCES = Ri, Gi = !0), ei.THIN_INSTANCES !== li && (ei.THIN_INSTANCES = li, Gi = !0), Gi && ei.markAsUnprocesse … [truncated]
+       !1 !== GZ && (rZ = (0, pZ.h)(QZ, ZZ, aZ)), aZ.DEPTHPREPASS !== !fZ.getColorWrite() && (aZ.DEPTHPREPASS = !aZ.DEPTHPREPASS, rZ = !0), aZ.INSTANCES !== sZ && (aZ.INSTANCES = sZ, rZ = !0), aZ.THIN_INSTANCES !== yZ && (aZ.THIN_INSTANCES = yZ, rZ = !0), rZ && aZ.markAsUnprocesse … [truncated]
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12776` → after: `L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12776) · [Before (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12776)

```diff
-       for (let ei = 1; ei <= 6; ++ei) ui["UV" + ei] = !!ui._needUVs && ii.isVerticesDataPresent(`uv${1===ei?"":ei}`);
+       for (let aZ = 1; aZ <= 6; ++aZ) fZ["UV" + aZ] = !!fZ._needUVs && ZZ.isVerticesDataPresent(`uv${1===aZ?"":aZ}`);
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12788` → after: `L12788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12788) · [Before (L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12788)

```diff
-             const Ri = ii.aui(),
+             const sZ = ZZ.WfZ(),
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12798` → after: `L12798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12798) · [Before (L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12798)

```diff
-               const Ui = Ri.FX().getCaps().maxVertexUniformVectors;
+               const QZ = sZ.qJ().getCaps().maxVertexUniformVectors;
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12801` → after: `L12801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12801) · [Before (L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12801)

```diff
-                   Wi = mi ? Ki : yi,
+                   GZ = pZ ? PZ : HZ,
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12803` → after: `L12803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12803) · [Before (L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12803)

```diff
-                 (Ri > li || mi && 3 * Ri > Ui) && (oi.add(ii.skeleton), ei.d.Warn(`Skeleton "${ii.skeleton.name}": ${ii.skeleton.bones.length} bones stored as vertex uniforms use ${Ri} of ~${li} usable uniform vectors${mi?" (multiview)":""} on a device reporting ${Ui}. This can e … [truncated]
+                 (sZ > yZ || pZ && 3 * sZ > QZ) && (kZ.add(ZZ.skeleton), aZ.b.Warn(`Skeleton "${ZZ.skeleton.name}": ${ZZ.skeleton.bones.length} bones stored as vertex uniforms use ${sZ} of ~${yZ} usable uniform vectors${pZ?" (multiview)":""} on a device reporting ${QZ}. This can e … [truncated]
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12827` → after: `L12827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12827) · [Before (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12827)

```diff
-       ui.ORDER_INDEPENDENT_TRANSPARENCY = ii.useOrderIndependentTransparency && Ui, ui.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ii.FX().getCaps().textureFloatLinearFiltering, ei === ui.ORDER_INDEPENDENT_TRANSPARENCY && Ri === ui.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || ui.markAsU … [truncated]
+       fZ.ORDER_INDEPENDENT_TRANSPARENCY = ZZ.useOrderIndependentTransparency && QZ, fZ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ZZ.qJ().getCaps().textureFloatLinearFiltering, aZ === fZ.ORDER_INDEPENDENT_TRANSPARENCY && sZ === fZ.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || fZ.markAsU … [truncated]
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12930` → after: `L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12930) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12930)

```diff
-   43750: (ii, ui, Ui) => {
+   44306: (ZZ, fZ, QZ) => {
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12932` → after: `L12932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12932) · [Before (L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12932)

```diff
-       e: () => Wi
+       d: () => GZ
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12934` → after: `L12934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12934) · [Before (L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12934)

```diff
-     var ei, Ri = Ui(43414);
+     var aZ, sZ = QZ(43968);
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12943-L12944` → after: `L12943-L12944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12943-L12944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12943-L12944) · [Before (L12943-L12944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12943-L12944)

```diff
-           previousViewProjection: Ri.d.Zero(),
-           currentViewProjection: Ri.d.Zero(),
+           previousViewProjection: sZ.c.Zero(),
+           currentViewProjection: sZ.c.Zero(),
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12964` → after: `L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12964) · [Before (L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12964)

```diff
-           void 0 !== ii && (Ri += `#define ${mi.define}\n#define ${mi.defineIndex} ${ii}\n`)
+           void 0 !== ZZ && (sZ += `#define ${pZ.define}\n#define ${pZ.defineIndex} ${ZZ}\n`)
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L12966` → after: `L12966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L12966) · [Before (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L12966)

```diff
-         ei.objectIdIsRedFormat && (Ri += "#define PREPASS_OBJECT_ID_R8\n"), ei._defines = Ri + `#define SCENE_MRT_COUNT ${ui.length}\n`
+         aZ.objectIdIsRedFormat && (sZ += "#define PREPASS_OBJECT_ID_R8\n"), aZ._defines = sZ + `#define SCENE_MRT_COUNT ${fZ.length}\n`
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13000-L13001` → after: `L13000-L13001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13000-L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13000-L13001) · [Before (L13000-L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13000-L13001)

```diff
-           if (Ui.Mui)
-             for (const ui of Ui.Mui) ui._removeDrawWrapper(ii)
+           if (QZ.LfZ)
+             for (const fZ of QZ.LfZ) fZ._removeDrawWrapper(ZZ)
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13021-L13022` → after: `L13021-L13022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13021-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13021-L13022) · [Before (L13021-L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13021-L13022)

```diff
-         const li = Ui.aui(),
-           Gi = li.FX();
+         const yZ = QZ.WfZ(),
+           rZ = yZ.qJ();
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13029` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13029) · [Before (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13029)

```diff
-             if (!Number.isInteger(ei) || ei < 0 || ei > Ui) throw new Error(`Invalid geometry object ID ${ei} for mesh "${ii.name}". Object IDs must be integers between 0 and 0x${Ui.toString(16).toUpperCase()}.`);
+             if (!Number.isInteger(aZ) || aZ < 0 || aZ > QZ) throw new Error(`Invalid geometry object ID ${aZ} for mesh "${ZZ.name}". Object IDs must be integers between 0 and 0x${QZ.toString(16).toUpperCase()}.`);
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13032` → after: `L13032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13032) · [Before (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13032)

```diff
-           else if (ei > ii) throw new Error(`Invalid geometry object ID ${ei} for mesh "${Ui.name}". Object IDs must be integers between 0 and 0x${ii.toString(16).toUpperCase()}.`);
+           else if (aZ > ZZ) throw new Error(`Invalid geometry object ID ${aZ} for mesh "${QZ.name}". Object IDs must be integers between 0 and 0x${ZZ.toString(16).toUpperCase()}.`);
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13038` → after: `L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13038) · [Before (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13038)

```diff
-             if (!Number.isInteger(Ui) || Ui < 0 || Ui > 255 || 0 !== Ui && 0 === (63 & Ui)) throw new Error(`Invalid geometry mesh-blending tag ${Ui} for mesh "${ii.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
+             if (!Number.isInteger(QZ) || QZ < 0 || QZ > 255 || 0 !== QZ && 0 === (63 & QZ)) throw new Error(`Invalid geometry mesh-blending tag ${QZ} for mesh "${ZZ.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13046` → after: `L13046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13046) · [Before (L13046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13046)

```diff
-           if (ii[Ui.uniqueId] || (ii[Ui.uniqueId] = ei.clone(), mi.previousWorldMatrices[Ui.uniqueId] = ei.clone()), Ri[Ui.uniqueId] !== Gi.frameId && (mi.previousWorldMatrices[Ui.uniqueId].aii(ii[Ui.uniqueId]), Ri[Ui.uniqueId] = Gi.frameId), ii[Ui.uniqueId].aii(ei), -1 === mi.la … [truncated]
+           if (ZZ[QZ.uniqueId] || (ZZ[QZ.uniqueId] = aZ.clone(), pZ.previousWorldMatrices[QZ.uniqueId] = aZ.clone()), sZ[QZ.uniqueId] !== rZ.frameId && (pZ.previousWorldMatrices[QZ.uniqueId].MZZ(ZZ[QZ.uniqueId]), sZ[QZ.uniqueId] = rZ.frameId), ZZ[QZ.uniqueId].MZZ(aZ), -1 === pZ.la … [truncated]
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13160` → after: `L13160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13160) · [Before (L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13160)

```diff
-   43735: (ii, ui, Ui) => {
+   44287: (ZZ, fZ, QZ) => {
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13162` → after: `L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13162) · [Before (L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13162)

```diff
-       d: () => Wi
+       c: () => GZ
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13164-L13165` → after: `L13164-L13165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13164-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13164-L13165) · [Before (L13164-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13164-L13165)

```diff
-     var ei = Ui(43414),
-       Ri = Ui(43697);
+     var aZ = QZ(43968),
+       sZ = QZ(44245);
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13169` → after: `L13169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13169) · [Before (L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13169)

```diff
-         super(ii, ui, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new ei.d, this._storeEffectOnSubMeshes = Ui
+         super(ZZ, fZ, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new aZ.c, this._storeEffectOnSubMeshes = QZ
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13175` → after: `L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13175) · [Before (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13175)

```diff
-         return !!ii && (!this._storeEffectOnSubMeshes || (!ii.Mui || 0 === ii.Mui.length || this.isReadyForSubMesh(ii, ii.Mui[0], ui)))
+         return !!ZZ && (!this._storeEffectOnSubMeshes || (!ZZ.LfZ || 0 === ZZ.LfZ.length || this.isReadyForSubMesh(ZZ, ZZ.LfZ[0], fZ)))
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13179` → after: `L13179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13179) · [Before (L13179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13179)

```diff
-         return !(this.checkReadyOnEveryCall || !ii.effect || !ui || ui._renderId !== this.aui().getRenderId())
+         return !(this.checkReadyOnEveryCall || !ZZ.effect || !fZ || fZ._renderId !== this.WfZ().getRenderId())
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13188` → after: `L13188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13188) · [Before (L13188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13188)

```diff
-         ui && this.bindForSubMesh(ii, ui, ui.Mui[0])
+         fZ && this.bindForSubMesh(ZZ, fZ, fZ.LfZ[0])
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13193` → after: `L13193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13193) · [Before (L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13193)

```diff
-         super._afterBind(ii, ui, Ui), this.aui()._cachedEffect = ui, Ui ? Ui._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+         super._afterBind(ZZ, fZ, QZ), this.WfZ()._cachedEffect = fZ, QZ ? QZ._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13204` → after: `L13204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13204) · [Before (L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13204)

```diff
-   43693: (ii, ui, Ui) => {
+   44238: (ZZ, fZ, QZ) => {
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13206` → after: `L13206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13206) · [Before (L13206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13206)

```diff
-       c: () => ci
+       d: () => UZ
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13208-L13213` → after: `L13208-L13213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13208-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13208-L13213) · [Before (L13208-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13208-L13213)

```diff
-     var ei = Ui(43458),
-       Ri = Ui(43462),
-       Wi = Ui(43575),
-       mi = Ui(43543),
-       li = Ui(43489),
-       Gi = Ui(43592);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(44115),
+       pZ = QZ(44105),
+       yZ = QZ(44058),
+       rZ = QZ(44138);
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13225-L13226` → after: `L13225-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13225-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13225-L13226) · [Before (L13225-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13225-L13226)

```diff
-           const Ri = ui.FX();
-           this.currentViewProjection.updateFlag !== ui.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Ri.frameId, this.previousViewProjection.aii(this.currentViewProjection), this.currentViewProjection.aii(ui.getTransformMatrix())) : this._lastUpdateFrameId !== Ri.f … [truncated]
+           const sZ = fZ.qJ();
+           this.currentViewProjection.updateFlag !== fZ.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = sZ.frameId, this.previousViewProjection.MZZ(this.currentViewProjection), this.currentViewProjection.MZZ(fZ.getTransformMatrix())) : this._lastUpdateFrameId !== sZ.f … [truncated]
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13324-L13330` → after: `L13324-L13330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13324-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13324-L13330) · [Before (L13324-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13324-L13330)

```diff
-     var Si = Ui(43579),
-       Pi = Ui(43697),
-       Di = Ui(43735),
-       Zi = Ui(43727),
-       Xi = Ui(43742),
-       Qi = Ui(43330),
-       zi = Ui(43295);
+     var IZ = QZ(44121),
+       CZ = QZ(44245),
+       KZ = QZ(44287),
+       vZ = QZ(44282),
+       uZ = QZ(44295),
+       qZ = QZ(43868),
+       zZ = QZ(43843);
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13334` → after: `L13334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13334) · [Before (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13334)

```diff
-         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ii, this._scene = ii.aui(), this._engine = this._scene.FX()
+         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ZZ, this._scene = ZZ.WfZ(), this._engine = this._scene.qJ()
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13339` → after: `L13339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13339) · [Before (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13339)

```diff
-         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ii.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ii.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ZZ.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ZZ.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13439` → after: `L13439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13439) · [Before (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13439)

```diff
-                             ii = `${ui.type}f`
+                             ZZ = `${fZ.type}f`
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13441-L13442` → after: `L13441-L13442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13441-L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13441-L13442) · [Before (L13441-L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13441-L13442)

```diff
-                         this._uboDeclaration += ei > 0 ? `uniform ${ui.name}: array<${ii}, ${ei}>;\n` : `uniform ${ui.name}: ${ii};\n`
-                       } else this._uboDeclaration += `${ui.type} ${ui.name}${ei>0?`[${ei}]`:""};\n`
+                         this._uboDeclaration += aZ > 0 ? `uniform ${fZ.name}: array<${ZZ}, ${aZ}>;\n` : `uniform ${fZ.name}: ${ZZ};\n`
+                       } else this._uboDeclaration += `${fZ.type} ${fZ.name}${aZ>0?`[${aZ}]`:""};\n`
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13476-L13477` → after: `L13476-L13477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13476-L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13476-L13477) · [Before (L13476-L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13476-L13477)

```diff
-                 shadersRepository: zi.b.GetShadersRepository(mi),
-                 includesShadersStore: zi.b.GetIncludesShadersStore(mi),
+                 shadersRepository: zZ.c.GetShadersRepository(pZ),
+                 includesShadersStore: zZ.c.GetIncludesShadersStore(pZ),
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13484` → after: `L13484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13484) · [Before (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13484)

```diff
-               }), Wi.isFragment = "fragment" === Ui, (0, Qi.f)(li, Wi, (ii => li = ii))), Ri += li + "\n")
+               }), GZ.isFragment = "fragment" === QZ, (0, qZ.g)(yZ, GZ, (ZZ => yZ = ZZ))), sZ += yZ + "\n")
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13521` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13521) · [Before (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13521)

```diff
-     var Oi = Ui(43477);
+     var JZ = QZ(44045);
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13543` → after: `L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13543) · [Before (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13543)

```diff
-           this.name = (0, ei.h)(this, li, void 0), this.priority = ((0, ei.h)(this, Gi), (0, ei.h)(this, Ii, 500)), this.resolveIncludes = ((0, ei.h)(this, vi), (0, ei.h)(this, Si, !1)), this.registerForExtraEvents = ((0, ei.h)(this, Pi), (0, ei.h)(this, Di, !1)), this.doNotSeria … [truncated]
+           this.name = (0, aZ.i)(this, yZ, void 0), this.priority = ((0, aZ.i)(this, rZ), (0, aZ.i)(this, NZ, 500)), this.resolveIncludes = ((0, aZ.i)(this, gZ), (0, aZ.i)(this, IZ, !1)), this.registerForExtraEvents = ((0, aZ.i)(this, CZ), (0, aZ.i)(this, KZ, !1)), this.doNotSeria … [truncated]
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13591` → after: `L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13591) · [Before (L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13591)

```diff
-           Oi.c.Clone((() => ii), this)
+           JZ.b.Clone((() => ZZ), this)
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13594` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13594) · [Before (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13594)

```diff
-           return Oi.c.Serialize(this)
+           return JZ.b.Serialize(this)
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13597` → after: `L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13597) · [Before (L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13597)

```diff
-           Oi.c.Parse((() => this), ii, ui, Ui)
+           JZ.b.Parse((() => this), ZZ, fZ, QZ)
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13601` → after: `L13601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13601) · [Before (L13601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13601)

```diff
-         ui = [(0, Ri.z)()], Ui = [(0, Ri.z)()], Wi = [(0, Ri.z)()], mi = [(0, Ri.z)()], (0, ei.g)(null, null, ui, {
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], GZ = [(0, sZ.B)()], pZ = [(0, sZ.B)()], (0, aZ.h)(null, null, fZ, {
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13614` → after: `L13614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13614) · [Before (L13614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13614)

```diff
-         }, li, Gi), (0, ei.g)(null, null, Ui, {
+         }, yZ, rZ), (0, aZ.h)(null, null, QZ, {
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13627` → after: `L13627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13627) · [Before (L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13627)

```diff
-         }, Ii, vi), (0, ei.g)(null, null, Wi, {
+         }, NZ, gZ), (0, aZ.h)(null, null, GZ, {
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13640` → after: `L13640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13640) · [Before (L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13640)

```diff
-         }, Si, Pi), (0, ei.g)(null, null, mi, {
+         }, IZ, CZ), (0, aZ.h)(null, null, pZ, {
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13661` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13661) · [Before (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13661)

```diff
-     var Ti = Ui(43716);
+     var bZ = QZ(44273);
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13684` → after: `L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13684) · [Before (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13684)

```diff
-           return (0, ei.d)(this, ui, "f")
+           return (0, aZ.e)(this, fZ, "f")
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13687` → after: `L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13687) · [Before (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13687)

```diff
-           (0, ei.e)(this, ui, ii, "f")
+           (0, aZ.f)(this, fZ, ZZ, "f")
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13690` → after: `L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13690) · [Before (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13690)

```diff
-           return (0, ei.d)(this, Ui, "f")
+           return (0, aZ.e)(this, QZ, "f")
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13693` → after: `L13693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13693) · [Before (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13693)

```diff
-           (0, ei.e)(this, Ui, ii, "f")
+           (0, aZ.f)(this, QZ, ZZ, "f")
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13696` → after: `L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13696) · [Before (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13696)

```diff
-           return (0, ei.d)(this, Wi, "f")
+           return (0, aZ.e)(this, GZ, "f")
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13699` → after: `L13699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13699) · [Before (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13699)

```diff
-           (0, ei.e)(this, Wi, ii, "f")
+           (0, aZ.f)(this, GZ, ZZ, "f")
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13709` → after: `L13709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13709) · [Before (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13709)

```diff
-           super(ii, "DetailMap", 140, new qi, Ri), this._texture = null, ui.set(this, (0, ei.h)(this, Xi, void 0)), this.diffuseBlendLevel = ((0, ei.h)(this, Qi), (0, ei.h)(this, zi, 1)), this.roughnessBlendLevel = ((0, ei.h)(this, Yi), (0, ei.h)(this, di, 1)), this.bumpLevel = ( … [truncated]
+           super(ZZ, "DetailMap", 140, new AZ, sZ), this._texture = null, fZ.set(this, (0, aZ.i)(this, uZ, void 0)), this.diffuseBlendLevel = ((0, aZ.i)(this, qZ), (0, aZ.i)(this, zZ, 1)), this.roughnessBlendLevel = ((0, aZ.i)(this, hZ), (0, aZ.i)(this, oZ, 1)), this.bumpLevel = ( … [truncated]
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13712` → after: `L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13712) · [Before (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13712)

```diff
-           return !this._isEnabled || !(ii._areTexturesDirty && ui.texturesEnabled && Ui.getCaps().standardDerivatives && this._texture && Zi.c.DetailTextureEnabled && !this._texture.isReady())
+           return !this._isEnabled || !(ZZ._areTexturesDirty && fZ.texturesEnabled && QZ.getCaps().standardDerivatives && this._texture && vZ.b.DetailTextureEnabled && !this._texture.isReady())
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13717-L13718` → after: `L13717-L13718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13717-L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13717-L13718) · [Before (L13717-L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13717-L13718)

```diff
-             const Ui = ui.FX();
-             ii._areTexturesDirty && (Ui.getCaps().standardDerivatives && this._texture && Zi.c.DetailTextureEnabled && this._isEnabled ? ((0, Ti.Y)(this._texture, ii, "DETAIL"), ii.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ii.DETAIL = !1)
+             const QZ = fZ.qJ();
+             ZZ._areTexturesDirty && (QZ.getCaps().standardDerivatives && this._texture && vZ.b.DetailTextureEnabled && this._isEnabled ? ((0, bZ.S)(this._texture, ZZ, "DETAIL"), ZZ.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ZZ.DETAIL = !1)
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13724` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13724) · [Before (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13724)

```diff
-           ii.useUbo && Ui && ii.isSync || this._texture && Zi.c.DetailTextureEnabled && (ii.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Ti.C)(this._texture, ii, "detail")), ui.texturesEnabled  … [truncated]
+           ZZ.useUbo && QZ && ZZ.isSync || this._texture && vZ.b.DetailTextureEnabled && (ZZ.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, bZ.t)(this._texture, ZZ, "detail")), fZ.texturesEnabled  … [truncated]
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13759` → after: `L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13759) · [Before (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13759)

```diff
-         mi = [(0, Ri.t)("detailTexture"), (0, Ri.e)("_markAllSubMeshesAsTexturesDirty")], li = [(0, Ri.z)()], Gi = [(0, Ri.z)()], Ii = [(0, Ri.z)()], vi = [(0, Ri.z)(), (0, Ri.e)("_markAllSubMeshesAsTexturesDirty")], Si = [(0, Ri.z)(), (0, Ri.e)("_markAllSubMeshesAsTexturesDirty" … [truncated]
+         pZ = [(0, sZ.y)("detailTexture"), (0, sZ.d)("_markAllSubMeshesAsTexturesDirty")], yZ = [(0, sZ.B)()], rZ = [(0, sZ.B)()], NZ = [(0, sZ.B)()], gZ = [(0, sZ.B)(), (0, sZ.d)("_markAllSubMeshesAsTexturesDirty")], IZ = [(0, sZ.B)(), (0, sZ.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13772` → after: `L13772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13772) · [Before (L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13772)

```diff
-         }, Xi, Qi), (0, ei.g)(ii, null, vi, {
+         }, uZ, qZ), (0, aZ.h)(ZZ, null, gZ, {
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13785` → after: `L13785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13785) · [Before (L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13785)

```diff
-         }, ri, ki), (0, ei.g)(ii, null, Si, {
+         }, SZ, LZ), (0, aZ.h)(ZZ, null, IZ, {
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13798` → after: `L13798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13798) · [Before (L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13798)

```diff
-         }, ji, ni), (0, ei.g)(null, null, li, {
+         }, eZ, MZ), (0, aZ.h)(null, null, yZ, {
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13811` → after: `L13811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13811) · [Before (L13811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13811)

```diff
-         }, zi, Yi), (0, ei.g)(null, null, Gi, {
+         }, zZ, hZ), (0, aZ.h)(null, null, rZ, {
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13824` → after: `L13824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13824) · [Before (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13824)

```diff
-         }, di, si), (0, ei.g)(null, null, Ii, {
+         }, oZ, nZ), (0, aZ.h)(null, null, NZ, {
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13845-L13846` → after: `L13845-L13846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13845-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13845-L13846) · [Before (L13845-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13845-L13846)

```diff
-     var ri = Ui(43718),
-       ki = Ui(43744);
+     var SZ = QZ(44279),
+       LZ = QZ(44304);
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13881-L13884` → after: `L13881-L13884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13881-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13881-L13884) · [Before (L13881-L13884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13881-L13884)

```diff
-     var ni = Ui(43750);
-     var Vi = Ui(43464);
-     var Hi = Ui(43444),
-       Ei = Ui(43322);
+     var MZ = QZ(44306);
+     var XZ = QZ(44030);
+     var dZ = QZ(43998),
+       EZ = QZ(43862);
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13922` → after: `L13922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13922) · [Before (L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13922)

```diff
-           const ui = (0, Vi.b)(ii[Symbol.metadata]);
+           const fZ = (0, XZ.d)(ZZ[Symbol.metadata]);
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13935` → after: `L13935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13935) · [Before (L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13935)

```diff
-           ii !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ii && this.aui ? this._imageProcessingConfiguration = this. … [truncated]
+           ZZ !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ZZ && this.WfZ ? this._imageProcessingConfiguration = this. … [truncated]
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13982` → after: `L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13982) · [Before (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13982)

```diff
-     }(Di.d)) {}
+     }(KZ.c)) {}
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L13985-L13986` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L13985) · [Before (L13985-L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L13985-L13986)

```diff
-         let mu, lu, Gu, Iu, vu, Su, Pu, Du, Zu, Xu, Qu, zu, Yu, du, su, Ou, tu, Tu, qu, hu, gu, ru, ku, ju, nu, Vu, Hu, Eu, fu, Nu, yu, Ku, cu, ou, Fu, xu, au, Au, Mu, bu, Ju, wu, Bu, pu, Lu, Cu, iU, uU, UU, eU, RU, WU, mU, lU, GU, IU, vU, SU, PU, DU, ZU, XU, QU, zU, YU, dU, sU,  … [truncated]
-           kU = [],
+         let sf, Gf, pf, yf, rf, Nf, gf, If, Cf, Kf, vf, uf, qf, zf, hf, of, nf, Jf, bf, Af, Wf, Sf, Lf, ef, Mf, Xf, df, Ef, tf, Hf, Pf, Uf, kf, Vf, Df, Yf, Of, Ff, Tf, Rf, mf, lf, xf, wf, jf, Bf, ZQ, fQ, QQ, aQ, sQ, GQ, pQ, yQ, rQ, NQ, gQ, IQ, CQ, KQ, vQ, uQ, qQ, zQ, hQ, oQ, nQ,  … [truncated]
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14134` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14134) · [Before (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14134)

```diff
-             return (0, ei.d)(this, ui, "f")
+             return (0, aZ.e)(this, fZ, "f")
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14137` → after: `L14137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14137) · [Before (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14137)

```diff
-             (0, ei.e)(this, ui, ii, "f")
+             (0, aZ.f)(this, fZ, ZZ, "f")
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14140` → after: `L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14140) · [Before (L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14140)

```diff
-             return (0, ei.d)(this, vi, "f")
+             return (0, aZ.e)(this, gZ, "f")
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14143` → after: `L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14143) · [Before (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14143)

```diff
-             (0, ei.e)(this, vi, ii, "f")
+             (0, aZ.f)(this, gZ, ZZ, "f")
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14146` → after: `L14146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14146) · [Before (L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14146)

```diff
-             return (0, ei.d)(this, Qi, "f")
+             return (0, aZ.e)(this, qZ, "f")
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14149` → after: `L14149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14149) · [Before (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14149)

```diff
-             (0, ei.e)(this, Qi, ii, "f")
+             (0, aZ.f)(this, qZ, ZZ, "f")
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14152` → after: `L14152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14152) · [Before (L14152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14152)

```diff
-             return (0, ei.d)(this, zi, "f")
+             return (0, aZ.e)(this, zZ, "f")
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14155` → after: `L14155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14155) · [Before (L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14155)

```diff
-             (0, ei.e)(this, zi, ii, "f")
+             (0, aZ.f)(this, zZ, ZZ, "f")
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14158` → after: `L14158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14158) · [Before (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14158)

```diff
-             return (0, ei.d)(this, Yi, "f")
+             return (0, aZ.e)(this, hZ, "f")
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14161` → after: `L14161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14161) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14161)

```diff
-             (0, ei.e)(this, Yi, ii, "f")
+             (0, aZ.f)(this, hZ, ZZ, "f")
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14164` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14164) · [Before (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14164)

```diff
-             return (0, ei.d)(this, di, "f")
+             return (0, aZ.e)(this, oZ, "f")
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14167` → after: `L14167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14167) · [Before (L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14167)

```diff
-             (0, ei.e)(this, di, ii, "f")
+             (0, aZ.f)(this, oZ, ZZ, "f")
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14170` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14170) · [Before (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14170)

```diff
-             return (0, ei.d)(this, si, "f")
+             return (0, aZ.e)(this, nZ, "f")
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14173` → after: `L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14173) · [Before (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14173)

```diff
-             (0, ei.e)(this, si, ii, "f")
+             (0, aZ.f)(this, nZ, ZZ, "f")
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14176` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14176) · [Before (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14176)

```diff
-             return (0, ei.d)(this, ti, "f")
+             return (0, aZ.e)(this, cZ, "f")
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14179` → after: `L14179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14179) · [Before (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14179)

```diff
-             (0, ei.e)(this, ti, ii, "f")
+             (0, aZ.f)(this, cZ, ZZ, "f")
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14182) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14182)

```diff
-             return (0, ei.d)(this, qi, "f")
+             return (0, aZ.e)(this, AZ, "f")
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14185` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14185) · [Before (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14185)

```diff
-             (0, ei.e)(this, qi, ii, "f")
+             (0, aZ.f)(this, AZ, ZZ, "f")
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14188` → after: `L14188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14188) · [Before (L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14188)

```diff
-             return (0, ei.d)(this, Vi, "f")
+             return (0, aZ.e)(this, XZ, "f")
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14191` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14191) · [Before (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14191)

```diff
-             (0, ei.e)(this, Vi, ii, "f")
+             (0, aZ.f)(this, XZ, ZZ, "f")
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14194` → after: `L14194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14194) · [Before (L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14194)

```diff
-             return (0, ei.d)(this, Hi, "f")
+             return (0, aZ.e)(this, dZ, "f")
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14197` → after: `L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14197) · [Before (L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14197)

```diff
-             (0, ei.e)(this, Hi, ii, "f")
+             (0, aZ.f)(this, dZ, ZZ, "f")
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14200` → after: `L14200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14200) · [Before (L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14200)

```diff
-             return (0, ei.d)(this, Ei, "f")
+             return (0, aZ.e)(this, EZ, "f")
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14203` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14203) · [Before (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14203)

```diff
-             (0, ei.e)(this, Ei, ii, "f")
+             (0, aZ.f)(this, EZ, ZZ, "f")
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14206` → after: `L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14206) · [Before (L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14206)

```diff
-             return (0, ei.d)(this, Ni, "f")
+             return (0, aZ.e)(this, iZ, "f")
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14209` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14209) · [Before (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14209)

```diff
-             (0, ei.e)(this, Ni, ii, "f")
+             (0, aZ.f)(this, iZ, ZZ, "f")
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14212` → after: `L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14212) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14212)

```diff
-             return (0, ei.d)(this, ci, "f")
+             return (0, aZ.e)(this, UZ, "f")
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14215` → after: `L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14215) · [Before (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14215)

```diff
-             (0, ei.e)(this, ci, ii, "f")
+             (0, aZ.f)(this, UZ, ZZ, "f")
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14218` → after: `L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14218) · [Before (L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14218)

```diff
-             return (0, ei.d)(this, oi, "f")
+             return (0, aZ.e)(this, kZ, "f")
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14221` → after: `L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14221) · [Before (L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14221)

```diff
-             (0, ei.e)(this, oi, ii, "f")
+             (0, aZ.f)(this, kZ, ZZ, "f")
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14224` → after: `L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14224) · [Before (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14224)

```diff
-             return (0, ei.d)(this, Fi, "f")
+             return (0, aZ.e)(this, VZ, "f")
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14227` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14227) · [Before (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14227)

```diff
-             (0, ei.e)(this, Fi, ii, "f")
+             (0, aZ.f)(this, VZ, ZZ, "f")
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14230` → after: `L14230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14230) · [Before (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14230)

```diff
-             return (0, ei.d)(this, xi, "f")
+             return (0, aZ.e)(this, DZ, "f")
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14233` → after: `L14233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14233) · [Before (L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14233)

```diff
-             (0, ei.e)(this, xi, ii, "f")
+             (0, aZ.f)(this, DZ, ZZ, "f")
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14236` → after: `L14236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14236) · [Before (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14236)

```diff
-             return (0, ei.d)(this, ai, "f")
+             return (0, aZ.e)(this, YZ, "f")
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14239` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14239) · [Before (L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14239)

```diff
-             (0, ei.e)(this, ai, ii, "f")
+             (0, aZ.f)(this, YZ, ZZ, "f")
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14242` → after: `L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14242) · [Before (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14242)

```diff
-             return (0, ei.d)(this, Ai, "f")
+             return (0, aZ.e)(this, OZ, "f")
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14245` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14245) · [Before (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14245)

```diff
-             (0, ei.e)(this, Ai, ii, "f")
+             (0, aZ.f)(this, OZ, ZZ, "f")
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14248` → after: `L14248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14248) · [Before (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14248)

```diff
-             return (0, ei.d)(this, Mi, "f")
+             return (0, aZ.e)(this, FZ, "f")
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14251` → after: `L14251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14251) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14251)

```diff
-             (0, ei.e)(this, Mi, ii, "f")
+             (0, aZ.f)(this, FZ, ZZ, "f")
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14254` → after: `L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14254) · [Before (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14254)

```diff
-             return (0, ei.d)(this, bi, "f")
+             return (0, aZ.e)(this, TZ, "f")
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14257` → after: `L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14257) · [Before (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14257)

```diff
-             (0, ei.e)(this, bi, ii, "f")
+             (0, aZ.f)(this, TZ, ZZ, "f")
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14260` → after: `L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14260) · [Before (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14260)

```diff
-             return (0, ei.d)(this, Ji, "f")
+             return (0, aZ.e)(this, RZ, "f")
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14263` → after: `L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14263) · [Before (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14263)

```diff
-             (0, ei.e)(this, Ji, ii, "f")
+             (0, aZ.f)(this, RZ, ZZ, "f")
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14266` → after: `L14266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14266) · [Before (L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14266)

```diff
-             return (0, ei.d)(this, wi, "f")
+             return (0, aZ.e)(this, mZ, "f")
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14269) · [Before (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14269)

```diff
-             (0, ei.e)(this, wi, ii, "f")
+             (0, aZ.f)(this, mZ, ZZ, "f")
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14272` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14272) · [Before (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14272)

```diff
-             return (0, ei.d)(this, Bi, "f")
+             return (0, aZ.e)(this, lZ, "f")
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14275` → after: `L14275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14275) · [Before (L14275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14275)

```diff
-             (0, ei.e)(this, Bi, ii, "f")
+             (0, aZ.f)(this, lZ, ZZ, "f")
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14278` → after: `L14278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14278) · [Before (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14278)

```diff
-             return (0, ei.d)(this, Li, "f")
+             return (0, aZ.e)(this, xZ, "f")
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14281` → after: `L14281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14281) · [Before (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14281)

```diff
-             (0, ei.e)(this, Li, ii, "f")
+             (0, aZ.f)(this, xZ, ZZ, "f")
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14284` → after: `L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14284) · [Before (L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14284)

```diff
-             return (0, ei.d)(this, Ci, "f")
+             return (0, aZ.e)(this, wZ, "f")
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14287` → after: `L14287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14287) · [Before (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14287)

```diff
-             (0, ei.e)(this, Ci, ii, "f")
+             (0, aZ.f)(this, wZ, ZZ, "f")
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14290` → after: `L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14290) · [Before (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14290)

```diff
-             return (0, ei.d)(this, iu, "f")
+             return (0, aZ.e)(this, jZ, "f")
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14293` → after: `L14293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14293) · [Before (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14293)

```diff
-             (0, ei.e)(this, iu, ii, "f")
+             (0, aZ.f)(this, jZ, ZZ, "f")
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14296` → after: `L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14296) · [Before (L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14296)

```diff
-             return (0, ei.d)(this, uu, "f")
+             return (0, aZ.e)(this, BZ, "f")
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14299` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14299) · [Before (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14299)

```diff
-             (0, ei.e)(this, uu, ii, "f")
+             (0, aZ.f)(this, BZ, ZZ, "f")
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14302` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14302) · [Before (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14302)

```diff
-             return (0, ei.d)(this, Uu, "f")
+             return (0, aZ.e)(this, Zf, "f")
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14305` → after: `L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14305) · [Before (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14305)

```diff
-             (0, ei.e)(this, Uu, ii, "f")
+             (0, aZ.f)(this, Zf, ZZ, "f")
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14308` → after: `L14308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14308) · [Before (L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14308)

```diff
-             return (0, ei.d)(this, eu, "f")
+             return (0, aZ.e)(this, ff, "f")
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14311` → after: `L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14311) · [Before (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14311)

```diff
-             (0, ei.e)(this, eu, ii, "f")
+             (0, aZ.f)(this, ff, ZZ, "f")
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14314` → after: `L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14314) · [Before (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14314)

```diff
-             return (0, ei.d)(this, Ru, "f")
+             return (0, aZ.e)(this, Qf, "f")
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14317` → after: `L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14317) · [Before (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14317)

```diff
-             (0, ei.e)(this, Ru, ii, "f")
+             (0, aZ.f)(this, Qf, ZZ, "f")
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14320` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14320) · [Before (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14320)

```diff
-             return (0, ei.d)(this, Wu, "f")
+             return (0, aZ.e)(this, af, "f")
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14323` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14323) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14323)

```diff
-             (0, ei.e)(this, Wu, ii, "f")
+             (0, aZ.f)(this, af, ZZ, "f")
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14332` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14332) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14332)

```diff
-             super(Ui, Ri, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ii.ForceGLSL), this._diffuseTexture = (0, ei.h)(this, kU, null), ui.set(this, ((0, ei.h)(this, jU), (0, ei.h)(this, nU, void 0))), this._ambientTexture = ((0, ei.h)(this, VU), (0, … [truncated]
+             super(QZ, sZ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ZZ.ForceGLSL), this._diffuseTexture = (0, aZ.i)(this, eQ, null), fZ.set(this, ((0, aZ.i)(this, MQ), (0, aZ.i)(this, XQ, void 0))), this._ambientTexture = ((0, aZ.i)(this, dQ), (0, … [truncated]
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14361` → after: `L14361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14361) · [Before (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14361)

```diff
-             const Wi = this.aui(),
+             const GZ = this.WfZ(),
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14364-L14368` → after: `L14364-L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14364-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14364-L14368) · [Before (L14364-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14364-L14368)

```diff
-             const li = Wi.FX();
-             if (mi._needNormals = (0, Ti.W)(Wi, ui, mi, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Ti.b)(Wi, ui, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, Ti.eb)(Wi, mi);
-             const vi = this.needAlphaBlendingForMesh(ui) && this.aui().useOrderIndependentTransparency;
-             if ((0, Ti.mb)(Wi, mi, this.canRenderToMRT && !vi), (0, Ti.ib)(Wi, mi, vi), ni.e.PrepareDefines(li.currentRenderPassId, ui, mi), mi._areTexturesDirty) {
+             const yZ = GZ.qJ();
+             if (pZ._needNormals = (0, bZ.O)(GZ, fZ, pZ, !0, this._maxSimultaneousLights, this._disableLighting), !(0, bZ.b)(GZ, fZ, this._maxSimultaneousLights, this._disableLighting)) return !1;
+             (0, bZ.X)(GZ, pZ);
+             const gZ = this.needAlphaBlendingForMesh(fZ) && this.WfZ().useOrderIndependentTransparency;
+             if ((0, bZ.ab)(GZ, pZ, this.canRenderToMRT && !gZ), (0, bZ.Z)(GZ, pZ, gZ), MZ.d.PrepareDefines(yZ.currentRenderPassId, fZ, pZ), pZ._areTexturesDirty) {
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14374` → after: `L14374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14374) · [Before (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14374)

```diff
-                   (0, Ti.Y)(this._diffuseTexture, mi, "DIFFUSE")
+                   (0, bZ.S)(this._diffuseTexture, pZ, "DIFFUSE")
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14378` → after: `L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14378) · [Before (L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14378)

```diff
-                   (0, Ti.Y)(this._ambientTexture, mi, "AMBIENT")
+                   (0, bZ.S)(this._ambientTexture, pZ, "AMBIENT")
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14382` → after: `L14382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14382) · [Before (L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14382)

```diff
-                   (0, Ti.Y)(this._opacityTexture, mi, "OPACITY"), mi.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
+                   (0, bZ.S)(this._opacityTexture, pZ, "OPACITY"), pZ.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14384` → after: `L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14384) · [Before (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14384)

```diff
-                 if (this._reflectionTexture && ii.ReflectionTextureEnabled ? (mi.ROUGHNESS = this._roughness > 0, mi.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (mi.ROUGHNESS = !1, mi.REFLECTIONOVERALPHA = !1), !(0, Ti.V)(Wi, this._reflectionTexture, mi)) return !1;
+                 if (this._reflectionTexture && ZZ.ReflectionTextureEnabled ? (pZ.ROUGHNESS = this._roughness > 0, pZ.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (pZ.ROUGHNESS = !1, pZ.REFLECTIONOVERALPHA = !1), !(0, bZ.K)(GZ, this._reflectionTexture, pZ)) return !1;
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14387` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14387) · [Before (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14387)

```diff
-                   (0, Ti.Y)(this._emissiveTexture, mi, "EMISSIVE")
+                   (0, bZ.S)(this._emissiveTexture, pZ, "EMISSIVE")
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14391` → after: `L14391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14391) · [Before (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14391)

```diff
-                   (0, Ti.Y)(this._lightmapTexture, mi, "LIGHTMAP"), mi.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, mi.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
+                   (0, bZ.S)(this._lightmapTexture, pZ, "LIGHTMAP"), pZ.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, pZ.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14395` → after: `L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14395) · [Before (L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14395)

```diff
-                   (0, Ti.Y)(this._specularTexture, mi, "SPECULAR"), mi.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
+                   (0, bZ.S)(this._specularTexture, pZ, "SPECULAR"), pZ.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14397` → after: `L14397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14397) · [Before (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14397)

```diff
-                 if (Wi.FX().getCaps().standardDerivatives && this._bumpTexture && ii.BumpTextureEnabled) {
+                 if (GZ.qJ().getCaps().standardDerivatives && this._bumpTexture && ZZ.BumpTextureEnabled) {
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14399` → after: `L14399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14399) · [Before (L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14399)

```diff
-                   (0, Ti.Y)(this._bumpTexture, mi, "BUMP"), mi.PARALLAX = this._useParallax, mi.PARALLAX_RHS = Wi.useRightHandedSystem, mi.PARALLAXOCCLUSION = this._useParallaxOcclusion, mi.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
+                   (0, bZ.S)(this._bumpTexture, pZ, "BUMP"), pZ.PARALLAX = this._useParallax, pZ.PARALLAX_RHS = GZ.useRightHandedSystem, pZ.PARALLAXOCCLUSION = this._useParallaxOcclusion, pZ.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14417` → after: `L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14417) · [Before (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14417)

```diff
-             (0, Ti.ab)(ui, Wi, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ui), mi, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Ui.getRenderingMesh(), this._isVertexOutputInvariant), (0, Ti.S)(Wi, li, this, mi, ei, nul … [truncated]
+             (0, bZ.W)(fZ, GZ, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(fZ), pZ, this._applyDecalMapAfterDetailMap, this._useVertexPulling, QZ.getRenderingMesh(), this._isVertexOutputInvariant), (0, bZ.H)(GZ, yZ, this, pZ, aZ, null … [truncated]
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14422-L14427` → after: `L14422-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14422-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14422-L14427) · [Before (L14422-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14422-L14427)

```diff
-               const Ri = new Xi.e;
-               mi.REFLECTION && Ri.addFallback(0, "REFLECTION"), mi.SPECULAR && Ri.addFallback(0, "SPECULAR"), mi.BUMP && Ri.addFallback(0, "BUMP"), mi.PARALLAX && Ri.addFallback(1, "PARALLAX"), mi.PARALLAX_RHS && Ri.addFallback(1, "PARALLAX_RHS"), mi.PARALLAXOCCLUSION && Ri.addFa … [truncated]
-               const vi = [Gi.g.PositionKind];
-               mi.NORMAL && vi.push(Gi.g.NormalKind), mi.TANGENT && vi.push(Gi.g.TangentKind);
-               for (let ii = 1; ii <= 6; ++ii) mi["UV" + ii] && vi.push(`uv${1===ii?"":ii}`);
-               mi.VERTEXCOLOR && vi.push(Gi.g.ColorKind), (0, Ti.I)(vi, ui, mi, Ri), (0, Ti.L)(vi, mi), (0, Ti.M)(vi, ui, mi), (0, Ti.G)(vi, ui, mi);
+               const sZ = new uZ.d;
+               pZ.REFLECTION && sZ.addFallback(0, "REFLECTION"), pZ.SPECULAR && sZ.addFallback(0, "SPECULAR"), pZ.BUMP && sZ.addFallback(0, "BUMP"), pZ.PARALLAX && sZ.addFallback(1, "PARALLAX"), pZ.PARALLAX_RHS && sZ.addFallback(1, "PARALLAX_RHS"), pZ.PARALLAXOCCLUSION && sZ.addFa … [truncated]
+               const gZ = [rZ.f.PositionKind];
+               pZ.NORMAL && gZ.push(rZ.f.NormalKind), pZ.TANGENT && gZ.push(rZ.f.TangentKind);
+               for (let ZZ = 1; ZZ <= 6; ++ZZ) pZ["UV" + ZZ] && gZ.push(`uv${1===ZZ?"":ZZ}`);
+               pZ.VERTEXCOLOR && gZ.push(rZ.f.ColorKind), (0, bZ.y)(gZ, fZ, pZ, sZ), (0, bZ.z)(gZ, pZ), (0, bZ.B)(gZ, fZ, pZ), (0, bZ.x)(gZ, fZ, pZ);
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14431` → after: `L14431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14431) · [Before (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14431)

```diff
-               (0, Ti.rb)(Zi, Qi, !1);
+               (0, bZ.db)(vZ, qZ, !1);
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14437` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14437) · [Before (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14437)

```diff
-               if (this._eventInfo.fallbacks = Ri, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = mi, this._eventInfo.uniforms = Zi, this._eventInfo.attributes = vi, this._eventInfo.samplers = Qi, this._eventInfo.uniformBuffersNames = zi, this._eventInfo.customCode =  … [truncated]
+               if (this._eventInfo.fallbacks = sZ, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = pZ, this._eventInfo.uniforms = vZ, this._eventInfo.attributes = gZ, this._eventInfo.samplers = qZ, this._eventInfo.uniformBuffersNames = zZ, this._eventInfo.customCode =  … [truncated]
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14444` → after: `L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14444) · [Before (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14444)

```diff
-                 }), (0, ri.c)(Zi), this._useVertexPulling) {
+                 }), (0, SZ.d)(vZ), this._useVertexPulling) {
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14447-L14448` → after: `L14447-L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14447-L14448) · [Before (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14447-L14448)

```diff
-                 ui && (this._vertexPullingMetadata = (0, ki.h)(ui), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ii, ui) => {
-                   Zi.push(`vp_${ui}_info`)
+                 fZ && (this._vertexPullingMetadata = (0, LZ.g)(fZ), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ZZ, fZ) => {
+                   vZ.push(`vp_${fZ}_info`)
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14455` → after: `L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14455) · [Before (L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14455)

```diff
-                 ti = Wi.FX().createEffect(Di, {
+                 cZ = GZ.qJ().createEffect(KZ, {
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14480` → after: `L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14480) · [Before (L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14480)

```diff
-             ii.addUniform("diffuseLeftColor", 4), ii.addUniform("diffuseRightColor", 4), ii.addUniform("opacityParts", 4), ii.addUniform("reflectionLeftColor", 4), ii.addUniform("reflectionRightColor", 4), ii.addUniform("refractionLeftColor", 4), ii.addUniform("refractionRightCol … [truncated]
+             ZZ.addUniform("diffuseLeftColor", 4), ZZ.addUniform("diffuseRightColor", 4), ZZ.addUniform("opacityParts", 4), ZZ.addUniform("reflectionLeftColor", 4), ZZ.addUniform("reflectionRightColor", 4), ZZ.addUniform("refractionLeftColor", 4), ZZ.addUniform("refractionRightCol … [truncated]
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14483` → after: `L14483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14483) · [Before (L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14483)

```diff
-             const Ri = this.aui(),
+             const sZ = this.WfZ(),
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14488` → after: `L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14488) · [Before (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14488)

```diff
-             this._activeEffect = Gi, Ui.getMeshUniformBuffer().bindToEffect(Gi, "Mesh"), Ui.transferToEffect(ui), this._uniformBuffer.bindToEffect(Gi, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Ri, Ui, ui, this.isFrozen), ni.e.Bind(Ri.FX().currentRe … [truncated]
+             this._activeEffect = rZ, QZ.getMeshUniformBuffer().bindToEffect(rZ, "Mesh"), QZ.transferToEffect(fZ), this._uniformBuffer.bindToEffect(rZ, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sZ, QZ, fZ, this.isFrozen), MZ.d.Bind(sZ.qJ().currentRe … [truncated]
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14494-L14495` → after: `L14494-L14495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14494-L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14494-L14495) · [Before (L14494-L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14494-L14495)

```diff
-               Pi = Ri.FX()._features.needToAlwaysBindUniformBuffers;
-             (0, Ti.e)(Ui, Gi), this._vertexPullingMetadata && (0, ki.d)(Gi, this._vertexPullingMetadata);
+               CZ = sZ.qJ()._features.needToAlwaysBindUniformBuffers;
+             (0, bZ.d)(QZ, rZ), this._vertexPullingMetadata && (0, LZ.d)(rZ, this._vertexPullingMetadata);
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14501` → after: `L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14501) · [Before (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14501)

```diff
-                     const ii = li.i.Color3[0];
+                     const ZZ = yZ.j.Color3[0];
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14506` → after: `L14506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14506) · [Before (L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14506)

```diff
-                 if (Wi.ALPHATEST && Di.updateFloat("alphaCutOff", this.alphaCutOff), Ri.texturesEnabled && (this._diffuseTexture && ii.DiffuseTextureEnabled && (Di.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Ti.C)(this._di … [truncated]
+                 if (GZ.ALPHATEST && KZ.updateFloat("alphaCutOff", this.alphaCutOff), sZ.texturesEnabled && (this._diffuseTexture && ZZ.DiffuseTextureEnabled && (KZ.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, bZ.t)(this._di … [truncated]
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14513` → after: `L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14513) · [Before (L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14513)

```diff
-                 this.pointsCloud && Di.updateFloat("pointSize", this.pointSize), Di.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Di.updateColor3("vEmissiveColor", ii.EmissiveTextureEnabled ? this.emissiveColor : li.b.BlackReadOnly), Di.updateColor4("vDi … [truncated]
+                 this.pointsCloud && KZ.updateFloat("pointSize", this.pointSize), KZ.updateColor4("vSpecularColor", this.specularColor, this.specularPower), KZ.updateColor3("vEmissiveColor", ZZ.EmissiveTextureEnabled ? this.emissiveColor : yZ.c.BlackReadOnly), KZ.updateColor4("vDi … [truncated]
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14515` → after: `L14515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14515) · [Before (L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14515)

```diff
-               Ri.texturesEnabled && (this._diffuseTexture && ii.DiffuseTextureEnabled && Gi.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ii.AmbientTextureEnabled && Gi.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ii.Op … [truncated]
+               sZ.texturesEnabled && (this._diffuseTexture && ZZ.DiffuseTextureEnabled && rZ.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ZZ.AmbientTextureEnabled && rZ.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ZZ.Op … [truncated]
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14517` → after: `L14517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14517) · [Before (L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14517)

```diff
-             !Si && this.isFrozen && !Pi || !Ri.lightsEnabled || this._disableLighting || (0, Ti.o)(Ri, Ui, Gi, Wi, this._maxSimultaneousLights), !Si && this.isFrozen || ((Ri.fogEnabled && Ui.applyFog && Ri.fogMode !== mi.g.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
+             !IZ && this.isFrozen && !CZ || !sZ.lightsEnabled || this._disableLighting || (0, bZ.l)(sZ, QZ, rZ, GZ, this._maxSimultaneousLights), !IZ && this.isFrozen || ((sZ.fogEnabled && QZ.applyFog && sZ.fogMode !== pZ.e.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14521` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14521) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14521)

```diff
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ii.prototype.isReadyForSubMesh && this.bindForSubMesh === ii.prototype.bindForSubMesh && this._mustRebind === Di.d.prototy … [truncated]
+             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ZZ.prototype.isReadyForSubMesh && this.bindForSubMesh === ZZ.prototype.bindForSubMesh && this._mustRebind === KZ.c.prototy … [truncated]
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14549` → after: `L14549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14549) · [Before (L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14549)

```diff
-             const Ri = Oi.c.Clone((() => new ii(ui, this.aui())), this, {
+             const sZ = JZ.b.Clone((() => new ZZ(fZ, this.WfZ())), this, {
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14555` → after: `L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14555) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14555)

```diff
-             const Ri = Oi.c.Parse((() => new ii(ui.name, Ui)), ui, Ui, ei);
+             const sZ = JZ.b.Parse((() => new ZZ(fZ.name, QZ)), fZ, QZ, aZ);
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14559)

```diff
-             return Zi.c.DiffuseTextureEnabled
+             return vZ.b.DiffuseTextureEnabled
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14562` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14562) · [Before (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14562)

```diff
-             Zi.c.DiffuseTextureEnabled = ii
+             vZ.b.DiffuseTextureEnabled = ZZ
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14565` → after: `L14565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14565) · [Before (L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14565)

```diff
-             return Zi.c.DetailTextureEnabled
+             return vZ.b.DetailTextureEnabled
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14568` → after: `L14568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14568) · [Before (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14568)

```diff
-             Zi.c.DetailTextureEnabled = ii
+             vZ.b.DetailTextureEnabled = ZZ
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14571` → after: `L14571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14571) · [Before (L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14571)

```diff
-             return Zi.c.AmbientTextureEnabled
+             return vZ.b.AmbientTextureEnabled
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14574` → after: `L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14574) · [Before (L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14574)

```diff
-             Zi.c.AmbientTextureEnabled = ii
+             vZ.b.AmbientTextureEnabled = ZZ
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14577` → after: `L14577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14577) · [Before (L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14577)

```diff
-             return Zi.c.OpacityTextureEnabled
+             return vZ.b.OpacityTextureEnabled
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14580` → after: `L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14580) · [Before (L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14580)

```diff
-             Zi.c.OpacityTextureEnabled = ii
+             vZ.b.OpacityTextureEnabled = ZZ
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14583` → after: `L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14583) · [Before (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14583)

```diff
-             return Zi.c.ReflectionTextureEnabled
+             return vZ.b.ReflectionTextureEnabled
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14586` → after: `L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14586) · [Before (L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14586)

```diff
-             Zi.c.ReflectionTextureEnabled = ii
+             vZ.b.ReflectionTextureEnabled = ZZ
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14589` → after: `L14589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14589) · [Before (L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14589)

```diff
-             return Zi.c.EmissiveTextureEnabled
+             return vZ.b.EmissiveTextureEnabled
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14592` → after: `L14592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14592) · [Before (L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14592)

```diff
-             Zi.c.EmissiveTextureEnabled = ii
+             vZ.b.EmissiveTextureEnabled = ZZ
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14595` → after: `L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14595) · [Before (L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14595)

```diff
-             return Zi.c.SpecularTextureEnabled
+             return vZ.b.SpecularTextureEnabled
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14598` → after: `L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14598) · [Before (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14598)

```diff
-             Zi.c.SpecularTextureEnabled = ii
+             vZ.b.SpecularTextureEnabled = ZZ
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14601` → after: `L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14601) · [Before (L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14601)

```diff
-             return Zi.c.BumpTextureEnabled
+             return vZ.b.BumpTextureEnabled
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14604` → after: `L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14604) · [Before (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14604)

```diff
-             Zi.c.BumpTextureEnabled = ii
+             vZ.b.BumpTextureEnabled = ZZ
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14607` → after: `L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14607) · [Before (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14607)

```diff
-             return Zi.c.LightmapTextureEnabled
+             return vZ.b.LightmapTextureEnabled
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14610` → after: `L14610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14610) · [Before (L14610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14610)

```diff
-             Zi.c.LightmapTextureEnabled = ii
+             vZ.b.LightmapTextureEnabled = ZZ
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14613` → after: `L14613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14613) · [Before (L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14613)

```diff
-             return Zi.c.RefractionTextureEnabled
+             return vZ.b.RefractionTextureEnabled
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14616` → after: `L14616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14616) · [Before (L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14616)

```diff
-             Zi.c.RefractionTextureEnabled = ii
+             vZ.b.RefractionTextureEnabled = ZZ
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14619` → after: `L14619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14619) · [Before (L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14619)

```diff
-             return Zi.c.ColorGradingTextureEnabled
+             return vZ.b.ColorGradingTextureEnabled
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14622` → after: `L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14622) · [Before (L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14622)

```diff
-             Zi.c.ColorGradingTextureEnabled = ii
+             vZ.b.ColorGradingTextureEnabled = ZZ
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14625` → after: `L14625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14625) · [Before (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14625)

```diff
-             return Zi.c.FresnelEnabled
+             return vZ.b.FresnelEnabled
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14628` → after: `L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14628) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14628)

```diff
-             Zi.c.FresnelEnabled = ii
+             vZ.b.FresnelEnabled = ZZ
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14632` → after: `L14632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14632) · [Before (L14632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14632)

```diff
-           mu = [(0, Ri.t)("diffuseTexture")], lu = [(0, Ri.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Gu = [(0, Ri.t)("ambientTexture")], Iu = [(0, Ri.e)("_markAllSubMeshesAsTexturesDirty")], vu = [(0, Ri.t)("opacityTexture")], Su = [(0, Ri.e)("_markAllSubMeshesAsTexturesAnd … [truncated]
+           sf = [(0, sZ.y)("diffuseTexture")], Gf = [(0, sZ.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], pf = [(0, sZ.y)("ambientTexture")], yf = [(0, sZ.d)("_markAllSubMeshesAsTexturesDirty")], rf = [(0, sZ.y)("opacityTexture")], Nf = [(0, sZ.d)("_markAllSubMeshesAsTexturesAnd … [truncated]
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14642` → after: `L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14642) · [Before (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14642)

```diff
-           })], Vu = [(0, Ri.z)("useEmissiveAsIllumination")], Hu = [(0, Ri.e)("_markAllSubMeshesAsTexturesDirty")], Eu = [(0, Ri.z)("linkEmissiveWithDiffuse")], fu = [(0, Ri.e)("_markAllSubMeshesAsTexturesDirty")], Nu = [(0, Ri.z)("useSpecularOverAlpha")], yu = [(0, Ri.e)("_markA … [truncated]
+           })], Xf = [(0, sZ.B)("useEmissiveAsIllumination")], df = [(0, sZ.d)("_markAllSubMeshesAsTexturesDirty")], Ef = [(0, sZ.B)("linkEmissiveWithDiffuse")], tf = [(0, sZ.d)("_markAllSubMeshesAsTexturesDirty")], Hf = [(0, sZ.B)("useSpecularOverAlpha")], Pf = [(0, sZ.d)("_markA … [truncated]
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14655` → after: `L14655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14655) · [Before (L14655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14655)

```diff
-           }, nU, VU), (0, ei.g)(ii, null, Iu, {
+           }, XQ, dQ), (0, aZ.h)(ZZ, null, yf, {
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14668` → after: `L14668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14668) · [Before (L14668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14668)

```diff
-           }, fU, NU), (0, ei.g)(ii, null, Su, {
+           }, iQ, HQ), (0, aZ.h)(ZZ, null, Nf, {
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14681` → after: `L14681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14681) · [Before (L14681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14681)

```diff
-           }, cU, oU), (0, ei.g)(ii, null, Du, {
+           }, kQ, VQ), (0, aZ.h)(ZZ, null, If, {
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14694` → after: `L14694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14694) · [Before (L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14694)

```diff
-           }, aU, AU), (0, ei.g)(ii, null, Xu, {
+           }, OQ, FQ), (0, aZ.h)(ZZ, null, Kf, {
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14707` → after: `L14707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14707) · [Before (L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14707)

```diff
-           }, JU, wU), (0, ei.g)(ii, null, zu, {
+           }, mQ, lQ), (0, aZ.h)(ZZ, null, uf, {
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14720` → after: `L14720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14720) · [Before (L14720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14720)

```diff
-           }, LU, CU), (0, ei.g)(ii, null, du, {
+           }, jQ, BQ), (0, aZ.h)(ZZ, null, zf, {
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14733` → after: `L14733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14733) · [Before (L14733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14733)

```diff
-           }, Ue, ee), (0, ei.g)(ii, null, Ou, {
+           }, Qa, aa), (0, aZ.h)(ZZ, null, of, {
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14746` → after: `L14746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14746) · [Before (L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14746)

```diff
-           }, me, le), (0, ei.g)(ii, null, Tu, {
+           }, pa, ya), (0, aZ.h)(ZZ, null, Jf, {
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14759` → after: `L14759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14759) · [Before (L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14759)

```diff
-           }, ve, Se), (0, ei.g)(ii, null, nu, {
+           }, ga, Ia), (0, aZ.h)(ZZ, null, Mf, {
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14772` → after: `L14772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14772) · [Before (L14772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14772)

```diff
-           }, qe, he), (0, ei.g)(ii, null, Hu, {
+           }, Aa, Wa), (0, aZ.h)(ZZ, null, df, {
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14785` → after: `L14785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14785) · [Before (L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14785)

```diff
-           }, ke, je), (0, ei.g)(ii, null, fu, {
+           }, ea, Ma), (0, aZ.h)(ZZ, null, tf, {
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14798` → after: `L14798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14798) · [Before (L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14798)

```diff
-           }, He, Ee), (0, ei.g)(ii, null, yu, {
+           }, Ea, ta), (0, aZ.h)(ZZ, null, Pf, {
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14811` → after: `L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14811) · [Before (L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14811)

```diff
-           }, ye, Ke), (0, ei.g)(ii, null, cu, {
+           }, Pa, Ua), (0, aZ.h)(ZZ, null, kf, {
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14824` → after: `L14824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14824) · [Before (L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14824)

```diff
-           }, Fe, xe), (0, ei.g)(ii, null, Fu, {
+           }, Da, Ya), (0, aZ.h)(ZZ, null, Df, {
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14837` → after: `L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14837) · [Before (L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14837)

```diff
-           }, Me, be), (0, ei.g)(ii, null, au, {
+           }, Ta, Ra), (0, aZ.h)(ZZ, null, Of, {
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14850` → after: `L14850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14850) · [Before (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14850)

```diff
-           }, Be, pe), (0, ei.g)(ii, null, Mu, {
+           }, xa, wa), (0, aZ.h)(ZZ, null, Tf, {
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14863` → after: `L14863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14863) · [Before (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14863)

```diff
-           }, iR, uR), (0, ei.g)(ii, null, Ju, {
+           }, Zs, fs), (0, aZ.h)(ZZ, null, mf, {
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14876` → after: `L14876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14876) · [Before (L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14876)

```diff
-           }, RR, WR), (0, ei.g)(ii, null, pu, {
+           }, ss, Gs), (0, aZ.h)(ZZ, null, wf, {
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14889` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14889) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14889)

```diff
-           }, vR, SR), (0, ei.g)(ii, null, UU, {
+           }, gs, Is), (0, aZ.h)(ZZ, null, QQ, {
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14902` → after: `L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14902) · [Before (L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14902)

```diff
-           }, sR, OR), (0, ei.g)(ii, null, RU, {
+           }, ns, cs), (0, aZ.h)(ZZ, null, sQ, {
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14915` → after: `L14915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14915) · [Before (L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14915)

```diff
-           }, qR, hR), (0, ei.g)(ii, null, mU, {
+           }, Ws, Ss), (0, aZ.h)(ZZ, null, pQ, {
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14928` → after: `L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14928) · [Before (L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14928)

```diff
-           }, kR, jR), (0, ei.g)(ii, null, GU, {
+           }, Ms, Xs), (0, aZ.h)(ZZ, null, rQ, {
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14941` → after: `L14941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14941) · [Before (L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14941)

```diff
-           }, HR, ER), (0, ei.g)(ii, null, vU, {
+           }, ts, Hs), (0, aZ.h)(ZZ, null, gQ, {
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14954` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14954) · [Before (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14954)

```diff
-           }, yR, KR), (0, ei.g)(ii, null, PU, {
+           }, ks, Vs), (0, aZ.h)(ZZ, null, CQ, {
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14967` → after: `L14967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14967) · [Before (L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14967)

```diff
-           }, FR, xR), (0, ei.g)(ii, null, ZU, {
+           }, Os, Fs), (0, aZ.h)(ZZ, null, vQ, {
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14980` → after: `L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14980) · [Before (L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14980)

```diff
-           }, MR, bR), (0, ei.g)(ii, null, QU, {
+           }, ms, ls), (0, aZ.h)(ZZ, null, qQ, {
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L14993` → after: `L14993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L14993) · [Before (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L14993)

```diff
-           }, BR, pR), (0, ei.g)(ii, null, YU, {
+           }, Bs, ZG), (0, aZ.h)(ZZ, null, hQ, {
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15006` → after: `L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15006) · [Before (L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15006)

```diff
-           }, iW, uW), (0, ei.g)(ii, null, sU, {
+           }, aG, sG), (0, aZ.h)(ZZ, null, nQ, {
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15019` → after: `L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15019) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15019)

```diff
-           }, RW, WW), (0, ei.g)(ii, null, tU, {
+           }, yG, rG), (0, aZ.h)(ZZ, null, cQ, {
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15032` → after: `L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15032) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15032)

```diff
-           }, GW, IW), (0, ei.g)(ii, null, qU, {
+           }, IG, CG), (0, aZ.h)(ZZ, null, AQ, {
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15045` → after: `L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15045) · [Before (L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15045)

```diff
-           }, PW, DW), (0, ei.g)(ii, null, gU, {
+           }, uG, qG), (0, aZ.h)(ZZ, null, SQ, {
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15058` → after: `L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15058) · [Before (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15058)

```diff
-           }, QW, zW), (0, ei.g)(null, null, mu, {
+           }, oG, nG), (0, aZ.h)(null, null, sf, {
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15071` → after: `L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15071) · [Before (L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15071)

```diff
-           }, kU, jU), (0, ei.g)(null, null, Gu, {
+           }, eQ, MQ), (0, aZ.h)(null, null, pf, {
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15084` → after: `L15084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15084) · [Before (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15084)

```diff
-           }, HU, EU), (0, ei.g)(null, null, vu, {
+           }, EQ, tQ), (0, aZ.h)(null, null, rf, {
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15097` → after: `L15097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15097) · [Before (L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15097)

```diff
-           }, yU, KU), (0, ei.g)(null, null, Pu, {
+           }, PQ, UQ), (0, aZ.h)(null, null, gf, {
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15110` → after: `L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15110) · [Before (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15110)

```diff
-           }, FU, xU), (0, ei.g)(null, null, Zu, {
+           }, DQ, YQ), (0, aZ.h)(null, null, Cf, {
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15123` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15123) · [Before (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15123)

```diff
-           }, MU, bU), (0, ei.g)(null, null, Qu, {
+           }, TQ, RQ), (0, aZ.h)(null, null, vf, {
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15136) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15136)

```diff
-           }, BU, pU), (0, ei.g)(null, null, Yu, {
+           }, xQ, wQ), (0, aZ.h)(null, null, qf, {
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15149` → after: `L15149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15149) · [Before (L15149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15149)

```diff
-           }, ie, ue), (0, ei.g)(null, null, su, {
+           }, Za, fa), (0, aZ.h)(null, null, hf, {
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15162` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15162) · [Before (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15162)

```diff
-           }, Re, We), (0, ei.g)(null, null, tu, {
+           }, sa, Ga), (0, aZ.h)(null, null, nf, {
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15175` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15175) · [Before (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15175)

```diff
-           }, Ge, Ie), (0, ei.g)(null, null, qu, {
+           }, ra, Na), (0, aZ.h)(null, null, bf, {
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15188)

```diff
-           }, Pe, De), (0, ei.g)(null, null, hu, {
+           }, Ca, Ka), (0, aZ.h)(null, null, Af, {
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15201` → after: `L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15201) · [Before (L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15201)

```diff
-           }, Ze, Xe), (0, ei.g)(null, null, gu, {
+           }, va, ua), (0, aZ.h)(null, null, Wf, {
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15214` → after: `L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15214) · [Before (L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15214)

```diff
-           }, Qe, ze), (0, ei.g)(null, null, ru, {
+           }, qa, za), (0, aZ.h)(null, null, Sf, {
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15227` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15227) · [Before (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15227)

```diff
-           }, Ye, de), (0, ei.g)(null, null, ku, {
+           }, ha, oa), (0, aZ.h)(null, null, Lf, {
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15240` → after: `L15240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15240) · [Before (L15240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15240)

```diff
-           }, se, Oe), (0, ei.g)(null, null, ju, {
+           }, na, Ja), (0, aZ.h)(null, null, ef, {
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15253)

```diff
-           }, te, Te), (0, ei.g)(null, null, Vu, {
+           }, ca, ba), (0, aZ.h)(null, null, Xf, {
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15266` → after: `L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15266) · [Before (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15266)

```diff
-           }, ge, re), (0, ei.g)(null, null, Eu, {
+           }, Sa, La), (0, aZ.h)(null, null, Ef, {
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15279` → after: `L15279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15279) · [Before (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15279)

```diff
-           }, ne, Ve), (0, ei.g)(null, null, Nu, {
+           }, Xa, da), (0, aZ.h)(null, null, Hf, {
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15292)

```diff
-           }, fe, Ne), (0, ei.g)(null, null, Ku, {
+           }, ia, Ha), (0, aZ.h)(null, null, Uf, {
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15305` → after: `L15305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15305) · [Before (L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15305)

```diff
-           }, ce, oe), (0, ei.g)(null, null, ou, {
+           }, ka, Va), (0, aZ.h)(null, null, Vf, {
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15318` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15318) · [Before (L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15318)

```diff
-           }, ae, Ae), (0, ei.g)(null, null, xu, {
+           }, Oa, Fa), (0, aZ.h)(null, null, Yf, {
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15331` → after: `L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15331) · [Before (L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15331)

```diff
-           }, Je, we), (0, ei.g)(null, null, Au, {
+           }, ma, la), (0, aZ.h)(null, null, Ff, {
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15344` → after: `L15344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15344) · [Before (L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15344)

```diff
-           }, Le, Ce), (0, ei.g)(null, null, bu, {
+           }, ja, Ba), (0, aZ.h)(null, null, Rf, {
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15357)

```diff
-           }, UR, eR), (0, ei.g)(null, null, wu, {
+           }, Qs, as), (0, aZ.h)(null, null, lf, {
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15370` → after: `L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15370) · [Before (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15370)

```diff
-           }, mR, lR), (0, ei.g)(null, null, Bu, {
+           }, ps, ys), (0, aZ.h)(null, null, xf, {
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15383` → after: `L15383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15383) · [Before (L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15383)

```diff
-           }, GR, IR), (0, ei.g)(null, null, Lu, {
+           }, rs, Ns), (0, aZ.h)(null, null, jf, {
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15396` → after: `L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15396) · [Before (L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15396)

```diff
-           }, PR, DR), (0, ei.g)(null, null, Cu, {
+           }, Cs, Ks), (0, aZ.h)(null, null, Bf, {
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15409` → after: `L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15409) · [Before (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15409)

```diff
-           }, ZR, XR), (0, ei.g)(null, null, iU, {
+           }, vs, us), (0, aZ.h)(null, null, ZQ, {
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15422` → after: `L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15422) · [Before (L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15422)

```diff
-           }, QR, zR), (0, ei.g)(null, null, uU, {
+           }, qs, zs), (0, aZ.h)(null, null, fQ, {
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15435)

```diff
-           }, YR, dR), (0, ei.g)(null, null, eU, {
+           }, hs, os), (0, aZ.h)(null, null, aQ, {
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15448` → after: `L15448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15448) · [Before (L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15448)

```diff
-           }, tR, TR), (0, ei.g)(null, null, WU, {
+           }, bs, As), (0, aZ.h)(null, null, GQ, {
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15461` → after: `L15461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15461) · [Before (L15461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15461)

```diff
-           }, gR, rR), (0, ei.g)(null, null, lU, {
+           }, Ls, es), (0, aZ.h)(null, null, yQ, {
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15474` → after: `L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15474) · [Before (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15474)

```diff
-           }, nR, VR), (0, ei.g)(null, null, IU, {
+           }, ds, Es), (0, aZ.h)(null, null, NQ, {
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15487` → after: `L15487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15487) · [Before (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15487)

```diff
-           }, fR, NR), (0, ei.g)(null, null, SU, {
+           }, Ps, Us), (0, aZ.h)(null, null, IQ, {
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15500` → after: `L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15500) · [Before (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15500)

```diff
-           }, cR, oR), (0, ei.g)(null, null, DU, {
+           }, Ds, Ys), (0, aZ.h)(null, null, KQ, {
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15513` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15513) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15513)

```diff
-           }, aR, AR), (0, ei.g)(null, null, XU, {
+           }, Ts, Rs), (0, aZ.h)(null, null, uQ, {
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15526` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15526) · [Before (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15526)

```diff
-           }, JR, wR), (0, ei.g)(null, null, zU, {
+           }, xs, ws), (0, aZ.h)(null, null, zQ, {
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15539)

```diff
-           }, LR, CR), (0, ei.g)(null, null, dU, {
+           }, fG, QG), (0, aZ.h)(null, null, oQ, {
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15552) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15552)

```diff
-           }, UW, eW), (0, ei.g)(null, null, OU, {
+           }, GG, pG), (0, aZ.h)(null, null, JQ, {
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15565` → after: `L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15565) · [Before (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15565)

```diff
-           }, mW, lW), (0, ei.g)(null, null, TU, {
+           }, NG, gG), (0, aZ.h)(null, null, bQ, {
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15578)

```diff
-           }, vW, SW), (0, ei.g)(null, null, hU, {
+           }, KG, vG), (0, aZ.h)(null, null, WQ, {
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15597` → after: `L15597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15597) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15597)

```diff
-         })(), ii.ForceGLSL = !1, ii._ShaderLoader = new ji((() => [Ui.e(379).then((() => Ui(55235))), Ui.e(380).then((() => Ui(55321)))]), (() => [Ui.e(385).then((() => Ui(55350))), Ui.e(386).then((() => Ui(55453)))])), ii
+         })(), ZZ.ForceGLSL = !1, ZZ._ShaderLoader = new eZ((() => [QZ.e(379).then((() => QZ(55589))), QZ.e(380).then((() => QZ(55694)))]), (() => [QZ.e(385).then((() => QZ(55724))), QZ.e(386).then((() => QZ(55842)))])), ZZ
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15600) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15600)

```diff
-     Object.getOwnPropertyDescriptor(ci.prototype, "decalMap") || Object.defineProperty(ci.prototype, "decalMap", (0, Ei.f)("StandardMaterial", "decalMap")), oi || (oi = !0, (0, Si.d)(), (0, Hi.e)("BABYLON.StandardMaterial", ci), mi.g.DefaultMaterialFactory = ii => new ci("default … [truncated]
+     Object.getOwnPropertyDescriptor(UZ.prototype, "decalMap") || Object.defineProperty(UZ.prototype, "decalMap", (0, EZ.e)("StandardMaterial", "decalMap")), kZ || (kZ = !0, (0, IZ.f)(), (0, dZ.h)("BABYLON.StandardMaterial", UZ), pZ.e.DefaultMaterialFactory = ZZ => new UZ("default … [truncated]
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15602)

```diff
-   43587: (ii, ui, Ui) => {
+   44130: (ZZ, fZ, QZ) => {
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15604` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15604) · [Before (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15604)

```diff
-       c: () => Wi
+       e: () => GZ
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15606-L15607` → after: `L15606-L15607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15606-L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15606-L15607) · [Before (L15606-L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15606-L15607)

```diff
-     var ei = Ui(43288),
-       Ri = Ui(43552);
+     var aZ = QZ(43838),
+       sZ = QZ(44107);
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15636) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15636)

```diff
-         if (ui = ii <= 2 ? ii : 4, this._uniformLocationPointer % ui !== 0) {
+         if (fZ = ZZ <= 2 ? ZZ : 4, this._uniformLocationPointer % fZ !== 0) {
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15671` → after: `L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15671) · [Before (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15671)

```diff
-         this.addUniform(ii, Array.prototype.slice.call(ui.xui()))
+         this.addUniform(ZZ, Array.prototype.slice.call(fZ.AfZ()))
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15794` → after: `L15794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15794) · [Before (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15794)

```diff
-           if (this._buffer) return void ei.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + ii);
+           if (this._buffer) return void aZ.b.Error("Cannot add an uniform after UBO has been created. uniformName=" + ZZ);
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15809` → after: `L15809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15809) · [Before (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15809)

```diff
-         if (void 0 === Wi) return void ei.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
+         if (void 0 === GZ) return void aZ.b.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15820)

```diff
-             if (this._bufferData[Wi + 4 * li + ei] !== Ri.f.FloatRound(ui[Gi]) && (ii = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Wi + 4 * li + ei] = ui[Gi]), ei++, ei === mi.strideSize) {
+             if (this._bufferData[GZ + 4 * yZ + aZ] !== sZ.e.FloatRound(fZ[rZ]) && (ZZ = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[GZ + 4 * yZ + aZ] = fZ[rZ]), aZ++, aZ === pZ.strideSize) {
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15915` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L15915) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L15915)

```diff
-         this._cacheMatrix(ii, ui) && this.updateUniform(ii, ui.xui(), 16)
+         this._cacheMatrix(ZZ, fZ) && this.updateUniform(ZZ, fZ.AfZ(), 16)
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16059` → after: `L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16059) · [Before (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16059)

```diff
-   43744: (ii, ui, Ui) => {
+   44304: (ZZ, fZ, QZ) => {
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16062` → after: `L16062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16062) · [Before (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16062)

```diff
-       h: () => Ri
+       g: () => sZ
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16098` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16098) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16098)

```diff
-         const ei = `vp_${Ui}_info`;
+         const aZ = `vp_${QZ}_info`;
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16103` → after: `L16103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16103) · [Before (L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16103)

```diff
-   43436: (ii, ui, Ui) => {
+   43994: (ZZ, fZ, QZ) => {
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16106` → after: `L16107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16107) · [Before (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16106)

```diff
-       d: () => Ii,
+       e: () => rZ,
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16108-L16110` → after: `L16109-L16110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16109-L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16109-L16110) · [Before (L16108-L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16108-L16110)

```diff
-       i: () => ei,
-       j: () => Wi,
-       l: () => mi
+       h: () => GZ,
+       k: () => pZ
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16120-L16121` → after: `L16120-L16121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16120-L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16120-L16121) · [Before (L16120-L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16120-L16121)

```diff
-       const Ri = ii.xui(),
-         Wi = ui.xui(),
+       const sZ = ZZ.AfZ(),
+         GZ = fZ.AfZ(),
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16159` → after: `L16159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16159) · [Before (L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16159)

```diff
-       Wi(ii, ui, Ui.xui(), ei), Ri(Ui)
+       GZ(ZZ, fZ, QZ.AfZ(), aZ), sZ(QZ)
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16164` → after: `L16164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16164) · [Before (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16164)

```diff
-       const ei = ii.xui();
+       const aZ = ZZ.AfZ();
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16169` → after: `L16169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16169) · [Before (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16169)

```diff
-       const Ui = Ii(ii, ui.xui());
+       const QZ = NZ(ZZ, fZ.AfZ());
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16174` → after: `L16174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16174) · [Before (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16174)

```diff
-       const Ui = ii.xui(),
+       const QZ = ZZ.AfZ(),
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16232` → after: `L16232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16232) · [Before (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16232)

```diff
-   43683: (ii, ui, Ui) => {
+   44220: (ZZ, fZ, QZ) => {
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16236` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16236) · [Before (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16236)

```diff
-     var ei, Ri, Wi = Ui(43414);
+     var aZ, sZ, GZ = QZ(43968);
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16241` → after: `L16241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16241) · [Before (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16241)

```diff
-     mi.X = new Wi.p(1, 0, 0), mi.Y = new Wi.p(0, 1, 0), mi.Z = new Wi.p(0, 0, 1),
+     pZ.X = new GZ.l(1, 0, 0), pZ.Y = new GZ.l(0, 1, 0), pZ.Z = new GZ.l(0, 0, 1),
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16246` → after: `L16246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16246) · [Before (L16246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16246)

```diff
-   43758: (ii, ui, Ui) => {
+   44310: (ZZ, fZ, QZ) => {
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16248-L16249` → after: `L16248-L16249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16248-L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16248-L16249) · [Before (L16248-L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16248-L16249)

```diff
-       b: () => ei.b,
-       e: () => ei.d
+       c: () => aZ.c,
+       e: () => aZ.f
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16251-L16252` → after: `L16251-L16252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16251-L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16251-L16252) · [Before (L16251-L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16251-L16252)

```diff
-     var ei = Ui(43489);
-     (0, ei.f)()
+     var aZ = QZ(44058);
+     (0, aZ.g)()
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16254` → after: `L16254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16254) · [Before (L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16254)

```diff
-   43489: (ii, ui, Ui) => {
+   44058: (ZZ, fZ, QZ) => {
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16256-L16257` → after: `L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16256) · [Before (L16256-L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16256-L16257)

```diff
-       b: () => Si,
-       d: () => Pi,
+       c: () => IZ,
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16259` → after: `L16258-L16259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16258-L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16258-L16259) · [Before (L16259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16259)

```diff
-       i: () => Di
+       g: () => uZ,
+       j: () => KZ
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16261-L16264` → after: `L16261-L16264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16261-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16261-L16264) · [Before (L16261-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16261-L16264)

```diff
-     var ei = Ui(43425),
-       Ri = Ui(43423),
-       Wi = Ui(43429),
-       mi = Ui(43444);
+     var aZ = QZ(43986),
+       sZ = QZ(43977),
+       GZ = QZ(43990),
+       pZ = QZ(43998);
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16267` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16267) · [Before (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16267)

```diff
-       return Math.pow(ii, Ri.i)
+       return Math.pow(ZZ, sZ.f)
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16271` → after: `L16271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16271) · [Before (L16271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16271)

```diff
-       return ii <= .04045 ? .0773993808 * ii : Math.pow(.947867299 * (ii + .055), 2.4)
+       return ZZ <= .04045 ? .0773993808 * ZZ : Math.pow(.947867299 * (ZZ + .055), 2.4)
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16275` → after: `L16275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16275) · [Before (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16275)

```diff
-       return Math.pow(ii, Ri.g)
+       return Math.pow(ZZ, sZ.e)
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16279` → after: `L16279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16279) · [Before (L16279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16279)

```diff
-       return ii <= .0031308 ? 12.92 * ii : 1.055 * Math.pow(ii, .41666) - .055
+       return ZZ <= .0031308 ? 12.92 * ZZ : 1.055 * Math.pow(ZZ, .41666) - .055
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16310` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16310) · [Before (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16310)

```diff
-       xui() {
+       AfZ() {
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16372` → after: `L16372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16372) · [Before (L16372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16372)

```diff
-         return (0, Wi.o)(this.r, ii.r, ui) && (0, Wi.o)(this.g, ii.g, ui) && (0, Wi.o)(this.b, ii.b, ui)
+         return (0, GZ.n)(this.r, ZZ.r, fZ) && (0, GZ.n)(this.g, ZZ.g, fZ) && (0, GZ.n)(this.b, ZZ.b, fZ)
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16399` → after: `L16399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16399) · [Before (L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16399)

```diff
-         return Ui.r = (0, Wi.d)(this.r, ii, ui), Ui.g = (0, Wi.d)(this.g, ii, ui), Ui.b = (0, Wi.d)(this.b, ii, ui), Ui
+         return QZ.r = (0, GZ.e)(this.r, ZZ, fZ), QZ.g = (0, GZ.e)(this.g, ZZ, fZ), QZ.b = (0, GZ.e)(this.b, ZZ, fZ), QZ
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16431` → after: `L16431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16431) · [Before (L16431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16431)

```diff
-       aii(ii) {
+       MZZ(ZZ) {
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16447` → after: `L16447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16447) · [Before (L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16447)

```diff
-         return "#" + (0, Wi.m)(ii) + (0, Wi.m)(ui) + (0, Wi.m)(Ui)
+         return "#" + (0, GZ.k)(ZZ) + (0, GZ.k)(fZ) + (0, GZ.k)(QZ)
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16586` → after: `L16586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16586) · [Before (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16586)

```diff
-       xui() {
+       AfZ() {
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L16643` → after: `L16643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR16643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/335.js#L16643) · [Before (L16643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/335.js#L16643)

```diff
-         return Ui.r = (0, Wi.d)(this.r, ii, ui), Ui.g = (0, Wi.d)(this.g, ii, ui), Ui.b = (0, Wi.d)(this.b, ii, ui), Ui.a = (0, Wi.d)(this.a, ii, ui), Ui
+         return QZ.r = (0, GZ.e)(this.r, ZZ, fZ), QZ.g = (0, GZ.e)(this.g, ZZ, fZ), QZ.b = (0, GZ.e)(this.b, ZZ, fZ), QZ.a = (0, GZ.e)(this.a, ZZ, fZ), QZ
```
