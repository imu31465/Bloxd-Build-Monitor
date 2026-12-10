# Changed — Bundle Modifications Report (Part 079 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `79 / 168` (**433** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (1251 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 305. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3755-L3758` → after: `L3755-L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3755-L3758) · [Before (L3755-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3755-L3758)

```diff
-         this._enableObjectId && (tN.push("#define OBJECT_ID"), tN.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (tN.push("#define MESH_BLEND_TAG"), tN.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWo … [truncated]
-         const HN = VN.morphTargetManager ? (0, qN.S)(VN.morphTargetManager, tN, ON, VN, !0, !0, !1, uN, KN, !1) : 0;
-         nN && (tN.push("#define INSTANCES"), (0, qN.vb)(ON, this._enableVelocity || this._enableVelocityLinear), NN.getRenderingMesh().hasThinInstances && tN.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? tN.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePa … [truncated]
-         const FN = this._scene.zB(),
+         this._enableObjectId && (us.push("#define OBJECT_ID"), us.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (us.push("#define MESH_BLEND_TAG"), us.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWo … [truncated]
+         const bs = cs.morphTargetManager ? (0, sw.H)(cs.morphTargetManager, us, ns, cs, !0, !0, !1, Es, Ks, !1) : 0;
+         ws && (us.push("#define INSTANCES"), (0, sw.hb)(ns, this._enableVelocity || this._enableVelocityLinear), ss.getRenderingMesh().hasThinInstances && us.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? us.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePa … [truncated]
+         const os = this._scene.NP(),
```

#### 306. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3791` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3791) · [Before (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3791)

```diff
-           this._scene.zB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
+           this._scene.NP().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
```

#### 307. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3793` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3793) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3793)

```diff
-         this._multiRenderTarget?.renderTarget && this.VT.zB()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.VT.zB().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
+         this._multiRenderTarget?.renderTarget && this.Zq.NP()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Zq.NP().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
```

#### 308. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3810) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3810)

```diff
-         const NN = this._scene.zB(),
+         const ss = this._scene.NP(),
```

#### 309. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3813` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3813) · [Before (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3813)

```diff
-         if (NN.getCaps().drawBuffersExtension && nN > ON) throw new Error(`GeometryBufferRenderer: ${nN} color attachments were requested, but this engine supports at most ${ON}`);
+         if (ss.getCaps().drawBuffersExtension && ws > ns) throw new Error(`GeometryBufferRenderer: ${ws} color attachments were requested, but this engine supports at most ${ns}`);
```

#### 310. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3838` → after: `L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3838) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3838)

```diff
-           const nN = this.useSpecificClearForDepthTexture ? jN : BN;
+           const ws = this.useSpecificClearForDepthTexture ? ks : qs;
```

#### 311. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3847-L3848` → after: `L3847-L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3847-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3847-L3848) · [Before (L3847-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3847-L3848)

```diff
-             ON = tN.zB(),
-             uN = NN.ej();
+             ns = us.NP(),
+             Es = ss.sx();
```

#### 312. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3851` → after: `L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3851) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3851)

```diff
-               ar: IN.d.Identity(),
+               Xo: Ws.d.Identity(),
```

#### 313. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3866` → after: `L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3866) · [Before (L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3866)

```diff
-             ON.enableEffect(fN), HN || nN._bind(NN, rN, uN.fillMode), this._useUbo ? ((0, qN.C)(rN, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (rN.setMatrix("viewProjection", tN.getTransformMatrix()), rN.setMatrix("view", tN.getViewMatrix()), this._sc … [truncated]
+             ns.enableEffect(Zs), bs || ws._bind(ss, Us, Es.fillMode), this._useUbo ? ((0, sw.r)(Us, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Us.setMatrix("viewProjection", us.getTransformMatrix()), Us.setMatrix("view", us.getViewMatrix()), this._sc … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3870` → after: `L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3870) · [Before (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3870)

```diff
-               dN = uN._getEffectiveOrientation(nN), NN < 0 && (dN = dN === VN.c.ClockWiseSideOrientation ? VN.c.CounterClockWiseSideOrientation : VN.c.ClockWiseSideOrientation)
+               Ps = Es._getEffectiveOrientation(ws), ss < 0 && (Ps = Ps === cs.b.ClockWiseSideOrientation ? cs.b.CounterClockWiseSideOrientation : cs.b.ClockWiseSideOrientation)
```

#### 315. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3876` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3876) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3876)

```diff
-             if ((uN.bumpTexture || uN.normalTexture || uN.geometryNormalTexture) && tN.zB().getCaps().standardDerivatives && WN.d.BumpTextureEnabled) {
+             if ((Es.bumpTexture || Es.normalTexture || Es.geometryNormalTexture) && us.NP().getCaps().standardDerivatives && ds.e.BumpTextureEnabled) {
```

#### 316. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3908` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3908) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3908)

```diff
-             if ((0, fn.d)(rN, uN, this._scene), nN.useBones && nN.computeBonesUsingShaders && nN.skeleton) {
+             if ((0, Uw.h)(Us, Es, this._scene), ws.useBones && ws.computeBonesUsingShaders && ws.skeleton) {
```

#### 317. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3916` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3916) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3916)

```diff
-             if ((0, qN.y)(nN, rN), nN.morphTargetManager && nN.morphTargetManager.isUsingTextureForTargets && nN.morphTargetManager._bind(rN), (this._enableVelocity || this._enableVelocityLinear) && (rN.setMatrix("previousWorld", this._previousTransformationMatrices[eN.uniqueId]. … [truncated]
+             if ((0, sw.p)(ws, Us), ws.morphTargetManager && ws.morphTargetManager.isUsingTextureForTargets && ws.morphTargetManager._bind(Us), (this._enableVelocity || this._enableVelocityLinear) && (Us.setMatrix("previousWorld", this._previousTransformationMatrices[Gs.uniqueId]. … [truncated]
```

#### 318. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3918-L3919` → after: `L3918-L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3918-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3918-L3919) · [Before (L3918-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3918-L3919)

```diff
-               if (this.objectIdProvider) NN = (0, Ln.i)(nN, this.objectIdProvider);
-               else if (NN > 16777215) throw new Error(`Invalid geometry object ID ${NN} for mesh "${nN.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
+               if (this.objectIdProvider) ss = (0, qw.j)(ws, this.objectIdProvider);
+               else if (ss > 16777215) throw new Error(`Invalid geometry object ID ${ss} for mesh "${ws.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
```

#### 319. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3923` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3923) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3923)

```diff
-               const NN = this.meshBlendTagProvider ? (0, Ln.e)(nN, this.meshBlendTagProvider) : nN.meshBlendingTag;
+               const ss = this.meshBlendTagProvider ? (0, qw.f)(ws, this.meshBlendTagProvider) : ws.meshBlendingTag;
```

#### 320. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3929` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3929) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3929)

```diff
-           }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[eN.uniqueId].ar = FN.clone(), this._previousTransformationMatrices[eN.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), nN.skeleton && this._copyBonesTransf … [truncated]
+           }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[Gs.uniqueId].Xo = os.clone(), this._previousTransformationMatrices[Gs.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), ws.skeleton && this._copyBonesTransf … [truncated]
```

#### 321. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3932-L3935` → after: `L3932-L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3932-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3932-L3935) · [Before (L3932-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3932-L3935)

```diff
-           if ((tN || 0 === eN) && nN.vy)
-             for (let ON = 0; ON < nN.vy.length; ++ON) {
-               const eN = nN.vy[ON],
-                 tN = eN.ej(),
+           if ((us || 0 === Gs) && ws.JI)
+             for (let ns = 0; ns < ws.JI.length; ++ns) {
+               const Gs = ws.JI[ns],
+                 us = Gs.sx(),
```

#### 322. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3947` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3947) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3947)

```diff
-             this._scene.zB().bindAttachments(this._attachmentsFromPrePass)
+             this._scene.NP().bindAttachments(this._attachmentsFromPrePass)
```

#### 323. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3965` → after: `L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3965) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3965)

```diff
-         const NN = this._scene.zB();
+         const ss = this._scene.NP();
```

#### 324. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3977` → after: `L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3977) · [Before (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3977)

```diff
-       throw (0, hn.k)("GeometryBufferRendererSceneComponent")
+       throw (0, lw.n)("GeometryBufferRendererSceneComponent")
```

#### 325. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3979` → after: `L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3979) · [Before (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3979)

```diff
-     var xn = eN(41304);
+     var vw = Gs(41135);
```

#### 326. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3987-L3989` → after: `L3987-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3987-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3987-L3989) · [Before (L3987-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3987-L3989)

```diff
-       if (NN instanceof IN.p) return 2;
-       if (NN instanceof IN.q || NN instanceof aN.d) return 3;
-       if (NN instanceof IN.s || NN instanceof aN.f) return 4;
+       if (ss instanceof Ws.m) return 2;
+       if (ss instanceof Ws.o || ss instanceof fs.d) return 3;
+       if (ss instanceof Ws.s || ss instanceof fs.e) return 4;
```

#### 327. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L3998` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L3998) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L3998)

```diff
-           if (nN < tN || NN.targetUniformComponentOffset > nN - tN) return void(1 == tN ? GN.c.Error(`Float property ${NN.name} has an offset that is too large.`) : GN.c.Error(`Vector${tN} property ${NN.name} won't fit in Vector${nN} or has an offset that is too large.`));
+           if (ws < us || ss.targetUniformComponentOffset > ws - us) return void(1 == us ? Os.c.Error(`Float property ${ss.name} has an offset that is too large.`) : Os.c.Error(`Vector${us} property ${ss.name} won't fit in Vector${ws} or has an offset that is too large.`));
```

#### 328. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4001` → after: `L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4001) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4001)

```diff
-         NN.Br(En._tmpArray)
+         ss.Zo(fw._tmpArray)
```

#### 329. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4032) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4032)

```diff
-     class zn extends((0, jn.e)((0, Bn.b)(kN.d))) {}
+     class Aw extends((0, Qw.e)((0, kw.d)(Ls.d))) {}
```

#### 330. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4040` → after: `L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4040) · [Before (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4040)

```diff
-     class An extends((0, PN.f)(qn)) {
+     class iw extends((0, Ns.h)(dw)) {
```

#### 331. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4048` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4048) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4048)

```diff
-     class Ne extends((0, Tn.e)(mN.d)) {}
+     class sG extends((0, Mw.c)(As.d)) {}
```

#### 332. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4262` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4262) · [Before (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4262)

```diff
-             (0, ZN.f)(this, nN, NN, "f")
+             (0, Fs.e)(this, ws, ss, "f")
```

#### 333. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4268` → after: `L4268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4268) · [Before (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4268)

```diff
-             (0, ZN.f)(this, tN, NN, "f")
+             (0, Fs.e)(this, us, ss, "f")
```

#### 334. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4274` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4274) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4274)

```diff
-             (0, ZN.f)(this, ON, NN, "f")
+             (0, Fs.e)(this, ns, ss, "f")
```

#### 335. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4280` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4280) · [Before (L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4280)

```diff
-             (0, ZN.f)(this, uN, NN, "f")
+             (0, Fs.e)(this, Es, ss, "f")
```

#### 336. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4286)

```diff
-             (0, ZN.f)(this, KN, NN, "f")
+             (0, Fs.e)(this, Ks, ss, "f")
```

#### 337. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4292` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4292) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4292)

```diff
-             (0, ZN.f)(this, HN, NN, "f")
+             (0, Fs.e)(this, bs, ss, "f")
```

#### 338. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4298` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4298) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4298)

```diff
-             (0, ZN.f)(this, FN, NN, "f")
+             (0, Fs.e)(this, os, ss, "f")
```

#### 339. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4304` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4304) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4304)

```diff
-             (0, ZN.f)(this, fN, NN, "f")
+             (0, Fs.e)(this, Zs, ss, "f")
```

#### 340. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4310` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4310) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4310)

```diff
-             (0, ZN.f)(this, rN, NN, "f")
+             (0, Fs.e)(this, Us, ss, "f")
```

#### 341. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4316` → after: `L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4316) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4316)

```diff
-             (0, ZN.f)(this, dN, NN, "f")
+             (0, Fs.e)(this, Ps, ss, "f")
```

#### 342. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4322)

```diff
-             (0, ZN.f)(this, LN, NN, "f")
+             (0, Fs.e)(this, xs, ss, "f")
```

#### 343. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4328` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4328) · [Before (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4328)

```diff
-             (0, ZN.f)(this, BN, NN, "f")
+             (0, Fs.e)(this, qs, ss, "f")
```

#### 344. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4334` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4334) · [Before (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4334)

```diff
-             (0, ZN.f)(this, jN, NN, "f")
+             (0, Fs.e)(this, ks, ss, "f")
```

#### 345. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4340` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4340) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4340)

```diff
-             (0, ZN.f)(this, TN, NN, "f")
+             (0, Fs.e)(this, Qs, ss, "f")
```

#### 346. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4346` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4346) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4346)

```diff
-             (0, ZN.f)(this, hN, NN, "f")
+             (0, Fs.e)(this, Ms, ss, "f")
```

#### 347. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4352` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4352) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4352)

```diff
-             (0, ZN.f)(this, RN, NN, "f")
+             (0, Fs.e)(this, ls, ss, "f")
```

#### 348. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4358` → after: `L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4358) · [Before (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4358)

```diff
-             (0, ZN.f)(this, XN, NN, "f")
+             (0, Fs.e)(this, Cs, ss, "f")
```

#### 349. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4364` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4364) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4364)

```diff
-             (0, ZN.f)(this, YN, NN, "f")
+             (0, Fs.e)(this, ms, ss, "f")
```

#### 350. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4370` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4370) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4370)

```diff
-             (0, ZN.f)(this, gN, NN, "f")
+             (0, Fs.e)(this, gs, ss, "f")
```

#### 351. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4376` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4376) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4376)

```diff
-             (0, ZN.f)(this, JN, NN, "f")
+             (0, Fs.e)(this, rs, ss, "f")
```

#### 352. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4382` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4382) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4382)

```diff
-             (0, ZN.f)(this, iN, NN, "f")
+             (0, Fs.e)(this, Ds, ss, "f")
```

#### 353. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4388` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4388) · [Before (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4388)

```diff
-             (0, ZN.f)(this, wN, NN, "f")
+             (0, Fs.e)(this, ys, ss, "f")
```

#### 354. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4394` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4394) · [Before (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4394)

```diff
-             (0, ZN.f)(this, oN, NN, "f")
+             (0, Fs.e)(this, Bs, ss, "f")
```

#### 355. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4400` → after: `L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4400) · [Before (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4400)

```diff
-             (0, ZN.f)(this, yN, NN, "f")
+             (0, Fs.e)(this, Hs, ss, "f")
```

#### 356. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4406` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4406) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4406)

```diff
-             (0, ZN.f)(this, CN, NN, "f")
+             (0, Fs.e)(this, Ts, ss, "f")
```

#### 357. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4412` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4412) · [Before (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4412)

```diff
-             (0, ZN.f)(this, MN, NN, "f")
+             (0, Fs.e)(this, hs, ss, "f")
```

#### 358. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4418` → after: `L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4418) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4418)

```diff
-             (0, ZN.f)(this, vN, NN, "f")
+             (0, Fs.e)(this, Rs, ss, "f")
```

#### 359. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4424` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4424) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4424)

```diff
-             (0, ZN.f)(this, kN, NN, "f")
+             (0, Fs.e)(this, Ls, ss, "f")
```

#### 360. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4430)

```diff
-             (0, ZN.f)(this, UN, NN, "f")
+             (0, Fs.e)(this, ps, ss, "f")
```

#### 361. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4436` → after: `L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4436) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4436)

```diff
-             (0, ZN.f)(this, QN, NN, "f")
+             (0, Fs.e)(this, vs, ss, "f")
```

#### 362. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4442` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4442) · [Before (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4442)

```diff
-             (0, ZN.f)(this, lN, NN, "f")
+             (0, Fs.e)(this, Ys, ss, "f")
```

#### 363. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4448` → after: `L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4448) · [Before (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4448)

```diff
-             (0, ZN.f)(this, PN, NN, "f")
+             (0, Fs.e)(this, Ns, ss, "f")
```

#### 364. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4454` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4454) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4454)

```diff
-             (0, ZN.f)(this, mN, NN, "f")
+             (0, Fs.e)(this, As, ss, "f")
```

#### 365. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4460` → after: `L4460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4460) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4460)

```diff
-             (0, ZN.f)(this, AN, NN, "f")
+             (0, Fs.e)(this, ww, ss, "f")
```

#### 366. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4466` → after: `L4466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4466) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4466)

```diff
-             (0, ZN.f)(this, Nn, NN, "f")
+             (0, Fs.e)(this, Gw, ss, "f")
```

#### 367. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4472` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4472) · [Before (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4472)

```diff
-             (0, ZN.f)(this, nn, NN, "f")
+             (0, Fs.e)(this, uw, ss, "f")
```

#### 368. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4478` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4478) · [Before (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4478)

```diff
-             (0, ZN.f)(this, en, NN, "f")
+             (0, Fs.e)(this, nw, ss, "f")
```

#### 369. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4484` → after: `L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4484) · [Before (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4484)

```diff
-             (0, ZN.f)(this, tn, NN, "f")
+             (0, Fs.e)(this, Ew, ss, "f")
```

#### 370. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4490` → after: `L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4490) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4490)

```diff
-             (0, ZN.f)(this, On, NN, "f")
+             (0, Fs.e)(this, Jw, ss, "f")
```

#### 371. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4496` → after: `L4496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4496) · [Before (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4496)

```diff
-             (0, ZN.f)(this, Vn, NN, "f")
+             (0, Fs.e)(this, Kw, ss, "f")
```

#### 372. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4502` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4502) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4502)

```diff
-             (0, ZN.f)(this, un, NN, "f")
+             (0, Fs.e)(this, jw, ss, "f")
```

#### 373. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4508` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4508) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4508)

```diff
-             (0, ZN.f)(this, Kn, NN, "f")
+             (0, Fs.e)(this, bw, ss, "f")
```

#### 374. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4514` → after: `L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4514) · [Before (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4514)

```diff
-             (0, ZN.f)(this, Hn, NN, "f")
+             (0, Fs.e)(this, ow, ss, "f")
```

#### 375. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4520` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4520) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4520)

```diff
-             (0, ZN.f)(this, Fn, NN, "f")
+             (0, Fs.e)(this, Zw, ss, "f")
```

#### 376. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4526` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4526) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4526)

```diff
-             (0, ZN.f)(this, Bn, NN, "f")
+             (0, Fs.e)(this, kw, ss, "f")
```

#### 377. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4532` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4532) · [Before (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4532)

```diff
-             (0, ZN.f)(this, jn, NN, "f")
+             (0, Fs.e)(this, Qw, ss, "f")
```

#### 378. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4538` → after: `L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4538) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4538)

```diff
-             (0, ZN.f)(this, Tn, NN, "f")
+             (0, Fs.e)(this, Mw, ss, "f")
```

#### 379. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4544` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4544) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4544)

```diff
-             (0, ZN.f)(this, hn, NN, "f")
+             (0, Fs.e)(this, lw, ss, "f")
```

#### 380. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4550` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4550) · [Before (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4550)

```diff
-             (0, ZN.f)(this, Rn, NN, "f")
+             (0, Fs.e)(this, Cw, ss, "f")
```

#### 381. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4556` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4556) · [Before (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4556)

```diff
-             (0, ZN.f)(this, Xn, NN, "f")
+             (0, Fs.e)(this, mw, ss, "f")
```

#### 382. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4562)

```diff
-             (0, ZN.f)(this, Yn, NN, "f")
+             (0, Fs.e)(this, gw, ss, "f")
```

#### 383. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4568` → after: `L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4568) · [Before (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4568)

```diff
-             (0, ZN.f)(this, gn, NN, "f")
+             (0, Fs.e)(this, rw, ss, "f")
```

#### 384. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4574` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4574) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4574)

```diff
-             (0, ZN.f)(this, Jn, NN, "f")
+             (0, Fs.e)(this, Dw, ss, "f")
```

#### 385. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4580` → after: `L4580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4580) · [Before (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4580)

```diff
-             (0, ZN.f)(this, bn, NN, "f")
+             (0, Fs.e)(this, zw, ss, "f")
```

#### 386. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4586` → after: `L4586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4586) · [Before (L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4586)

```diff
-             (0, ZN.f)(this, Gn, NN, "f")
+             (0, Fs.e)(this, Ow, ss, "f")
```

#### 387. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4592` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4592) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4592)

```diff
-             (0, ZN.f)(this, sn, NN, "f")
+             (0, Fs.e)(this, Iw, ss, "f")
```

#### 388. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4598` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4598) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4598)

```diff
-             (0, ZN.f)(this, cn, NN, "f")
+             (0, Fs.e)(this, ew, ss, "f")
```

#### 389. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4604` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4604) · [Before (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4604)

```diff
-             this.geometryTangent = new IN.p(Math.cos(NN), Math.sin(NN))
+             this.geometryTangent = new Ws.m(Math.cos(ss), Math.sin(ss))
```

#### 390. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4610` → after: `L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4610) · [Before (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4610)

```diff
-             (0, ZN.f)(this, yn, NN, "f")
+             (0, Fs.e)(this, Bw, ss, "f")
```

#### 391. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4616` → after: `L4616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4616) · [Before (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4616)

```diff
-             (0, ZN.f)(this, Cn, NN, "f")
+             (0, Fs.e)(this, Hw, ss, "f")
```

#### 392. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4622` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4622) · [Before (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4622)

```diff
-             (0, ZN.f)(this, Mn, NN, "f")
+             (0, Fs.e)(this, Tw, ss, "f")
```

#### 393. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4628` → after: `L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4628) · [Before (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4628)

```diff
-             this.geometryCoatTangent = new IN.p(Math.cos(NN), Math.sin(NN))
+             this.geometryCoatTangent = new Ws.m(Math.cos(ss), Math.sin(ss))
```

#### 394. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4634` → after: `L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4634) · [Before (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4634)

```diff
-             (0, ZN.f)(this, Dn, NN, "f")
+             (0, Fs.e)(this, hw, ss, "f")
```

#### 395. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4640` → after: `L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4640) · [Before (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4640)

```diff
-             (0, ZN.f)(this, pn, NN, "f")
+             (0, Fs.e)(this, Sw, ss, "f")
```

#### 396. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4646` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4646) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4646)

```diff
-             (0, ZN.f)(this, vn, NN, "f")
+             (0, Fs.e)(this, tw, ss, "f")
```

#### 397. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4652` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4652) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4652)

```diff
-             (0, ZN.f)(this, In, NN, "f")
+             (0, Fs.e)(this, Rw, ss, "f")
```

#### 398. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4658` → after: `L4658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4658) · [Before (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4658)

```diff
-             (0, ZN.f)(this, Sn, NN, "f")
+             (0, Fs.e)(this, Ww, ss, "f")
```

#### 399. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4664` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4664) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4664)

```diff
-             (0, ZN.f)(this, kn, NN, "f")
+             (0, Fs.e)(this, Vw, ss, "f")
```

#### 400. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4670` → after: `L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4670) · [Before (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4670)

```diff
-             (0, ZN.f)(this, Un, NN, "f")
+             (0, Fs.e)(this, Lw, ss, "f")
```

#### 401. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4676` → after: `L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4676) · [Before (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4676)

```diff
-             (0, ZN.f)(this, xn, NN, "f")
+             (0, Fs.e)(this, vw, ss, "f")
```

#### 402. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4682` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4682) · [Before (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4682)

```diff
-             (0, ZN.f)(this, Pn, NN, "f")
+             (0, Fs.e)(this, aw, ss, "f")
```

#### 403. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4688` → after: `L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4688) · [Before (L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4688)

```diff
-             (0, ZN.f)(this, zn, NN, "f")
+             (0, Fs.e)(this, Aw, ss, "f")
```

#### 404. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4694` → after: `L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4694) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4694)

```diff
-             (0, ZN.f)(this, qn, NN, "f")
+             (0, Fs.e)(this, dw, ss, "f")
```

#### 405. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4700` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4700) · [Before (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4700)

```diff
-             (0, ZN.f)(this, ne, NN, "f")
+             (0, Fs.e)(this, wG, ss, "f")
```

#### 406. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4706` → after: `L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4706) · [Before (L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4706)

```diff
-             (0, ZN.f)(this, ee, NN, "f")
+             (0, Fs.e)(this, GG, ss, "f")
```

#### 407. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4712)

```diff
-             (0, ZN.f)(this, te, NN, "f")
+             (0, Fs.e)(this, uG, ss, "f")
```

#### 408. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4718` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4718) · [Before (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4718)

```diff
-             (0, ZN.f)(this, Oe, NN, "f")
+             (0, Fs.e)(this, nG, ss, "f")
```

#### 409. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4724` → after: `L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4724) · [Before (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4724)

```diff
-             this._sssQuality !== NN && (this._sssQuality = NN, this.FVN(1))
+             this._sssQuality !== ss && (this._sssQuality = ss, this.hcs(1))
```

#### 410. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4742` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4742) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4742)

```diff
-             (0, ZN.f)(this, Ve, NN, "f")
+             (0, Fs.e)(this, cG, ss, "f")
```

#### 411. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4748` → after: `L4748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4748) · [Before (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4748)

```diff
-             (0, ZN.f)(this, ue, NN, "f")
+             (0, Fs.e)(this, EG, ss, "f")
```

#### 412. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4754` → after: `L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4754) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4754)

```diff
-             (0, ZN.f)(this, Ke, NN, "f")
+             (0, Fs.e)(this, JG, ss, "f")
```

#### 413. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4760` → after: `L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4760) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4760)

```diff
-             (0, ZN.f)(this, He, NN, "f")
+             (0, Fs.e)(this, KG, ss, "f")
```

#### 414. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4766` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4766) · [Before (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4766)

```diff
-             (0, ZN.f)(this, Fe, NN, "f")
+             (0, Fs.e)(this, jG, ss, "f")
```

#### 415. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4772` → after: `L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4772) · [Before (L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4772)

```diff
-             (0, ZN.f)(this, fe, NN, "f")
+             (0, Fs.e)(this, bG, ss, "f")
```

#### 416. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4778` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4778) · [Before (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4778)

```diff
-             (0, ZN.f)(this, re, NN, "f")
+             (0, Fs.e)(this, oG, ss, "f")
```

#### 417. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4787` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4787) · [Before (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4787)

```diff
-             return this._lightFalloff === VN.c.LIGHTFALLOFF_PHYSICAL
+             return this._lightFalloff === cs.b.LIGHTFALLOFF_PHYSICAL
```

#### 418. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4790` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4790) · [Before (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4790)

```diff
-             NN !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = NN ? VN.c.LIGHTFALLOFF_PHYSICAL : VN.c.LIGHTFALLOFF_STANDARD)
+             ss !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? cs.b.LIGHTFALLOFF_PHYSICAL : cs.b.LIGHTFALLOFF_STANDARD)
```

#### 419. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4793` → after: `L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4793) · [Before (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4793)

```diff
-             return this._lightFalloff === VN.c.LIGHTFALLOFF_GLTF
+             return this._lightFalloff === cs.b.LIGHTFALLOFF_GLTF
```

#### 420. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4796` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4796) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4796)

```diff
-             NN !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = NN ? VN.c.LIGHTFALLOFF_GLTF : VN.c.LIGHTFALLOFF_STANDARD)
+             ss !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ss ? cs.b.LIGHTFALLOFF_GLTF : cs.b.LIGHTFALLOFF_STANDARD)
```

#### 421. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4802` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4802) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4802)

```diff
-             (0, ZN.f)(this, de, NN, "f")
+             (0, Fs.e)(this, ZG, ss, "f")
```

#### 422. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4808` → after: `L4808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4808) · [Before (L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4808)

```diff
-             (0, ZN.f)(this, Le, NN, "f")
+             (0, Fs.e)(this, UG, ss, "f")
```

#### 423. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4814` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4814) · [Before (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4814)

```diff
-             (0, ZN.f)(this, Be, NN, "f")
+             (0, Fs.e)(this, PG, ss, "f")
```

#### 424. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4820` → after: `L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4820) · [Before (L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4820)

```diff
-             (0, ZN.f)(this, je, NN, "f")
+             (0, Fs.e)(this, xG, ss, "f")
```

#### 425. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4826` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4826) · [Before (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4826)

```diff
-             (0, ZN.f)(this, Te, NN, "f")
+             (0, Fs.e)(this, qG, ss, "f")
```

#### 426. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4832` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4832) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4832)

```diff
-             (0, ZN.f)(this, he, NN, "f")
+             (0, Fs.e)(this, kG, ss, "f")
```

#### 427. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4838)

```diff
-             (0, ZN.f)(this, Re, NN, "f")
+             (0, Fs.e)(this, QG, ss, "f")
```

#### 428. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4844` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4844) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4844)

```diff
-             (0, ZN.f)(this, Xe, NN, "f")
+             (0, Fs.e)(this, MG, ss, "f")
```

#### 429. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4850` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4850) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4850)

```diff
-             (0, ZN.f)(this, Ye, NN, "f")
+             (0, Fs.e)(this, lG, ss, "f")
```

#### 430. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4856` → after: `L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4856) · [Before (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4856)

```diff
-             (0, ZN.f)(this, ge, NN, "f")
+             (0, Fs.e)(this, CG, ss, "f")
```

#### 431. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4862` → after: `L4862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4862) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4862)

```diff
-             (0, ZN.f)(this, Je, NN, "f")
+             (0, Fs.e)(this, mG, ss, "f")
```

#### 432. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4868` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4868) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4868)

```diff
-             (0, ZN.f)(this, ie, NN, "f")
+             (0, Fs.e)(this, gG, ss, "f")
```

#### 433. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4874` → after: `L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4874) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4874)

```diff
-             (0, ZN.f)(this, we, NN, "f")
+             (0, Fs.e)(this, rG, ss, "f")
```

#### 434. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4880` → after: `L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4880) · [Before (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4880)

```diff
-             (0, ZN.f)(this, Ze, NN, "f")
+             (0, Fs.e)(this, DG, ss, "f")
```

#### 435. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4886` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4886) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4886)

```diff
-             (0, ZN.f)(this, be, NN, "f")
+             (0, Fs.e)(this, yG, ss, "f")
```

#### 436. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4892` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4892) · [Before (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4892)

```diff
-             (0, ZN.f)(this, Ge, NN, "f")
+             (0, Fs.e)(this, FG, ss, "f")
```

#### 437. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4898` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4898) · [Before (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4898)

```diff
-             (0, ZN.f)(this, se, NN, "f")
+             (0, Fs.e)(this, zG, ss, "f")
```

#### 438. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4904` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4904) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4904)

```diff
-             (0, ZN.f)(this, ce, NN, "f")
+             (0, Fs.e)(this, OG, ss, "f")
```

#### 439. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4910` → after: `L4910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4910) · [Before (L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4910)

```diff
-             (0, ZN.f)(this, oe, NN, "f")
+             (0, Fs.e)(this, IG, ss, "f")
```

#### 440. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4922` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4922) · [Before (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4922)

```diff
-             this._refractionHighQualityBlur !== NN && (this._refractionHighQualityBlur = NN, this.FVN(1))
+             this._refractionHighQualityBlur !== ss && (this._refractionHighQualityBlur = ss, this.hcs(1))
```

#### 441. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4928)

```diff
-             this._realTimeFiltering = NN, this.FVN(1)
+             this._realTimeFiltering = ss, this.hcs(1)
```

#### 442. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4934` → after: `L4934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4934) · [Before (L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4934)

```diff
-             this._realTimeFilteringQuality = NN, this.FVN(1)
+             this._realTimeFilteringQuality = ss, this.hcs(1)
```

#### 443. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4940` → after: `L4940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4940) · [Before (L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4940)

```diff
-             this._fuzzSampleNumber = NN, this.FVN(1)
+             this._fuzzSampleNumber = ss, this.hcs(1)
```

#### 444. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4949` → after: `L4949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4949) · [Before (L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4949)

```diff
-             (0, ZN.f)(this, ye, NN, "f")
+             (0, Fs.e)(this, eG, ss, "f")
```

#### 445. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4952-L4954` → after: `L4952-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4952-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4952-L4954) · [Before (L4952-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4952-L4954)

```diff
-             super(eN, bN, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || NN.ForceGLSL), nN.set(this, ((0, ZN.m)(this, pO), (0, ZN.m)(this, vO, void 0))), this._baseWeight = ((0, ZN.m)(this, IO), new mn("base_weight", 1, "vBaseWeight", 1)), tN.set(this, … [truncated]
-               NN._noiseTextures[this.UW().uniqueId]?.dispose(), delete NN._noiseTextures[this.UW().uniqueId]
-             }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), WN.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture),  … [truncated]
+             super(Gs, zs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), ws.set(this, ((0, Fs.g)(this, Sn), (0, Fs.g)(this, tn, void 0))), this._baseWeight = ((0, Fs.g)(this, Rn), new Nw("base_weight", 1, "vBaseWeight", 1)), us.set(this, … [truncated]
+               ss._noiseTextures[this.RY().uniqueId]?.dispose(), delete ss._noiseTextures[this.RY().uniqueId]
+             }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), ds.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture),  … [truncated]
```

#### 446. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4962` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4962) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4962)

```diff
-               eN ? eN.numComponents !== nN.targetUniformComponentNum ? GN.c.Error(`Uniform ${nN.targetUniformName} already exists of size ${eN.numComponents}, but trying to set it to ${nN.targetUniformComponentNum}.`) : eN.requiredDefine !== nN.requiredDefine && (eN.requiredDefin … [truncated]
+               Gs ? Gs.numComponents !== ws.targetUniformComponentNum ? Os.c.Error(`Uniform ${ws.targetUniformName} already exists of size ${Gs.numComponents}, but trying to set it to ${ws.targetUniformComponentNum}.`) : Gs.requiredDefine !== ws.requiredDefine && (Gs.requiredDefin … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4984` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4984) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4984)

```diff
-             return !!(WN.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(WN.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextur … [truncated]
+             return !!(ds.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(ds.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextur … [truncated]
```

#### 448. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4999` → after: `L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L4999) · [Before (L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L4999)

```diff
-             return this._hasAlphaChannel() && this._transparencyMode !== VN.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
+             return this._hasAlphaChannel() && this._transparencyMode !== cs.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
```

#### 449. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5013` → after: `L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5013) · [Before (L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5013)

```diff
-             const ON = wn.b.Clone((() => new NN(nN, this.UW())), this, {
+             const ns = yw.b.Clone((() => new ss(ws, this.RY())), this, {
```

#### 450. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5024)

```diff
-             return nN.stencil && ON.stencil.parse(nN.stencil, eN, tN), VN.c._ParsePlugins(nN, ON, eN, tN), ON
+             return ws.stencil && ns.stencil.parse(ws.stencil, Gs, us), cs.b._ParsePlugins(ws, ns, Gs, us), ns
```

#### 451. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5055-L5056` → after: `L5055-L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5055-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5055-L5056) · [Before (L5055-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5055-L5056)

```diff
-             const uN = this.UW(),
-               KN = uN.zB();
+             const Es = this.RY(),
+               Ks = Es.NP();
```

#### 452. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5063` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5063) · [Before (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5063)

```diff
-               if (nN && WN.d.ReflectionTextureEnabled) {
+               if (ws && ds.e.ReflectionTextureEnabled) {
```

#### 453. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5069-L5071` → after: `L5069-L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5069-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5069-L5071) · [Before (L5069-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5069-L5071)

```diff
-               if (this._environmentBRDFTexture && WN.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
-               if (this._environmentFuzzBRDFTexture && WN.d.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
-               if (this._backgroundRefractionTexture && WN.d.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
+               if (this._environmentBRDFTexture && ds.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
+               if (this._environmentFuzzBRDFTexture && ds.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
+               if (this._backgroundRefractionTexture && ds.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
```

#### 454. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5083)

```diff
-             if (KN.getCaps().standardDerivatives || nN.isVerticesDataPresent(SN.i.NormalKind) || (nN.createNormals(!0), GN.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + nN.name)), !(0, qN.c)(uN, nN, this._maxSimultaneousLights, this._disableLighting)) retur … [truncated]
+             if (Ks.getCaps().standardDerivatives || ws.isVerticesDataPresent(Vs.h.NormalKind) || (ws.createNormals(!0), Os.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + ws.name)), !(0, sw.c)(Es, ws, this._maxSimultaneousLights, this._disableLighting)) retur … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5096)

```diff
-             NN.addUniform("vTangentSpaceParams", 2), NN.addUniform("vLightingIntensity", 4), NN.addUniform("pointSize", 1), NN.addUniform("vDebugMode", 2), NN.addUniform("renderTargetSize", 2), NN.addUniform("cameraInfo", 4), NN.addUniform("vTextureRepetitionHexTilingParams", 4), … [truncated]
+             ss.addUniform("vTangentSpaceParams", 2), ss.addUniform("vLightingIntensity", 4), ss.addUniform("pointSize", 1), ss.addUniform("vDebugMode", 2), ss.addUniform("renderTargetSize", 2), ss.addUniform("cameraInfo", 4), ss.addUniform("vTextureRepetitionHexTilingParams", 4), … [truncated]
```

#### 456. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5105-L5106` → after: `L5105-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5105-L5106) · [Before (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5105-L5106)

```diff
-               tN.getRenderingMesh().getWorldMatrix().decompose(IN.m.AB[0]);
-               const nN = Math.max(Math.abs(IN.m.AB[0].x), Math.abs(IN.m.AB[0].y), Math.abs(IN.m.AB[0].z));
+               us.getRenderingMesh().getWorldMatrix().decompose(Ws.l.AP[0]);
+               const ws = Math.max(Math.abs(Ws.l.AP[0].x), Math.abs(Ws.l.AP[0].y), Math.abs(Ws.l.AP[0].z));
```

#### 457. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5111` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5111) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5111)

```diff
-             const ON = this.UW(),
+             const ns = this.RY(),
```

#### 458. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5117-L5118` → after: `L5117-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5117-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5117-L5118) · [Before (L5117-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5117-L5118)

```diff
-             const KN = ON.zB();
-             this._uniformBuffer.bindToEffect(uN, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ON, eN, nN, this.isFrozen), Ln.c.Bind(KN.currentRenderPassId, this._activeEffect, eN, nN, this);
+             const Ks = ns.NP();
+             this._uniformBuffer.bindToEffect(Es, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ns, Gs, ws, this.isFrozen), qw.b.Bind(Ks.currentRenderPassId, this._activeEffect, Gs, ws, this);
```

#### 459. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5125` → after: `L5125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5125) · [Before (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5125)

```diff
-             (0, qN.f)(eN, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, rn.c)(this._activeEffect, this._vertexPullingMetadata);
+             (0, sw.g)(Gs, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, Pw.c)(this._activeEffect, this._vertexPullingMetadata);
```

#### 460. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5134-L5135` → after: `L5134-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5134-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5134-L5135) · [Before (L5134-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5134-L5135)

```diff
-                     nN.value && (dN.updateFloat2(nN.samplerInfoName, nN.value.coordinatesIndex, nN.value.level), (0, qN.E)(nN.value, dN, nN.samplerPrefix))
-                   }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (ON._mirroredCameraPosition ? dN.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : dN.updateFloat2("vTangentSpaceParams", this._invertNormalM … [truncated]
+                     ws.value && (Ps.updateFloat2(ws.samplerInfoName, ws.value.coordinatesIndex, ws.value.level), (0, sw.s)(ws.value, Ps, ws.samplerPrefix))
+                   }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (ns._mirroredCameraPosition ? Ps.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : Ps.updateFloat2("vTangentSpaceParams", this._invertNormalM … [truncated]
```

#### 461. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5141)

```diff
-                   (void 0 === eN.requiredDefine || VN[eN.requiredDefine]) && (4 === eN.numComponents ? (eN.populateVectorFromLinkedProperties(IN.m.Vector4[0]), dN.updateVector4(eN.name, IN.m.Vector4[0])) : 3 === eN.numComponents ? (eN.populateVectorFromLinkedProperties(IN.m.AB[0] … [truncated]
+                   (void 0 === Gs.requiredDefine || cs[Gs.requiredDefine]) && (4 === Gs.numComponents ? (Gs.populateVectorFromLinkedProperties(Ws.l.Vector4[0]), Ps.updateVector4(Gs.name, Ws.l.Vector4[0])) : 3 === Gs.numComponents ? (Gs.populateVectorFromLinkedProperties(Ws.l.AP[0] … [truncated]
```

#### 462. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5150` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5150) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5150)

```diff
-                 if ((0, qN.p)(ON, VN, dN, nN, this.realTimeFiltering), VN.ENVIRONMENTBRDF && dN.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), VN.FUZZENVIRONMENTBRDF && dN.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), VN.REFRACTE … [truncated]
+                 if ((0, sw.l)(ns, cs, Ps, ws, this.realTimeFiltering), cs.ENVIRONMENTBRDF && Ps.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), cs.FUZZENVIRONMENTBRDF && Ps.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), cs.REFRACTE … [truncated]
```

#### 463. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5156` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5156) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5156)

```diff
-               this.UW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(eN) && this.UW().depthPeelingRenderer.bind(uN), this._eventInfo.subMesh = tN, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, fn.d)(this._activeEffect, this, ON), this.bindEyePo … [truncated]
+               this.RY().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Gs) && this.RY().depthPeelingRenderer.bind(Es), this._eventInfo.subMesh = us, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, Uw.h)(this._activeEffect, this, ns), this.bindEyePo … [truncated]
```

#### 464. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5158` → after: `L5158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5158) · [Before (L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5158)

```diff
-             this.bindPropertiesForSubMesh(this._uniformBuffer, ON, ON.zB(), tN), !fN && this.isFrozen && !rN || !ON.lightsEnabled || this._disableLighting || (0, qN.t)(ON, eN, this._activeEffect, VN, this._maxSimultaneousLights), !fN && this.isFrozen || (this.bindView(uN), (0, qN … [truncated]
+             this.bindPropertiesForSubMesh(this._uniformBuffer, ns, ns.NP(), us), !Zs && this.isFrozen && !Us || !ns.lightsEnabled || this._disableLighting || (0, sw.n)(ns, Gs, this._activeEffect, cs, this._maxSimultaneousLights), !Zs && this.isFrozen || (this.bindView(Es), (0, sw … [truncated]
```

#### 465. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5188` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5188) · [Before (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5188)

```diff
-               this._environmentBRDFTexture && this.UW().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.UW().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this. … [truncated]
+               this._environmentBRDFTexture && this.RY().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.RY().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this. … [truncated]
```

#### 466. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5198` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5198) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5198)

```diff
-             return this._radianceTexture ? this._radianceTexture : this.UW().environmentTexture
+             return this._radianceTexture ? this._radianceTexture : this.RY().environmentTexture
```

#### 467. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5207` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5207) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5207)

```diff
-             const HN = this.UW().zB(),
+             const bs = this.RY().NP(),
```

#### 468. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5210-L5214` → after: `L5210-L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5210-L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5210-L5214) · [Before (L5210-L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5210-L5214)

```diff
-             tN.USESPHERICALINVERTEX && FN.addFallback(fN++, "USESPHERICALINVERTEX"), tN.FOG && FN.addFallback(fN, "FOG"), tN.SPECULARAA && FN.addFallback(fN, "SPECULARAA"), tN.POINTSIZE && FN.addFallback(fN, "POINTSIZE"), tN.LOGARITHMICDEPTH && FN.addFallback(fN, "LOGARITHMICDEPT … [truncated]
-             const rN = [SN.i.PositionKind];
-             tN.NORMAL && rN.push(SN.i.NormalKind), tN.TANGENT && rN.push(SN.i.TangentKind);
-             for (let NN = 1; NN <= 6; ++NN) tN["UV" + NN] && rN.push(`uv${1===NN?"":NN}`);
-             tN.VERTEXCOLOR && rN.push(SN.i.ColorKind), (0, qN.L)(rN, nN, tN, FN), (0, qN.O)(rN, tN), (0, qN.P)(rN, nN, tN), (0, qN.H)(rN, nN, tN);
+             us.USESPHERICALINVERTEX && os.addFallback(Zs++, "USESPHERICALINVERTEX"), us.FOG && os.addFallback(Zs, "FOG"), us.SPECULARAA && os.addFallback(Zs, "SPECULARAA"), us.POINTSIZE && os.addFallback(Zs, "POINTSIZE"), us.LOGARITHMICDEPTH && os.addFallback(Zs, "LOGARITHMICDEPT … [truncated]
+             const Us = [Vs.h.PositionKind];
+             us.NORMAL && Us.push(Vs.h.NormalKind), us.TANGENT && Us.push(Vs.h.TangentKind);
+             for (let ss = 1; ss <= 6; ++ss) us["UV" + ss] && Us.push(`uv${1===ss?"":ss}`);
+             us.VERTEXCOLOR && Us.push(Vs.h.ColorKind), (0, sw.z)(Us, ws, us, os), (0, sw.D)(Us, us), (0, sw.F)(Us, ws, us), (0, sw.y)(Us, ws, us);
```

#### 469. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5223) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5223)

```diff
-             }(0, qN.sb)(LN, BN, !0);
+             }(0, sw.cb)(xs, qs, !0);
```

#### 470. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5229)

```diff
-             if (this._eventInfo.fallbacks = FN, this._eventInfo.fallbackRank = fN, this._eventInfo.defines = tN, this._eventInfo.uniforms = LN, this._eventInfo.attributes = rN, this._eventInfo.samplers = BN, this._eventInfo.uniformBuffersNames = jN, this._eventInfo.customCode = v … [truncated]
+             if (this._eventInfo.fallbacks = os, this._eventInfo.fallbackRank = Zs, this._eventInfo.defines = us, this._eventInfo.uniforms = xs, this._eventInfo.attributes = Us, this._eventInfo.samplers = qs, this._eventInfo.uniformBuffersNames = ks, this._eventInfo.customCode = v … [truncated]
```

#### 471. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5231-L5232` → after: `L5231-L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5231-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5231-L5232) · [Before (L5231-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5231-L5232)

```diff
-               NN && (this._vertexPullingMetadata = (0, rn.f)(NN), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((NN, nN) => {
-                 LN.push(`vp_${nN}_info`)
+               ss && (this._vertexPullingMetadata = (0, Pw.g)(ss), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ws) => {
+                 xs.push(`vp_${ws}_info`)
```

#### 472. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5235` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5235) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5235)

```diff
-             EN.b && (EN.b.PrepareUniforms(LN, tN), EN.b.PrepareSamplers(BN, tN)), (0, qN.tb)({
+             Xs.c && (Xs.c.PrepareUniforms(xs, us), Xs.c.PrepareSamplers(qs, us)), (0, sw.fb)({
```

#### 473. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5268-L5272` → after: `L5268-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5268-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5268-L5272) · [Before (L5268-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5268-L5272)

```diff
-               HN = this.UW(),
-               FN = HN.zB();
-             (0, qN.cb)(HN, nN, tN, !0, this._maxSimultaneousLights, this._disableLighting), tN._needNormals = !0, (0, qN.kb)(HN, tN);
-             const fN = this.needAlphaBlendingForMesh(nN) && this.UW().useOrderIndependentTransparency;
-             if ((0, qN.ob)(HN, tN, this.canRenderToMRT && !fN), (0, qN.lb)(HN, tN, fN), Ln.c.PrepareDefines(FN.currentRenderPassId, nN, tN), tN._areTexturesDirty) {
+               bs = this.RY(),
+               os = bs.NP();
+             (0, sw.M)(bs, ws, us, !0, this._maxSimultaneousLights, this._disableLighting), us._needNormals = !0, (0, sw.V)(bs, us);
+             const Zs = this.needAlphaBlendingForMesh(ws) && this.RY().useOrderIndependentTransparency;
+             if ((0, sw._)(bs, us, this.canRenderToMRT && !Zs), (0, sw.Y)(bs, us, Zs), qw.b.PrepareDefines(os.currentRenderPassId, ws, us), us._areTexturesDirty) {
```

#### 474. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5278) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5278)

```diff
-                   NN.value ? ((0, qN.gb)(NN.value, tN, NN.textureDefine), tN[NN.textureDefine + "_GAMMA"] = NN.value.gammaSpace) : tN[NN.textureDefine] = !1
+                   ss.value ? ((0, sw.Q)(ss.value, us, ss.textureDefine), us[ss.textureDefine + "_GAMMA"] = ss.value.gammaSpace) : us[ss.textureDefine] = !1
```

#### 475. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5282-L5283` → after: `L5282-L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5282-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5282-L5283) · [Before (L5282-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5282-L5283)

```diff
-                 if ((0, qN.$)(HN, NN, tN, this.realTimeFiltering, this.realTimeFilteringQuality, !nN), this._baseMetalnessTexture && (tN.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), tN.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, tN.SPE … [truncated]
-                   tN.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && WN.d.RefractionTextureEnabled, tN.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, tN.REFRACTED_LIGHTS = !0;
+                 if ((0, sw.K)(bs, ss, us, this.realTimeFiltering, this.realTimeFilteringQuality, !ws), this._baseMetalnessTexture && (us.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), us.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, us.SPE … [truncated]
+                   us.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && ds.e.RefractionTextureEnabled, us.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, us.REFRACTED_LIGHTS = !0;
```

#### 476. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5285) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5285)

```diff
-                   NN ? (tN.REFRACTED_ENVIRONMENT = WN.d.RefractionTextureEnabled, tN.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.UW().useRightHandedSystem ? !NN.invertZ : NN.invertZ, tN.REFRACTED_ENVIRONMENT_LOCAL_CUBE = NN.isCube && NN.boundingBoxSize) : tN.REFRACTED_ENVIRONMENT = !1
+                   ss ? (us.REFRACTED_ENVIRONMENT = ds.e.RefractionTextureEnabled, us.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.RY().useRightHandedSystem ? !ss.invertZ : ss.invertZ, us.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ss.isCube && ss.boundingBoxSize) : us.REFRACTED_ENVIRONMENT = !1
```

#### 477. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5289-L5290` → after: `L5289-L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5289-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5289-L5290) · [Before (L5289-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5289-L5290)

```diff
-               this._lightFalloff === VN.c.LIGHTFALLOFF_STANDARD ? (tN.USEPHYSICALLIGHTFALLOFF = !1, tN.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === VN.c.LIGHTFALLOFF_GLTF ? (tN.USEPHYSICALLIGHTFALLOFF = !1, tN.USEGLTFLIGHTFALLOFF = !0) : (tN.USEPHYSICALLIGHTFALLOFF = !0, tN … [truncated]
-             }(tN._areTexturesDirty || tN._areMiscDirty) && (tN.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, tN.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, tN.ALPHABLEND = this.needAlphaBlendingForMesh(nN)), tN._areTexturesDirty && … [truncated]
+               this._lightFalloff === cs.b.LIGHTFALLOFF_STANDARD ? (us.USEPHYSICALLIGHTFALLOFF = !1, us.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === cs.b.LIGHTFALLOFF_GLTF ? (us.USEPHYSICALLIGHTFALLOFF = !1, us.USEGLTFLIGHTFALLOFF = !0) : (us.USEPHYSICALLIGHTFALLOFF = !0, us … [truncated]
+             }(us._areTexturesDirty || us._areMiscDirty) && (us.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, us.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, us.ALPHABLEND = this.needAlphaBlendingForMesh(ws)), us._areTexturesDirty && … [truncated]
```

#### 478. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5303) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5303)

```diff
-             tN.FUZZ = this.fuzzWeight > 0 && WN.d.ReflectionTextureEnabled, tN.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, tN.FUZZ ? (nN.isVerticesDataPresent(SN.i.TangentKind) || (tN._needUVs = !0, tN.MAINUV1 = !0), this._environmentFuzzBRDFTexture = DN(this.UW()), tN.F … [truncated]
+             us.FUZZ = this.fuzzWeight > 0 && ds.e.ReflectionTextureEnabled, us.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, us.FUZZ ? (ws.isVerticesDataPresent(Vs.h.TangentKind) || (us._needUVs = !0, us.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Ss(this.RY()), us.F … [truncated]
```

#### 479. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5307)

```diff
-           Ce = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], Me = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], De = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")], ve = [(0, bN.b)("_markAllSubMeshesAsTexturesDirty")],  … [truncated]
+           BG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], HG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], TG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], hG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")], SG = [(0, zs.e)("_markAllSubMeshesAsTexturesDirty")],  … [truncated]
```

#### 480. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5320` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5320) · [Before (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5320)

```diff
-           }, vO, IO), (0, ZN.i)(NN, null, Me, {
+           }, tn, Rn), (0, Fs.f)(ss, null, HG, {
```

#### 481. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5333` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5333) · [Before (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5333)

```diff
-           }, SO, kO), (0, ZN.i)(NN, null, De, {
+           }, Wn, Vn), (0, Fs.f)(ss, null, TG, {
```

#### 482. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5346` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5346) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5346)

```diff
-           }, UO, QO), (0, ZN.i)(NN, null, pe, {
+           }, Ln, pn), (0, Fs.f)(ss, null, hG, {
```

#### 483. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5359` → after: `L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5359) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5359)

```diff
-           }, lO, xO), (0, ZN.i)(NN, null, ve, {
+           }, vn, Yn), (0, Fs.f)(ss, null, SG, {
```

#### 484. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5372) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5372)

```diff
-           }, aO, PO), (0, ZN.i)(NN, null, Ie, {
+           }, an, fn), (0, Fs.f)(ss, null, tG, {
```

#### 485. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5385)

```diff
-           }, EO, mO), (0, ZN.i)(NN, null, Se, {
+           }, Nn, Xn), (0, Fs.f)(ss, null, RG, {
```

#### 486. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5398` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5398) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5398)

```diff
-           }, WO, zO), (0, ZN.i)(NN, null, ke, {
+           }, An, dn), (0, Fs.f)(ss, null, WG, {
```

#### 487. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5411` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5411) · [Before (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5411)

```diff
-           }, qO, AO), (0, ZN.i)(NN, null, Ue, {
+           }, sc, wc), (0, Fs.f)(ss, null, VG, {
```

#### 488. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5424)

```diff
-           }, NV, nV), (0, ZN.i)(NN, null, Qe, {
+           }, Gc, uc), (0, Fs.f)(ss, null, LG, {
```

#### 489. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5437` → after: `L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5437) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5437)

```diff
-           }, eV, tV), (0, ZN.i)(NN, null, le, {
+           }, nc, cc), (0, Fs.f)(ss, null, pG, {
```

#### 490. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5450)

```diff
-           }, OV, VV), (0, ZN.i)(NN, null, xe, {
+           }, Ec, Jc), (0, Fs.f)(ss, null, vG, {
```

#### 491. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5463)

```diff
-           }, uV, KV), (0, ZN.i)(NN, null, ae, {
+           }, Kc, jc), (0, Fs.f)(ss, null, YG, {
```

#### 492. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5476` → after: `L5476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5476) · [Before (L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5476)

```diff
-           }, HV, FV), (0, ZN.i)(NN, null, Pe, {
+           }, bc, oc), (0, Fs.f)(ss, null, aG, {
```

#### 493. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5489) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5489)

```diff
-           }, fV, rV), (0, ZN.i)(NN, null, Ee, {
+           }, Zc, Uc), (0, Fs.f)(ss, null, fG, {
```

#### 494. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5502` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5502) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5502)

```diff
-           }, dV, LV), (0, ZN.i)(NN, null, me, {
+           }, Pc, xc), (0, Fs.f)(ss, null, NG, {
```

#### 495. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5515) · [Before (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5515)

```diff
-           }, BV, jV), (0, ZN.i)(NN, null, We, {
+           }, qc, kc), (0, Fs.f)(ss, null, XG, {
```

#### 496. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5528) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5528)

```diff
-           }, TV, hV), (0, ZN.i)(NN, null, ze, {
+           }, Qc, Mc), (0, Fs.f)(ss, null, AG, {
```

#### 497. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5541)

```diff
-           }, RV, XV), (0, ZN.i)(NN, null, qe, {
+           }, lc, Cc), (0, Fs.f)(ss, null, dG, {
```

#### 498. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5554` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5554) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5554)

```diff
-           }, YV, gV), (0, ZN.i)(NN, null, Ae, {
+           }, mc, gc), (0, Fs.f)(ss, null, iG, {
```

#### 499. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5567)

```diff
-           }, JV, iV), (0, ZN.i)(NN, null, Nt, {
+           }, rc, Dc), (0, Fs.f)(ss, null, su, {
```

#### 500. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5580) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5580)

```diff
-           }, wV, ZV), (0, ZN.i)(NN, null, nt, {
+           }, yc, Fc), (0, Fs.f)(ss, null, wu, {
```

#### 501. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5593` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5593) · [Before (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5593)

```diff
-           }, bV, GV), (0, ZN.i)(NN, null, et, {
+           }, zc, Oc), (0, Fs.f)(ss, null, Gu, {
```

#### 502. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5606` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5606) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5606)

```diff
-           }, sV, cV), (0, ZN.i)(NN, null, tt, {
+           }, Ic, ec), (0, Fs.f)(ss, null, uu, {
```

#### 503. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5619` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5619) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5619)

```diff
-           }, oV, yV), (0, ZN.i)(NN, null, Ot, {
+           }, Bc, Hc), (0, Fs.f)(ss, null, nu, {
```

#### 504. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5632` → after: `L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5632) · [Before (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5632)

```diff
-           }, CV, MV), (0, ZN.i)(NN, null, Vt, {
+           }, Tc, hc), (0, Fs.f)(ss, null, cu, {
```

#### 505. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5645)

```diff
-           }, DV, pV), (0, ZN.i)(NN, null, ut, {
+           }, Sc, tc), (0, Fs.f)(ss, null, Eu, {
```

#### 506. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5658` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5658) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5658)

```diff
-           }, vV, IV), (0, ZN.i)(NN, null, Kt, {
+           }, Rc, Wc), (0, Fs.f)(ss, null, Ju, {
```

#### 507. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5671` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5671) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5671)

```diff
-           }, SV, kV), (0, ZN.i)(NN, null, Ht, {
+           }, Vc, Lc), (0, Fs.f)(ss, null, Ku, {
```

#### 508. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5684` → after: `L5684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5684) · [Before (L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5684)

```diff
-           }, UV, QV), (0, ZN.i)(NN, null, Ft, {
+           }, pc, vc), (0, Fs.f)(ss, null, ju, {
```

#### 509. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5697` → after: `L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5697) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5697)

```diff
-           }, lV, xV), (0, ZN.i)(NN, null, ft, {
+           }, Yc, ac), (0, Fs.f)(ss, null, bu, {
```

#### 510. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5710` → after: `L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5710) · [Before (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5710)

```diff
-           }, aV, PV), (0, ZN.i)(NN, null, rt, {
+           }, fc, Nc), (0, Fs.f)(ss, null, ou, {
```

#### 511. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5723` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5723) · [Before (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5723)

```diff
-           }, EV, mV), (0, ZN.i)(NN, null, dt, {
+           }, Xc, Ac), (0, Fs.f)(ss, null, Zu, {
```

#### 512. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5736` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5736) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5736)

```diff
-           }, WV, zV), (0, ZN.i)(NN, null, Lt, {
+           }, dc, ic), (0, Fs.f)(ss, null, Uu, {
```

#### 513. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5749` → after: `L5749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5749) · [Before (L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5749)

```diff
-           }, qV, AV), (0, ZN.i)(NN, null, Bt, {
+           }, sE, wE), (0, Fs.f)(ss, null, Pu, {
```

#### 514. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5762` → after: `L5762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5762) · [Before (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5762)

```diff
-           }, Nu, nu), (0, ZN.i)(NN, null, jt, {
+           }, GE, uE), (0, Fs.f)(ss, null, xu, {
```

#### 515. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5775) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5775)

```diff
-           }, eu, tu), (0, ZN.i)(NN, null, Tt, {
+           }, nE, cE), (0, Fs.f)(ss, null, qu, {
```

#### 516. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5788` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5788) · [Before (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5788)

```diff
-           }, Ou, Vu), (0, ZN.i)(NN, null, ht, {
+           }, EE, JE), (0, Fs.f)(ss, null, ku, {
```

#### 517. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5801)

```diff
-           }, uu, Ku), (0, ZN.i)(NN, null, Rt, {
+           }, KE, jE), (0, Fs.f)(ss, null, Qu, {
```

#### 518. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5814` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5814) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5814)

```diff
-           }, Hu, Fu), (0, ZN.i)(NN, null, Xt, {
+           }, bE, oE), (0, Fs.f)(ss, null, Mu, {
```

#### 519. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5827` → after: `L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5827) · [Before (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5827)

```diff
-           }, fu, ru), (0, ZN.i)(NN, null, Yt, {
+           }, ZE, UE), (0, Fs.f)(ss, null, lu, {
```

#### 520. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5840` → after: `L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5840) · [Before (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5840)

```diff
-           }, du, Lu), (0, ZN.i)(NN, null, gt, {
+           }, PE, xE), (0, Fs.f)(ss, null, Cu, {
```

#### 521. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5853` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5853) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5853)

```diff
-           }, Bu, ju), (0, ZN.i)(NN, null, Jt, {
+           }, qE, kE), (0, Fs.f)(ss, null, mu, {
```

#### 522. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5866` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5866) · [Before (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5866)

```diff
-           }, Tu, hu), (0, ZN.i)(NN, null, it, {
+           }, QE, ME), (0, Fs.f)(ss, null, gu, {
```

#### 523. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5879` → after: `L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5879) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5879)

```diff
-           }, Ru, Xu), (0, ZN.i)(NN, null, wt, {
+           }, lE, CE), (0, Fs.f)(ss, null, ru, {
```

#### 524. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5892` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5892) · [Before (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5892)

```diff
-           }, Yu, gu), (0, ZN.i)(NN, null, Zt, {
+           }, mE, gE), (0, Fs.f)(ss, null, Du, {
```

#### 525. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5905` → after: `L5905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5905) · [Before (L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5905)

```diff
-           }, Ju, iu), (0, ZN.i)(NN, null, bt, {
+           }, rE, DE), (0, Fs.f)(ss, null, yu, {
```

#### 526. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5918` → after: `L5918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5918) · [Before (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5918)

```diff
-           }, wu, Zu), (0, ZN.i)(NN, null, Gt, {
+           }, yE, FE), (0, Fs.f)(ss, null, Fu, {
```

#### 527. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5931` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5931) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5931)

```diff
-           }, bu, Gu), (0, ZN.i)(NN, null, st, {
+           }, zE, OE), (0, Fs.f)(ss, null, zu, {
```

#### 528. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5944` → after: `L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5944) · [Before (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5944)

```diff
-           }, su, cu), (0, ZN.i)(NN, null, ct, {
+           }, IE, eE), (0, Fs.f)(ss, null, Ou, {
```

#### 529. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5957` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5957) · [Before (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5957)

```diff
-           }, ou, yu), (0, ZN.i)(NN, null, ot, {
+           }, BE, HE), (0, Fs.f)(ss, null, Iu, {
```

#### 530. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5970) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5970)

```diff
-           }, Cu, Mu), (0, ZN.i)(NN, null, yt, {
+           }, TE, hE), (0, Fs.f)(ss, null, eu, {
```

#### 531. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5983` → after: `L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5983) · [Before (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5983)

```diff
-           }, Du, pu), (0, ZN.i)(NN, null, Ct, {
+           }, SE, tE), (0, Fs.f)(ss, null, Bu, {
```

#### 532. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5996` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L5996) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L5996)

```diff
-           }, vu, Iu), (0, ZN.i)(NN, null, Mt, {
+           }, RE, WE), (0, Fs.f)(ss, null, Hu, {
```

#### 533. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6009) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6009)

```diff
-           }, Su, ku), (0, ZN.i)(NN, null, Dt, {
+           }, VE, LE), (0, Fs.f)(ss, null, Tu, {
```

#### 534. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6022` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6022) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6022)

```diff
-           }, Uu, Qu), (0, ZN.i)(NN, null, pt, {
+           }, pE, vE), (0, Fs.f)(ss, null, hu, {
```

#### 535. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6035` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6035) · [Before (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6035)

```diff
-           }, lu, xu), (0, ZN.i)(NN, null, vt, {
+           }, YE, aE), (0, Fs.f)(ss, null, Su, {
```

#### 536. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6048` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6048) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6048)

```diff
-           }, au, Pu), (0, ZN.i)(NN, null, It, {
+           }, fE, NE), (0, Fs.f)(ss, null, tu, {
```

#### 537. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6061` → after: `L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6061) · [Before (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6061)

```diff
-           }, Eu, mu), (0, ZN.i)(NN, null, St, {
+           }, XE, AE), (0, Fs.f)(ss, null, Ru, {
```

#### 538. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6074` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6074) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6074)

```diff
-           }, Wu, zu), (0, ZN.i)(NN, null, kt, {
+           }, dE, iE), (0, Fs.f)(ss, null, Wu, {
```

#### 539. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6087` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6087) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6087)

```diff
-           }, qu, Au), (0, ZN.i)(NN, null, Ut, {
+           }, sJ, wJ), (0, Fs.f)(ss, null, Vu, {
```

#### 540. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6100` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6100) · [Before (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6100)

```diff
-           }, NK, nK), (0, ZN.i)(NN, null, Qt, {
+           }, GJ, uJ), (0, Fs.f)(ss, null, Lu, {
```

#### 541. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6113` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6113) · [Before (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6113)

```diff
-           }, eK, tK), (0, ZN.i)(NN, null, lt, {
+           }, nJ, cJ), (0, Fs.f)(ss, null, pu, {
```

#### 542. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6126` → after: `L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6126) · [Before (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6126)

```diff
-           }, OK, VK), (0, ZN.i)(NN, null, xt, {
+           }, EJ, JJ), (0, Fs.f)(ss, null, vu, {
```

#### 543. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6139` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6139) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6139)

```diff
-           }, uK, KK), (0, ZN.i)(NN, null, Pt, {
+           }, KJ, jJ), (0, Fs.f)(ss, null, Yu, {
```

#### 544. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6152` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6152) · [Before (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6152)

```diff
-           }, HK, FK), (0, ZN.i)(NN, null, Et, {
+           }, bJ, oJ), (0, Fs.f)(ss, null, au, {
```

#### 545. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6165` → after: `L6165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6165) · [Before (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6165)

```diff
-           }, fK, rK), (0, ZN.i)(NN, null, mt, {
+           }, ZJ, UJ), (0, Fs.f)(ss, null, fu, {
```

#### 546. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6178` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6178) · [Before (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6178)

```diff
-           }, dK, LK), (0, ZN.i)(NN, null, Wt, {
+           }, PJ, xJ), (0, Fs.f)(ss, null, Nu, {
```

#### 547. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6191` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6191) · [Before (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6191)

```diff
-           }, BK, jK), (0, ZN.i)(NN, null, zt, {
+           }, qJ, kJ), (0, Fs.f)(ss, null, Xu, {
```

#### 548. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6204` → after: `L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6204) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6204)

```diff
-           }, TK, hK), (0, ZN.i)(NN, null, qt, {
+           }, QJ, MJ), (0, Fs.f)(ss, null, Au, {
```

#### 549. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6217` → after: `L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6217) · [Before (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6217)

```diff
-           }, RK, XK), (0, ZN.i)(NN, null, At, {
+           }, lJ, CJ), (0, Fs.f)(ss, null, du, {
```

#### 550. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6230` → after: `L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6230) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6230)

```diff
-           }, YK, gK), (0, ZN.i)(NN, null, NO, {
+           }, mJ, gJ), (0, Fs.f)(ss, null, iu, {
```

#### 551. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6243` → after: `L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6243) · [Before (L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6243)

```diff
-           }, JK, iK), (0, ZN.i)(NN, null, nO, {
+           }, rJ, DJ), (0, Fs.f)(ss, null, sn, {
```

#### 552. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6256` → after: `L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6256) · [Before (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6256)

```diff
-           }, wK, ZK), (0, ZN.i)(NN, null, eO, {
+           }, yJ, FJ), (0, Fs.f)(ss, null, wn, {
```

#### 553. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6269` → after: `L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6269) · [Before (L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6269)

```diff
-           }, bK, GK), (0, ZN.i)(NN, null, tO, {
+           }, zJ, OJ), (0, Fs.f)(ss, null, Gn, {
```

#### 554. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6282` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6282) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6282)

```diff
-           }, sK, cK), (0, ZN.i)(NN, null, OO, {
+           }, IJ, eJ), (0, Fs.f)(ss, null, un, {
```

#### 555. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6295) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6295)

```diff
-           }, oK, yK), (0, ZN.i)(NN, null, VO, {
+           }, BJ, HJ), (0, Fs.f)(ss, null, nn, {
```

#### 556. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6308)

```diff
-           }, CK, MK), (0, ZN.i)(NN, null, uO, {
+           }, TJ, hJ), (0, Fs.f)(ss, null, cn, {
```

#### 557. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6321` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6321) · [Before (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6321)

```diff
-           }, DK, pK), (0, ZN.i)(NN, null, KO, {
+           }, SJ, tJ), (0, Fs.f)(ss, null, En, {
```

#### 558. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6334` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6334) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6334)

```diff
-           }, vK, IK), (0, ZN.i)(NN, null, HO, {
+           }, RJ, WJ), (0, Fs.f)(ss, null, Jn, {
```

#### 559. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6347` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6347) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6347)

```diff
-           }, SK, kK), (0, ZN.i)(NN, null, FO, {
+           }, VJ, LJ), (0, Fs.f)(ss, null, Kn, {
```

#### 560. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6360` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6360) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6360)

```diff
-           }, UK, QK), (0, ZN.i)(NN, null, fO, {
+           }, pJ, vJ), (0, Fs.f)(ss, null, jn, {
```

#### 561. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6373` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6373) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6373)

```diff
-           }, lK, xK), (0, ZN.i)(NN, null, rO, {
+           }, YJ, aJ), (0, Fs.f)(ss, null, bn, {
```

#### 562. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6383` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6383) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6383)

```diff
-           }, null, pO), (0, ZN.i)(NN, null, dO, {
+           }, null, Sn), (0, Fs.f)(ss, null, Zn, {
```

#### 563. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6393) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6393)

```diff
-           }, null, pO), (0, ZN.i)(NN, null, LO, {
+           }, null, Sn), (0, Fs.f)(ss, null, Un, {
```

#### 564. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6406) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6406)

```diff
-           }, aK, PK), (0, ZN.i)(NN, null, BO, {
+           }, fJ, NJ), (0, Fs.f)(ss, null, Pn, {
```

#### 565. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6419` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6419) · [Before (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6419)

```diff
-           }, EK, mK), (0, ZN.i)(NN, null, jO, {
+           }, XJ, AJ), (0, Fs.f)(ss, null, xn, {
```

#### 566. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6432` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6432) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6432)

```diff
-           }, WK, zK), (0, ZN.i)(NN, null, TO, {
+           }, dJ, iJ), (0, Fs.f)(ss, null, qn, {
```

#### 567. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6445` → after: `L6445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6445) · [Before (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6445)

```diff
-           }, qK, AK), (0, ZN.i)(NN, null, hO, {
+           }, sK, wK), (0, Fs.f)(ss, null, kn, {
```

#### 568. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6458` → after: `L6458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6458) · [Before (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6458)

```diff
-           }, NH, nH), (0, ZN.i)(NN, null, RO, {
+           }, GK, uK), (0, Fs.f)(ss, null, Qn, {
```

#### 569. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6471` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6471) · [Before (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6471)

```diff
-           }, eH, tH), (0, ZN.i)(NN, null, XO, {
+           }, nK, cK), (0, Fs.f)(ss, null, Mn, {
```

#### 570. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6484` → after: `L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6484) · [Before (L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6484)

```diff
-           }, OH, VH), (0, ZN.i)(NN, null, YO, {
+           }, EK, JK), (0, Fs.f)(ss, null, Cn, {
```

#### 571. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6497` → after: `L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6497) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6497)

```diff
-           }, uH, KH), (0, ZN.i)(NN, null, gO, {
+           }, KK, jK), (0, Fs.f)(ss, null, mn, {
```

#### 572. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6510` → after: `L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6510) · [Before (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6510)

```diff
-           }, HH, FH), (0, ZN.i)(NN, null, JO, {
+           }, bK, oK), (0, Fs.f)(ss, null, gn, {
```

#### 573. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6523` → after: `L6523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6523) · [Before (L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6523)

```diff
-           }, fH, rH), (0, ZN.i)(NN, null, iO, {
+           }, ZK, UK), (0, Fs.f)(ss, null, rn, {
```

#### 574. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6536` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6536) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6536)

```diff
-           }, dH, LH), (0, ZN.i)(NN, null, wO, {
+           }, PK, xK), (0, Fs.f)(ss, null, Dn, {
```

#### 575. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6549` → after: `L6549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6549) · [Before (L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6549)

```diff
-           }, BH, jH), (0, ZN.i)(NN, null, ZO, {
+           }, qK, kK), (0, Fs.f)(ss, null, yn, {
```

#### 576. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6562` → after: `L6562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6562) · [Before (L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6562)

```diff
-           }, TH, hH), (0, ZN.i)(NN, null, bO, {
+           }, QK, MK), (0, Fs.f)(ss, null, Fn, {
```

#### 577. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6575` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6575) · [Before (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6575)

```diff
-           }, RH, XH), (0, ZN.i)(NN, null, GO, {
+           }, lK, CK), (0, Fs.f)(ss, null, zn, {
```

#### 578. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6588` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6588) · [Before (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6588)

```diff
-           }, YH, gH), (0, ZN.i)(NN, null, sO, {
+           }, mK, gK), (0, Fs.f)(ss, null, On, {
```

#### 579. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6601` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6601) · [Before (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6601)

```diff
-           }, JH, iH), (0, ZN.i)(NN, null, cO, {
+           }, rK, DK), (0, Fs.f)(ss, null, In, {
```

#### 580. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6614` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6614) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6614)

```diff
-           }, wH, ZH), (0, ZN.i)(NN, null, oO, {
+           }, yK, FK), (0, Fs.f)(ss, null, en, {
```

#### 581. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6627` → after: `L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6627) · [Before (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6627)

```diff
-           }, bH, GH), (0, ZN.i)(NN, null, yO, {
+           }, zK, OK), (0, Fs.f)(ss, null, Bn, {
```

#### 582. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6640` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6640) · [Before (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6640)

```diff
-           }, sH, cH), (0, ZN.i)(NN, null, CO, {
+           }, IK, eK), (0, Fs.f)(ss, null, Hn, {
```

#### 583. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6653` → after: `L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6653) · [Before (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6653)

```diff
-           }, oH, yH), (0, ZN.i)(NN, null, MO, {
+           }, BK, HK), (0, Fs.f)(ss, null, Tn, {
```

#### 584. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6669` → after: `L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6669) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6669)

```diff
-         })(), NN.SSS_QUALITY_LOW = 0, NN.SSS_QUALITY_MEDIUM = 1, NN.SSS_QUALITY_HIGH = 2, NN._noiseTextures = {}, NN.ForceGLSL = !1, NN._ShaderLoader = new dn.c((() => [Promise.all([eN.e(683), eN.e(747)]).then((() => eN(69004))), Promise.all([eN.e(688), eN.e(684), eN.e(746), eN.e … [truncated]
+         })(), ss.SSS_QUALITY_LOW = 0, ss.SSS_QUALITY_MEDIUM = 1, ss.SSS_QUALITY_HIGH = 2, ss._noiseTextures = {}, ss.ForceGLSL = !1, ss._ShaderLoader = new xw.e((() => [Promise.all([Gs.e(683), Gs.e(747)]).then((() => Gs(68704))), Promise.all([Gs.e(688), Gs.e(684), Gs.e(746), Gs.e … [truncated]
```

#### 585. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6672-L6673` → after: `L6672-L6673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6672-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6672-L6673) · [Before (L6672-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6672-L6673)

```diff
-     ee || (ee = !0, (0, EN.f)(), (0, xn.e)("BABYLON.OpenPBRMaterial", ne));
-     var te = eN(41280);
+     GG || (GG = !0, (0, Xs.e)(), (0, vw.c)("BABYLON.OpenPBRMaterial", wG));
+     var uG = Gs(41119);
```

#### 586. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6676` → after: `L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6676) · [Before (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6676)

```diff
-         this.name = pn.c.NAME_PROCEDURALTEXTURE, this.VT = NN
+         this.name = Sw.d.NAME_PROCEDURALTEXTURE, this.Zq = ss
```

#### 587. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6679` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6679) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6679)

```diff
-         this.VT._beforeClearStage.registerStep(pn.c.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
+         this.Zq._beforeClearStage.registerStep(Sw.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
```

#### 588. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6684-L6687` → after: `L6684-L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6684-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6684-L6687) · [Before (L6684-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6684-L6687)

```diff
-         if (this.VT.proceduralTexturesEnabled) {
-           Zn.l.StartPerformanceCounter("Procedural textures", this.VT.proceduralTextures.length > 0);
-           for (let NN = 0; NN < this.VT.proceduralTextures.length; NN++) {
-             const nN = this.VT.proceduralTextures[NN];
+         if (this.Zq.proceduralTexturesEnabled) {
+           Fw.h.StartPerformanceCounter("Procedural textures", this.Zq.proceduralTextures.length > 0);
+           for (let ss = 0; ss < this.Zq.proceduralTextures.length; ss++) {
+             const ws = this.Zq.proceduralTextures[ss];
```

#### 589. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6690` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6690) · [Before (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6690)

```diff
-           Zn.l.EndPerformanceCounter("Procedural textures", this.VT.proceduralTextures.length > 0)
+           Fw.h.EndPerformanceCounter("Procedural textures", this.Zq.proceduralTextures.length > 0)
```

#### 590. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6694` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6694) · [Before (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6694)

```diff
-     var Ve = eN(45098);
+     var cG = Gs(44823);
```

#### 591. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6716-L6718` → after: `L6716-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6716-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6716-L6718) · [Before (L6716-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6716-L6718)

```diff
-           super(null, tN, !VN), this.isEnabled = ((0, ZN.m)(this, FN), (0, ZN.m)(this, fN, !0)), this.autoClear = ((0, ZN.m)(this, rN), (0, ZN.m)(this, dN, !0)), this.onGenerated = (0, ZN.m)(this, LN), this.onGeneratedObservable = new te.c, this.onBeforeGenerationObservable = new … [truncated]
-           let HN = (tN = this.UW() || jN.e.LastCreatedScene)._getComponent(pn.c.NAME_PROCEDURALTEXTURE);
-           HN || (HN = new Oe(tN), tN.YuN(HN)), this._options.skipSceneRegistration || tN.proceduralTextures.push(this), this._fullEngine = tN.zB(), this.name = NN, this.isRenderTarget = !0, this._size = nN, this._textureType = KN, this._generateMipMaps = VN, this._drawWrapper = n … [truncated]
+           super(null, us, !cs), this.isEnabled = ((0, Fs.g)(this, os), (0, Fs.g)(this, Zs, !0)), this.autoClear = ((0, Fs.g)(this, Us), (0, Fs.g)(this, Ps, !0)), this.onGenerated = (0, Fs.g)(this, xs), this.onGeneratedObservable = new uG.b, this.onBeforeGenerationObservable = new … [truncated]
+           let bs = (us = this.RY() || ks.c.LastCreatedScene)._getComponent(Sw.d.NAME_PROCEDURALTEXTURE);
+           bs || (bs = new nG(us), us.YEs(bs)), this._options.skipSceneRegistration || us.proceduralTextures.push(this), this._fullEngine = us.NP(), this.name = ss, this.isRenderTarget = !0, this._size = ws, this._textureType = Ks, this._generateMipMaps = cs, this._drawWrapper = n … [truncated]
```

#### 592. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6722) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6722)

```diff
-           YN.push(1, 1), YN.push(-1, 1), YN.push(-1, -1), YN.push(1, -1), this._vertexBuffers[SN.i.PositionKind] = new SN.i(this._fullEngine, YN, SN.i.PositionKind, !1, !1, 2), this._createIndexBuffer()
+           ms.push(1, 1), ms.push(-1, 1), ms.push(-1, -1), ms.push(1, -1), this._vertexBuffers[Vs.h.PositionKind] = new Vs.h(this._fullEngine, ms, Vs.h.PositionKind, !1, !1, 2), this._createIndexBuffer()
```

#### 593. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6756-L6757` → after: `L6756-L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6756-L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6756-L6757) · [Before (L6756-L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6756-L6757)

```diff
-           const NN = this._vertexBuffers[SN.i.PositionKind];
-           NN && NN._rebuild(), this._createIndexBuffer(), this.refreshRate === bn.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = bn.e.REFRESHRATE_RENDER_ONCE)
+           const ss = this._vertexBuffers[Vs.h.PositionKind];
+           ss && ss._rebuild(), this._createIndexBuffer(), this.refreshRate === zw.b.REFRESHRATE_RENDER_ONCE && (this.refreshRate = zw.b.REFRESHRATE_RENDER_ONCE)
```

#### 594. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6786` → after: `L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6786) · [Before (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6786)

```diff
-           return this._cachedDefines !== nN && (this._cachedDefines = nN, this._drawWrapper.effect = NN.createEffect(tN, [SN.i.PositionKind], this._uniforms, this._samplers, nN, void 0, void 0, (() => {
+           return this._cachedDefines !== ws && (this._cachedDefines = ws, this._drawWrapper.effect = ss.createEffect(us, [Vs.h.PositionKind], this._uniforms, this._samplers, ws, void 0, void 0, (() => {
```

#### 595. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6789` → after: `L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6789) · [Before (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6789)

```diff
-             this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([eN.e(755).then((() => eN(69148))), this._options.extraInitializationsAsync()]) : await Promise.all([eN.e(756).then((() => eN(69152))), this._options.extraInitializationsAsync()])  … [truncated]
+             this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([Gs.e(755).then((() => Gs(68832))), this._options.extraInitializationsAsync()]) : await Promise.all([Gs.e(756).then((() => Gs(68835))), this._options.extraInitializationsAsync()])  … [truncated]
```

#### 596. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6851` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6851) · [Before (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6851)

```diff
-           const nN = this.UW();
+           const ws = this.RY();
```

#### 597. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6873` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6873) · [Before (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6873)

```diff
-             for (let ON = 0; ON < 6; ON++) eN.bindFramebuffer(this._rtWrapper, ON, void 0, void 0, !0), eN.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", ON), this.autoClear && eN.clear(nN.clearColor, !0, ! … [truncated]
+             for (let ns = 0; ns < 6; ns++) Gs.bindFramebuffer(this._rtWrapper, ns, void 0, void 0, !0), Gs.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", ns), this.autoClear && Gs.clear(ws.clearColor, !0, ! … [truncated]
```

#### 598. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6882` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6882) · [Before (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6882)

```diff
-               this.autoClear && eN.clear(nN.clearColor, !0, !1, !1), eN.drawElementsType(VN.c.TriangleFillMode, 0, 6), eN.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
+               this.autoClear && Gs.clear(ws.clearColor, !0, !1, !1), Gs.drawElementsType(cs.b.TriangleFillMode, 0, 6), Gs.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
```

#### 599. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6889` → after: `L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6889) · [Before (L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6889)

```diff
-             eN = new NN(this.name, nN.width, this._fragment, this.UW(), this._fallbackTexture, this._generateMipMaps);
+             Gs = new ss(this.name, ws.width, this._fragment, this.RY(), this._fallbackTexture, this._generateMipMaps);
```

#### 600. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6893` → after: `L6893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6893) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6893)

```diff
-           const NN = this.UW();
+           const ss = this.RY();
```

#### 601. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6897-L6898` → after: `L6897-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6897-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6897-L6898) · [Before (L6897-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6897-L6898)

```diff
-           const eN = this._vertexBuffers[SN.i.PositionKind];
-           eN && (eN.dispose(), this._vertexBuffers[SN.i.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
+           const Gs = this._vertexBuffers[Vs.h.PositionKind];
+           Gs && (Gs.dispose(), this._vertexBuffers[Vs.h.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
```

#### 602. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6902` → after: `L6902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6902) · [Before (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6902)

```diff
-         nN = [(0, bN.A)()], tN = [(0, bN.A)()], ON = [(0, bN.A)()], uN = [(0, bN.A)()], KN = [(0, bN.A)()], (0, ZN.i)(NN, null, KN, {
+         ws = [(0, zs.P)()], us = [(0, zs.P)()], ns = [(0, zs.P)()], Es = [(0, zs.P)()], Ks = [(0, zs.P)()], (0, Fs.f)(ss, null, Ks, {
```

#### 603. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6912` → after: `L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6912) · [Before (L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6912)

```diff
-         }, null, FN), (0, ZN.i)(null, null, nN, {
+         }, null, os), (0, Fs.f)(null, null, ws, {
```

#### 604. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6925` → after: `L6925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6925) · [Before (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6925)

```diff
-         }, fN, rN), (0, ZN.i)(null, null, tN, {
+         }, Zs, Us), (0, Fs.f)(null, null, us, {
```

#### 605. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6938` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6938) · [Before (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6938)

```diff
-         }, dN, LN), (0, ZN.i)(null, null, ON, {
+         }, Ps, xs), (0, Fs.f)(null, null, ns, {
```

#### 606. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6951` → after: `L6951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L6951) · [Before (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L6951)

```diff
-         }, BN, TN), (0, ZN.i)(null, null, uN, {
+         }, qs, Qs), (0, Fs.f)(null, null, Es, {
```

#### 607. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7003` → after: `L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7003) · [Before (L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7003)

```diff
-           tN > NN && (NN = tN, KN = eN.width === eN.height ? NN : eN)
+           us > ss && (ss = us, Ks = Gs.width === Gs.height ? ss : Gs)
```

#### 608. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7013` → after: `L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7013) · [Before (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7013)

```diff
-           HN.push(`${nN}_FROM_TEXTURE`);
+           bs.push(`${ws}_FROM_TEXTURE`);
```

#### 609. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7019` → after: `L7019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7019) · [Before (L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7019)

```diff
-         HN.push(`USE_TEXTURE${NN}`)
+         bs.push(`USE_TEXTURE${ss}`)
```

#### 610. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7027` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7027) · [Before (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7027)

```diff
-           shaderLanguage: tN.zB().isWebGPU ? 1 : 0,
+           shaderLanguage: us.NP().isWebGPU ? 1 : 0,
```

#### 611. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7029) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7029)

```diff
-             tN.zB().isWebGPU ? await Promise.all([eN.e(753).then((() => eN(69134)))]) : await Promise.all([eN.e(754).then((() => eN(69142)))])
+             us.NP().isWebGPU ? await Promise.all([Gs.e(753).then((() => Gs(68819)))]) : await Promise.all([Gs.e(754).then((() => Gs(68823)))])
```

#### 612. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7035` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7035) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7035)

```diff
-       for (let eN = 0; eN < VN.length; eN++) dN = VN[eN], (LN = rN).uOffset = dN.uOffset, LN.vOffset = dN.vOffset, LN.uScale = dN.uScale, LN.vScale = dN.vScale, LN.uAng = dN.uAng, LN.vAng = dN.vAng, LN.wAng = dN.wAng, LN.uRotationCenter = dN.uRotationCenter, LN.vRotationCenter =  … [truncated]
+       for (let Gs = 0; Gs < cs.length; Gs++) Ps = cs[Gs], (xs = Us).uOffset = Ps.uOffset, xs.vOffset = Ps.vOffset, xs.uScale = Ps.uScale, xs.vScale = Ps.vScale, xs.uAng = Ps.uAng, xs.vAng = Ps.vAng, xs.wAng = Ps.wAng, xs.uRotationCenter = Ps.uRotationCenter, xs.vRotationCenter =  … [truncated]
```

#### 613. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7042` → after: `L7042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7042) · [Before (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7042)

```diff
-           rN.setInt(`${nN}TextureIndex`, tN), rN.setInt(`${nN}SourceChannel`, NN.sourceChannel)
+           Us.setInt(`${ws}TextureIndex`, us), Us.setInt(`${ws}SourceChannel`, ss.sourceChannel)
```

#### 614. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7045` → after: `L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7045) · [Before (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7045)

```diff
-           tN = NN && He(NN) ? NN.value : 3 === eN ? 1 : 0, rN.setFloat(`${nN}ConstantValue`, tN)
+           us = ss && KG(ss) ? ss.value : 3 === Gs ? 1 : 0, Us.setFloat(`${ws}ConstantValue`, us)
```

#### 615. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7053` → after: `L7053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7053) · [Before (L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7053)

```diff
-             nN(eN instanceof Error ? eN : new Error(String(eN)))
+             ws(Gs instanceof Error ? Gs : new Error(String(Gs)))
```

#### 616. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7080-L7084` → after: `L7080-L7084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7080-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7080-L7084) · [Before (L7080-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7080-L7084)

```diff
-     var Le = eN(44611),
-       Be = eN(44706),
-       je = eN(41269),
-       Te = eN(44765),
-       he = eN(44689);
+     var UG = Gs(44353),
+       PG = Gs(44430),
+       xG = Gs(41109),
+       qG = Gs(44494),
+       kG = Gs(44420);
```

#### 617. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7090` → after: `L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7090) · [Before (L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7090)

```diff
-     class Xe extends Le.e {
+     class MG extends UG.d {
```

#### 618. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7101` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7101) · [Before (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7101)

```diff
-         return !!this._options?.enableMultiview || this.Zj > 1 && !this.disableUniformBuffers
+         return !!this._options?.enableMultiview || this.Fx > 1 && !this.disableUniformBuffers
```

#### 619. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7189` → after: `L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7189) · [Before (L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7189)

```diff
-         }, NN.renderingCanvas && (this._renderingCanvas = NN.renderingCanvas), GN.c.Log(`Babylon.js v${Le.e.Version} - Null engine`);
+         }, ss.renderingCanvas && (this._renderingCanvas = ss.renderingCanvas), Os.c.Log(`Babylon.js v${UG.d.Version} - Null engine`);
```

#### 620. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7197)

```diff
-         const nN = new Be.c;
+         const ws = new PG.d;
```

#### 621. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7201` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7201) · [Before (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7201)

```diff
-         const nN = new Be.c;
+         const ws = new PG.d;
```

#### 622. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7215` → after: `L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7215) · [Before (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7215)

```diff
-         const nN = new Be.c;
+         const ws = new PG.d;
```

#### 623. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7239) · [Before (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7239)

```diff
-         NN = null !== NN && (0, he.d)(NN) ? NN.effect : NN, this._currentEffect = NN, NN && (NN.onBind && NN.onBind(NN), NN._onBindObservable && NN._onBindObservable.notifyObservers(NN))
+         ss = null !== ss && (0, kG.b)(ss) ? ss.effect : ss, this._currentEffect = ss, ss && (ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
```

#### 624. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7324` → after: `L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7324) · [Before (L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7324)

```diff
-         const HN = new Gn.c(this, 1),
+         const bs = new Ow.d(this, 1),
```

#### 625. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7331)

```diff
-         const tN = new Te.c(NN, nN, eN, this);
+         const us = new qG.e(ss, ws, Gs, this);
```

#### 626. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7338` → after: `L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7338) · [Before (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7338)

```diff
-         const ON = new Gn.c(this, 5);
+         const ns = new Ow.d(this, 5);
```

#### 627. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7350` → after: `L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7350) · [Before (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7350)

```diff
-           tN = new Gn.c(this, 5, !0);
+           us = new Ow.d(this, 5, !0);
```

#### 628. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7368` → after: `L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7368) · [Before (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7368)

```diff
-         const ON = new Gn.c(this, 5);
+         const ns = new Ow.d(this, 5);
```

#### 629. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7378` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7378) · [Before (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7378)

```diff
-         const fN = new Gn.c(this, 3);
+         const Zs = new Ow.d(this, 3);
```

#### 630. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7395` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7395) · [Before (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7395)

```diff
-         const nN = new Be.c;
+         const ws = new PG.d;
```

#### 631. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7428` → after: `L7428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7428) · [Before (L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7428)

```diff
-     eN(44801), eN(44848), eN(44799);
+     Gs(44547), Gs(44580), Gs(44544);
```

#### 632. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7433` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7433) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7433)

```diff
-         const nN = NN.UW()?.zB();
+         const ws = ss.RY()?.NP();
```

#### 633. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7439` → after: `L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7439) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7439)

```diff
-         eN ? ArrayBuffer.isView(eN) ? tN = eN.buffer.slice(eN.byteOffset, eN.byteOffset + eN.byteLength) : eN instanceof ArrayBuffer ? tN = eN : eN instanceof Blob ? (tN = await eN.arrayBuffer(), VN = eN.type || VN) : "string" === typeof eN ? (tN = await ON.Tools.LoadFileAsync(eN … [truncated]
+         Gs ? ArrayBuffer.isView(Gs) ? us = Gs.buffer.slice(Gs.byteOffset, Gs.byteOffset + Gs.byteLength) : Gs instanceof ArrayBuffer ? us = Gs : Gs instanceof Blob ? (us = await Gs.arrayBuffer(), cs = Gs.type || cs) : "string" === typeof Gs ? (us = await ns.Tools.LoadFileAsync(Gs … [truncated]
```

#### 634. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7445` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7445) · [Before (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7445)

```diff
-         VN = NN ? NN[1] : (0, HN.d)(nN.url)
+         cs = ss ? ss[1] : (0, bs.c)(ws.url)
```

#### 635. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7480` → after: `L7480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7480) · [Before (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7480)

```diff
-       const nN = NN.diffuseColor.toLinearSpace(NN.UW().zB().useExactSrgbConversions).scale(.5),
+       const ws = ss.diffuseColor.toLinearSpace(ss.RY().NP().useExactSrgbConversions).scale(.5),
```

#### 636. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7483-L7486` → after: `L7483-L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7483-L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7483-L7486) · [Before (L7483-L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7483-L7486)

```diff
-           let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new IN.p(0, 1),
-             eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new IN.p(0, .1),
-             tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new IN.p(0, .1),
-             ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new IN.p(1300, .1);
+           let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ws.m(0, 1),
+             Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ws.m(0, .1),
+             us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ws.m(0, .1),
+             ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ws.m(1300, .1);
```

#### 637. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7505` → after: `L7505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7505) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7505)

```diff
-       return JN.b.CreateRGBATexture(tN, NN, nN, eN)
+       return rs.d.CreateRGBATexture(us, ss, ws, Gs)
```

#### 638. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7553` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7553) · [Before (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7553)

```diff
-         }(NN.alpha < 1 || NN.opacityTexture) && (NN.alphaMode === iN.b.ALPHA_COMBINE ? tN.alphaMode = "BLEND" : ON.Tools.Warn(NN.name + ": glTF 2.0 does not support alpha mode: " + NN.alphaMode.toString())), NN.emissiveColor && !NN.emissiveColor.equalsWithEpsilon(Ze, ge) && (tN.e … [truncated]
+         }(ss.alpha < 1 || ss.opacityTexture) && (ss.alphaMode === Ds.d.ALPHA_COMBINE ? us.alphaMode = "BLEND" : ns.Tools.Warn(ss.name + ": glTF 2.0 does not support alpha mode: " + ss.alphaMode.toString())), ss.emissiveColor && !ss.emissiveColor.equalsWithEpsilon(DG, CG) && (us.e … [truncated]
```

#### 639. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7573` → after: `L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7573) · [Before (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7573)

```diff
-         return tN.width < ON.width ? (VN = NN && NN instanceof gN.c ? YN.g.CreateResizedCopy(NN, ON.width, ON.height, !0) : oe(ON.width, ON.height, eN), uN = nN) : tN.width > ON.width ? (uN = nN && nN instanceof gN.c ? YN.g.CreateResizedCopy(nN, tN.width, tN.height, !0) : oe(tN.w … [truncated]
+         return us.width < ns.width ? (cs = ss && ss instanceof gs.b ? ms.k.CreateResizedCopy(ss, ns.width, ns.height, !0) : IG(ns.width, ns.height, Gs), Es = ws) : us.width > ns.width ? (Es = ws && ws instanceof gs.b ? ms.k.CreateResizedCopy(ws, us.width, us.height, !0) : IG(us.w … [truncated]
```

#### 640. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7581` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7581) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7581)

```diff
-         const ON = NN ? NN.UW() : nN ? nN.UW() : null;
+         const ns = ss ? ss.RY() : ws ? ws.RY() : null;
```

#### 641. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7604-L7605` → after: `L7604-L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7604-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7604-L7605) · [Before (L7604-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7604-L7605)

```diff
-                   diffuseColor: new TN.Color3(KN[tN], KN[tN + 1], KN[tN + 2]).toLinearSpace(ON.zB().useExactSrgbConversions).multiply(eN.diffuseColor),
-                   specularColor: new TN.Color3(HN[tN], HN[tN + 1], HN[tN + 2]).toLinearSpace(ON.zB().useExactSrgbConversions).multiply(eN.specularColor),
+                   diffuseColor: new Qs.Color3(Ks[us], Ks[us + 1], Ks[us + 2]).toLinearSpace(ns.NP().useExactSrgbConversions).multiply(Gs.diffuseColor),
+                   specularColor: new Qs.Color3(bs[us], bs[us + 1], bs[us + 2]).toLinearSpace(ns.NP().useExactSrgbConversions).multiply(Gs.specularColor),
```

#### 642. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7622` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7622) · [Before (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7622)

```diff
-               const tN = TN.Color3.FromInts(jN[eN], jN[eN + 1], jN[eN + 2]).toGammaSpace(ON.zB().useExactSrgbConversions);
+               const us = Qs.Color3.FromInts(ks[Gs], ks[Gs + 1], ks[Gs + 2]).toGammaSpace(ns.NP().useExactSrgbConversions);
```

#### 643. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7667)

```diff
-                 eN = Number(`${NN}${nN}`),
+                 Gs = Number(`${ss}${ws}`),
```

#### 644. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7669)

```diff
-               ON ? KN.baseColorTexture = ON : FN.push(Fe("baseColorOpacityTexture", de(tN ? fe(tN, 0) : re(1), tN ? fe(tN, 1) : re(1), tN ? fe(tN, 2) : re(1), fe(uN.geometryOpacityTexture, 0)), uN.UW()).then((async NN => {
+               ns ? Ks.baseColorTexture = ns : os.push(jG("baseColorOpacityTexture", ZG(us ? bG(us, 0) : oG(1), us ? bG(us, 1) : oG(1), us ? bG(us, 2) : oG(1), bG(Es.geometryOpacityTexture, 0)), Es.RY()).then((async ss => {
```

#### 645. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7682` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7682) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7682)

```diff
-                 eN = Number(`${NN}${nN}`),
+                 Gs = Number(`${ss}${ws}`),
```

#### 646. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7684` → after: `L7684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7684) · [Before (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7684)

```diff
-               tN ? KN.metallicRoughnessTexture = tN : FN.push(Fe("MetalRoughTexture", de(uN.ambientOcclusionTexture ? fe(uN.ambientOcclusionTexture, 0) : re(1), VN ? fe(VN, 0) : re(1), ON ? fe(ON, 0) : re(1)), uN.UW()).then((async NN => {
+               us ? Ks.metallicRoughnessTexture = us : os.push(jG("MetalRoughTexture", ZG(Es.ambientOcclusionTexture ? bG(Es.ambientOcclusionTexture, 0) : oG(1), cs ? bG(cs, 0) : oG(1), ns ? bG(ns, 0) : oG(1)), Es.RY()).then((async ss => {
```

#### 647. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7698` → after: `L7698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7698) · [Before (L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7698)

```diff
-         if (!NN || !(NN instanceof gN.c)) return nN;
+         if (!ss || !(ss instanceof gs.b)) return ws;
```

#### 648. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7703` → after: `L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7703) · [Before (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7703)

```diff
-           case gN.c.LINEAR_LINEAR:
+           case gs.b.LINEAR_LINEAR:
```

#### 649. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7706` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7706) · [Before (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7706)

```diff
-           case gN.c.LINEAR_NEAREST:
+           case gs.b.LINEAR_NEAREST:
```

#### 650. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7709` → after: `L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7709) · [Before (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7709)

```diff
-           case gN.c.NEAREST_LINEAR:
+           case gs.b.NEAREST_LINEAR:
```

#### 651. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7712)

```diff
-           case gN.c.NEAREST_LINEAR_MIPLINEAR:
+           case gs.b.NEAREST_LINEAR_MIPLINEAR:
```

#### 652. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7715` → after: `L7715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7715) · [Before (L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7715)

```diff
-           case gN.c.NEAREST_NEAREST:
+           case gs.b.NEAREST_NEAREST:
```

#### 653. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7718` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7718) · [Before (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7718)

```diff
-           case gN.c.NEAREST_LINEAR_MIPNEAREST:
+           case gs.b.NEAREST_LINEAR_MIPNEAREST:
```

#### 654. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7721` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7721) · [Before (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7721)

```diff
-           case gN.c.LINEAR_NEAREST_MIPNEAREST:
+           case gs.b.LINEAR_NEAREST_MIPNEAREST:
```

#### 655. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7724` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7724) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7724)

```diff
-           case gN.c.LINEAR_NEAREST_MIPLINEAR:
+           case gs.b.LINEAR_NEAREST_MIPLINEAR:
```

#### 656. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7727) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7727)

```diff
-           case gN.c.NEAREST_NEAREST_MIPLINEAR:
+           case gs.b.NEAREST_NEAREST_MIPLINEAR:
```

#### 657. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7730` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7730) · [Before (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7730)

```diff
-           case gN.c.LINEAR_LINEAR_MIPLINEAR:
+           case gs.b.LINEAR_LINEAR_MIPLINEAR:
```

#### 658. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7733` → after: `L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7733) · [Before (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7733)

```diff
-           case gN.c.LINEAR_LINEAR_MIPNEAREST:
+           case gs.b.LINEAR_LINEAR_MIPNEAREST:
```

#### 659. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7736) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7736)

```diff
-           case gN.c.NEAREST_NEAREST_MIPNEAREST:
+           case gs.b.NEAREST_NEAREST_MIPNEAREST:
```

#### 660. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7743` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7743) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7743)

```diff
-           case gN.c.WRAP_ADDRESSMODE:
+           case gs.b.WRAP_ADDRESSMODE:
```

#### 661. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7745` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7745) · [Before (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7745)

```diff
-           case gN.c.CLAMP_ADDRESSMODE:
+           case gs.b.CLAMP_ADDRESSMODE:
```

#### 662. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7747` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7747) · [Before (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7747)

```diff
-           case gN.c.MIRROR_ADDRESSMODE:
+           case gs.b.MIRROR_ADDRESSMODE:
```

#### 663. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7750` → after: `L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7750) · [Before (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7750)

```diff
-             return ON.Tools.Error(`Unsupported Texture Wrap Mode ${NN}!`), 10497
+             return ns.Tools.Error(`Unsupported Texture Wrap Mode ${ss}!`), 10497
```

#### 664. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7769` → after: `L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7769) · [Before (L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7769)

```diff
-             const NN = await this._exportImageAsync(`baseColor${KN.length}`, uN.baseColorTextureData);
+             const ss = await this._exportImageAsync(`baseColor${Ks.length}`, Es.baseColorTextureData);
```

#### 665. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7773` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7773) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7773)

```diff
-             const NN = await this._exportImageAsync(`metallicRoughness${KN.length}`, uN.metallicRoughnessTextureData);
+             const ss = await this._exportImageAsync(`metallicRoughness${Ks.length}`, Es.metallicRoughnessTextureData);
```

#### 666. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7828` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7828) · [Before (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7828)

```diff
-         uN.equalsWithEpsilon(Ze, ge) || (eN.emissiveFactor = uN.muN()), eN.pbrMetallicRoughness = tN
+         Es.equalsWithEpsilon(DG, CG) || (Gs.emissiveFactor = Es.MJs()), Gs.pbrMetallicRoughness = us
```

#### 667. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7863` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7863) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7863)

```diff
-           "none" !== nN && (be(nN) ? tN = nN : (tN = "image/png", ON.Tools.Warn(`Unsupported media type: ${nN}. Exporting texture as PNG.`)));
+           "none" !== ws && (yG(ws) ? us = ws : (us = "image/png", ns.Tools.Warn(`Unsupported media type: ${ws}. Exporting texture as PNG.`)));
```

#### 668. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7865` → after: `L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7865) · [Before (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7865)

```diff
-             uN = await (0, YN.d)(NN),
+             Es = await (0, ms.g)(ss),
```

#### 669. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7899` → after: `L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7899) · [Before (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7899)

```diff
-           eN.some((NN => NN.uri === KN)) && (KN = `${VN}_${ON.Tools.RandomId()}${uN}`), tN = {
+           Gs.some((ss => ss.uri === Ks)) && (Ks = `${cs}_${ns.Tools.RandomId()}${Es}`), us = {
```

#### 670. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7921` → after: `L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7921) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7921)

```diff
-         return -1 !== tN ? tN : (eN.push(nN), eN.length - 1)
+         return -1 !== us ? us : (Gs.push(ws), Gs.length - 1)
```

#### 671. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7924-L7928` → after: `L7924-L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7924-L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7924-L7928) · [Before (L7924-L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7924-L7928)

```diff
-     var Me = eN(44833),
-       De = eN(44979);
-     (0, De.e)();
-     var pe = eN(41263);
-     const ve = tN.Matrix.Compose(new tN.AB(-1, 1, 1), tN.Quaternion.Identity(), tN.AB.Zero());
+     var HG = Gs(44572),
+       TG = Gs(44724);
+     (0, TG.d)();
+     var hG = Gs(41096);
+     const SG = us.Matrix.Compose(new us.AP(-1, 1, 1), us.Quaternion.Identity(), us.AP.Zero());
```

#### 672. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7931` → after: `L7931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7931) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7931)

```diff
-       if (!(NN instanceof rN.c)) return !1;
+       if (!(ss instanceof Us.b)) return !1;
```

#### 673. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7933` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7933) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7933)

```diff
-         if (!NN.getWorldMatrix().equalsWithEpsilon(tN.Matrix.IdentityReadOnly, pe.e)) return !1
+         if (!ss.getWorldMatrix().equalsWithEpsilon(us.Matrix.IdentityReadOnly, hG.d)) return !1
```

#### 674. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7935` → after: `L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7935) · [Before (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7935)

```diff
-         if (!NN.getWorldMatrix().multiplyToRef(ve, tN.TmpVectors.Matrix[0]).equalsWithEpsilon(tN.Matrix.IdentityReadOnly, pe.e)) return !1
+         if (!ss.getWorldMatrix().multiplyToRef(SG, us.TmpVectors.Matrix[0]).equalsWithEpsilon(us.Matrix.IdentityReadOnly, hG.d)) return !1
```

#### 675. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7937)

```diff
-       return !(NN instanceof dN.d && NN.geometry)
+       return !(ss instanceof Ps.e && ss.geometry)
```

#### 676. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7939` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7939) · [Before (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7939)

```diff
-     const Se = tN.AB.ZeroReadOnly,
+     const RG = us.AP.ZeroReadOnly,
```

#### 677. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7941-L7942` → after: `L7941-L7942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7941-L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7941-L7942) · [Before (L7941-L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7941-L7942)

```diff
-       Ue = tN.AB.OneReadOnly,
-       Qe = new tN.AB(-1, 1, 1);
+       VG = us.AP.OneReadOnly,
+       LG = new us.AP(-1, 1, 1);
```

#### 678. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L7983-L7996` → after: `L7983-L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L7983-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L7983-L7996) · [Before (L7983-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L7983-L7996)

```diff
-         case fN.d.PositionKind:
-         case fN.d.NormalKind:
-         case fN.d.TangentKind:
-         case fN.d.ColorKind:
-         case fN.d.MatricesIndicesKind:
-         case fN.d.MatricesIndicesExtraKind:
-         case fN.d.MatricesWeightsKind:
-         case fN.d.MatricesWeightsExtraKind:
-         case fN.d.UVKind:
-         case fN.d.UV2Kind:
-         case fN.d.UV3Kind:
-         case fN.d.UV4Kind:
-         case fN.d.UV5Kind:
-         case fN.d.UV6Kind:
+         case Zs.f.PositionKind:
+         case Zs.f.NormalKind:
+         case Zs.f.TangentKind:
+         case Zs.f.ColorKind:
+         case Zs.f.MatricesIndicesKind:
+         case Zs.f.MatricesIndicesExtraKind:
+         case Zs.f.MatricesWeightsKind:
+         case Zs.f.MatricesWeightsExtraKind:
+         case Zs.f.UVKind:
+         case Zs.f.UV2Kind:
+         case Zs.f.UV3Kind:
+         case Zs.f.UV4Kind:
+         case Zs.f.UV5Kind:
+         case Zs.f.UV6Kind:
```

#### 679. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8037` → after: `L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8037) · [Before (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8037)

```diff
-       NN.RtN(-NN.z, NN.w, NN.x, -NN.y)
+       ss.Hus(-ss.z, ss.w, ss.x, -ss.y)
```

#### 680. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8041` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8041) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8041)

```diff
-       const eN = tN.AB.FromArrayToRef(nN.translation || [0, 0, 0], 0, tN.TmpVectors.AB[0]),
+       const Gs = us.AP.FromArrayToRef(ws.translation || [0, 0, 0], 0, us.TmpVectors.AP[0]),
```

#### 681. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8044` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8044) · [Before (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8044)

```diff
-         uN = tN.AB.FromArrayToRef(NN.translation || [0, 0, 0], 0, tN.TmpVectors.AB[2]),
+         Es = us.AP.FromArrayToRef(ss.translation || [0, 0, 0], 0, us.TmpVectors.AP[2]),
```

#### 682. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8047` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8047) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8047)

```diff
-       VN.multiplyToRef(HN, HN), HN.decompose(void 0, ON, eN), eN.equalsWithEpsilon(Se, pe.e) ? delete nN.translation : nN.translation = eN.muN(), ON.equalsWithEpsilon(ke, pe.e) ? delete nN.rotation : nN.rotation = ON.muN(), nN.scale && delete nN.scale
+       cs.multiplyToRef(bs, bs), bs.decompose(void 0, ns, Gs), Gs.equalsWithEpsilon(RG, hG.d) ? delete ws.translation : ws.translation = Gs.MJs(), ns.equalsWithEpsilon(WG, hG.d) ? delete ws.rotation : ws.rotation = ns.MJs(), ws.scale && delete ws.scale
```

#### 683. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8051` → after: `L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8051) · [Before (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8051)

```diff
-       if (!(nN instanceof rN.c)) return !1;
+       if (!(ws instanceof Us.b)) return !1;
```

#### 684. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8053-L8055` → after: `L8053-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8053-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8053-L8055) · [Before (L8053-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8053-L8055)

```diff
-       const eN = NN.UW(),
-         tN = NN instanceof De.f && !eN.useRightHandedSystem ? Qe : Ue;
-       return !!nN.pr.equalsWithEpsilon(tN, pe.e) || (GN.c.Warn(`Cannot collapse node ${NN.name} into parent node ${nN.name} with modified scaling.`), !1)
+       const Gs = ss.RY(),
+         us = ss instanceof TG.g && !Gs.useRightHandedSystem ? LG : VG;
+       return !!ws.Ro.equalsWithEpsilon(us, hG.d) || (Os.c.Warn(`Cannot collapse node ${ss.name} into parent node ${ws.name} with modified scaling.`), !1)
```

#### 685. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8204` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8204) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8204)

```diff
-         if (void 0 === NN || !this._bufferViewToData.has(NN)) throw new Error(`BufferView ${NN} not found in BufferManager.`)
+         if (void 0 === ss || !this._bufferViewToData.has(ss)) throw new Error(`BufferView ${ss} not found in BufferManager.`)
```

#### 686. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8207-L8213` → after: `L8207-L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8207-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8207-L8213) · [Before (L8207-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8207-L8213)

```diff
-     var ut = eN(44986);
-     (0, ut.e)();
-     var Kt = eN(45210);
-     (0, Kt.c)();
-     var Ht = eN(45038),
-       Ft = eN(45819);
-     (0, Ft.g)();
+     var Eu = Gs(44732);
+     (0, Eu.h)();
+     var Ju = Gs(44947);
+     (0, Ju.f)();
+     var Ku = Gs(44775),
+       ju = Gs(45536);
+     (0, ju.h)();
```

#### 687. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8239` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8239) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8239)

```diff
-           this.name = NN, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new te.c, this._onDataLayoutChanged = new te.c, this.id = ( … [truncated]
+           this.name = ss, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new uG.b, this._onDataLayoutChanged = new uG.b, this.id = ( … [truncated]
```

#### 688. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8265` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8265) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8265)

```diff
-         hfN(NN) {
+         nos(ss) {
```

#### 689. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8321` → after: `L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8321) · [Before (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8321)

```diff
-           if (ON.hfN(nN.positions), null != nN.id && (ON.id = nN.id), nN.normals && ON.setNormals(nN.normals), nN.tangents && ON.setTangents(nN.tangents), nN.uvs && ON.setUVs(nN.uvs), nN.uv2s && ON.setUV2s(nN.uv2s), nN.colors && ON.setColors(nN.colors), nN.animations) {
+           if (ns.nos(ws.positions), null != ws.id && (ns.id = ws.id), ws.normals && ns.setNormals(ws.normals), ws.tangents && ns.setTangents(ws.tangents), ws.uvs && ns.setUVs(ws.uvs), ws.uv2s && ns.setUV2s(ws.uv2s), ws.colors && ns.setColors(ws.colors), ws.animations) {
```

#### 690. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8324` → after: `L8324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8324) · [Before (L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8324)

```diff
-                 tN = (0, xn.c)("BABYLON.Animation");
+                 us = (0, vw.b)("BABYLON.Animation");
```

#### 691. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8333-L8334` → after: `L8333-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8333-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8333-L8334) · [Before (L8333-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8333-L8334)

```diff
-           const ON = new NN(eN, tN, nN.UW(), nN.morphTargetManager);
-           return ON.hfN(nN.getVerticesData(SN.i.PositionKind)), nN.isVerticesDataPresent(SN.i.NormalKind) && ON.setNormals(nN.getVerticesData(SN.i.NormalKind)), nN.isVerticesDataPresent(SN.i.TangentKind) && ON.setTangents(nN.getVerticesData(SN.i.TangentKind)), nN.isVerticesDataPr … [truncated]
+           const ns = new ss(Gs, us, ws.RY(), ws.morphTargetManager);
+           return ns.nos(ws.getVerticesData(Vs.h.PositionKind)), ws.isVerticesDataPresent(Vs.h.NormalKind) && ns.setNormals(ws.getVerticesData(Vs.h.NormalKind)), ws.isVerticesDataPresent(Vs.h.TangentKind) && ns.setTangents(ws.getVerticesData(Vs.h.TangentKind)), ws.isVerticesDataPr … [truncated]
```

#### 692. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8338` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8338) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8338)

```diff
-         nN = [(0, bN.A)()], eN = [(0, bN.A)()], (0, ZN.i)(null, null, nN, {
+         ws = [(0, zs.P)()], Gs = [(0, zs.P)()], (0, Fs.f)(null, null, ws, {
```

#### 693. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8351` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8351) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8351)

```diff
-         }, tN, ON), (0, ZN.i)(null, null, eN, {
+         }, us, ns), (0, Fs.f)(null, null, Gs, {
```

#### 694. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8372-L8373` → after: `L8372-L8373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8372-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8372-L8373) · [Before (L8372-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8372-L8373)

```diff
-     var rt, dt = eN(45884),
-       Lt = eN(45031);
+     var ou, Zu = Gs(45604),
+       Uu = Gs(44772);
```

#### 695. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8379` → after: `L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8379) · [Before (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8379)

```diff
-         return NN && (NN instanceof rN.c || NN instanceof ut.d || NN instanceof Lt.e)
+         return ss && (ss instanceof Us.b || ss instanceof Eu.e || ss instanceof Uu.e)
```

#### 696. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8408` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8408) · [Before (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8408)

```diff
-           case "pr":
+           case "Ro":
```

#### 697. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8424` → after: `L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8424) · [Before (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8424)

```diff
-             ON.Tools.Error(`Unsupported animatable property ${VN[0]}`)
+             ns.Tools.Error(`Unsupported animatable property ${cs[0]}`)
```

#### 698. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8442` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8442) · [Before (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8442)

```diff
-             }, Bt._AddAnimation(`${dN.name}`, dN.hasRunningRuntimeAnimations ? nN : rN, NN, dN, ON.dataAccessorType, ON.animationChannelTargetPath, tN, VN, uN, KN, ON.useQuaternion, HN, FN), rN.samplers.length && rN.channels.length && eN.push(rN))
+             }, Pu._AddAnimation(`${Ps.name}`, Ps.hasRunningRuntimeAnimations ? ws : Us, ss, Ps, ns.dataAccessorType, ns.animationChannelTargetPath, us, cs, Es, Ks, ns.useQuaternion, bs, os), Us.samplers.length && Us.channels.length && Gs.push(Us))
```

#### 699. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8447)

```diff
-         if (NN instanceof dt.c) {
+         if (ss instanceof Zu.b) {
```

#### 700. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8454` → after: `L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8454) · [Before (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8454)

```diff
-                 const LN = new Ft.c(`${BN.name}`, "influence", BN.framePerSecond, BN.dataType, BN.nt, BN.enableBlending),
+                 const xs = new ju.d(`${qs.name}`, "influence", qs.framePerSecond, qs.dataType, qs.su, qs.enableBlending),
```

#### 701. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8470` → after: `L8470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8470) · [Before (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8470)

```diff
-                 }, Bt._AddAnimation(BN.name, BN.hasRunningRuntimeAnimations ? nN : rN, NN, LN, hN.dataAccessorType, hN.animationChannelTargetPath, tN, VN, uN, KN, hN.useQuaternion, HN, FN, ON.numTargets), rN.samplers.length && rN.channels.length && eN.push(rN))
+                 }, Pu._AddAnimation(qs.name, qs.hasRunningRuntimeAnimations ? ws : Us, ss, xs, Ms.dataAccessorType, Ms.animationChannelTargetPath, us, cs, Es, Ks, Ms.useQuaternion, bs, os, ns.numTargets), Us.samplers.length && Us.channels.length && Gs.push(Us))
```

#### 702. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8498-L8499` → after: `L8498-L8499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8498-L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8498-L8499) · [Before (L8498-L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8498-L8499)

```diff
-                   const nN = this._IsTransformable(jN) ? jN : this._IsTransformable(jN[0]) ? jN[0] : null;
-                   nN && Bt._AddAnimation(`${TN.name}`, fN, nN, TN, NN.dataAccessorType, NN.animationChannelTargetPath, eN, tN, ON, VN, NN.useQuaternion, uN, hN)
+                   const ws = this._IsTransformable(ks) ? ks : this._IsTransformable(ks[0]) ? ks[0] : null;
+                   ws && Pu._AddAnimation(`${Qs.name}`, Zs, ws, Qs, ss.dataAccessorType, ss.animationChannelTargetPath, Gs, us, ns, cs, ss.useQuaternion, Es, Ms)
```

#### 703. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8503` → after: `L8503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8503) · [Before (L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8503)

```diff
-                   const nN = jN instanceof ft ? jN : jN[0];
+                   const ws = ks instanceof bu ? ks : ks[0];
```

#### 704. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8530` → after: `L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8530) · [Before (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8530)

```diff
-                     nN ? (KN || (KN = new Ft.c(`${dN.name}_${NN.name}_MorphWeightAnimation`, "influence", nN.framePerSecond, Ft.c.ANIMATIONTYPE_FLOAT, nN.nt, nN.enableBlending)), HN.push(nN.getKeys()[eN])) : HN.push({
+                     ws ? (Ks || (Ks = new ju.d(`${Ps.name}_${ss.name}_MorphWeightAnimation`, "influence", ws.framePerSecond, ju.d.ANIMATIONTYPE_FLOAT, ws.su, ws.enableBlending)), bs.push(ws.getKeys()[Gs])) : bs.push({
```

#### 705. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8540` → after: `L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8540) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8540)

```diff
-               TN && Bt._AddAnimation(`${dN.name}_${NN.name}_MorphWeightAnimation`, fN, NN, KN, TN.dataAccessorType, TN.animationChannelTargetPath, eN, tN, ON, VN, TN.useQuaternion, uN, !1, nN?.numTargets)
+               Qs && Pu._AddAnimation(`${Ps.name}_${ss.name}_MorphWeightAnimation`, Zs, ss, Ks, Qs.dataAccessorType, Qs.animationChannelTargetPath, Gs, us, ns, cs, Qs.useQuaternion, Es, !1, ws?.numTargets)
```

#### 706. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8562-L8564` → after: `L8562-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8562-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8562-L8564) · [Before (L8562-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8562-L8564)

```diff
-             rN = new tN.AB,
-             dN = new tN.AB,
-             JN = eN instanceof ut.d,
+             Us = new us.AP,
+             Ps = new us.AP,
+             rs = Gs instanceof Eu.e,
```

#### 707. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8571` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8571) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8571)

```diff
-                 LN && (tN.AB.FromArrayToRef(NN, 0, dN), Ee(dN), dN.toArray(eN));
+                 xs && (us.AP.FromArrayToRef(ss, 0, Ps), fG(Ps), Ps.toArray(Gs));
```

#### 708. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8574` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8574) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8574)

```diff
-                 4 === NN.length ? tN.Quaternion.FromArrayToRef(NN, 0, FN) : (eN = new Array(4), tN.AB.FromArrayToRef(NN, 0, rN), tN.Quaternion.FromEulerVectorToRef(rN, FN)), LN && (me(FN), JN && We(FN)), FN.toArray(eN)
+                 4 === ss.length ? us.Quaternion.FromArrayToRef(ss, 0, os) : (Gs = new Array(4), us.AP.FromArrayToRef(ss, 0, Us), us.Quaternion.FromEulerVectorToRef(Us, os)), xs && (NG(os), rs && XG(os)), os.toArray(Gs)
```

#### 709. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8614` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8614) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8614)

```diff
-                 nt: nN.nt
+                 su: ws.su
```

#### 710. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8625` → after: `L8625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8625) · [Before (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8625)

```diff
-           fN = uN ? tN.Quaternion.FromArray(KN).normalize() : tN.AB.FromArray(KN);
+           Zs = Es ? us.Quaternion.FromArray(Ks).normalize() : us.AP.FromArray(Ks);
```

#### 711. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8636` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8636) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8636)

```diff
-             ON.Tools.Error(`glTFAnimation: Unsupported component name "${FN}"!`)
+             ns.Tools.Error(`glTFAnimation: Unsupported component name "${os}"!`)
```

#### 712. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8642` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8642) · [Before (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8642)

```diff
-         KN.push(eN), "weights" !== VN ? (ON.dataType === Ft.c.ANIMATIONTYPE_FLOAT && (nN = this._ConvertFactorToVector3OrQuaternion(nN, NN, ON, VN, FN)), "rotation" === VN ? (FN ? uN = nN : (fN = nN, tN.Quaternion.RotationYawPitchRollToRef(fN.y, fN.x, fN.z, uN)), HN.push(uN.muN() … [truncated]
+         Ks.push(Gs), "weights" !== cs ? (ns.dataType === ju.d.ANIMATIONTYPE_FLOAT && (ws = this._ConvertFactorToVector3OrQuaternion(ws, ss, ns, cs, os)), "rotation" === cs ? (os ? Es = ws : (Zs = ws, us.Quaternion.RotationYawPitchRollToRef(Zs.y, Zs.x, Zs.z, Es)), bs.push(Es.MJs() … [truncated]
```

#### 713. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8656` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8656) · [Before (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8656)

```diff
-             ON = (NN.rotationQuaternion ?? tN.Quaternion.Identity()).muN()
+             ns = (ss.rotationQuaternion ?? us.Quaternion.Identity()).MJs()
```

#### 714. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8658` → after: `L8658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8658) · [Before (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8658)

```diff
-             ON = (NN.rotation ?? tN.AB.Zero()).muN()
+             ns = (ss.rotation ?? us.AP.Zero()).MJs()
```

#### 715. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8661` → after: `L8661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8661) · [Before (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8661)

```diff
-           ON = (NN.position ?? tN.AB.Zero()).muN()
+           ns = (ss.position ?? us.AP.Zero()).MJs()
```

#### 716. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8663` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8663) · [Before (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8663)

```diff
-           ON = (NN.pr ?? tN.AB.One()).muN()
+           ns = (ss.Ro ?? us.AP.One()).MJs()
```

#### 717. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8670-L8671` → after: `L8670-L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8670-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8670-L8671) · [Before (L8670-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8670-L8671)

```diff
-         if (FN === Ft.c.ANIMATIONTYPE_VECTOR3) {
-           let nN = NN.value.muN();
+         if (os === ju.d.ANIMATIONTYPE_VECTOR3) {
+           let ws = ss.value.MJs();
```

#### 718. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8673-L8674` → after: `L8673-L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8673-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8673-L8674) · [Before (L8673-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8673-L8674)

```diff
-             const NN = tN.AB.FromArray(nN);
-             nN = tN.Quaternion.RotationYawPitchRoll(NN.y, NN.x, NN.z).muN()
+             const ss = us.AP.FromArray(ws);
+             ws = us.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).MJs()
```

#### 719. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8677` → after: `L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8677) · [Before (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8677)

```diff
-         } else if (FN === Ft.c.ANIMATIONTYPE_FLOAT) {
+         } else if (os === ju.d.ANIMATIONTYPE_FLOAT) {
```

#### 720. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8681-L8682` → after: `L8681-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8681-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8681-L8682) · [Before (L8681-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8681-L8682)

```diff
-               const NN = KN ? HN : tN.Quaternion.RotationYawPitchRoll(HN.y, HN.x, HN.z).normalize();
-               eN.push(NN.muN())
+               const ss = Ks ? bs : us.Quaternion.RotationYawPitchRoll(bs.y, bs.x, bs.z).normalize();
+               Gs.push(ss.MJs())
```

#### 721. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8684` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8684) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8684)

```diff
-             eN.push(HN.muN())
+             Gs.push(bs.MJs())
```

#### 722. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8686` → after: `L8686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8686) · [Before (L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8686)

```diff
-         } else FN === Ft.c.ANIMATIONTYPE_QUATERNION ? eN.push(NN.value.normalize().muN()) : ON.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
+         } else os === ju.d.ANIMATIONTYPE_QUATERNION ? Gs.push(ss.value.normalize().MJs()) : ns.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
```

#### 723. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8719` → after: `L8719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8719) · [Before (L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8719)

```diff
-               if (uN) KN = HN.muN();
+               if (Es) Ks = bs.MJs();
```

#### 724. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8722` → after: `L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8722) · [Before (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8722)

```diff
-                 KN = tN.Quaternion.RotationYawPitchRoll(NN.y, NN.x, NN.z).muN()
+                 Ks = us.Quaternion.RotationYawPitchRoll(ss.y, ss.x, ss.z).MJs()
```

#### 725. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8725` → after: `L8725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8725) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8725)

```diff
-           else KN = "weights" === eN ? HN ? [HN] : [0] : HN ? HN.muN() : [0, 0, 0];
+           else Ks = "weights" === Gs ? bs ? [bs] : [0] : bs ? bs.MJs() : [0, 0, 0];
```

#### 726. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8750` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8750) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8750)

```diff
-         dN = tN.AB.Zero();
+         Ps = us.AP.Zero();
```

#### 727. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8754` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8754) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8754)

```diff
-           KN = FN.getVerticesData(fN.d.PositionKind);
+           Ks = os.getVerticesData(Zs.f.PositionKind);
```

#### 728. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8761-L8762` → after: `L8761-L8762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8761-L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8761-L8762) · [Before (L8761-L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8761-L8762)

```diff
-             const uN = tN.AB.FromArray(KN, 3 * eN);
-             tN.AB.FromArray(VN, 3 * eN).subtractToRef(uN, dN), dN.x *= rN, nN[0] = Math.min(nN[0], dN.x), ON[0] = Math.max(ON[0], dN.x), nN[1] = Math.min(nN[1], dN.y), ON[1] = Math.max(ON[1], dN.y), nN[2] = Math.min(nN[2], dN.z), ON[2] = Math.max(ON[2], dN.z), NN[3 * eN] = dN.x,  … [truncated]
+             const Es = us.AP.FromArray(Ks, 3 * Gs);
+             us.AP.FromArray(cs, 3 * Gs).subtractToRef(Es, Ps), Ps.x *= Us, ws[0] = Math.min(ws[0], Ps.x), ns[0] = Math.max(ns[0], Ps.x), ws[1] = Math.min(ws[1], Ps.y), ns[1] = Math.max(ns[1], Ps.y), ws[2] = Math.min(ws[2], Ps.z), ns[2] = Math.max(ns[2], Ps.z), ss[3 * Gs] = Ps.x,  … [truncated]
```

#### 729. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8770` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8770) · [Before (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8770)

```diff
-         } else ON.Tools.Warn(`Morph target positions for mesh ${nN.name} were not exported. Mesh does not have position vertex data`)
+         } else ns.Tools.Warn(`Morph target positions for mesh ${ws.name} were not exported. Mesh does not have position vertex data`)
```

#### 730. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8774` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8774) · [Before (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8774)

```diff
-           KN = FN.getVerticesData(fN.d.NormalKind);
+           Ks = os.getVerticesData(Zs.f.NormalKind);
```

#### 731. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8779-L8780` → after: `L8779-L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8779-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8779-L8780) · [Before (L8779-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8779-L8780)

```diff
-             const nN = tN.AB.FromArray(KN, 3 * eN).normalize();
-             tN.AB.FromArray(VN, 3 * eN).normalize().subtractToRef(nN, dN), NN[3 * eN] = dN.x * rN, NN[3 * eN + 1] = dN.y, NN[3 * eN + 2] = dN.z
+             const ws = us.AP.FromArray(Ks, 3 * Gs).normalize();
+             us.AP.FromArray(cs, 3 * Gs).normalize().subtractToRef(ws, Ps), ss[3 * Gs] = Ps.x * Us, ss[3 * Gs + 1] = Ps.y, ss[3 * Gs + 2] = Ps.z
```

#### 732. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8785` → after: `L8785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8785) · [Before (L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8785)

```diff
-         } else ON.Tools.Warn(`Morph target normals for mesh ${nN.name} were not exported. Mesh does not have normals vertex data`)
+         } else ns.Tools.Warn(`Morph target normals for mesh ${ws.name} were not exported. Mesh does not have normals vertex data`)
```

#### 733. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8789` → after: `L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8789) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8789)

```diff
-           KN = FN.getVerticesData(fN.d.TangentKind);
+           Ks = os.getVerticesData(Zs.f.TangentKind);
```

#### 734. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8795` → after: `L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8795) · [Before (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8795)

```diff
-             const nN = tN.AB.FromArray(KN, 4 * eN);
+             const ws = us.AP.FromArray(Ks, 4 * Gs);
```

#### 735. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8797` → after: `L8797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8797) · [Before (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8797)

```diff
-             const ON = tN.AB.FromArray(VN, 3 * eN);
+             const ns = us.AP.FromArray(cs, 3 * Gs);
```

#### 736. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8803` → after: `L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8803) · [Before (L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8803)

```diff
-         } else ON.Tools.Warn(`Morph target tangents for mesh ${nN.name} were not exported. Mesh does not have tangents vertex data`)
+         } else ns.Tools.Warn(`Morph target tangents for mesh ${ws.name} were not exported. Mesh does not have tangents vertex data`)
```

#### 737. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8807-L8808` → after: `L8807-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8807-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/303.js#L8807-L8808) · [Before (L8807-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/303.js#L8807-L8808)

```diff
-           KN = FN.getVerticesData(fN.d.ColorKind),
-           rN = FN.getVertexBuffer(fN.d.ColorKind);
+           Ks = os.getVerticesData(Zs.f.ColorKind),
+           Us = os.getVertexBuffer(Zs.f.ColorKind);
```
