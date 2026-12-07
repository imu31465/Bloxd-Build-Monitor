# Changed — Bundle Modifications Report (Part 017 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `17 / 82` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (119 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 96. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L690-L701` → after: `L2254-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2254-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2254-L2264) · [Before (L690-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L690-L701)

```diff
-         const os = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = os.size.width, this._outputHeight = os.size.height;
-         const Es = this._frameGraph.addRenderPass(this.name);
-         if (Es.depthReadOnly = this.depthReadOnly, Es.stencilReadOnly = this.stencilReadOnly, Es.addDependencies(this.sourceTexture), Es.setRenderTarget(this.outputTexture), Es.setRenderTargetDepth(this.depthAttachmentTexture), Es.setExecuteFunc((ss => {
-             ss.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && ss.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), Cs?.(ss), this.viewport && ss.setViewport(this.viewport), ss.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && ss.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), ts?.(ss), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), ss.restoreDefaultFramebuffer(), ss.popDebugGroup()
-           })), !ss) {
-           const ss = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           ss.depthReadOnly = this.depthReadOnly, ss.stencilReadOnly = this.stencilReadOnly, ss.addDependencies(this.sourceTexture), ss.setRenderTarget(this.outputTexture), ss.setRenderTargetDepth(this.depthAttachmentTexture), ss.setExecuteFunc((ss => {
-             void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && ss.setViewport(this.viewport), ss.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
-           }))
+         return !0
+       }
+       getRow(bb) {
+         if (bb < 0 || bb > 3) return null;
+         const Lb = 4 * bb;
+         return new Xb(this._m[Lb + 0], this._m[Lb + 1], this._m[Lb + 2], this._m[Lb + 3])
+       }
+       getRowToRef(bb, Lb) {
+         if (bb >= 0 && bb <= 3) {
+           const Qb = 4 * bb;
+           Lb.x = this._m[Qb + 0], Lb.y = this._m[Qb + 1], Lb.z = this._m[Qb + 2], Lb.w = this._m[Qb + 3]
```

#### 97. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L705-L706` → after: `L2268-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2268-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2268-L2269) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       setRow(bb, Lb) {
+         return this.setRowFromFloats(bb, Lb.x, Lb.y, Lb.z, Lb.w)
```

#### 98. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L708-L711` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2271-L2273) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L708-L711)

```diff
-     }
-     class vs extends ns {
-       constructor(ss, Cs, ts) {
-         super(ss, Cs, ts || new ps(ss, Cs.engine))
+       transpose() {
+         const bb = new Tb;
+         return Tb.TransposeToRef(this, bb), bb
```

#### 99. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L713-L714` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2275-L2276) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       transposeToRef(bb) {
+         return Tb.TransposeToRef(this, bb), bb
```

#### 100. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L716-L721` → after: `L2278-L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2278-L2281) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L716-L721)

```diff
-       record() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Cs = arguments.length > 1 ? arguments[1] : void 0,
-           ts = arguments.length > 2 ? arguments[2] : void 0;
-         const ks = super.record(ss, Cs, ts);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, ks
+       setRowFromFloats(bb, Lb, Qb, Yb, Vb) {
+         if (bb < 0 || bb > 3) return this;
+         const Hb = 4 * bb;
+         return this._m[Hb + 0] = Lb, this._m[Hb + 1] = Qb, this._m[Hb + 2] = Yb, this._m[Hb + 3] = Vb, this.markAsUpdated(), this
```

#### 101. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L723-L727` → after: `L2283-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2283-L2285) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L723-L727)

```diff
-     }
-     var ls = ts(56705);
-     class Vs extends ns {
-       constructor(ss, Cs, ts) {
-         super(ss, Cs, ts || new ls.e(ss, Cs.engine))
+       scale(bb) {
+         const Lb = new Tb;
+         return this.scaleToRef(bb, Lb), Lb
```

#### 102. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L729-L730` → after: `L2287-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2287-L2289) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L729-L730)

```diff
-       getClassName() {
-         return "FrameGraphPassTask"
+       scaleToRef(bb, Lb) {
+         for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] = this._m[Qb] * bb;
+         return Lb.markAsUpdated(), Lb
```

#### 103. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L732-L744` → after: `L2291-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2291-L2293) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L732-L744)

```diff
-     }
-     var Gs = ts(43680),
-       as = ts(43744),
-       Fs = ts(43714),
-       Bs = ts(43808),
-       bs = ts(40282);
-     class cs {
-       getRenderCamera(ss) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let Cs;
-           return Cs = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, ss && Cs && Cs.isRigCamera ? Cs.rigParent : Cs
-         }
+       scaleAndAddToRef(bb, Lb) {
+         for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] += this._m[Qb] * bb;
+         return Lb.markAsUpdated(), Lb
```

#### 104. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L746-L747` → after: `L2295-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2295-L2298) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L746-L747)

```diff
-       setRenderCamera(ss) {
-         this._renderCamera = ss
+       scaleInPlace(bb) {
+         const Lb = this._m;
+         for (let Qb = 0; Qb < 16; Qb++) Lb[Qb] *= bb;
+         return this.markAsUpdated(), this
```

#### 105. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L749-L750` → after: `L2300-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2300-L2304) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L749-L750)

```diff
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new Bs.e("shared gizmo light", new hs.r(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = bs.c.Gray()), this._sharedGizmoLight
+       toNormalMatrix(bb) {
+         const Lb = kb.Matrix[0];
+         this.invertToRef(Lb), Lb.transposeToRef(bb);
+         const Qb = bb._m;
+         return Tb.FromValuesToRef(Qb[0], Qb[1], Qb[2], 0, Qb[4], Qb[5], Qb[6], 0, Qb[8], Qb[9], Qb[10], 0, 0, 0, 0, 1, bb), bb
```

#### 106. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L752-L753` → after: `L2306-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2306-L2308) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L752-L753)

```diff
-       static get DefaultUtilityLayer() {
-         return null == cs._DefaultUtilityLayer ? cs._CreateDefaultUtilityLayerFromScene(zs.e.LastCreatedScene) : cs._DefaultUtilityLayer
+       getRotationMatrix() {
+         const bb = new Tb;
+         return this.getRotationMatrixToRef(bb), bb
```

#### 107. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L755-L758` → after: `L2310-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2310-L2317) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L755-L758)

```diff
-       static _CreateDefaultUtilityLayerFromScene(ss) {
-         return cs._DefaultUtilityLayer = new cs(ss), cs._DefaultUtilityLayer.originalScene.mY.addOnce((() => {
-           cs._DefaultUtilityLayer = null
-         })), cs._DefaultUtilityLayer
+       getRotationMatrixToRef(bb) {
+         const Lb = kb.jG[0];
+         if (!this.decompose(Lb)) return Tb.IdentityToRef(bb), bb;
+         const Qb = this._m,
+           Yb = 1 / Lb._x,
+           Vb = 1 / Lb._y,
+           Hb = 1 / Lb._z;
+         return Tb.FromValuesToRef(Qb[0] * Yb, Qb[1] * Yb, Qb[2] * Yb, 0, Qb[4] * Vb, Qb[5] * Vb, Qb[6] * Vb, 0, Qb[8] * Hb, Qb[9] * Hb, Qb[10] * Hb, 0, 0, 0, 0, 1, bb), bb
```

#### 108. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L760-L761` → after: `L2319-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2319-L2321) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L760-L761)

```diff
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == cs._DefaultKeepDepthUtilityLayer ? cs._CreateDefaultKeepUtilityLayerFromScene(zs.e.LastCreatedScene) : cs._DefaultKeepDepthUtilityLayer
+       toggleModelMatrixHandInPlace() {
+         const bb = this._m;
+         return bb[2] *= -1, bb[6] *= -1, bb[8] *= -1, bb[9] *= -1, bb[14] *= -1, this.markAsUpdated(), this
```

#### 109. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L763-L766` → after: `L2323-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2323-L2325) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L763-L766)

```diff
-       static _CreateDefaultKeepUtilityLayerFromScene(ss) {
-         return cs._DefaultKeepDepthUtilityLayer = new cs(ss), cs._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, cs._DefaultKeepDepthUtilityLayer.originalScene.mY.addOnce((() => {
-           cs._DefaultKeepDepthUtilityLayer = null
-         })), cs._DefaultKeepDepthUtilityLayer
+       toggleProjectionMatrixHandInPlace() {
+         const bb = this._m;
+         return bb[8] *= -1, bb[9] *= -1, bb[10] *= -1, bb[11] *= -1, this.markAsUpdated(), this
```

#### 110. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L768-L812` → after: `L2327-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2327-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2327-L2443) · [Before (L768-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L768-L812)

```diff
-       constructor(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.originalScene = ss, this.handleEvents = Cs, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
-           virtual: !0,
-           useFloatingOrigin: ss.floatingOriginMode
-         }), this.utilityLayerScene.useRightHandedSystem = ss.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), Cs && (this._originalPointerObserver = ss.onPrePoi … [truncated]
-           if (!this.utilityLayerScene.activeCamera) return;
-           if (!this.pickingEnabled) return;
-           if (!this.processAllEvents && Cs.type !== as.c.POINTERMOVE && Cs.type !== as.c.POINTERUP && Cs.type !== as.c.POINTERDOWN && Cs.type !== as.c.POINTERDOUBLETAP) return;
-           this.utilityLayerScene.pointerX = ss.pointerX, this.utilityLayerScene.pointerY = ss.pointerY;
-           const ts = Cs.event;
-           if (ss.isPointerCaptured(ts.pointerId)) return void(this._pointerCaptures[ts.pointerId] = !1);
-           const ks = ts => {
-               let ks;
-               if (Cs.nearInteractionPickingInfo) ks = Cs.nearInteractionPickingInfo.pickedMesh.JY() == ts ? Cs.nearInteractionPickingInfo : new Fs.c;
- ... (29 more removed lines; see GitHub link above)
+       _convertProjectionToHalfZRangeInPlace() {
+         return this.multiplyToRef(ab, this), this
+       }
+       static FromArray(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qb = new Tb;
+         return Tb.FromArrayToRef(bb, Lb, Qb), Qb
+       }
+       static FromArrayToRef(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < 16; Yb++) Qb._m[Yb] = bb[Yb + Lb];
+         return Qb.markAsUpdated(), Qb
+       }
+       static FromFloat32ArrayToRefScaled(bb, Lb, Qb, Yb) {
+         return Yb._m[0] = bb[0 + Lb] * Qb, Yb._m[1] = bb[1 + Lb] * Qb, Yb._m[2] = bb[2 + Lb] * Qb, Yb._m[3] = bb[3 + Lb] * Qb, Yb._m[4] = bb[4 + Lb] * Qb, Yb._m[5] = bb[5 + Lb] * Qb, Yb._m[6] = bb[6 + Lb] * Qb, Yb._m[7] = bb[7 + Lb] * Qb, Yb._m[8] = bb[8 + Lb] * Qb, Yb._m[9] = bb … [truncated]
+       }
+       static get IdentityReadOnly() {
+ ... (101 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L815-L816` → after: `L2671-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2671-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2671-L2674) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.mY.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       static GetAsMatrix2x2(bb) {
+         const Lb = bb.m,
+           Qb = [Lb[0], Lb[1], Lb[4], Lb[5]];
+         return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
```

#### 112. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L818-L819` → after: `L2676-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2676-L2679) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       static GetAsMatrix3x3(bb) {
+         const Lb = bb.m,
+           Qb = [Lb[0], Lb[1], Lb[2], Lb[4], Lb[5], Lb[6], Lb[8], Lb[9], Lb[10]];
+         return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
```

#### 113. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L821-L842` → after: `L2681-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2681-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2681-L2733) · [Before (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L821-L842)

```diff
-     }
-     cs._DefaultUtilityLayer = null, cs._DefaultKeepDepthUtilityLayer = null;
-     const Ks = {
-       FindMainCamera: function(ss) {
-         return ss.findMainCamera()
-       },
-       FindMainObjectRenderer: function(ss) {
-         return ss.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const ts = ss.fT,
-           ks = new cs(ts, Cs, !0);
-         ks.utilityLayerScene.activeCamera = ts.activeCamera;
-         let os = Ks.FindMainCamera(ts.frameGraph);
-         !os && ts.cameras.length > 0 && (os = ts.cameras[0]), os && (ks.setRenderCamera(os), ks.utilityLayerScene.activeCamera = os);
- ... (6 more removed lines; see GitHub link above)
+       static Transpose(bb) {
+         const Lb = new Tb;
+         return Tb.TransposeToRef(bb, Lb), Lb
+       }
+       static TransposeToRef(bb, Lb) {
+         const Qb = bb.m,
+           Yb = Qb[0],
+           Vb = Qb[4],
+           Hb = Qb[8],
+           Sb = Qb[12],
+           rb = Qb[1],
+           fb = Qb[5],
+           mb = Qb[9],
+           Ab = Qb[13],
+           Fb = Qb[2],
+           wb = Qb[6],
+ ... (37 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L914-L1024` → after: `L2744-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2744-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2744-L2761) · [Before (L914-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L914-L1024)

```diff
-     function ys(ss, Cs, Es, Ps) {
-       let Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         hs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         ps = arguments.length > 7 ? arguments[7] : void 0,
-         qs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Ms = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         ws = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         Xs = arguments.length > 11 ? arguments[11] : void 0,
-         As = arguments.length > 12 ? arguments[12] : void 0,
-         Ss = arguments.length > 13 ? arguments[13] : void 0,
-         us = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         ns = arguments.length > 15 ? arguments[15] : void 0;
-       const vs = Cs.JY();
-       if (vs.frameGraph) return void is(vs.frameGraph, Cs, Es, Os, zs, hs, ps, Xs, Ss, !Ps).then((ss => {
-         Ps && Ps(ss)
- ... (95 more removed lines; see GitHub link above)
+     function Nb() {
+       lb || (lb = !0, Object.defineProperties(Fb.prototype, {
+         dimension: {
+           value: [2]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(wb.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Xb.prototype, {
+ ... (2 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1026-L1040` → after: `L2763-L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2763-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2763-L2768) · [Before (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L1026-L1040)

```diff
-         As = zs || fs.DumpData,
-         Ss = ss.tasks,
-         us = Ss.length,
-         ns = ss.pausedExecution,
-         ls = xs.getCaps().parallelShaderCompile;
-       Ds.setBackBufferTextures(0, 0, {
-         size: Xs,
-         options: {
-           createMipMaps: !1,
-           samples: os,
-           types: [0],
-           formats: [5],
-           useSRGBBuffers: [!1],
-           creationFlags: [0],
-           labels: ["screenshot color"]
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Gb.prototype, {
+         dimension: {
+           value: [4]
```

#### 116. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1042-L1052` → after: `L2770-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2770-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2770-L2775) · [Before (L1042-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L1042-L1052)

```diff
-         sizeIsPercentage: !1
-       }, {
-         size: Xs,
-         options: {
-           createMipMaps: !1,
-           samples: os,
-           types: [0],
-           formats: [xs.isStencilEnable ? 13 : 14],
-           useSRGBBuffers: [!1],
-           creationFlags: [0],
-           labels: ["screenshot depth"]
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Tb.prototype, {
+         dimension: {
+           value: [4, 4]
```

#### 117. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1054-L1092` → after: `L2777-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2777-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2777-L2780) · [Before (L1054-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L1054-L1092)

```diff
-         sizeIsPercentage: !1
-       });
-       let Gs = Ms;
-       if (Es) {
-         const Cs = new vs("fxaa", ss);
-         Cs.sourceTexture = Gs, Gs = Cs.outputTexture, ss.addTask(Cs)
-       }
-       if (Ts !== Hs || ws !== qs) {
-         const Cs = new Vs("pass", ss);
-         Cs.sourceTexture = Gs, Cs.targetTexture = ss.textureManager.createRenderTargetTexture("pass_output", {
-           size: {
-             width: Ts,
-             height: ws
-           },
-           options: {
-             createMipMaps: !1,
- ... (23 more removed lines; see GitHub link above)
+         rank: {
+           value: 2
+         }
+       }), (0, mb.e)("BABYLON.Vector2", Fb), (0, mb.e)("BABYLON.Vector3", wb), (0, mb.e)("BABYLON.Vector4", Xb), (0, mb.e)("BABYLON.Matrix", Tb))
```

#### 118. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1094-L1108` → after: `L2782-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2782-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2782-L2799) · [Before (L1094-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L1094-L1108)

```diff
- 
-     function rs(ss, Cs, ts) {
-       let ks = 0,
-         os = 0,
-         Es = 0,
-         Ps = 0;
-       if ("object" === typeof ts) {
-         const Os = ts.precision ? Math.abs(ts.precision) : 1;
-         ts.width && ts.height ? (ks = ts.height * Os, os = ts.width * Os) : ts.width && !ts.height ? (os = ts.width * Os, ks = Math.round(os / ss.getAspectRatio(Cs))) : ts.height && !ts.width ? (ks = ts.height * Os, os = Math.round(ks * ss.getAspectRatio(Cs))) : (os = Math.round( … [truncated]
-       } else isNaN(ts) || (ks = ts, os = ts, Es = ts, Ps = ts);
-       return os && (os = Math.floor(os)), ks && (ks = Math.floor(ks)), Es && (Es = Math.floor(Es)), Ps && (Ps = Math.floor(Ps)), {
-         height: 0 | ks,
-         width: 0 | os,
-         finalWidth: 0 | Es,
-         finalHeight: 0 | Ps
+   },
+   40655: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     const Yb = "undefined" !== typeof WeakRef;
+     class Vb {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = arguments.length > 2 ? arguments[2] : void 0,
+           Yb = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(bb, Lb, Qb, Yb)
+       }
+       initialize(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = arguments.length > 2 ? arguments[2] : void 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1111-L1124` → after: `L2802-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2802-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2802-L2916) · [Before (L1111-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L1111-L1124)

```diff
-     const Zs = {
-       CreateScreenshot: Ls,
-       CreateScreenshotAsync: gs,
-       CreateScreenshotWithResizeAsync: Us,
-       CreateScreenshotUsingRenderTarget: ys,
-       CreateScreenshotUsingRenderTargetAsync: Ws,
-       CreateScreenshotForFrameGraphAsync: is
-     };
-     let Qs = !1;
- 
-     function Is() {
-       if (Qs) return;
-       Qs = !0;
-       qs.h.CreateScreenshot = Ls, qs.h.CreateScreenshotAsync = gs, qs.h.CreateScreenshotUsingRenderTarget = ys, qs.h.CreateScreenshotUsingRenderTargetAsync = Ws
+     class Hb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = bb, this.mask = Lb, this.scope = Qb, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(bb)
+       }
+     }
+     class Sb {
+       static FromPromise(bb, Lb) {
+         const Qb = new Sb;
+         return bb.then((bb => {
+           Qb.notifyObservers(bb)
+         })).catch((bb => {
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   40833: (ss, Cs, ts) => {
+   40749: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L45` → after: `L765-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L765-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/298.js#L765-L784) · [Before (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/298.js#L8-L45)

```diff
-     var ks = ts(40841);
-     class os {
-       static GetPlanes(ss) {
-         const Cs = [];
-         for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
-         return os.GetPlanesToRef(ss, Cs), Cs
-       }
-       static GetNearPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
-       }
-       static GetFarPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
-       }
-       static GetLeftPlaneToRef(ss, Cs) {
- ... (22 more removed lines; see GitHub link above)
+     const Hb = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function Sb(bb, Lb) {
+       const Qb = Hb.map((Qb => function(bb, Lb, Qb) {
+         const Yb = bb[Lb];
+         if ("function" !== typeof Yb) return null;
+         const Vb = function() {
+           const Yb = bb.length,
+             Hb = Vb.previous.apply(bb, arguments);
+           return Qb(Lb, Yb), Hb
+         };
+         return Yb.next = Vb, Vb.previous = Yb, bb[Lb] = Vb, () => {
+           const Qb = Vb.previous;
+           if (!Qb) return;
+           const Yb = Vb.next;
+           Yb ? (Qb.next = Yb, Yb.previous = Qb) : (Qb.next = void 0, bb[Lb] = Qb), Vb.next = void 0, Vb.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L49` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/298.js#L788) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/298.js#L49)

```diff
-   40841: (ss, Cs, ts) => {
+   40674: (bb, Lb, Qb) => {
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L51-L189` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/298.js#L790) · [Before (L51-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/298.js#L51-L189)

```diff
-       c: () => os
-     });
-     var ks = ts(40170);
-     class os {
-       constructor(ss, Cs, ts, os) {
-         this.normal = new ks.r(ss, Cs, ts), this.d = os
-       }
-       xOs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
- ... (123 more removed lines; see GitHub link above)
+       c: () => Hb,
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L192-L257` → after: `L793-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/298.js#L793-L801) · [Before (L192-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/298.js#L192-L257)

```diff
-     class ks {
-       static _CheckLimit(ss, Cs) {
-         let ts = ks._LogLimitOutputs[ss];
-         return ts ? ts.current++ : (ts = {
-           limit: Cs,
-           current: 1
-         }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
-       }
-       static _GenerateLimitMessage(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const ts = ks._LogLimitOutputs[ss];
-         if (!ts || !ks.MessageLimitReached) return;
-         const os = this._Levels[Cs];
-         ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
-       }
-       static _AddLogEntry(ss) {
- ... (50 more removed lines; see GitHub link above)
+     const Yb = {};
+ 
+     function Vb(bb, Lb) {
+       Yb[bb] = Lb
+     }
+ 
+     function Hb(bb) {
+       return Yb[bb]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [298, 299];
+ export const ids = [299];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L16` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L4-L16)

```diff
-   67151: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       RegisterShaderMaterial: () => ks.d,
-       ShaderMaterial: () => ks.q,
-       ShaderMaterialCreateFromSnippetAsync: () => ks.g,
-       ShaderMaterialParse: () => ks.p,
-       ShaderMaterialParseFromFileAsync: () => ks.k,
-       ShaderMaterialParseFromSnippetAsync: () => ks.m
-     });
-     var ks = ts(44028);
-     (0, ks.d)()
-   },
-   40833: (ss, Cs, ts) => {
+   40647: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20-L150` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L8-L23) · [Before (L20-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L20-L150)

```diff
-     var ks = ts(40841);
-     class os {
-       static GetPlanes(ss) {
-         const Cs = [];
-         for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
-         return os.GetPlanesToRef(ss, Cs), Cs
-       }
-       static GetNearPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
-       }
-       static GetFarPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
-       }
-       static GetLeftPlaneToRef(ss, Cs) {
- ... (115 more removed lines; see GitHub link above)
+     var Yb = Qb(40655);
+     class Vb {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
+   },
+   42357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(42366);
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L183` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L56) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L183)

```diff
-             ks.e.Warn(zs.message)
+             Yb.d.Warn(fb.message)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L189` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L62) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L189)

```diff
-   40984: (ss, Cs, ts) => {
+   41507: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L193` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L66) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L193)

```diff
-         return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L223` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L96) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L223)

```diff
-         const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
+         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L238` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/299.js#L111) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/299.js#L238)

```diff
-         const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
+         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   41655: (ss, Cs, ts) => {
+   40697: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L16154` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L7-L12) · [Before (L8-L16154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L8-L16154)

```diff
-       h: () => Os,
-       k: () => hs,
-       m: () => xs,
-       q: () => Ds,
-       r: () => ps
-     });
-     const ks = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       os = [0, 1, 2, 0, 2, 3],
-       Es = [4, 5];
- 
-     function Ps(ss, Cs, ts, ks, os) {
-       for (let Ps = 0; Ps < 6; Ps++) Es.includes(Ps) === os && qs(ss, Cs, ts, ks, Ps)
-     }
- 
-     function Os(ss, Cs, ts, ks) {
-       for (let os = 0; os < 6; os++) qs(ss, Cs, ts, ks, os)
- ... (16131 more removed lines; see GitHub link above)
+       e: () => Sb,
+       g: () => Vb
+     });
+     const Yb = 1024,
+       Vb = 16,
+       Hb = 36e4;
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16156-L16166` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L14-L15) · [Before (L16156-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16156-L16166)

```diff
-       constructor() {
-         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
-       }
-       index(ss) {
-         this.indexed = !0;
-         for (const Cs of XC)
-           for (const ts of eT(Cs)) {
-             const Cs = ss.blockNameToBlockId(ts, !0),
-               ks = jT(ts);
-             null !== Cs && ks.length > 0 && (this.offsetsList.push(ks), this.offsetsIndexById[Cs] = this.offsetsList.length)
-           }
+       constructor(bb) {
+         this.boneCount = bb, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Array(3 * bb), this.scale = new Float64Array(3 * bb).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16168-L16196` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L17-L24) · [Before (L16168-L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16168-L16196)

```diff
-       onAfterRender(ss, Cs) {
-         this.indexed || this.index(ss);
-         const ts = performance.now();
-         if (ts - this.lastCheckMs < 100) return;
-         this.lastCheckMs = ts, this.checks++;
-         const ks = Qq.f.Zx,
-           [os, Es, Ps] = NT(Cs, ks);
-         let Os = !1;
-         const zs = [];
-         let hs = 0;
-         for (let ps = os - 2; ps <= os + 2; ps++)
-           for (let Cs = Es - 1; Cs <= Es + 1; Cs++)
-             for (let os = Ps - 2; os <= Ps + 2; os++) {
-               const Es = hs++,
-                 Ps = mT(ps, Cs, os),
-                 xs = ss.getChunkVersion(ps, Cs, os);
- ... (13 more removed lines; see GitHub link above)
+       clampToLimits() {
+         for (let bb = 0; bb < this.boneCount; bb++)
+           if (0 !== this.touched[bb])
+             for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) {
+               const bb = this.rotation[Lb],
+                 Qb = this.position[Lb],
+                 Sb = this.scale[Lb];
+               bb >= -36e4 && bb <= Hb || (this.rotation[Lb] = fb(bb, Hb)), Qb >= -1024 && Qb <= Yb || (this.position[Lb] = fb(Qb, Yb)), Sb >= -Vb && Sb <= Vb || (this.scale[Lb] = fb(Sb, Vb, 1))
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16205-L16224` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L27-L31) · [Before (L16205-L16224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16205-L16224)

```diff
-       dispose(ss) {
-         this.clearMeshes(ss), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
-       }
-       scanDue(ss, Cs) {
-         const ts = Math.max(Cs.findIndex((ss => {
-           let {
-             slot: Cs
-           } = ss;
-           return Cs >= this.scanFrom
-         })), 0);
-         let ks = 96;
-         for (let os = 0; os < Cs.length; os++) {
-           const {
-             slot: Es,
-             entry: Ps,
-             origin: Os
- ... (4 more removed lines; see GitHub link above)
+       reset() {
+         for (let bb = 0; bb < this.boneCount; bb++)
+           if (0 !== this.touched[bb]) {
+             this.touched[bb] = 0;
+             for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) this.rotation[Lb] = 0, this.position[Lb] = 0, this.scale[Lb] = 1
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16326-L16379` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L36-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L36-L52) · [Before (L16326-L16379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16326-L16379)

```diff
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PM;
-         this.style = ss, this.particles = null, this.points = new Float32Array(800), this.budget = EM, this.lastMs = 0
-       }
-       static blade() {
-         return new hM(OM)
-       }
-       oM(ss, Cs) {
-         const ts = Math.min(Cs.arcStruck, Cs.arcPoints.length);
-         this.draw(ss, [Cs.arcFrom, ...Cs.arcPoints], Cs.arcPoints.slice(0, ts))
-       }
-       onBlade(ss, Cs) {
-         const [ts, ks, os] = Cs.bladeCentre, [Es, Ps] = Cs.bladeFacing, Os = ts - 1.5 * Es, zs = os - 1.5 * Ps, hs = Math.atan2(Ps, Es), ps = [];
-         for (let xs = 0; xs <= 8; xs++) {
-           const ss = hs - zM / 2 + zM * xs / 8;
-           ps.push([Os + 2.5 * Math.cos(ss), ks, zs + 2.5 * Math.sin(ss)])
- ... (38 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Arra … [truncated]
+       }
+       touch(bb, Lb, Qb) {
+         0 === this.touched[bb] && (this.touched[bb] = 1, this.touchedBones[this.touchedCount++] = bb), this.boneWeight[bb] += Lb, Qb && (this.overrides[bb] = 1)
+       }
+       applyTo(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let Vb = 0; Vb < this.touchedCount; Vb++) {
+           const Hb = this.touchedBones[Vb],
+             Sb = this.boneWeight[Hb];
+           if (Qb || 1 === this.overrides[Hb]) {
+             const Qb = Lb * Math.min(1, Sb);
+             for (let Lb = 3 * Hb; Lb < 3 * Hb + 3; Lb++) bb.rotation[Lb] += (this.rotation[Lb] / Sb - bb.rotation[Lb]) * Qb, bb.position[Lb] += (this.position[Lb] / Sb - bb.position[Lb]) * Qb, bb.scale[Lb] += (1 + this.scaleDelta[Lb] / Sb - bb.scale[Lb]) * Qb
+           } else {
+             const Qb = Yb && Sb > 1 ? Lb / Sb : Lb;
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16381-L16385` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L54) · [Before (L16381-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16381-L16385)

```diff
-         }));
-         const Ts = Math.floor(10 * zs);
-         for (let Ms = 0; Ms < Os; Ms++) {
-           const [ss, Cs, ks] = ts[Ms];
-           for (let ts = 0; ts < Ts && fs < EM; ts++) Hs(ss, Cs, ks, 2.5)
+           bb.touched[Hb] = 1
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16486-L16518` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L57-L61) · [Before (L16486-L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16486-L16518)

```diff
-       oM(ss, Cs) {
-         for (const [ts, ks] of Cs.baf2JetFlames) ss.isLocalPlayer(ts) || (ks ? this.lit.add(ts) : this.lit.delete(ts))
-       }
-       onAfterRender(ss, Cs) {
-         const ts = performance.now(),
-           ks = this.hold.lit(this.selfThrusting(ss, Cs), ts);
-         for (const [os, Es] of this.flames)(os === Cs ? ks : this.lit.has(os)) || this.setEmitting(Es, !1), os === Cs || ss.getPositionView(os) ? !Es.emitting && ts - Es.offAt >= 1300 && (Es.particles.stop(), this.flames.delete(os)) : (Es.particles.dispose(), this.flames.delete(o … [truncated]
-         ks && this.draw(ss, Cs, Cs);
-         for (const os of this.lit) this.draw(ss, Cs, os)
-       }
-       dispose() {
-         for (const ss of this.flames.values()) ss.particles.dispose();
-         this.flames.clear(), this.lit.clear()
-       }
-       selfThrusting(ss, Cs) {
-         var ts;
- ... (17 more removed lines; see GitHub link above)
+       clear() {
+         for (let bb = 0; bb < this.touchedCount; bb++) {
+           const Lb = this.touchedBones[bb];
+           this.touched[Lb] = 0, this.overrides[Lb] = 0, this.boneWeight[Lb] = 0;
+           for (let bb = 3 * Lb; bb < 3 * Lb + 3; bb++) this.rotation[bb] = 0, this.position[bb] = 0, this.scaleDelta[bb] = 0
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16520-L16537` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L63) · [Before (L16520-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16520-L16537)

```diff
-         const Os = null !== (ks = this.flames.get(ts)) && void 0 !== ks ? ks : this.create(ss, ts, Es),
-           zs = null !== (os = ss.getDrawnHeading(ts)) && void 0 !== os ? os : 0,
-           hs = this.at;
-         hs[0] = Es[0] - .35 * Math.sin(zs), hs[1] = Es[1] + 1.05, hs[2] = Es[2] - .35 * Math.cos(zs), Os.particles.moveTo(hs), this.setEmitting(Os, !0)
-       }
-       setEmitting(ss, Cs) {
-         ss.emitting !== Cs && (ss.emitting = Cs, Cs || (ss.offAt = performance.now()), ss.particles.setEmitRate(Cs ? 60 : 0))
-       }
-       create(ss, Cs, ts) {
-         const ks = {
-           particles: ss.createParticles(TM, {
-             pos: ts,
-             half: HM
-           }),
-           emitting: !1,
-           offAt: performance.now()
- ... (2 more removed lines; see GitHub link above)
+         this.touchedCount = 0
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16541-L16542` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L67-L69) · [Before (L16541-L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16541-L16542)

```diff
-     function wM(ss) {
-       return "Reactor Frame" === et("reactor", ss)
+     function fb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(bb) ? Qb : Math.min(Lb, Math.max(-Lb, bb))
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16546` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L83-L84) · [Before (L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16546)

```diff
-       return Bt("reactor", ss) && !wM(ss) && (ss.startsWith("Reactor Glass") || ss.startsWith("Reactor Port"))
+       if ("HV" in bb) return gb.createAnimationScript(bb);
+       return new Ab(bb).createAnimationScript()
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16548-L16590` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L86-L89) · [Before (L16548-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16548-L16590)

```diff
-     const AM = "baf2Goal";
-     class SM {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [So.j.subscribe("setDirectionArrow", (ss => {
-           let {
-             id: Cs,
-             position: ts
-           } = ss;
-           Cs === AM && (this.goal = ts, this.checkedAt = -1 / 0)
-         })), So.j.subscribe("clearDirectionArrow", (ss => {
-           let {
-             id: Cs
-           } = ss;
-           null !== Cs && Cs !== AM || (this.goal = null, this.open = null)
-         }))]
-       }
- ... (27 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb, Qb, Vb) {
+       const Hb = bb.HV <= 0 ? 1 : Lb + Qb * Math.max(0, Vb) / bb.HV;
+       return bb.SV === Yb.n.LoopOnLastFrame ? Hb % 1 : bb.SV === Yb.n.NoLoop && Hb >= 1 ? null : Math.min(1, Hb)
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16593-L16613` → after: `L92-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L92-L102) · [Before (L16593-L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16593-L16613)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.lV = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((ss => {
-           for (const Cs of ss) Cs.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Cs.target, Cs.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.Nf || this.clear()
-         }, window.addEventListener("resize", this.lV)
-       }
-       onAfterRender(ss, Cs) {
-         var ts;
-         this.api = ss, this.project = null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.projectWorldPosToScreenPos) && void 0 !== ts ? ts : null, this.queued || this.Nf || (this.queued = !0, queueMicrotask(this.run))
-       }
-       dispose() {
- ... (5 more removed lines; see GitHub link above)
+       createAnimationScript(bb) {
+         const {
+           HV: Lb,
+           loop: Qb,
+           rV: Yb
+         } = bb;
+         return {
+           HV: Math.round(Lb),
+           SV: this.createLoopMode(null !== Qb && void 0 !== Qb && Qb),
+           rV: this.createNodeSkeletonAnimationScript(null !== Yb && void 0 !== Yb ? Yb : null)
+         }
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16615-L16635` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L104-L111) · [Before (L16615-L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16615-L16635)

```diff
-       clear() {
-         for (const Es of this.moved.keys()) Es.isConnected || this.moved.delete(Es);
-         for (const Es of this.sideLabels.keys()) Es.isConnected || this.sideLabels.delete(Es);
-         if (0 === this.arrows.length) return;
-         const ss = performance.now(),
-           Cs = ss - this.refreshedAt > 1e3;
-         Cs && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
-         const ts = this.trackerBox(),
-           ks = this.barsBox(),
-           os = this.toastBox(Cs);
-         (ts || ks || os) && Cs && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
-         for (let Es = 0; Es < this.arrows.length; Es++) {
-           const Cs = this.arrows[Es];
-           this.labelOffsets.set(Cs, this.runLabelAside(Cs, ss));
-           const Ps = (ts ? this.shiftLeftOf(Cs, ts) : 0) || this.shiftOnScreen(Cs),
-             Os = Math.min(ks ? this.liftAbove(Cs, ks, Ps) : 0, os ? this.liftAbove(Cs, os, Ps) : 0),
- ... (5 more removed lines; see GitHub link above)
+       createLoopMode(bb) {
+         switch (bb) {
+           case !1:
+             return Yb.n.NoLoop;
+           case !0:
+             return Yb.n.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return Yb.n.HoldOnLastFrame
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16638-L16653` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L115-L120) · [Before (L16638-L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16638-L16653)

```diff
-       trackerBox() {
-         var ss, Cs;
-         const ts = null !== (ss = this.tracker) && void 0 !== ss && ss.isConnected ? this.tracker : null !== (Cs = this.trackers[0]) && void 0 !== Cs ? Cs : null;
-         if (ts !== this.tracker && this.watch(ts), this.boxStale && ts) {
-           var ks, os, Es;
-           this.boxStale = !1;
-           const ss = ts.closest(".NoRoom") ? null : ts.getBoundingClientRect(),
-             Cs = ss && ss.width > 0 ? null === (ks = this.hud) || void 0 === ks ? void 0 : ks.getBoundingClientRect() : void 0,
-             Ps = ss && Cs ? Math.max(ss.top, Cs.top) : null !== (os = null === ss || void 0 === ss ? void 0 : ss.top) && void 0 !== os ? os : 0,
-             Os = ss && Cs ? Math.min(ss.bottom, Cs.bottom) : null !== (Es = null === ss || void 0 === ss ? void 0 : ss.bottom) && void 0 !== Es ? Es : 0;
-           this.box = ss && ss.width > 0 && Os > Ps ? {
-             left: ss.left,
-             top: Ps,
-             right: ss.right,
-             bottom: Os
-           } : null
+       createNodeSkeletonAnimationScript(bb) {
+         if (null === bb) return null;
+         const Lb = {};
+         for (const Qb in bb) {
+           const Yb = bb[Qb];
+           Lb[Qb] = this.createNodeAnimationScript(Yb)
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16655` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L122) · [Before (L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16655)

```diff
-         return ts ? this.box : null
+         return Lb
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16657-L16667` → after: `L124-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L124-L131) · [Before (L16657-L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16657-L16667)

```diff
-       barsBox() {
-         if (this.barsStale) {
-           var ss;
-           this.barsStale = !1;
-           const Cs = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
-           this.bars = Cs && Cs.width > 0 && Cs.height > 0 ? {
-             left: Cs.left,
-             top: Cs.top,
-             right: Cs.right,
-             bottom: Cs.bottom
-           } : null
+       createNodeAnimationScript(bb) {
+         const {
+           timeline: Lb
+         } = bb, Qb = Lb.filter((bb => Number.isFinite(bb.timeFraction)));
+         return Qb.sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(Qb, "rotation", Xb),
+           position: this.createTimelineFromKeyframes(Qb, "position", Tb),
+           scale: this.createTimelineFromKeyframes(Qb, "scale", Tb, ib)
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16671-L16682` → after: `L134-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L134-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L134-L154) · [Before (L16671-L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16671-L16682)

```diff
-       toastBox(ss) {
-         var Cs;
-         const ts = null !== (Cs = this.toasts[0]) && void 0 !== Cs ? Cs : null;
-         if (ts !== this.toastEl || ss && ts) {
-           this.toastEl = ts;
-           const ss = null === ts || void 0 === ts ? void 0 : ts.getBoundingClientRect();
-           this.toast = ss && ss.width > 0 && ss.height > 0 ? {
-             left: ss.left,
-             top: ss.top,
-             right: ss.right,
-             bottom: ss.bottom
-           } : null
+       createTimelineFromKeyframes(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb => bb;
+         const Vb = [];
+         for (const mb of bb) {
+           const bb = mb[Lb];
+           if (bb) {
+             const Lb = this.createAnimationFrameWithoutPrecomputes(mb.timeFraction, bb, Yb);
+             Fb(Lb) && Vb.push(Lb)
+           }
+         }
+         const Hb = [];
+         for (let mb = 0; mb < Vb.length; mb++) {
+           var Sb, rb, fb;
+           const bb = Vb[mb],
+             Lb = null !== (Sb = Vb[mb - 1]) && void 0 !== Sb ? Sb : bb,
+             Yb = null !== (rb = Vb[mb + 1]) && void 0 !== rb ? rb : bb,
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16684` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L156) · [Before (L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16684)

```diff
-         return this.toast
+         return Hb
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16686` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L158-L159) · [Before (L16686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16686)

```diff
-       liftAbove(ss, Cs, ts) {
+       createAnimationFrameWithoutPrecomputes(bb, Lb, Qb) {
+         let Yb, Vb, Hb = null;
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16688-L16696` → after: `L161-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L161-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L161-L171) · [Before (L16688-L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16688-L16696)

```diff
-         const os = this.anchorOf(ss);
-         if (!os) return 0;
-         const Es = os.x + ts + (null !== (ks = this.labelOffsets.get(ss)) && void 0 !== ks ? ks : 0),
-           {
-             halfWidth: Ps,
-             labelled: Os
-           } = this.extentOf(ss),
-           zs = os.y + this.em * (Os ? 6.2 : 3);
-         return zs < Cs.top - 6 || Es + Ps < Cs.left - 6 || Es - Ps > Cs.right + 6 ? 0 : Cs.top - 6 - zs
+         if ("object" === typeof Lb && "point" in Lb) Hb = null !== (Sb = Lb.AV) && void 0 !== Sb ? Sb : null, Yb = Lb.point, Vb = Lb.point;
+         else if ("object" === typeof Lb && "pre" in Lb) {
+           var rb;
+           Hb = null !== (rb = Lb.AV) && void 0 !== rb ? rb : null, Yb = Lb.pre, Vb = Lb.post
+         } else Yb = Lb, Vb = Lb;
+         return {
+           timeFraction: bb,
+           AV: this.createLerpMode(Hb),
+           pre: Qb(Yb),
+           post: Qb(Vb)
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16698-L16705` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L173-L174) · [Before (L16698-L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16698-L16705)

```diff
-       watch(ss) {
-         var Cs, ts;
-         this.tracker && this.sizes.unobserve(this.tracker), null === (Cs = this.hud) || void 0 === Cs || Cs.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ss, this.hud = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.closest(". … [truncated]
-           passive: !0
-         }), this.hudStyle.observe(this.hud, {
-           attributes: !0,
-           attributeFilter: ["style", "class"]
-         }))
+       createLerpMode(bb) {
+         return null === bb ? Yb.k.Linear : mb.LERP_MODE_SCHEMA_MAPPING[bb]
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16707-L16717` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L176-L183) · [Before (L16707-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16707-L16717)

```diff
-       shiftLeftOf(ss, Cs) {
-         var ts;
-         const ks = this.anchorOf(ss);
-         if (!ks) return 0;
-         const {
-           y: os
-         } = ks, Es = ks.x + (null !== (ts = this.labelOffsets.get(ss)) && void 0 !== ts ? ts : 0), Ps = this.em, {
-           halfWidth: Os,
-           labelled: zs
-         } = this.extentOf(ss), hs = os - Ps, ps = Es + Os;
-         return os + Ps * (zs ? 6.2 : 3) < Cs.top || hs > Cs.bottom || ps < Cs.left - 6 || Es - Os > Cs.right ? 0 : Math.max(Cs.left - 6 - ps, 6 - (Es - Os))
+     }
+     mb.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Yb.k.Linear,
+       "catmull-rom-spline": Yb.k.CatmullRomSpline
+     };
+     class Ab {
+       constructor(bb) {
+         this.animationSchema = bb
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16719-L16722` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L185) · [Before (L16719-L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16719-L16722)

```diff
-       shiftOnScreen(ss) {
-         var Cs;
-         const ts = this.anchorOf(ss);
-         if (!ts) return 0;
+       createAnimationScript() {
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16724-L16726` → after: `L187-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L187-L195) · [Before (L16724-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16724-L16726)

```diff
-           halfWidth: ks
-         } = this.extentOf(ss), os = ts.x + (null !== (Cs = this.labelOffsets.get(ss)) && void 0 !== Cs ? Cs : 0), Es = os + ks - (this.innerWidth - 6);
-         return Es > 0 ? -Es : Math.max(0, 6 - (os - ks))
+           animation_length: bb,
+           loop: Lb,
+           bones: Qb
+         } = this.animationSchema;
+         return {
+           HV: Math.round(1e3 * bb),
+           SV: this.createLoopMode(null !== Lb && void 0 !== Lb && Lb),
+           rV: this.createNodeSkeletonAnimationScript(null !== Qb && void 0 !== Qb ? Qb : null)
+         }
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16728-L16738` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L197-L206) · [Before (L16728-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16728-L16738)

```diff
-       runLabelAside(ss, Cs) {
-         var ts;
-         let ks = null;
-         for (let Ps = 0; Ps < ss.children.length; Ps++) ss.children[Ps].classList.contains("DirectionArrowLabel") && (ks = ss.children[Ps]);
-         if (!ks) return 0;
-         const os = ss.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ss) : null,
-           Es = (os && this.api ? this.side.sideOf(this.api, {
-             x: os.x / this.innerWidth * 100,
-             y: os.y / this.innerHeight * 100
-           }, Cs, this.project) : 0) * this.halfWidthOf(ks);
-         return Es !== (null !== (ts = this.sideLabels.get(ks)) && void 0 !== ts ? ts : 0) && (ks.style.transform = 0 === Es ? "" : `translateX(-50%) translateX(${Es}px)`, 0 === Es ? this.sideLabels.delete(ks) : this.sideLabels.set(ks, Es)), Es
+       createLoopMode(bb) {
+         switch (bb) {
+           case !1:
+             return Yb.n.NoLoop;
+           case !0:
+             return Yb.n.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return Yb.n.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${bb}`)
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16740-L16746` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L208-L213) · [Before (L16740-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16740-L16746)

```diff
-       extentOf(ss) {
-         let Cs = this.em,
-           ts = !1;
-         for (let ks = 0; ks < ss.children.length; ks++) {
-           const os = ss.children[ks],
-             Es = os.classList.contains("DirectionArrowLabel");
-           ts ||= Es, (Es || os.classList.contains("DirectionArrowDistance")) && (Cs = Math.max(Cs, this.halfWidthOf(os)))
+       createNodeSkeletonAnimationScript(bb) {
+         if (null === bb) return null;
+         const Lb = {};
+         for (const Qb in bb) {
+           const Yb = bb[Qb];
+           Lb[Qb] = this.createNodeAnimationScript(Yb)
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16749-L16750` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L224-L226) · [Before (L16749-L16750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16749-L16750)

```diff
-           halfWidth: Cs,
-           labelled: ts
+           rotation: this.createAnimationTimeline(null !== Lb && void 0 !== Lb ? Lb : null, lb, Xb, !0),
+           position: this.createAnimationTimeline(null !== Qb && void 0 !== Qb ? Qb : null, sb, Tb, !1),
+           scale: this.createAnimationTimeline(null !== Yb && void 0 !== Yb ? Yb : null, kb, Tb, !1)
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16753-L16755` → after: `L229-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L229-L265) · [Before (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16753-L16755)

```diff
-       halfWidthOf(ss) {
-         let Cs = this.halfWidths.get(ss);
-         return void 0 === Cs && (Cs = ss.offsetWidth / 2, this.halfWidths.set(ss, Cs), this.sizes.observe(ss), this.labels.add(ss)), Cs
+       createAnimationTimeline(bb, Lb, Qb, Yb) {
+         if (null === bb) return [];
+         (Array.isArray(bb) || "number" === typeof bb) && (bb = {
+           "0.0": bb
+         });
+         const Vb = Object.entries(bb).map((bb => {
+           let [Qb, Yb] = bb;
+           const Vb = Number(Qb) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(Vb, Yb, Lb)
+         })).filter(Fb);
+         Vb.sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)), Yb && function(bb) {
+           for (let Lb = 1; Lb < bb.length; Lb++) {
+             const Qb = bb[Lb - 1].post,
+               Yb = bb[Lb],
+               Vb = xb(Yb.pre),
+               Hb = xb(Yb.post),
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16757-L16758` → after: `L267-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L267-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L267-L281) · [Before (L16757-L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16757-L16758)

```diff
-       forgetGoneLabels() {
-         for (const ss of this.labels) ss.isConnected || (this.sizes.unobserve(ss), this.halfWidths.delete(ss), this.labels.delete(ss))
+       createAnimationFrameWithoutPrecomputes(bb, Lb, Qb) {
+         let Yb, Vb, Hb = null;
+         if ("object" === typeof Lb && "post" in Lb) {
+           var Sb;
+           Hb = null !== (Sb = Lb.lerp_mode) && void 0 !== Sb ? Sb : null, Vb = Qb(Lb.post), Yb = void 0 !== Lb.pre ? Qb(Lb.pre) : Vb
+         } else {
+           const bb = Qb(Lb);
+           Vb = bb, Yb = bb
+         }
+         return {
+           timeFraction: bb,
+           AV: this.createLerpMode(Hb),
+           pre: Yb,
+           post: Vb
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16760-L16773` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L283-L284) · [Before (L16760-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16760-L16773)

```diff
-       anchorOf(ss) {
-         const Cs = ss.style.translate,
-           ts = this.anchors.get(ss);
-         if (ts && ts.translate === Cs && ts.innerWidth === this.innerWidth && ts.innerHeight === this.innerHeight) return ts;
-         const ks = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Cs);
-         if (!ks) return null;
-         const os = {
-           translate: Cs,
-           x: parseFloat(ks[1]) / 100 * this.innerWidth,
-           y: parseFloat(ks[2]) / 100 * this.innerHeight,
-           innerWidth: this.innerWidth,
-           innerHeight: this.innerHeight
-         };
-         return this.anchors.set(ss, os), os
+       createLerpMode(bb) {
+         return null === bb ? Yb.k.Linear : Ab.LERP_MODE_SCHEMA_MAPPING[bb]
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16812-L16820` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L289) · [Before (L16812-L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16812-L16820)

```diff
-       return Cs => {
-         let ts = 0;
-         for (const ks of ss.getInventoryItems())(null === ks || void 0 === ks ? void 0 : ks.name) === Cs && (ts += null === ks.amount ? 1 : Math.max(ks.amount, 0));
-         return ts
-       }
-     }
- 
-     function GM(ss, Cs, ts, ks) {
-       ss.getClientOption(Cs, "canCraft") && "inventory" !== zo.c.get("openInGameMenuName") && (lM.open(ts, ks.get(), VM(ss)), So.j.vx("toggleMenu", `inventory|${ts}`))
+       return Number.isFinite(bb.timeFraction) && wb(bb.pre) && wb(bb.post)
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16826-L16838` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L293) · [Before (L16826-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16826-L16838)

```diff
-       const Cs = (0, pE.e)();
-       ss === aM && Cs === FM || (aM = ss, FM = Cs, (0, uo.s)(function(ss, Cs) {
-         const ts = new Map;
-         for (let ks = ss + 1; ks <= os.length; ks++) {
-           const os = BE(ks, ss, Cs);
-           if (os)
-             for (const Cs of Ms(ks).unlocks) ts.set(Cs, {
-               ...os,
-               stepsAway: ks - ss
-             })
-         }
-         return ts
-       }(ss, Cs)))
+       return Number.isFinite(bb[0]) && Number.isFinite(bb[1]) && Number.isFinite(bb[2])
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16841-L16843` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L296-L304) · [Before (L16841-L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16841-L16843)

```diff
-     function bM() {
-       return (0, uo.w)(FE(Object.keys(vs), vE)), () => {
-         (0, uo.w)([])
+     function Xb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+       const fb = Hb - Lb,
+         mb = Hb - Yb,
+         Ab = rb - Yb,
+         Fb = [null, null, null];
+       for (let wb = 0; wb < Fb.length; wb++) Fb[wb] = Gb(bb[wb], Qb[wb], Vb[wb], Sb[wb], fb, Ab);
+       return {
+         FV: mb,
+         wV: Fb
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16847-L16906` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L308-L312) · [Before (L16847-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16847-L16906)

```diff
-     function cM(ss, Cs, ts) {
-       var ks, os;
-       const Es = ss.getTargetedBlock();
-       if (!Es || ! function(ss, Cs, ts) {
-           if ("Chest" !== Cs) return !1;
-           const ks = ss.split("|")[0];
-           if (!Ct(ks) || 0 === lC[ks].outputSlots.length) return !1;
-           const os = mH(ss);
-           return ts[0] === os[0] && ts[1] === os[1] && ts[2] === os[2]
-         }(ts, null === (ks = ss.LEs(Cs)) || void 0 === ks ? void 0 : ks.name, Es.normal)) return !1;
-       const [Ps, Os, zs] = Es.RT, hs = ss.getBlockId(Ps, Os, zs);
-       return 0 === hs || !0 === (null === (os = Gs.g[hs]) || void 0 === os ? void 0 : os.canBePlacedOver)
-     }
-     var KM = ts(39381);
-     const RM = new Set(Ot.d);
-     class LM {
- ... (44 more removed lines; see GitHub link above)
+     function Gb(bb, Lb, Qb, Yb, Hb, Sb) {
+       return {
+         GV: Vb.b.computeShortestRotation(bb, Qb) / Hb,
+         TV: Vb.b.computeShortestRotation(Lb, Yb) / Sb,
+         delta: Vb.b.computeShortestRotation(Lb, Qb)
```

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16911-L16929` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L316-L325) · [Before (L16911-L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16911-L16929)

```diff
-     function yM(ss, Cs) {
-       const ts = [...ss.baf2CoreBankPaused];
-       for (const [os] of ss.baf2CoreBanked) ts.push(os);
-       for (const Ps of os) {
-         for (const {
-             item: ss
-           }
-           of Ps.cost) ts.push(ss);
-         for (const ss of Ps.newDeposits) ts.push(ss.block);
-         for (const ss of Ps.unlocks) ts.push(ss, Vs(ss));
-         Ps.reward && ts.push(Ps.reward);
-         for (const {
-             item: ss
-           }
-           of null !== (ks = null === (Es = Ps.charge) || void 0 === Es ? void 0 : Es.items) && void 0 !== ks ? ks : []) {
-           var ks, Es;
- ... (3 more removed lines; see GitHub link above)
+     function Tb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+       const fb = Hb - Lb,
+         mb = Hb - Yb,
+         Ab = rb - Yb,
+         Fb = [null, null, null];
+       for (let wb = 0; wb < Fb.length; wb++) Fb[wb] = {
+         GV: (Vb[wb] - bb[wb]) / fb,
+         TV: (Sb[wb] - Qb[wb]) / Ab,
+         delta: Vb[wb] - Qb[wb]
+       };
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16931-L16932` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L327-L328) · [Before (L16931-L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L16931-L16932)

```diff
-         message: ss,
-         itemNames: Cs([...new Set(ts)])
+         FV: mb,
+         wV: Fb
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17085-L17515` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L332-L333) · [Before (L17085-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17085-L17515)

```diff
-       function FC() {
-         (0, Oo.o)(), aC(null)
-       }
-       let BC = new Set,
-         bC = !1;
-       const cC = {
-         onCreate: ss => {
-           Ts = ss, Ts.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const Cs of XC) {
-             const ss = lC[Cs].inputSlots ? DO(Ps) : hO(Cs, Ps, Rs, Ms);
-             GC.push((0, Eo.e)(Cs, ss))
-           }
- ... (415 more removed lines; see GitHub link above)
+     function kb(bb) {
+       return ib("number" === typeof bb ? [bb, bb, bb] : bb)
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17528-L17529` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L337) · [Before (L17528-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17528-L17529)

```diff
-       const Cs = (0, Es.b)(ss);
-       return (0, ks.qc)(ss, void 0 === Cs ? void 0 : (0, os.displayNameOf)(Cs))
+       return [ab(bb[0]), ab(bb[1]), ab(bb[2])]
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17532-L17533` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L340-L341) · [Before (L17532-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17532-L17533)

```diff
-     function Os(ss, Cs) {
-       return ss(Ps(Cs))
+     function ab(bb) {
+       return Number.isFinite(bb) ? Math.min(Sb.g, Math.max(-Sb.g, bb)) : bb
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17535-L17569` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L343-L346) · [Before (L17535-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17535-L17569)

```diff
-   },
-   41650: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts) {
-       const ks = new Set,
-         os = new ResizeObserver(ts),
-         Es = () => {
-           const Cs = new Set(document.querySelectorAll(ss));
-           let Es = !1;
-           for (const ss of ks) Cs.has(ss) || (os.unobserve(ss), ks.delete(ss), Es = !0);
-           for (const ss of Cs) ks.has(ss) || (os.observe(ss), Ps.observe(ss, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), ks.add(ss));
-           Es && ts()
-         },
-         Ps = new MutationObserver((Cs => {
- ... (19 more removed lines; see GitHub link above)
+ 
+     function lb(bb) {
+       const [Lb, Qb, Yb] = bb, Sb = -(0, Hb.i)(Lb), rb = -(0, Hb.i)(Qb), fb = (0, Hb.i)(Yb), mb = Vb.b.quaternionFromEulerZYX(Sb, rb, fb);
+       return Vb.b.eulerYXZFromQuaternion(mb)
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17571-L17586` → after: `L348-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L348-L352) · [Before (L17571-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17571-L17586)

```diff
-     ts.d(Cs, {
-       b: () => ks
-     })
-   },
-   41635: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Os
-     });
-     var ks = ts(41629);
-     const os = 5,
-       Es = [0, 0, 0],
-       Ps = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
+     Ab.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Yb.k.Linear,
+       catmullrom: Yb.k.CatmullRomSpline
+     };
+     const Nb = 1 / 16;
```

#### 43. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17588-L17594` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L354-L355) · [Before (L17588-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17588-L17594)

```diff
-     function Os(ss, Cs, ts, Os, zs, hs) {
-       let [ps, xs, Ds] = Os;
-       const qs = (ps + .5 - ts[0]) ** 2 + (xs - ts[1]) ** 2 + (Ds + .5 - ts[2]) ** 2;
-       let fs = null;
-       qs <= hs ** 2 && (Es[0] = ps + .5, Es[1] = xs + zs, Es[2] = Ds + .5, fs = Cs.projectWorldPosToViewport(Es));
-       const Hs = null !== fs && fs.x > -os && fs.x < 100 + os && fs.y > -os && fs.y < 100 + os;
-       return (0, ks.f)(ss, !Hs), Hs ? (Ps.x = fs.x, Ps.y = fs.y, Ps.distSq = qs, Ps) : null
+     function sb(bb) {
+       return [-bb[0] * Nb, bb[1] * Nb, bb[2] * Nb]
```

#### 44. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17606-L17607` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L358-L360) · [Before (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17606-L17607)

```diff
-     function Es() {
-       return (0, ks.b)(os)
+     function xb(bb) {
+       const [Lb, Qb, Yb] = bb;
+       return [Lb >= 0 ? Math.PI - Lb : -Math.PI - Lb, zb(Qb + Math.PI), zb(Yb + Math.PI)]
```

#### 45. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17611` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L364) · [Before (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17611)

```diff
-       return (0, ks.d)(os, ss)
+       return Vb.b.mod(bb + Math.PI, 2 * Math.PI) - Math.PI
```

#### 46. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17614-L17615` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L367-L368) · [Before (L17614-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17614-L17615)

```diff
-     function Os() {
-       return (0, ks.c)(os)
+     function Pb(bb, Lb) {
+       return Math.abs(Vb.b.computeShortestRotation(bb[0], Lb[0])) + Math.abs(Vb.b.computeShortestRotation(bb[1], Lb[1])) + Math.abs(Vb.b.computeShortestRotation(bb[2], Lb[2]))
```

#### 47. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17618` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L372) · [Before (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17618)

```diff
-   41629: (ss, Cs, ts) => {
+   40680: (bb, Lb, Qb) => {
```

#### 48. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17621` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L375-L377) · [Before (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17621)

```diff
-       f: () => Es
+       h: () => Hb,
+       k: () => Yb,
+       n: () => Vb
```

#### 49. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17623-L17642` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/300.js#L379-L390) · [Before (L17623-L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/300.js#L17623-L17642)

```diff
-     const ks = new WeakMap;
- 
-     function os(ss) {
-       let Cs = ks.get(ss);
-       return Cs || (Cs = {
-         hidden: ss.hidden,
-         x: NaN,
-         y: NaN
-       }, ks.set(ss, Cs)), Cs
-     }
- 
-     function Es(ss, Cs) {
-       const ts = os(ss);
-       ts.hidden !== Cs && (ts.hidden = Cs, ss.hidden = Cs)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     let Yb = function(bb) {
+         return bb[bb.Linear = 0] = "Linear", bb[bb.CatmullRomSpline = 1] = "CatmullRomSpline", bb
+       }({}),
+       Vb = function(bb) {
+         return bb[bb.NoLoop = 0] = "NoLoop", bb[bb.LoopOnLastFrame = 1] = "LoopOnLastFrame", bb[bb.HoldOnLastFrame = 2] = "HoldOnLastFrame", bb
+       }({}),
+       Hb = function(bb) {
+         return bb[bb.Movement = 0] = "Movement", bb[bb.Action = 1] = "Action", bb[bb.Emote = 2] = "Emote", bb[bb.Custom = 3] = "Custom", bb
+       }({}),
+       Sb = function(bb) {
+         return bb[bb.Start = 0] = "Start", bb[bb.Stop = 1] = "Stop", bb
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/301.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   56005: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       PostMatchWinners: () => fs
+   40741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       Color3: () => Yb.c,
+       c: () => Yb.e
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L171` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/301.js#L9-L10) · [Before (L8-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/301.js#L8-L171)

```diff
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(36597),
-       Os = ts(56007),
-       zs = ts(56009),
-       hs = ts(2418),
-       ps = ts(39719),
-       xs = ts(39725),
-       Ds = ts(1516);
- 
-     function qs(ss) {
-       return Ps.g.openMobLineup(ss)
-     }
-     const fs = (0, ks.memo)((function(ss) {
-       var Cs, ts;
- ... (148 more removed lines; see GitHub link above)
+     var Yb = Qb(40749);
+     (0, Yb.h)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L235` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L4-L7) · [Before (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L4-L235)

```diff
-   56509: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Es
-     });
-     var ks = ts(43692),
-       os = ts(56514);
-     class Es {
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = ts, this.Tps = [], this._maxBlockCapacity = Cs || 64, this._selectionContent = new ks.c(1024), this._creationFunc = ss
-       }
-       update(ss, Cs, ts) {
-         os.e._CreateBlocks(ss, Cs, ts, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       zOs(ss) {
-         for (let Cs = 0; Cs < this.blocks.length; Cs++) {
- ... (216 more removed lines; see GitHub link above)
+   68042: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       DEVTOOLS_SHADERS: () => Hb,
+       registerDevtoolsShader: () => Sb
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L237-L243` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L9-L10) · [Before (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L237-L243)

```diff
-     var ks = ts(40179),
-       os = ts(40170),
-       Es = ts(40182),
-       Ps = ts(43856),
-       Os = ts(43714),
-       zs = ts(40194),
-       hs = ts(43758);
+     var Yb = Qb(44028),
+       Vb = Qb(40765);
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L245-L417` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L12-L15) · [Before (L245-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L245-L417)

```diff
-       internalPickerForMesh: void 0
-     };
-     class xs {
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ks.d;
-         this.origin = ss, this.direction = Cs, this.length = ts, this.epsilon = os
-       }
-       clone() {
-         return new xs(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const ks = xs._TmpVector3[0].Bks(ss.x - ts, ss.y - ts, ss.z - ts),
-           os = xs._TmpVector3[1].Bks(Cs.x + ts, Cs.y + ts, Cs.z + ts);
-         let Es, Ps, Os, zs, hs = 0,
- ... (157 more removed lines; see GitHub link above)
+       devtoolsNormal: function(bb) {
+         return {
+           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.g)(bb,"normal","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"vec3","normalColor",`abs(${(0,Vb.L)(bb,"vNormal")})`)}\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L419-L547` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L17-L21) · [Before (L419-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L419-L547)

```diff
-         return ts
-       }
-       unprojectRayToRef(ss, Cs, ts, ks, Es, Ps, Os) {
-         const hs = os.j.Matrix[0];
-         Es.multiplyToRef(Ps, hs), hs.multiplyToRef(Os, hs), hs.invert();
-         const ps = zs.e.LastCreatedEngine,
-           xs = os.j.pH[0];
-         xs.x = ss / ts * 2 - 1, xs.y = -(Cs / ks * 2 - 1), xs.z = ps?.hOs ? 1 : ps?.isNDCHalfZRange ? 0 : -1;
-         const Ds = os.j.pH[1].Bks(xs.x, xs.y, 1 - 1e-8),
-           qs = os.j.pH[2],
-           fs = os.j.pH[3];
-         os.r.TransformCoordinatesToRef(xs, hs, qs), os.r.TransformCoordinatesToRef(Ds, hs, fs), this.origin.UW(qs), fs.subtractToRef(qs, this.direction), this.direction.normalize()
-       }
-     }
- 
-     function Ds(ss, Cs, ts, ks, os) {
- ... (113 more removed lines; see GitHub link above)
+       },
+       devtoolsWhite: function(bb) {
+         return {
+           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${(0,Vb.l)(bb)} = ${(0,Vb.ub)(bb,"worldViewProjection")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L549-L589` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L23-L27) · [Before (L549-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L549-L589)

```diff
-       }
-       return zs || new Os.c
-     }
- 
-     function us(ss, Cs, ts, ks) {
-       if (!Os.c) return null;
-       const Es = [],
-         Ps = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
-         zs = ss.cameraToUseForPointers || ss.activeCamera,
-         hs = ps.internalPickerForMesh || Ts,
-         xs = hs === Ts;
-       for (let Os = 0; Os < ss.meshes.length; Os++) {
-         const ps = ss.meshes[Os];
-         if (ts) {
-           if (!ts(ps, -1)) continue
-         } else if (!ps.isEnabled() || !ps.isVisible || !ps.TT) continue;
- ... (25 more removed lines; see GitHub link above)
+       },
+       devtoolsDepth: function(bb) {
+         return {
+           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"cameraPosition","vec3")}\n\t\t\t${(0,Vb.xb)(bb,"vDepth","float","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\ … [truncated]
+           fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vDepth","float","mediump")}\n\t\t\t${(0,Vb.sb)(bb,"maxDepth","float")}\n\t\t\t${(0,Vb.sb)(bb,"minDepth","float")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"float","normalizedDepth",`clamp((${(0,Vb.L)(bb,"vDepth")} - ${ … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L592-L628` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L30) · [Before (L592-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L592-L628)

```diff
-       return Es
-     }
- 
-     function ns(ss, Cs, ts, ks, Es, Ps) {
-       if (!Os.c) return null;
-       const zs = Ss(ss, (ks => (ss._tempPickingRay || (ss._tempPickingRay = xs.Zero()), qs(ss, Cs, ts, ks, ss._tempPickingRay, Ps || null), ss._tempPickingRay)), ks, Es, !0);
-       return zs && (zs.ray = Ds(ss, Cs, ts, os.b.Identity(), Ps || null)), zs
-     }
- 
-     function vs(ss, Cs, ts, ks, Es, Ps, Os) {
-       const zs = Ss(ss, ((ks, os) => (ss._tempPickingRay || (ss._tempPickingRay = xs.Zero()), qs(ss, Cs, ts, ks, ss._tempPickingRay, Ps || null, !1, os), ss._tempPickingRay)), ks, Es, !1, Os);
-       return zs && (zs.ray = Ds(ss, Cs, ts, os.b.Identity(), Ps || null)), zs
-     }
- 
-     function ls(ss, Cs, ts, ks, Es) {
-       const Ps = Ss(ss, (ts => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = os.b.Identity()), ts.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = xs.Zero()), xs.TransformToRef(Cs, ss._pickWithRayInverseMatrix … [truncated]
- ... (21 more removed lines; see GitHub link above)
+     };
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L631-L640` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L33-L37) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L631-L640)

```diff
-       Cs && (Cs.prototype.getForwardRay = function() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
-           Cs = arguments.length > 1 ? arguments[1] : void 0,
-           ts = arguments.length > 2 ? arguments[2] : void 0;
-         return as(this, new xs(os.r.Zero(), os.r.Zero(), ss), ss, Cs, ts)
-       }, Cs.prototype.getForwardRayToRef = function(ss) {
-         return as(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
-       }), ss && (hs.d._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, Cs, ts, ks) {
-         return Ds(this, ss, Cs, ts, ks, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
-       })
+       const {
+         vertex: Qb,
+         fragment: Vb
+       } = Hb[bb](Lb), Sb = Yb.e.GetShadersStore(Lb);
+       Sb[`${bb}VertexShader`] = Qb, Sb[`${bb}FragmentShader`] = Vb
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L906` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L40) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L906)

```diff
-   41907: (ss, Cs, ts) => {
+   40765: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L910-L2846` → after: `L61-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L61-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L61-L83) · [Before (L910-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L910-L2846)

```diff
-       j: () => Ps,
-       m: () => Os
-     });
-     var ks = ts(40282);
-     class os {
-       constructor(ss, Cs, ts) {
-         this.gradient = ss, this.color1 = Cs, this.color2 = ts
-       }
-       getColorToRef(ss) {
-         this.color2 ? ks.f.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.UW(this.color1)
-       }
-     }
-     class Es {
-       constructor(ss, Cs) {
-         this.gradient = ss, this.color = Cs
-       }
- ... (1921 more removed lines; see GitHub link above)
+       h: () => gb,
+       hb: () => xb,
+       l: () => ab,
+       lb: () => qb,
+       mb: () => cb,
+       nb: () => tb,
+       p: () => fb,
+       pb: () => sb,
+       qb: () => mb,
+       s: () => Ob,
+       sb: () => ib,
+       t: () => Bb,
+       ub: () => pb,
+       w: () => wb,
+       xb: () => kb,
+       y: () => Xb,
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2848-L2850` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L85-L86) · [Before (L2848-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2848-L2850)

```diff
-     function Is(ss, Cs) {
-       const ts = (0, qs.RandomRange)(0, 1);
-       ps.f.LerpToRef(Cs.color1, Cs.color2, ts, ss.color)
+     function Vb(bb) {
+       return bb === Yb.WGSL
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2853-L2854` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L89-L90) · [Before (L2853-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2853-L2854)

```diff
-     function Ys(ss, Cs) {
-       Cs.colorDead.subtractToRef(ss.color, Cs._colorDiff), Cs._colorDiff.scaleToRef(1 / ss.lifeTime, ss.colorStep)
+     function Hb(bb, Lb, Qb) {
+       return Vb(bb) ? Qb : Lb
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2858` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L104-L107) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2858)

```diff
-       ss._properties.currentColorGradient = Cs._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.UW(ss.color), Cs._colorGradients.length > 1 ? Cs._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._prope … [truncated]
+       if (!Vb(bb)) return Lb;
+       const Qb = Sb.get(Lb);
+       if (!Qb) throw new Error(`No WGSL name for shader type "${Lb}"`);
+       return Qb
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2862-L2865` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L111-L112) · [Before (L2862-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2862-L2865)

```diff
-       const ts = Cs._colorGradients;
-       ks.m.GetCurrentGradient(Cs._ratio, ts, ((Cs, ts, ks) => {
-         Cs !== ss._properties.currentColorGradient && (ss._properties.currentColor1.UW(ss._properties.currentColor2), ts.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = Cs), ps.f.LerpToRef(ss._properties.currentColor1, ss._properties.currentColo … [truncated]
-       }))
+       for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
+       return `${rb(bb,Lb)}(${Yb.join(", ")})`
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2869` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L116) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2869)

```diff
-       ss.colorStep.scaleToRef(Cs._scaledUpdateSpeed, Cs._scaledColorStep), ss.color.addInPlace(Cs._scaledColorStep), ss.color.a < 0 && (ss.color.a = 0)
+       return fb(bb, "int", Lb)
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2872-L2875` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L119-L120) · [Before (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2872-L2875)

```diff
-     function ms(ss, Cs) {
-       ks.m.GetCurrentGradient(Cs._ratio, Cs._angularSpeedGradients, ((Cs, ts, ks) => {
-         Cs !== ss._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeed1 = ss._properties.currentAngularSpeed2, ss._properties.currentAngularSpeed2 = ts.getFactor(), ss._properties.currentAngularSpeedGradient = Cs), ss.angularSpeed = (0, qs.Lerp)(ss._prop … [truncated]
-       }))
+     function Ab(bb, Lb, Qb, Yb, Hb) {
+       return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `${Gb(bb,Hb)}${Lb} ${Qb} = ${Yb};`
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2878-L2879` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L123-L124) · [Before (L2878-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2878-L2879)

```diff
-     function sC(ss, Cs) {
-       ss.angle += ss.angularSpeed * Cs._scaledUpdateSpeed
+     function Fb(bb, Lb, Qb) {
+       return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)};` : `${Lb} ${Qb};`
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2882-L2883` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L127-L128) · [Before (L2882-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2882-L2883)

```diff
-     function CC(ss, Cs) {
-       Cs.particleEmitterType.startDirectionFunction(Cs._emitterWorldMatrix, ss.direction, ss, Cs.isLocal, Cs._emitterInverseWorldMatrix)
+     function wb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `const ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `const ${Lb} ${Qb} = ${Yb};`
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2886-L2887` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L131-L135) · [Before (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2886-L2887)

```diff
-     function tC(ss, Cs) {
-       Cs.startDirectionFunction(Cs._emitterWorldMatrix, ss.direction, ss, Cs.isLocal)
+     function Xb(bb, Lb, Qb, Yb, Hb) {
+       if (Vb(bb)) {
+         return `fn ${Qb}(${Yb.map((Lb=>`${Lb.name}: ${rb(bb,Lb.type)}`)).join(", ")}) -> ${rb(bb,Lb)} {${Hb}}`
+       }
+       return `${Lb} ${Qb}(${Yb.map((bb=>`${bb.type} ${bb.name}`)).join(", ")}) {${Hb}}`
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2891` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L139) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2891)

```diff
-       ss._properties.currentVelocityGradient = Cs._velocityGradients[0], ss._properties.currentVelocity1 = ss._properties.currentVelocityGradient.getFactor(), Cs._velocityGradients.length > 1 ? ss._properties.currentVelocity2 = Cs._velocityGradients[1].getFactor() : ss._propertie … [truncated]
+       return !Lb || Vb(bb) ? "" : `${Lb} `
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2894-L2895` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L142-L143) · [Before (L2894-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2894-L2895)

```diff
-     function oC(ss, Cs) {
-       ss._properties.currentLimitVelocityGradient = Cs._limitVelocityGradients[0], ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocityGradient.getFactor(), Cs._limitVelocityGradients.length > 1 ? ss._properties.currentLimitVelocity2 = Cs._limitVelocityGradi … [truncated]
+     function Tb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `attribute ${Lb}: ${rb(bb,Qb)};` : `attribute ${Gb(bb,Yb)}${Qb} ${Lb};`
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2898-L2901` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L146-L147) · [Before (L2898-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2898-L2901)

```diff
-     function EC(ss, Cs) {
-       ks.m.GetCurrentGradient(Cs._ratio, Cs._velocityGradients, ((Cs, ts, ks) => {
-         Cs !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = ts.getFactor(), ss._properties.currentVelocityGradient = Cs), ss._properties.directionScale *= (0, qs.Lerp)(ss._propertie … [truncated]
-       }))
+     function kb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `varying ${Lb}: ${rb(bb,Qb)};` : `varying ${Gb(bb,Yb)}${Qb} ${Lb};`
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2904-L2909` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L150-L151) · [Before (L2904-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2904-L2909)

```diff
-     function PC(ss, Cs) {
-       ks.m.GetCurrentGradient(Cs._ratio, Cs._limitVelocityGradients, ((ts, ks, os) => {
-         ts !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = ks.getFactor(), ss._properties.currentLimitVelocityGradient = ts);
-         const Es = (0, qs.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, os);
-         ss.direction.length() > Es && ss.direction.scaleInPlace(Cs.limitVelocityDamping)
-       }))
+     function ib(bb, Lb, Qb) {
+       return Vb(bb) ? `uniform ${Lb}: ${rb(bb,Qb)};` : `uniform ${Qb} ${Lb};`
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2913-L2917` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L155) · [Before (L2913-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2913-L2917)

```diff
-       ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
-     }
- 
-     function zC(ss, Cs) {
-       Cs.particleEmitterType.startPositionFunction(Cs._emitterWorldMatrix, ss.position, ss, Cs.isLocal)
+       return Vb(bb) ? "vertexOutputs.position" : "gl_Position"
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2921` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L159) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2921)

```diff
-       Cs.startPositionFunction(Cs._emitterWorldMatrix, ss.position, ss, Cs.isLocal)
+       return Vb(bb) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Lb}}` : `void main() {${Lb}}`
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2925` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L163) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2925)

```diff
-       ss._properties.localPosition ? ss._properties.localPosition.UW(ss.position) : ss._properties.localPosition = ss.position.clone(), Es.r.TransformCoordinatesToRef(ss._properties.localPosition, Cs._emitterWorldMatrix, ss.position)
+       return Vb(bb) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Lb}}` : `void main() {${Lb}}`
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2928-L2929` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L166-L170) · [Before (L2928-L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2928-L2929)

```diff
-     function xC(ss, Cs) {
-       Cs.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), Es.r.TransformCoordinatesToRef(ss._properties.localPosition, Cs._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
+     function sb(bb, Lb, Qb) {
+       if (Vb(bb)) {
+         return [`var ${Lb}Sampler: sampler;`, `var ${Lb}: ${"2dArray"===Qb?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+       }
+       return `uniform highp ${"2dArray"===Qb?"sampler2DArray":"sampler2D"} ${Lb};`
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2932-L2933` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L173-L174) · [Before (L2932-L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2932-L2933)

```diff
-     function DC(ss, Cs) {
-       ss._properties.currentDragGradient = Cs._dragGradients[0], ss._properties.currentDrag1 = ss._properties.currentDragGradient.getFactor(), Cs._dragGradients.length > 1 ? ss._properties.currentDrag2 = Cs._dragGradients[1].getFactor() : ss._properties.currentDrag2 = ss._propert … [truncated]
+     function xb(bb, Lb, Qb) {
+       return Vb(bb) ? `textureSample(${Lb}, ${Lb}Sampler, ${Qb})` : `texture2D(${Lb}, ${Qb})`
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2936-L2941` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L177-L182) · [Before (L2936-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2936-L2941)

```diff
-     function qC(ss, Cs) {
-       ks.m.GetCurrentGradient(Cs._ratio, Cs._dragGradients, ((Cs, ts, ks) => {
-         Cs !== ss._properties.currentDragGradient && (ss._properties.currentDrag1 = ss._properties.currentDrag2, ss._properties.currentDrag2 = ts.getFactor(), ss._properties.currentDragGradient = Cs);
-         const os = (0, qs.Lerp)(ss._properties.currentDrag1, ss._properties.currentDrag2, ks);
-         ss._properties.scaledDirection.scaleInPlace(1 - os)
-       }))
+     function zb(bb, Lb, Qb, Yb, Hb) {
+       if (Vb(bb)) {
+         return `${Hb?"textureSampleLevel":"textureSample"}(${Lb}, ${Lb}Sampler, ${Qb}, ${mb(bb,`round(${Yb})`)}${Hb?`, ${Hb}`:""})`
+       }
+       const Sb = fb(bb, "vec3", Qb, Yb);
+       return Hb ? `textureLod(${Lb}, ${Sb}, ${Hb})` : `texture(${Lb}, ${Sb})`
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2944-L2945` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L185-L186) · [Before (L2944-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2944-L2945)

```diff
-     function fC(ss, Cs) {
-       ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.Bks(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.Bks(Math.random(), Math.random(), Math.random())) : (ss._prope … [truncated]
+     function Pb(bb) {
+       return Vb(bb) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2948-L2957` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L189-L193) · [Before (L2948-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2948-L2957)

```diff
-     function HC(ss, Cs) {
-       const ts = Cs._noiseTextureData,
-         ks = Cs._noiseTextureSize;
-       if (ts && ks && ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2) {
-         const os = Cs._fetchR(ss._properties.randomNoiseCoordinates1.x, ss._properties.randomNoiseCoordinates1.y, ks.width, ks.height, ts),
-           Ps = Cs._fetchR(ss._properties.randomNoiseCoordinates1.z, ss._properties.randomNoiseCoordinates2.x, ks.width, ks.height, ts),
-           Os = Cs._fetchR(ss._properties.randomNoiseCoordinates2.y, ss._properties.randomNoiseCoordinates2.z, ks.width, ks.height, ts),
-           zs = Es.j.pH[0],
-           hs = Es.j.pH[1];
-         zs.Bks((2 * os - 1) * Cs.noiseStrength.x, (2 * Ps - 1) * Cs.noiseStrength.y, (2 * Os - 1) * Cs.noiseStrength.z), zs.scaleToRef(Cs._tempScaledUpdateSpeed, hs), ss.direction.addInPlace(hs)
+     function gb(bb) {
+       return Vb(bb) ? {
+         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
+       } : {
+         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2962` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L198) · [Before (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2962)

```diff
-       Cs.gravity.scaleToRef(Cs._tempScaledUpdateSpeed, Cs._scaledGravity), ss.direction.addInPlace(Cs._scaledGravity)
+       return Vb(bb) ? `vertexInputs.${Lb}` : Lb
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2966` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L202) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2966)

```diff
-       ss.size = (0, qs.RandomRange)(Cs.minSize, Cs.maxSize), ss.scale.Bks((0, qs.RandomRange)(Cs.minScaleX, Cs.maxScaleX), (0, qs.RandomRange)(Cs.minScaleY, Cs.maxScaleY))
+       return Vb(bb) ? `vertexOutputs.${Lb}` : Lb
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2970` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L206) · [Before (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2970)

```diff
-       ss._properties.currentSizeGradient = Cs._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, Cs._sizeGradients.length > 1 ? ss._properties.currentSize2 = Cs._sizeGradients[1].getFactor() : ss … [truncated]
+       return Vb(bb) ? `fragmentInputs.${Lb}` : Lb
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2974-L2979` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L210) · [Before (L2974-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2974-L2979)

```diff
-       const ts = Cs._actualFrame / Cs.targetStopDuration;
-       ks.m.GetCurrentGradient(ts, Cs._startSizeGradients, ((ts, ks, os) => {
-         ts !== Cs._currentStartSizeGradient && (Cs._currentStartSize1 = Cs._currentStartSize2, Cs._currentStartSize2 = ks.getFactor(), Cs._currentStartSizeGradient = ts);
-         const Es = (0, qs.Lerp)(Cs._currentStartSize1, Cs._currentStartSize2, os);
-         ss.scale.scaleInPlace(Es)
-       }))
+       return Vb(bb) ? `uniforms.${Lb}` : Lb
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2982-L2985` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L213-L214) · [Before (L2982-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2982-L2985)

```diff
-     function AC(ss, Cs) {
-       ks.m.GetCurrentGradient(Cs._ratio, Cs._sizeGradients, ((Cs, ts, ks) => {
-         Cs !== ss._properties.currentSizeGradient && (ss._properties.currentSize1 = ss._properties.currentSize2, ss._properties.currentSize2 = ts.getFactor(), ss._properties.currentSizeGradient = Cs), ss.size = (0, qs.Lerp)(ss._properties.currentSize1, ss._properties.currentSize2 … [truncated]
-       }))
+     function Mb(bb, Lb, Qb) {
+       return Vb(bb) ? `frame.${Lb}` : Qb
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2988-L2989` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L217-L218) · [Before (L2988-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2988-L2989)

```diff
-     function SC(ss, Cs) {
-       ss.remapData = new Es.u(0, 1, 0, 1)
+     function ob(bb) {
+       return Vb(bb) ? "scene.vEyePosition" : "vEyePosition"
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L2992-L3001` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L221-L222) · [Before (L2992-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L2992-L3001)

```diff
-     function uC(ss, Cs) {
-       Cs._colorRemapGradients && Cs._colorRemapGradients.length > 0 && ks.m.GetCurrentGradient(Cs._ratio, Cs._colorRemapGradients, ((Cs, ts, ks) => {
-         const os = (0, qs.Lerp)(Cs.factor1, ts.factor1, ks),
-           Es = (0, qs.Lerp)(Cs.factor2, ts.factor2, ks);
-         ss.remapData.x = os, ss.remapData.y = Es - os
-       })), Cs._alphaRemapGradients && Cs._alphaRemapGradients.length > 0 && ks.m.GetCurrentGradient(Cs._ratio, Cs._alphaRemapGradients, ((Cs, ts, ks) => {
-         const os = (0, qs.Lerp)(Cs.factor1, ts.factor1, ks),
-           Es = (0, qs.Lerp)(Cs.factor2, ts.factor2, ks);
-         ss.remapData.z = os, ss.remapData.w = Es - os
-       }))
+     function jb(bb) {
+       return Vb(bb) ? "mesh.visibility" : "visibility"
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3004-L3013` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L225-L226) · [Before (L3004-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3004-L3013)

```diff
-     function nC(ss, Cs) {
-       const ts = (0, qs.Clamp)(Cs._actualFrame / Cs.targetStopDuration);
-       ks.m.GetCurrentGradient(ts, Cs._lifeTimeGradients, ((Cs, ks) => {
-         const os = Cs,
-           Es = ks,
-           Ps = os.getFactor(),
-           Os = Es.getFactor(),
-           zs = (ts - os.gradient) / (Es.gradient - os.gradient);
-         ss.lifeTime = (0, qs.Lerp)(Ps, Os, zs)
-       })), Cs._emitPower = (0, qs.RandomRange)(Cs.minEmitPower, Cs.maxEmitPower)
+     function Ib(bb) {
+       return Vb(bb) ? "fragmentInputs.position" : "gl_FragCoord"
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3016-L3017` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L229-L230) · [Before (L3016-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3016-L3017)

```diff
-     function vC(ss, Cs) {
-       ss.lifeTime = (0, qs.RandomRange)(Cs.minLifeTime, Cs.maxLifeTime), Cs._emitPower = (0, qs.RandomRange)(Cs.minEmitPower, Cs.maxEmitPower)
+     function Eb(bb) {
+       return Vb(bb) ? "fragmentOutputs.color" : "gl_FragColor"
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3021` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L234) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3021)

```diff
-       0 === Cs._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.UW(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(Cs._emitPower) … [truncated]
+       return Vb(bb) ? `dpdx(${Lb})` : `dFdx(${Lb})`
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3025` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L238) · [Before (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3025)

```diff
-       ss.angularSpeed = (0, qs.RandomRange)(Cs.minAngularSpeed, Cs.maxAngularSpeed), ss.angle = (0, qs.RandomRange)(Cs.minInitialRotation, Cs.maxInitialRotation)
+       return Vb(bb) ? `dpdy(${Lb})` : `dFdy(${Lb})`
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3029` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L242) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3029)

```diff
-       ss._properties.currentAngularSpeedGradient = Cs._angularSpeedGradients[0], ss.angularSpeed = ss._properties.currentAngularSpeedGradient.getFactor(), ss._properties.currentAngularSpeed1 = ss.angularSpeed, Cs._angularSpeedGradients.length > 1 ? ss._properties.currentAngularSp … [truncated]
+       return Vb(bb) ? `inverseSqrt(${Lb})` : `inversesqrt(${Lb})`
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3032-L3033` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L245-L246) · [Before (L3032-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3032-L3033)

```diff
-     function aC(ss, Cs) {
-       ss._properties.initialStartSpriteCellId = Cs.startSpriteCellID, ss._properties.initialEndSpriteCellId = Cs.endSpriteCellID, ss._properties.initialSpriteCellLoop = Cs.spriteCellLoop
+     function tb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `select(${Yb}, ${Qb}, ${Lb})` : `((${Lb}) ? (${Qb}) : (${Yb}))`
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3036-L3037` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L249-L250) · [Before (L3036-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3036-L3037)

```diff
-     function FC(ss, Cs) {
-       ss.previousItem = Cs.previousItem, ss.nextItem = Cs, Cs.previousItem && (Cs.previousItem.nextItem = ss), Cs.previousItem = ss
+     function Cb(bb, Lb, Qb) {
+       return Vb(bb) ? `((${Lb}) - (${Qb}) * floor((${Lb}) / (${Qb})))` : `mod(${Lb}, ${Qb})`
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3040-L3041` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L253-L254) · [Before (L3040-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3040-L3041)

```diff
-     function BC(ss, Cs) {
-       ss.previousItem = Cs, ss.nextItem = Cs.nextItem, Cs.nextItem && (Cs.nextItem.previousItem = ss), Cs.nextItem = ss
+     function qb(bb, Lb, Qb) {
+       return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.a);` : `${Lb}.rgb = ${Qb};`
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3044-L3822` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L257-L258) · [Before (L3044-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3044-L3822)

```diff
-     function bC(ss) {
-       ss.previousItem && (ss.previousItem.nextItem = ss.nextItem), ss.nextItem && (ss.nextItem.previousItem = ss.previousItem)
-     }
-     var cC = ts(43929);
-     class KC extends us {
-       get startDirectionFunction() {
-         return this._startDirectionFunction
-       }
-       set startDirectionFunction(ss) {
-         this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? tC : CC)
-       }
-       get startPositionFunction() {
-         return this._startPositionFunction
-       }
-       set startPositionFunction(ss) {
-         this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? hC : zC)
- ... (763 more removed lines; see GitHub link above)
+     function ub(bb, Lb, Qb) {
+       return Vb(bb) ? `${Lb} = vec4f(${Lb}.rgb * (${Qb}), ${Lb}.a);` : `${Lb}.rgb *= ${Qb};`
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3824-L4228` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L260-L262) · [Before (L3824-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L3824-L4228)

```diff
-     const IC = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
-     class YC extends KC {
-       constructor() {
-         super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metad … [truncated]
-           if (!this._subEmitters || 0 === this._subEmitters.length) return;
-           const Cs = Math.floor(Math.random() * this._subEmitters.length);
-           for (const ts of this._subEmitters[Cs])
-             if (1 === ts.type) {
-               const Cs = ts.clone();
-               ss._inheritParticleInfoToSubEmitter(Cs), Cs.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Cs.particleSystem), Cs.particleSystem.start()
-             }
-         }
-       }
-       get source() {
-         return this._source
-       }
- ... (389 more removed lines; see GitHub link above)
+ 
+     function cb(bb, Lb, Qb) {
+       return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.w);` : `${Lb}.xyz = ${Qb};`
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4234-L4237` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L265-L267) · [Before (L4234-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L4234-L4237)

```diff
-   56545: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       SkyMaterial: () => Xs,
-       _MaxColorValueForRenderTarget: () => ws
+   44028: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4239-L4255` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L269-L271) · [Before (L4239-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L4239-L4255)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(43608),
-       Ps = ts(40163),
-       Os = ts(43838),
-       zs = ts(43895),
-       hs = ts(56497),
-       ps = ts(44690),
-       xs = ts(43675),
-       Ds = ts(40220),
-       qs = ts(43921),
-       fs = ts(43900),
-       Hs = ts(43883),
-       Ts = ts(43881);
-     class Ms extends Os.e {
-       constructor() {
- ... (1 more removed lines; see GitHub link above)
+     class Yb {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4257-L4266` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L273-L277) · [Before (L4257-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L4257-L4266)

```diff
-     }
- 
-     function ws(ss) {
-       switch (ss) {
-         case hs.c.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case hs.c.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4269-L4594` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/302.js#L280) · [Before (L4269-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/302.js#L4269-L4594)

```diff
-     let Xs = (() => {
-       var ss;
-       let Cs, Os, hs, Ds, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs = zs.b,
-         bs = [],
-         cs = [],
-         Ks = [],
-         Rs = [],
-         Ls = [],
-         gs = [],
-         Us = [],
-         ys = [],
-         Ws = [],
-         is = [],
-         rs = [],
-         Zs = [],
-         Qs = [],
- ... (310 more removed lines; see GitHub link above)
+     Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/303.js#L4-L489) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   44624: (ss, Cs, ts) => {
+   45164: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       noaDevTools: () => Fb
+     });
+     var Yb = Qb(41008),
+       Vb = Qb(40994),
+       Hb = Qb(2962),
+       Sb = Qb(2169),
+       rb = Qb(44961);
+ 
+     function fb(bb) {
+       const {
+         eF: Lb
+       } = bb, Qb = Lb.engine, Yb = {
+         width: Qb.getRenderWidth(),
+         height: Qb.getRenderHeight()
+ ... (470 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8` → after: `L493-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L493-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/303.js#L493-L497) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/303.js#L8)

```diff
-       k: () => hs
+       j: () => fb,
+       m: () => Yb,
+       q: () => rb,
+       u: () => Vb,
+       x: () => mb
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L10-L146` → after: `L499-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L499-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/303.js#L499-L557) · [Before (L10-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/303.js#L10-L146)

```diff
-     var ks, os = ts(40206),
-       Es = ts(40170);
-     ! function(ss) {
-       ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
-     }(ks || (ks = {}));
-     class Ps {
-       static Interpolate(ss, Cs, ts, ks, os) {
-         if (0 === ss) return 0;
-         const Es = 1 - 3 * ks + 3 * Cs,
-           Ps = 3 * ks - 6 * Cs,
-           Os = 3 * Cs;
-         let zs = ss;
-         for (let hs = 0; hs < 5; hs++) {
-           const Cs = zs * zs;
-           zs -= (Es * (Cs * zs) + Ps * Cs + Os * zs - ss) * (1 / (3 * Es * Cs + 2 * Ps * zs + Os)), zs = Math.min(1, Math.max(0, zs))
-         }
- ... (121 more removed lines; see GitHub link above)
+     const Yb = 6,
+       Vb = [0, 2, 4, 1, 3, 5, 0, 2],
+       Hb = 6,
+       Sb = [1, 0, 3, 2, 5, 4];
+     for (let Ab = Hb; Ab < Vb.length; Ab++)
+       if (Vb[Ab] !== Vb[Ab - Hb]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const rb = Vb.length + 1,
+       fb = (() => {
+         const bb = [];
+         for (let Lb = 0; Lb < Hb; Lb++) bb[Vb[Lb]] = Lb;
+         return bb
+       })();
+ 
+     function mb(bb) {
+       return !!bb && bb.backFaceCulling && (0 === bb.transparencyMode || 1 === bb.transparencyMode)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L408` → after: `L561-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L561-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/303.js#L561-L604) · [Before (L150-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/303.js#L150-L408)

```diff
-       }
-       close() {
-         return this.closed = !0, this
-       }
-       length() {
-         let ss = this._length;
-         if (this.closed) {
-           const Cs = this._points[this._points.length - 1];
-           ss += this._points[0].subtract(Cs).length()
-         }
-         return ss
-       }
-       area() {
-         const ss = this._points.length;
-         let Cs = 0;
-         for (let ts = ss - 1, ks = 0; ks < ss; ts = ks++) Cs += this._points[ts].x * this._points[ks].y - this._points[ks].x * this._points[ts].y;
- ... (243 more removed lines; see GitHub link above)
+       })(),
+       wb = [];
+ 
+     function Xb(bb, Lb) {
+       const Qb = Yb.j[Lb];
+       return bb[Qb + 1] - bb[Qb]
+     }
+ 
+     function Gb(bb, Lb, Qb) {
+       let Vb = 0;
+       for (let Sb = 0; Sb < Yb.m; Sb++) Xb(bb, Sb) > 0 && (Vb |= 1 << Sb);
+       if (0 === (Lb &= Vb)) return 0;
+       if (Lb === Vb) return Qb[0] = 0, Qb[1] = bb[Yb.g], 1;
+       let Hb = null,
+         rb = 1 / 0;
+       for (const mb of function(bb) {
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304];
+ export const ids = [304, 305];
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L35` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L4-L35)

```diff
-   42349: (ss, Cs, ts) => {
-     function ks(ss) {
-       return void 0 === ss ? void 0 : [ss[0], ss[1], ss[2]]
-     }
- 
-     function os(ss) {
-       const Cs = ss.particles;
-       return {
-         opts: {
-           texture: Cs.texture,
-           capacity: Cs.capacity,
-           minLifeTime: Cs.minLifeTime,
-           maxLifeTime: Cs.maxLifeTime,
-           minSize: Cs.minSize,
-           maxSize: Cs.maxSize,
-           minEmitPower: Cs.minEmitPower,
- ... (16 more removed lines; see GitHub link above)
+   44444: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L37-L38` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L6-L7) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L37-L38)

```diff
-       c: () => os,
-       f: () => ks
+       b: () => Ab,
+       e: () => wb
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L40-L193` → after: `L9-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L9-L96) · [Before (L40-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L40-L193)

```diff
-     const ks = 130,
-       os = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (138 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(40749),
+       rb = Qb(44450),
+       fb = Qb(44415),
+       mb = Qb(40674);
+     let Ab = (() => {
+         var bb;
+         let Lb, Qb, fb = rb.e,
+           mb = [],
+           Ab = [],
+           Fb = [],
+           wb = [];
+         return bb = class extends fb {
+           constructor(bb, Lb, Qb, Vb) {
+ ... (72 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L195` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L98) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L195)

```diff
-   42335: (ss, Cs, ts) => {
+   41345: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L197-L200` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L100) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L197-L200)

```diff
-       c: () => Os,
-       e: () => hs,
-       g: () => zs,
-       j: () => xs
+       c: () => Vb
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L202-L205` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L102) · [Before (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L202-L205)

```diff
-     var ks = ts(110),
-       os = ts(3507),
-       Es = ts(42341);
-     const Ps = ["hat", "head"];
+     var Yb = Qb(41349);
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L207-L251` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L104-L107) · [Before (L207-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L207-L251)

```diff
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = ss, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.WT = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
-       }
-       step(ss) {
-         var Cs;
-         const {
-           feet: ts,
-           heading: ks,
- ... (29 more removed lines; see GitHub link above)
+       static GetPlanes(bb) {
+         const Lb = [];
+         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         return Vb.GetPlanesToRef(bb, Lb), Lb
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L253-L254` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L109-L111) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L253-L254)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L256-L257` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L113-L115) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L256-L257)

```diff
-       tricking(ss) {
-         return void 0 !== ss.trick && this.trickS < ss.trick.lengthS
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L259-L275` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L117-L139) · [Before (L259-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L259-L275)

```diff
-       stepTrick(ss, Cs, ts) {
-         var ks;
-         this.trickS += ts;
-         const {
-           trick: os
-         } = ss;
-         os && void 0 !== (null === (ks = ss.clips) || void 0 === ks ? void 0 : ks.trick) && Cs && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(os)), this.untilTrickS -= ts, this.untilTrickS <= 0 && !this.tricking(ss) && (this.trickS = 0, this.untilTrickS = … [truncated]
-       }
-       trickGap(ss) {
-         let {
-           minGapS: Cs,
-           maxGapS: ts
-         } = ss;
-         return Cs + (ts - Cs) * this.random()
-       }
-       Es(ss, Cs) {
- ... (1 more removed lines; see GitHub link above)
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
+       }
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
+       }
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
+       }
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L308` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L143) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L308)

```diff
-   42052: (ss, Cs, ts) => {
+   41349: (bb, Lb, Qb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L310` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L145) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L310)

```diff
-       c: () => Ps
+       e: () => Vb
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L312-L318` → after: `L147-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L147-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L147-L224) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L312-L318)

```diff
-     var ks = ts(416),
-       os = ts.n(ks);
-     const Es = [0, 0, 0];
- 
-     function Ps(ss, Cs, ts, ks, Ps, Os) {
-       const zs = ks ? ss.cameraRotationOffset : os().ZERO;
-       os().set(Es, Ps[0], Ps[1], 0), os().aT(Es, Es, os().ZERO, ss.yx + ss.KT[2] + zs[2]), os().VT(Es, Es, os().ZERO, ts + ss.KT[0] + zs[0]), os().GT(Es, Es, os().ZERO, Cs + ss.KT[1] + zs[1]), os().add(Os, Os, Es)
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L321` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L228) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L321)

```diff
-   42310: (ss, Cs, ts) => {
+   41678: (bb, Lb, Qb) => {
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L325-L333` → after: `L232-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L232-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L232-L244) · [Before (L325-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L325-L333)

```diff
-     var ks = ts(40163),
-       os = ts(40930);
- 
-     function Es(ss, Cs) {
-       var ts;
-       ss.blendMode = Cs.blendMode, ss.minLifeTime = Cs.minLifeTime, ss.maxLifeTime = Cs.maxLifeTime, ss.minSize = Cs.minSize, ss.maxSize = Cs.maxSize, ss.minEmitPower = Cs.minEmitPower, ss.maxEmitPower = Cs.maxEmitPower;
-       const Es = null !== (ts = Cs.gravity) && void 0 !== ts ? ts : [0, 0, 0];
-       ss.gravity = new ks.pH(Es[0], Es[1], Es[2]);
-       for (const ks of Cs.colorGradients) ss.addColorGradient(ks.timeFraction, (0, os.j)(ks.minColor), ks.maxColor ? (0, os.j)(ks.maxColor) : void 0)
+     class Yb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
+       }
+       toGlobal(bb, Lb) {
+         return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
+       }
+       toGlobalToRef(bb, Lb, Qb) {
+         return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
+       }
+       clone() {
+         return new Yb(this.x, this.y, this.width, this.height)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L336` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L247) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L336)

```diff
-   41927: (ss, Cs, ts) => {
+   42357: (bb, Lb, Qb) => {
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L338-L343` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L249) · [Before (L338-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L338-L343)

```diff
-       b: () => As,
-       c: () => ns,
-       d: () => us,
-       f: () => ls,
-       j: () => Vs,
-       m: () => Xs
+       d: () => Hb
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L345-L402` → after: `L251-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L251-L282) · [Before (L345-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L345-L402)

```diff
-     var ks = ts(392),
-       os = ts(41948),
-       Es = ts(4524),
-       Ps = ts(4528),
-       Os = ts(41932),
-       zs = ts(41940),
-       hs = ts(12),
-       ps = ts(100),
-       xs = ts(4671),
-       Ds = ts(91),
-       qs = ts(758),
-       fs = ts(21),
-       Hs = ts(943),
-       Ts = ts(5483),
-       Ms = ts(746);
-     const ws = {
- ... (42 more removed lines; see GitHub link above)
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+           const Lb = [];
+           do {
+             const Qb = Object.getOwnPropertyNames(bb);
+             for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
+           } while (bb = Object.getPrototypeOf(bb));
+           return Lb
+         }(bb);
+         for (const mb of rb) {
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L404-L407` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L284) · [Before (L404-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L404-L407)

```diff
-             const ss = (0, os.c)(Ts);
-             (0, Ds.setWebGpuFallbackReason)(ss ? ws[ss] : ps);
-             const Cs = null === Ts || void 0 === Ts ? void 0 : Ts.fallbackReason;
-             return "string" === typeof Cs ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Ts)}`), Cs) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Ts), "it failed to start (see the console)")
+             Yb.d.Warn(fb.message)
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L409-L420` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L286) · [Before (L409-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L409-L420)

```diff
-         }(ss, Cs, "setting" === ts.source, ts.choice);
-         if ("lite" === ts.choice && fs.i.setItem(Ms.B, "string" === typeof Os), "string" !== typeof Os) return hs.c.followGameGpu((0, qs.k)(), Os.sampleCount > 1), (0, Ds.setWebGpuFallbackReason)("none"), (0, Ps.l)(ts), (0, Es.A)(Os), {
-           lite: Os
-         };
-         ps = (0, Ps.c)(ts.choice, [Os]), ss.replaceWith(ss.cloneNode(!1))
-       } else "lite" === ts.requested ? (0, Ds.setWebGpuFallbackReason)("load_failed") : "default" === ts.source && Cs.webGpuDefaultOffReason ? (0, Ds.setWebGpuFallbackReason)(Cs.webGpuDefaultOffReason) : (0, Ds.setWebGpuFallbackReason)("not_requested");
-       return (0, Ps.l)({
-         ...ts,
-         choice: "webgl2",
-         fallbackReason: ps
-       }), hs.c.followGameGpu(null), {
-         lite: null
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L423` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L289-L290) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L423)

```diff
- 
+   },
+   41507: (bb, Lb, Qb) => {
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L425-L444` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L292-L294) · [Before (L425-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L425-L444)

```diff
-       return Promise.all([ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(324), ts.e(318), ts.e(319), ts.e(302), ts.e(0)]).then((() => ts(56450)))
-     }
-     async function us() {
-       return (await Ss()).createSceneParticleSystem
-     }
-     async function ns() {
-       Promise.all([ts.e(315), ts.e(656)]).then((() => ts(56530))).then((ss => {
-         ss.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [ss, Cs] = await Promise.all([Ss(), Promise.all([ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(324), ts.e(318), ts.e(319), ts.e(302), ts.e(0)]).then((() => ts(56545))), Promise.all([ts.e(315), ts.e(3 … [truncated]
-       return (0, Os.h)(Cs.SkyMaterial), ss.default
-     }
- 
-     function vs(ss) {
-       return "lite" === (0, Ps.h)((0, Ps.g)(ss, !1)).choice && (0, Ds.getWebGpuSupported)() && !fs.i.getItem(Ms.B)
-     }
- ... (4 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L458-L475` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L298-L299) · [Before (L458-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L458-L475)

```diff
-       c: () => Os,
-       g: () => Ps
-     });
-     var ks = ts(12),
-       os = ts(36431),
-       Es = ts(4671);
- 
-     function Ps(ss) {
-       var Cs;
-       return null !== (Cs = ss.parentElement) && void 0 !== Cs ? Cs : ss
-     }
- 
-     function Os(ss, Cs) {
-       if (ss.clientWidth <= 0 || ss.clientHeight <= 0 || os.c.isHeld()) return null;
-       const ts = (0, Es.k)(),
-         [Ps, Os] = Cs.size(ts);
- ... (2 more removed lines; see GitHub link above)
+       b: () => Yb
+     })
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L477` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L301) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L477)

```diff
-   42058: (ss, Cs, ts) => {
+   42366: (bb, Lb, Qb) => {
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L479-L480` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L303) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L479-L480)

```diff
-       c: () => ks,
-       f: () => os
+       d: () => Yb
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L482-L486` → after: `L305-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L305-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L305-L356) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L482-L486)

```diff
-     const ks = 2.2;
- 
-     function os(ss) {
-       let Cs = 0;
-       return ss > 5 && (Cs = .12 * Math.min(ss - 5, 15), ss > 20 && (Cs += .01 * (ss - 20))), 1.4 + Cs
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+ ... (36 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L489-L499` → after: `L372-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L372-L381) · [Before (L489-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L489-L499)

```diff
-   42048: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Os,
-       d: () => zs,
-       g: () => Ps,
-       j: () => Ts,
-       k: () => fs,
-       n: () => hs,
-       p: () => xs,
-       r: () => ps,
-       v: () => Hs
+   68027: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CreateScreenshot: () => Ob,
+       CreateScreenshotAsync: () => Bb,
+       CreateScreenshotForFrameGraphAsync: () => qb,
+       CreateScreenshotUsingRenderTarget: () => tb,
+       CreateScreenshotUsingRenderTargetAsync: () => Cb,
+       CreateScreenshotWithResizeAsync: () => hb,
+       RegisterScreenshotTools: () => Wb,
+       ScreenshotTools: () => cb
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L501-L576` → after: `L383-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L383-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L383-L417) · [Before (L501-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L501-L576)

```diff
-     var ks = ts(40163),
-       os = ts(40422),
-       Es = ts(42052);
-     const Ps = 0,
-       Os = 1,
-       zs = 18;
- 
-     function hs(ss) {
-       return !1 !== ss && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
-     }
- 
-     function ps(ss, Cs) {
-       return null !== ss && void 0 !== ss ? ss : Cs
-     }
- 
-     function xs(ss, Cs, ts) {
- ... (60 more removed lines; see GitHub link above)
+     var Yb = Qb(44671),
+       Vb = Qb(57432),
+       Hb = Qb(57417),
+       Sb = Qb(44202),
+       rb = Qb(57420),
+       fb = Qb(40647),
+       mb = Qb(40628);
+     class Ab extends rb.f {
+       static _GetDefines(bb) {
+         if (!bb) return null;
+         return bb.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
+       }
+       _gatherImports(bb, Lb) {
+         bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(735).then((() => Qb(68267))), Qb.e(736).then((() => Qb(68272)))]))) : Lb.push(Promise.all([Qb.e(737).then((() => Qb(68275))), Qb.e(738).then((() => Qb(68282)))]))
+       }
+       constructor(bb) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L578-L584` → after: `L419-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L419-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L419-L449) · [Before (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L578-L584)

```diff
- 
-     function Ts(ss, Cs) {
-       const {
-         mesh: ts,
-         offset: ks
-       } = ss.jF.OEs(Cs), Es = ss.jF.Jss(Cs).xCs, Ps = Es[0] + ks[0], Os = Es[1] + ks[1], zs = Es[2] + ks[2];
-       (0, os.s)(ts, Ps, Os, zs)
+     Ab.VertexUrl = "fxaa", Ab.FragmentUrl = "fxaa", Ab.Uniforms = ["texelSize"];
+     class Fb extends Hb.d {
+       getClassName() {
+         return "FxaaPostProcess"
+       }
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Vb = arguments.length > 3 ? arguments[3] : void 0,
+           Hb = arguments.length > 4 ? arguments[4] : void 0,
+           Sb = arguments.length > 5 ? arguments[5] : void 0,
+           rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const fb = {
+           uniforms: Ab.Uniforms,
+           size: "number" === typeof Lb ? Lb : void 0,
+           camera: Qb,
+           samplingMode: Vb || Yb.f.BILINEAR_SAMPLINGMODE,
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L586-L608` → after: `L451-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L451-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L451-L476) · [Before (L586-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L586-L608)

```diff
-   },
-   41988: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ds
-     });
-     var ks = ts(40287),
-       os = ts(40382),
-       Es = ts(40370),
-       Ps = ts(40304),
-       Os = ts(40294);
- 
-     function zs(ss) {
-       return `\n\t\t\t\t${(0,Os.y)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Os.D)(ss, "float", "s", "sin(ang)")
-       }\
- ... (7 more removed lines; see GitHub link above)
+     var wb = Qb(42366),
+       Xb = Qb(44290),
+       Gb = Qb(57446),
+       Tb = Qb(57427),
+       kb = Qb(44076);
+     const ib = 0;
+     class ab {
+       constructor(bb, Lb, Qb) {
+         this.name = bb, this._parentTask = Lb, this._context = Qb, this.disabled = !1
+       }
+       setInitializeFunc(bb) {
+         this._initFunc = bb
+       }
+       setExecuteFunc(bb) {
+         this._executeFunc = bb
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L610-L615` → after: `L478-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L478-L494) · [Before (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L610-L615)

```diff
- 
-     function hs(ss, Cs) {
-       let ts = (0, Os.Db)(ss, "skele" + (Cs - 1));
-       for (let os = Cs - 2; os >= 0; os--) ts = (0, Os.rb)(ss, `boneIdx == ${os}`, (0, Os.Db)(ss, `skele${os}`), ts);
-       const ks = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,Os.D)(ss,"int","boneIdx",(0,Os.wb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Os.D)(ss,"vec3","bone",ts)}\n\t\t\t\t${(0,Os.D)(ss,"vec2","pivot",(0,Os.q)(ss,"vec2","0.0",`${(0,Os.Nb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Os.$)(ss)?`positi … [truncated]
+     class lb extends ab {
+       static IsObjectListPass(bb) {
+         return void 0 !== bb.setObjectList
+       }
+       get objectList() {
+         return this._objectList
+       }
+       setObjectList(bb) {
+         this._objectList = bb
+       }
+       constructor(bb, Lb, Qb, Yb) {
+         super(bb, Lb, Qb), this._engine = Yb
+       }
+       _isValid() {
+         const bb = super._isValid();
+         return bb || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L617-L619` → after: `L496-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L496-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L496-L550) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L617-L619)

```diff
- 
-     function ps(ss) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Os.q)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     class Nb extends ab {
+       static IsRenderPass(bb) {
+         return void 0 !== bb.setRenderTarget
+       }
+       get renderTarget() {
+         return this._renderTarget
+       }
+       get renderTargetDepth() {
+         return this._renderTargetDepth
+       }
+       get frameGraphRenderTarget() {
+         return this._frameGraphRenderTarget
+       }
+       constructor(bb, Lb, Qb, Yb) {
+         super(bb, Lb, Qb), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Yb
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L621-L626` → after: `L552-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L552-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L552-L606) · [Before (L621-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L621-L626)

```diff
-     const xs = {
-         x: 0,
-         y: 0,
-         z: 0,
-         Vx(ss, Cs) {
-           return this.x = ss[Cs], this.y = ss[Cs + 1], this.z = ss[Cs + 2], this
+     var sb = Qb(40655);
+     class xb {
+       get name() {
+         return this._name
+       }
+       set name(bb) {
+         this._name = bb
+       }
+       get disabled() {
+         return this._disabled
+       }
+       set disabled(bb) {
+         this._disabled = bb
+       }
+       get passes() {
+         return this._passes
+ ... (39 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L628-L659` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L608-L619) · [Before (L628-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L628-L659)

```diff
-       },
-       Ds = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (ss, Cs) => ({
-           ...(0, ks.d)("CAPE"),
-           BLOXD_CAPE_BONES: `${ss}`,
-           BLOXD_CAPE_MAX_Y: (0, os.wb)(Cs)
-         }),
-         getUniforms(ss) {
-           return (0, Es.e)(function(ss) {
-             const Cs = [];
-             for (let ts = 0; ts < ss; ts++) Cs.push({
-               name: `skele${ts}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+         let Yb, Vb = null,
+           Hb = [],
+           Sb = null;
+         for (const rb of this._passesDisabled) {
+           const bb = rb._isValid();
+           if (bb) throw new Error(`Pass "${rb.name}" is not valid. ${bb}`);
+           if (Nb.IsRenderPass(rb)) {
+             const bb = Array.isArray(rb.renderTarget) ? rb.renderTarget : [rb.renderTarget];
+             Vb = [];
+             for (const Lb of bb) void 0 !== Lb && Vb.push(this._frameGraph.textureManager.getTextureFromHandle(Lb));
+             Hb = bb, Sb = void 0 !== rb.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(rb.renderTargetDepth) : null
+           } else lb.IsObjectListPass(rb) && (Yb = rb.objectList)
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L661-L701` → after: `L621-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L621-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L621-L628) · [Before (L661-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L661-L701)

```diff
-       };
-     (0, Ps.l)(Ds)
-   },
-   41877: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ps,
-       e: () => xs
-     });
-     var ks = ts(40287),
-       os = ts(40370),
-       Es = ts(40294),
-       Ps = ts(40304);
-     const Os = "bloxdTextLodBias",
-       zs = [{
-         name: Os,
-         type: "float"
- ... (25 more removed lines; see GitHub link above)
+         if (this._passesDisabled.length > 0) {
+           if (!this._checkSameRenderTarget(Lb, Vb)) {
+             let bb = !0;
+             for (const Lb of Hb)
+               if (void 0 !== Lb && !this._frameGraph.textureManager.isHistoryTexture(Lb)) {
+                 bb = !1;
+                 break
+               } if (!bb) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L704-L724` → after: `L633-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L633-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L633-L659) · [Before (L704-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L704-L724)

```diff
-       };
-     (0, Ps.l)(xs)
-   },
-   41932: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => hs,
-       h: () => Os,
-       k: () => zs
-     });
-     var ks = ts(40413),
-       os = ts(40317);
-     const Es = new Set;
-     let Ps = null;
- 
-     function Os(ss) {
-       Ps = ss
- ... (5 more removed lines; see GitHub link above)
+       }
+       _execute() {
+         const bb = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
+         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const Lb of bb) Lb._execute()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
+         }
+         this.onAfterTaskExecute.notifyObservers(this)
+       }
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const bb of this._passes) bb._initialize();
+           for (const bb of this._passesDisabled) bb._initialize()
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L726-L735` → after: `L661-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L661-L707) · [Before (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L726-L735)

```diff
- 
-     function hs(ss, Cs, ts) {
-       if (!(0, ks.e)(ss)) return void ss.material.forceCompilation(ss, Cs);
-       const Ps = () => {
-         if (ss.gR()) return void Es.delete(ss);
-         const ks = (0, os.kb)(ss.material);
-         if (![null === ks || void 0 === ks ? void 0 : ks.diffuseTexture, null === ks || void 0 === ks ? void 0 : ks.opacityTexture, null === ks || void 0 === ks ? void 0 : ks.emissiveTexture, null === ks || void 0 === ks ? void 0 : ks.reflectionTexture].every((ss => !ss || ts.pre … [truncated]
-         Es.delete(ss), Cs()
-       };
-       Ps()
+     class zb extends xb {
+       get alphaMode() {
+         return this.postProcess.alphaMode
+       }
+       set alphaMode(bb) {
+         this.postProcess.alphaMode = bb
+       }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
+       }
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Qb, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       }
+       isReady() {
+         return this.postProcess.isReady()
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L737-L787` → after: `L709-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L709-L722) · [Before (L737-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L737-L787)

```diff
-   },
-   42041: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => is,
-       g: () => tC,
-       h: () => Is,
-       l: () => fC,
-       n: () => pC,
-       o: () => hC,
-       s: () => Qs,
-       u: () => sC,
-       w: () => Ys,
-       y: () => OC,
-       B: () => HC
-     });
-     var ks = ts(1428),
- ... (35 more removed lines; see GitHub link above)
+     class Pb extends zb {
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb, Qb || new Ab(bb, Lb.engine))
+       }
+       getClassName() {
+         return "FrameGraphFXAATask"
+       }
+       record() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           Lb = arguments.length > 1 ? arguments[1] : void 0,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         const Yb = super.record(bb, Lb, Qb);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Yb
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L789-L791` → after: `L724-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L724-L731) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L789-L791)

```diff
- 
-     function Ls(ss, Cs, ts, ks, os, Es) {
-       ss.save(), ss.translate(ts, ks), ss.scale(os, os), ss.fillStyle = Es, ss.fill(Cs), ss.restore()
+     var gb = Qb(57440);
+     class Jb extends zb {
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb, Qb || new gb.f(bb, Lb.engine))
+       }
+       getClassName() {
+         return "FrameGraphPassTask"
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L793-L831` → after: `L733-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L733-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L733-L787) · [Before (L793-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L793-L831)

```diff
-     var gs = ts(38918),
-       Us = ts(38924);
-     const ys = Object.create(null),
-       Ws = Object.create(null),
-       is = {
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         TEXT_PLANE_RATIO: .2 / 64,
-         LINE_SPACING: 8,
-         ICON_PADDING: 6,
-         ANIMATE_IN_DELAY: 40,
-         EFFECT_ICON_SIZE: 70
-       },
- ... (23 more removed lines; see GitHub link above)
+     var eb = Qb(44283),
+       Kb = Qb(44382),
+       pb = Qb(44333),
+       Mb = Qb(44444),
+       ob = Qb(40749);
+     class jb {
+       getRenderCamera(bb) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let Lb;
+           return Lb = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, bb && Lb && Lb.isRigCamera ? Lb.rigParent : Lb
+         }
+       }
+       setRenderCamera(bb) {
+         this._renderCamera = bb
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L833-L839` → after: `L789-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L789-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L789-L797) · [Before (L833-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L833-L839)

```diff
-             }]
-           }
-           const ks = (0, as.o)(ss.action, Fs.c.get("isTouchScreen")),
-             os = (0, as.m)(ss.action);
-           null === ks && null === os && console.warn(`No key binding found for action: ${ss.action}`), ss = {
-             str: null !== ks && void 0 !== ks ? ks : (0, as.l)(os),
-             style: ss.style
+               return Yb
+             },
+             Vb = Yb(this.utilityLayerScene);
+           if (!Lb.ray && Vb && (Lb.ray = Vb.ray), Lb.originalPickingInfo?.aimTransform && Vb && (Vb.aimTransform = Lb.originalPickingInfo.aimTransform, Vb.gripTransform = Lb.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Lb), thi … [truncated]
+           if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Vb && Vb.hit && (Lb.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Kb.f(Lb.type, Lb.event, Vb), Lb.type), Lb.skipOnPointerObservable = !0);
+           else {
+             const Qb = Yb(bb),
+               Hb = Lb.event;
+             Qb && Vb && (0 === Vb.distance && Qb.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Qb.pickedMesh) ? (this._notifyObservers(Lb, Qb, Hb), Lb.skipOnPointerObservable = !0) : Lb.type === Kb.c.POINTERDOWN ? (this._pointerCaptures[Hb.pointerI … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L842-L872` → after: `L814-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L814-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L814-L819) · [Before (L842-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L842-L872)

```diff
-         let Os;
-         return Os = "string" !== typeof ss && "str" in ss ? ss : {
-             str: ss
-           }, null !== (ts = Os.style) && void 0 !== ts && ts.fontSize ? Os.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Os.style ? Os.style.fontSize = `${Cs}px` : Os.style = {
-             fontSize: `${Cs}px`
-           },
-           function(ss) {
-             if ("object" !== typeof ss.str || !("translationKey" in ss.str)) return [ss];
-             const Cs = os.g.get().getCurrentLanguageCode(),
-               ts = (0, ks.s)(ss.str.params, ls.c.shown),
-               Es = (0, ks.y)(Cs, ss.str.translationKey, ts);
-             if (Es.every((ss => "string" === typeof ss))) return [ss];
-             return Es.map((Cs => "string" === typeof Cs ? {
-               str: Cs,
-               style: ss.style
-             } : {
- ... (15 more removed lines; see GitHub link above)
+       }
+       dispose() {
+         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.x_.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       }
+       _updateCamera() {
+         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
```

#### 44. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L876-L939` → after: `L847-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L847-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L847-L853) · [Before (L876-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L876-L939)

```diff
-     function Ys(ss) {
-       return ss && void 0 !== ss.str
-     }
- 
-     function ds(ss) {
-       return ss && "object" === typeof ss && "icon" in ss && !("mainRGB" in ss)
-     }
- 
-     function es(ss) {
-       return ss && "object" === typeof ss && "mainRGB" in ss
-     }
- 
-     function Ns(ss) {
-       var Cs, ts;
-       const ks = null !== (Cs = Ys(ss) ? null === (ts = ss.style) || void 0 === ts ? void 0 : ts.fontSize : void 0) && void 0 !== Cs ? Cs : `${is.DEFAULT_FONT_SIZE}px`;
-       return rs.text(Number(ks.replace("px", "")))
- ... (48 more removed lines; see GitHub link above)
+     function Ob(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 ? arguments[6] : void 0,
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+       const {
```

#### 45. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L941` → after: `L855-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L855-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L855-L862) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L941)

```diff
-         sizeCache: os
+         width: Ab
+       } = ub(bb, Lb, Qb);
+       if (!mb || !Ab) return void wb.d.Error("Invalid 'size' parameter !");
+       const Fb = Lb.N_();
+       let Gb = Fb.activeCamera !== Lb;
+       if (Fb.frameGraph) {
+         const bb = Ib.FindMainObjectRenderer(Fb.frameGraph);
+         bb && (Gb = bb.camera !== Lb)
```

#### 46. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L944-L971` → after: `L888-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L888-L898) · [Before (L944-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L944-L971)

```diff
- 
-     function kC(ss, Cs) {
-       if (ds(ss)) return qC(ss);
-       if (es(ss)) return ss.icon === Ps.r ? Os.d + is.HORIZONTAL_PADDING : function(ss) {
-         const Cs = ms(ss);
-         if (!Cs) return Zs;
-         const [ts, ks] = Cs.icon;
-         return Zs * (ts / ks)
-       }(ss.icon) + is.HORIZONTAL_PADDING;
-       const ts = Ns(ss);
-       return function(ss, Cs, ts) {
-         return ts.font = Cs, ts.measureText(ss).width
-       }(CC(ss), ts, Cs)
-     }
- 
-     function oC(ss) {
- ... (12 more removed lines; see GitHub link above)
+     async function Bb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         Vb = arguments.length > 4 ? arguments[4] : void 0,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       return await new Promise(((fb, mb) => {
+         Ob(bb, Lb, Qb, (bb => {
+           "undefined" !== typeof bb ? fb(bb) : mb(new Error("Data is undefined"))
+         }), Yb, rb, Vb, Hb, Sb)
+       }))
```

#### 47. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L973-L982` → after: `L900-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L900-L911) · [Before (L973-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L973-L982)

```diff
-     const zC = () => 0;
- 
-     function hC(ss, Cs, ts, ks, os) {
-       let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : zC;
-       Cs += EC(void 0, ss[0]);
-       for (let Ps = 0; Ps < ss.length; Ps++) {
-         const Os = ss[Ps],
-           zs = pC(Os, Cs, ts, ks, os, void 0, Es);
-         Cs += 0 === zs ? 0 : zs + EC(Os, ss[Ps + 1])
-       }
+     async function hb(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         Hb = arguments.length > 5 ? arguments[5] : void 0,
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return await new Promise((rb => {
+         Ob(bb, Lb, {
+           width: Qb,
+           height: Yb
+         }, (() => {
+           rb()
+         }), Vb, !0, Hb, Sb)
+       }))
```

#### 48. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L985-L1093` → after: `L914-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L914-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L914-L983) · [Before (L985-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L985-L1093)

```diff
-     function pC(ss, Cs, ts, ks, os, zs) {
-       var qs;
-       let fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : zC;
-       if (ds(ss)) {
-         const ks = qC(ss);
-         return function(ss, Cs, ts, ks, os) {
-           var Ps;
-           let Os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : zC;
-           const zs = (0, Ds.i)(os);
-           ts += is.VERTICAL_PADDING / 2;
-           const qs = Os(),
-             fs = (0, Bs.n)(ss.icon),
-             Hs = (0, gs.d)(ss.icon);
-           if (Hs) {
-             var Ts;
-             const os = null !== (Ts = (0, Es.jc)(ss.style)) && void 0 !== Ts ? Ts : "white";
- ... (93 more removed lines; see GitHub link above)
+     function tb(bb, Lb, Hb, Sb) {
+       let rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
+         mb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Ab = arguments.length > 7 ? arguments[7] : void 0,
+         Xb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         ib = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         ab = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
+         lb = arguments.length > 11 ? arguments[11] : void 0,
+         Nb = arguments.length > 12 ? arguments[12] : void 0,
+         sb = arguments.length > 13 ? arguments[13] : void 0,
+         xb = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
+         zb = arguments.length > 15 ? arguments[15] : void 0;
+       const Pb = Lb.N_();
+       if (Pb.frameGraph) return void qb(Pb.frameGraph, Lb, Hb, rb, fb, mb, Ab, lb, sb, !Sb).then((bb => {
+         Sb && Sb(bb)
+ ... (54 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1095-L1126` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L985-L986) · [Before (L1095-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1095-L1126)

```diff
-           Es.fillStyle = ss.mainRGB, Es.fillRect(Cs, ts, ks, os);
-           const ps = ms(ss.icon);
-           if (!ps) return;
-           const xs = (null === (zs = ss.nameTag) || void 0 === zs ? void 0 : zs.iconRGB) || "white",
-             Ds = (null === (hs = ss.nameTag) || void 0 === hs ? void 0 : hs.iconShadowRGB) || "black",
-             [qs, fs, , , Hs] = ps.icon,
-             Ts = "string" === typeof Hs ? Hs : Hs.join(" "),
-             Ms = Zs / fs,
-             ws = Cs + (ks - qs * Ms) / 2,
-             Xs = ts + (os - Zs) / 2,
-             As = Es;
-           Rs(As, new Path2D(Ts), ws, Xs, Ms, xs, Ds, is.TEXT_SHADOW_WIDTH)
-         }(ss, Cs, ts, os, ks, Hs), os
-       }
-       const Ts = CC(ss);
-       if (0 === Ts.length) return 0;
- ... (16 more removed lines; see GitHub link above)
+         }))
+       } else Eb()
```

#### 50. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1128-L1136` → after: `L988-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L988-L1003) · [Before (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1128-L1136)

```diff
-     const DC = ["Gun"];
- 
-     function qC(ss) {
-       if (Ys(ss) || ds(ss)) {
-         var Cs, ts;
-         const ks = null !== (Cs = null === (ts = ss.style) || void 0 === ts ? void 0 : ts.fontSize) && void 0 !== Cs ? Cs : `${is.DEFAULT_FONT_SIZE}px`;
-         return Number(ks.replace("px", "")) || is.DEFAULT_FONT_SIZE
-       }
-       return is.DEFAULT_FONT_SIZE
+     async function Cb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 ? arguments[6] : void 0,
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         mb = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
+         Ab = arguments.length > 10 ? arguments[10] : void 0,
+         Fb = arguments.length > 11 ? arguments[11] : void 0,
+         wb = arguments.length > 12 ? arguments[12] : void 0;
+       return await new Promise(((Xb, Gb) => {
+         tb(bb, Lb, Qb, (bb => {
+           "undefined" !== typeof bb ? Xb(bb) : Gb(new Error("Data is undefined"))
+         }), Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb)
+       }))
```

#### 51. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1138-L1140` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1005-L1006) · [Before (L1138-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1138-L1140)

```diff
- 
-     function fC(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+     async function qb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
```

#### 52. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1142-L1167` → after: `L1008-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1008-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1008-L1040) · [Before (L1142-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1142-L1167)

```diff
-         Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const Ps = ss.CD.JY(),
-         Os = (0, As.f)(ss, `${ts}Tex`, ks, os, {
-           mipped: qs.h.nearestLinearMipLinear,
-           unmipped: qs.h.nearestLinearMipNearest
-         }),
-         zs = (0, fs.o)(ss.CD, ts, (0, Hs.i)({
-           width: 1,
-           height: 1
-         }));
-       zs.metadata = new ss.CD.MT, zs.metadata[Ts.F] = !0, zs.billboardMode = Ms.c.BILLBOARDMODE_ALL, zs.renderingGroupId = ws.b;
-       const hs = ss.jF.add([0, 0, 0], 1, 1, zs, [0, 0, 0]);
-       let ps;
-       ss.jF.Tm(hs, ss.jF.names.lF, {
-         Zf: Cs
-       });
- ... (10 more removed lines; see GitHub link above)
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 ? arguments[6] : void 0,
+         rb = arguments.length > 7 ? arguments[7] : void 0,
+         fb = arguments.length > 8 ? arguments[8] : void 0,
+         mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         Ab = arguments.length > 10 ? arguments[10] : void 0;
+       const Fb = bb.engine,
+         wb = bb.textureManager,
+         {
+           height: Xb,
+           width: Tb,
+           finalWidth: kb,
+           finalHeight: ab
+         } = ub(Fb, Lb, Qb),
+         lb = {
+           width: Tb,
+ ... (17 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1169-L1175` → after: `L1042-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1042-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1042-L1052) · [Before (L1169-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1169-L1175)

```diff
-         features: Cs => {
-           (0, As.d)(Cs, "planes"), ps = (0, us.c)(Cs, ss.CD, Es ? {
-             x: 1,
-             y: 1,
-             z: 1,
-             w: 1
-           } : void 0)
+         sizeIsPercentage: !1
+       }, {
+         size: lb,
+         options: {
+           createMipMaps: !1,
+           samples: Vb,
+           types: [0],
+           formats: [Fb.isStencilEnable ? 13 : 14],
+           useSRGBBuffers: [!1],
+           creationFlags: [0],
+           labels: ["screenshot depth"]
```

#### 54. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1177-L1178` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1054) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1177-L1178)

```diff
-         unrendered: !0,
-         freeze: !0
+         sizeIsPercentage: !1
```

#### 55. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1180-L1186` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1056-L1059) · [Before (L1180-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1180-L1186)

```diff
-       return zs.material = xs, Es ? ss.jF.OEs(hs).Sxs = !1 : (0, Xs.g)(zs), zs.mY.add((() => {
-         xs.dispose(!1, !0)
-       })), {
-         planeEId: hs,
-         plane: zs,
-         texture: Os,
-         lightState: ps
+       let eb = ib;
+       if (Hb) {
+         const Lb = new Pb("fxaa", bb);
+         Lb.sourceTexture = eb, eb = Lb.outputTexture, bb.addTask(Lb)
```

#### 56. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1188-L1233` → after: `L1061-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1061-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1061-L1077) · [Before (L1188-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1188-L1233)

```diff
-     }
- 
-     function HC(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const os = (0, ws.n)(Cs, ts, ks);
-       return ss.renderingGroupId = os ? ws.b : ws.g, os
-     }
-   },
-   41874: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => hs,
-       f: () => Ps,
-       i: () => zs,
-       m: () => Os
-     });
- ... (30 more removed lines; see GitHub link above)
+       if (kb !== Tb || ab !== Xb) {
+         const Lb = new Jb("pass", bb);
+         Lb.sourceTexture = eb, Lb.targetTexture = bb.textureManager.createRenderTargetTexture("pass_output", {
+           size: {
+             width: kb,
+             height: ab
+           },
+           options: {
+             createMipMaps: !1,
+             types: [0],
+             formats: [5],
+             samples: 1,
+             labels: ["screenshot_final_texture"],
+             useSRGBBuffers: [!1]
+           },
+           sizeIsPercentage: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1237-L1251` → after: `L1095-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1095-L1109) · [Before (L1237-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1237-L1251)

```diff
-     function hs(ss, Cs) {
-       ss.diffuseTexture.sampler.noMipmap || (0, os.w)(ss, Es.e, {
-         lodBias: Es.c[Cs]
-       })
-     }
-   },
-   41948: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       return "object" === typeof ss && null !== ss ? Object.assign(ss, {
-         startStep: Cs
-       }) : ss
-     }
- 
-     function os(ss) {
-       return "object" === typeof ss && null !== ss && "startStep" in ss ? ss.startStep : null
+     function ub(bb, Lb, Qb) {
+       let Yb = 0,
+         Vb = 0,
+         Hb = 0,
+         Sb = 0;
+       if ("object" === typeof Qb) {
+         const rb = Qb.precision ? Math.abs(Qb.precision) : 1;
+         Qb.width && Qb.height ? (Yb = Qb.height * rb, Vb = Qb.width * rb) : Qb.width && !Qb.height ? (Vb = Qb.width * rb, Yb = Math.round(Vb / bb.getAspectRatio(Lb))) : Qb.height && !Qb.width ? (Yb = Qb.height * rb, Vb = Math.round(Yb * bb.getAspectRatio(Lb))) : (Vb = Math.round( … [truncated]
+       } else isNaN(Qb) || (Yb = Qb, Vb = Qb, Hb = Qb, Sb = Qb);
+       return Vb && (Vb = Math.floor(Vb)), Yb && (Yb = Math.floor(Yb)), Hb && (Hb = Math.floor(Hb)), Sb && (Sb = Math.floor(Sb)), {
+         height: 0 | Yb,
+         width: 0 | Vb,
+         finalWidth: 0 | Hb,
+         finalHeight: 0 | Sb
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1253-L1271` → after: `L1111-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1111-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1111-L1117) · [Before (L1253-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1253-L1271)

```diff
-     ts.d(Cs, {
-       c: () => os,
-       e: () => ks
-     })
-   },
-   41995: (ss, Cs, ts) => {
-     var ks = {
-       "./cape_cow_cream.png": 30083,
-       "./cape_cow_normal.png": 30088,
-       "./cape_creator_level1.png": 30093,
-       "./cape_creator_level2.png": 30102,
-       "./cape_creator_level3.png": 30110,
-       "./cape_gift.png": 30118,
-       "./cape_none.png": 30127,
-       "./cape_pig.png": 30136,
-       "./cape_sheep.png": 30141,
- ... (3 more removed lines; see GitHub link above)
+     const cb = {
+       CreateScreenshot: Ob,
+       CreateScreenshotAsync: Bb,
+       CreateScreenshotWithResizeAsync: hb,
+       CreateScreenshotUsingRenderTarget: tb,
+       CreateScreenshotUsingRenderTargetAsync: Cb,
+       CreateScreenshotForFrameGraphAsync: qb
```

#### 59. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1274-L1284` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1121-L1124) · [Before (L1274-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1274-L1284)

```diff
-     function os(ss) {
-       var Cs = Es(ss);
-       return ts(Cs)
-     }
- 
-     function Es(ss) {
-       if (!ts.o(ks, ss)) {
-         var Cs = new Error("Cannot find module '" + ss + "'");
-         throw Cs.code = "MODULE_NOT_FOUND", Cs
-       }
-       return ks[ss]
+     function Wb() {
+       if (yb) return;
+       yb = !0;
+       Xb.g.CreateScreenshot = Ob, Xb.g.CreateScreenshotAsync = Bb, Xb.g.CreateScreenshotUsingRenderTarget = tb, Xb.g.CreateScreenshotUsingRenderTargetAsync = Cb
```

#### 60. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1286-L1288` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/304.js#L1126) · [Before (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/304.js#L1286-L1288)

```diff
-     os.keys = function() {
-       return Object.keys(ks)
-     }, os.resolve = Es, ss.exports = os, os.id = 41995
+     Wb()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L4-L6)

```diff
-   42894: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => Jt
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L161` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L8) · [Before (L8-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L8-L161)

```diff
-     const ks = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var os = ts(49),
-       Es = ts(3865),
-       Ps = ts(1325),
-       Os = ts.n(Ps),
-       zs = ts(12),
-       hs = ts(1705),
-       ps = ts(21),
-       xs = ts(1428),
-       Ds = ts(39596),
-       qs = ts(1762),
-       fs = ts(14);
-     var Hs = ts(41670),
-       Ts = ts(41664);
-     const Ms = 2 * Math.PI * 17;
- 
- ... (138 more removed lines; see GitHub link above)
+     var Yb = Qb(41349);
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L163-L315` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L10-L13) · [Before (L163-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L163-L315)

```diff
-       constructor(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = ss, this.minSpanMs = Cs, this.element = null, this.animation = null
-       }
-       bind(ss, Cs, ts) {
-         this.element = ss, this.run(Cs, ts)
-       }
-       run(ss) {
-         var Cs;
-         let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (Cs = this.animation) || void 0 === Cs || Cs.cancel(), this.animation = null, !this.element || null === ss) return;
-         const ks = Math.max(1, ts, this.minSpanMs),
-           os = ks - ts,
-           Es = ss => Math.max(0, Math.min(1, ss / ks));
-         this.animation = this.element.animate([this.at(Es(Math.max(0, ss) + os)), this.at(Es(os))], {
-           duration: Math.max(1, ss),
- ... (137 more removed lines; see GitHub link above)
+       static GetPlanes(bb) {
+         const Lb = [];
+         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         return Vb.GetPlanesToRef(bb, Lb), Lb
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L317-L336` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L15-L17) · [Before (L317-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L317-L336)

```diff
-       receiveStatus(ss) {
-         var Cs, ts;
-         const ks = performance.now(),
-           os = Ws(this.view.endsAt, ks + ss.santaStatusMsLeft),
-           Es = ss.santaStatusNaughtyMs > 0 ? Ws(this.view.naughtyEndsAt, ks + ss.santaStatusNaughtyMs) : 0,
-           Ps = 0 !== Es && 0 === this.view.naughtyEndsAt,
-           Os = null !== (Cs = ss.santaStatusTreeLitInMs) && void 0 !== Cs ? Cs : null,
-           zs = null === Os ? 0 : Ws(this.view.treeLitAt, ks + Os),
-           hs = !0 === ss.santaStatusRush,
-           ps = hs && 0 === this.view.rushBannerAt ? ks : this.view.rushBannerAt;
-         this.vx({
-           ...this.view,
-           status: ss,
-           endsAt: os,
-           naughtyEndsAt: Es,
-           treeLitAt: zs,
- ... (4 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L338-L341` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L19-L21) · [Before (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L338-L341)

```diff
-       pressGift(ss, Cs) {
-         if (!this.view.shown) return;
-         const ts = this.wrap.press(ss, Cs, this.view.naughtyEndsAt > ss);
-         ts > 0 && this.startWrapRing(Math.max(1, ts - (performance.now() - ss)))
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L343-L345` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L23-L25) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L343-L345)

```diff
-       receiveWrap(ss, Cs) {
-         const ts = this.wrap.sD(performance.now(), ss, Cs);
-         "start" === (null === ts || void 0 === ts ? void 0 : ts.kind) ? this.startWrapRing(ts.ms): "end" === (null === ts || void 0 === ts ? void 0 : ts.kind) && this.endWrapRing(ts.done)
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L347-L360` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L27-L29) · [Before (L347-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L347-L360)

```diff
-       snowBlink() {
-         var ss, Cs, ts;
-         null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel();
-         this.flashAnimation = null !== (Cs = null === (ts = this.flash) || void 0 === ts ? void 0 : ts.animate([{
-           opacity: 1
-         }, {
-           opacity: 1,
-           offset: .24,
-           easing: "ease-in"
-         }, {
-           opacity: 0
-         }], {
-           duration: 500
-         })) && void 0 !== Cs ? Cs : null
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L362-L383` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L31-L33) · [Before (L362-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L362-L383)

```diff
-       frame(ss, Cs) {
-         this.wrap.expired(performance.now()) && this.endWrapRing(!1);
-         const {
-           market: ts,
-           hint: ks
-         } = this.view;
-         if (!this.view.shown || !ts || !Cs || !this.arrow || !this.map) return;
-         const [os, Es] = ws(ts, Cs[0], Cs[2]), Ps = Math.min(100, Math.max(0, os)), Os = Math.min(100, Math.max(0, Es)), zs = Math.min(95, Math.max(5, Ps)), hs = Math.min(95, Math.max(5, Os)), ps = Math.round(180 * function(ss) {
-           return ss - Hs.d
-         }(ss) / Math.PI), xs = `${zs.toFixed(1)}% ${hs.toFixed(1)}% ${ps}`;
-         xs !== this.drawnArrow && (this.drawnArrow = xs, this.arrow.style.left = `${zs.toFixed(1)}%`, this.arrow.style.top = `${hs.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${ps}deg)`), this.district.update(ts, Ps, Os, As(ts, Cs[0], Cs[2]), this.ma … [truncated]
-         const Ds = "hunting" === (null === ks || void 0 === ks ? void 0 : ks.santaHintState) ? ks : null,
-           qs = null !== Ds && function(ss, Cs) {
-             let [ts, , ks] = Cs;
-             const {
-               santaHintCircleX: os,
- ... (6 more removed lines; see GitHub link above)
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L385-L387` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L35-L37) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L385-L387)

```diff
-       dispose() {
-         var ss;
-         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Rs), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L389-L390` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L39-L40) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L389-L390)

```diff
-       vx(ss) {
-         this.view = ss, document.body.classList.toggle(Ks, ss.shown), document.body.classList.toggle(Ls, ss.shown && 0 !== ss.naughtyEndsAt), ss.shown && (this.clearFinishEnd(), document.body.classList.add(Rs)), fs.j.vx(cs, ss, !0)
+       static GetPlanesToRef(bb, Lb) {
+         Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L392-L643` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L42-L44) · [Before (L392-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L392-L643)

```diff
-       scheduleEnd(ss) {
-         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
-           this.endTimer = null, this.wrap.stop(), this.vx({
-             ...this.view,
-             shown: !1,
-             endsAt: 0,
-             naughtyEndsAt: 0,
-             treeLitAt: 0,
-             bells: 0,
-             rush: !1
-           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
-             this.finishEndTimer = null, document.body.classList.remove(Rs)
-           }), 13e3)
-         }), ss)
-       }
-       clearFinishEnd() {
- ... (236 more removed lines; see GitHub link above)
+       static IsPointInFrustum(bb, Lb) {
+         for (let Qb = 0; Qb < 6; Qb++)
+           if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1957-L1958` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L55-L56) · [Before (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L1957-L1958)

```diff
-       constructor(ss) {
-         this.api = ss, this.wait = null
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1960-L1998` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L58-L59) · [Before (L1960-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L1960-L1998)

```diff
-       sD(ss) {
-         const Cs = performance.now();
-         this.wait = {
-           min: ss.santaFlyoverMin,
-           max: ss.santaFlyoverMax,
-           start: ss.santaFlyoverStart,
-           until: Cs + ss.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: Cs
-         }
-       }
-       frame(ss) {
-         const Cs = this.wait;
-         if (!Cs) return;
-         const ts = performance.now(),
- ... (23 more removed lines; see GitHub link above)
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2000-L2011` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L61-L62) · [Before (L2000-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2000-L2011)

```diff
-     }
-     var bt = ts(42061),
-       ct = ts(1540);
-     class Kt {
-       constructor(ss) {
-         this.api = ss, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
-           this.Rx()
-         }), 5e3), this.resized = () => {
-           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
-             this.timer = null, this.Rx()
-           }), 400)
-         }, window.addEventListener("resize", this.resized), this.Rx()
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2013-L2014` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L64-L65) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2013-L2014)

```diff
-       resend() {
-         this.sent = null, this.Rx()
+       getClassName() {
+         return "Plane"
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2016-L2017` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L67-L69) · [Before (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2016-L2017)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+         return bb = 397 * bb ^ this.d, bb
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2019-L2100` → after: `L71-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L71-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L71-L141) · [Before (L2019-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2019-L2100)

```diff
-       Rx() {
-         var ss, Cs, ts;
-         const ks = (0, ct.V)().gameRender(),
-           os = null !== (ss = null === (Cs = null !== (ts = null === ks || void 0 === ks ? void 0 : ks.backing) && void 0 !== ts ? ts : null === ks || void 0 === ks ? void 0 : ks.canvas) || void 0 === Cs ? void 0 : Cs.width) && void 0 !== ss ? ss : 0;
-         if (os <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
-         const Es = window.innerWidth / window.innerHeight,
-           Ps = (0, bt.b)(os),
-           Os = this.sent;
-         if (Os && Math.abs(Es / Os.aspect - 1) < .02 && Math.abs(Ps / Os.tagScale - 1) < .02) return;
-         this.sent = {
-           aspect: Es,
-           tagScale: Ps
-         };
-         const zs = {
-           santaViewAspect: Es,
-           santaTagScale: Ps
- ... (66 more removed lines; see GitHub link above)
+       normalize() {
+         const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let Lb = 0;
+         return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
+       }
+       transform(bb) {
+         const Lb = Vb._TmpMatrix;
+         bb.invertToRef(Lb);
+         const Qb = Lb.m,
+           Yb = this.normal.x,
+           Hb = this.normal.y,
+           Sb = this.normal.z,
+           rb = this.d,
+           fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
+           mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
+           Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
+ ... (55 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2102-L2330` → after: `L143-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L143-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L143-L171) · [Before (L2102-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2102-L2330)

```diff
-       constructor() {
-         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ss => {
-           this.element = ss, this.drawn = -1, this.drawnClosable = !1
-         }
-       }
-       isFirstMatches() {
-         return this.introCount() < 3
-       }
-       receiveFlyover(ss) {
-         this.armedUntil = performance.now() + ss + 3e3
-       }
-       close() {
-         const ss = performance.now();
-         this.closable(ss) && this.fadeOut(ss, 1)
-       }
-       frame(ss) {
- ... (213 more removed lines; see GitHub link above)
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+           const Lb = [];
+           do {
+             const Qb = Object.getOwnPropertyNames(bb);
+             for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
+           } while (bb = Object.getPrototypeOf(bb));
+           return Lb
+         }(bb);
+         for (const mb of rb) {
+           if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
+           if (mb.endsWith("Observable")) continue;
+           if (Qb && -1 !== Qb.indexOf(mb)) continue;
+           const rb = bb[mb],
+             Ab = typeof rb;
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2336` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L177-L183) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2336)

```diff
-   42061: (ss, Cs, ts) => {
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L2340-L2344` → after: `L192-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L192-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/305.js#L192-L243) · [Before (L2340-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/305.js#L2340-L2344)

```diff
-     const ks = 1400,
-       os = .45;
- 
-     function Es(ss) {
-       return ss < ks ? Math.pow(ks / ss, os) : 1
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/306.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/306.js#L2)

```diff
- export const ids = [306];
+ export const ids = [305, 306];
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L166` → after: `L4-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/306.js#L4-L61) · [Before (L4-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/306.js#L4-L166)

```diff
-   44438: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Es,
-       f: () => Ps
-     });
-     var ks = ts(2360);
-     let os = !1;
- 
-     function Es() {
-       os = !0
-     }
- 
-     function Ps() {
-       os && (os = !1, (0, ks.d)())
-     }
-   },
- ... (147 more removed lines; see GitHub link above)
+   68029: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       RegisterShaderMaterial: () => Yb.e,
+       ShaderMaterial: () => Yb.n,
+       ShaderMaterialCreateFromSnippetAsync: () => Yb.f,
+       ShaderMaterialParse: () => Yb.k,
+       ShaderMaterialParseFromFileAsync: () => Yb.h,
+       ShaderMaterialParseFromSnippetAsync: () => Yb.j
+     });
+     var Yb = Qb(44663);
+     (0, Yb.e)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L170-L438` → after: `L65-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L65-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/306.js#L65-L183) · [Before (L170-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/306.js#L170-L438)

```diff
-     var ks = ts(6665),
-       os = ts(6656),
-       Es = ts(44181),
-       Ps = ts(44191);
-     const Os = new Set(ks.K),
-       zs = ks.K.map((ss => (new TextEncoder).encode(ss))),
-       hs = new Map;
- 
-     function ps(ss, Cs) {
-       var ts;
-       return null === (ts = hs.get(ss)) || void 0 === ts ? void 0 : ts[Cs]
-     }(0, Ps.j)(ks.lc.NewOtherEntitySettings, (ss => {
-       ss.payloadKind === os.wc.Msgpack && zs.some((Cs => function(ss, Cs) {
-         const ts = Cs[0];
-         for (let ks = ss.indexOf(ts); - 1 !== ks && ks + Cs.length <= ss.length; ks = ss.indexOf(ts, ks + 1)) {
-           let ts = 1;
- ... (253 more removed lines; see GitHub link above)
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L441-L458` → after: `L186-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L186-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/306.js#L186-L200) · [Before (L441-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/306.js#L441-L458)

```diff
-       },
-       cs = {
-         localPos() {
-           const ss = (0, hs.h)();
-           if (null === ss) return as;
-           const Cs = ss.api.apiView;
-           for (let ts = 0; ts < 3; ts++) Fs[ts] = Os.z.localPos(Cs, 0, ts);
-           return Fs
-         },
-         targetedBlockPos() {
-           const ss = (0, hs.h)();
-           if (null === ss || Os.z.targetBlockId(ss.api.apiView, 0) === Os.Uc) return null;
-           for (let Cs = 0; Cs < 3; Cs++) Bs[Cs] = Os.z.targetBlock(ss.api.apiView, 0, Cs);
-           return Bs
-         }
-       }
- ... (2 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
+     }
+     Qb.d(Lb, {
+       b: () => Yb
+     })
+   },
+   42366: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L463-L484` → after: `L205-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L205-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/306.js#L205-L253) · [Before (L463-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/306.js#L463-L484)

```diff
-       constructor() {
-         this.members = new Map
-       }
-       apply(ss) {
-         const Cs = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const ks of ss.VC) {
-           let ss = this.members.get(ks.aC);
-           if (ss || (ss = {
-               name: null,
-               settings: {}
-             }, this.members.set(ks.aC, ss), Cs.added.push(ks.aC)), null !== ks.FC && (ss.name = ks.FC), null !== ks.BC || ks.bC.length > 0) {
-             const ts = null === ks.BC ? {} : JSON.parse(ks.BC);
- ... (6 more removed lines; see GitHub link above)
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+         Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
+ ... (33 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L486-L518` → after: `L255-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/306.js#L255-L269) · [Before (L486-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/306.js#L486-L518)

```diff
-         }
-         for (const ks of ss.cC) {
-           const ss = this.members.get(ks);
-           var ts;
-           if (ss) this.members.delete(ks), Cs.removed.push({
-             playerId: ks,
-             name: null !== (ts = ss.name) && void 0 !== ts ? ts : void 0
-           })
-         }
-         return Cs
-       }
-       has(ss) {
-         return this.members.has(ss)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (17 more removed lines; see GitHub link above)
+       }
+     }
+     Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   42910: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => nC
+   44956: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       h: () => Hb
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L22` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L9-L10) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L8-L22)

```diff
-     const ks = 2.5,
-       os = 1500,
-       Es = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var Ps = ts(49),
-       Os = ts(3865),
-       zs = ts(1325),
-       hs = ts.n(zs),
-       ps = ts(39694),
-       xs = ts(1428),
-       Ds = ts(1762);
+     var Yb = Qb(2737),
+       Vb = Qb(760);
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L25-L29` → after: `L13-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L13-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L13-L75) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L25-L29)

```diff
-       (0, Ps.useLayoutEffect)((() => {
-         if (!Cs) return;
-         const ts = document.documentElement.classList;
-         return ts.add(ss), () => {
-           ts.remove(ss)
+       return null !== bb.gameSource && (0, Yb.n)(Lb, bb.gameSource)
+     }
+ 
+     function Sb(bb, Lb) {
+       if (null === bb.gameSource || "" === bb.gameSource || null === Lb) return !0;
+       const Qb = (0, Vb.l)(Lb) ? (0, Vb.s)(Lb) : null;
+       return null !== Qb && Hb(bb, Qb)
+     }
+   },
+   44935: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => rb
+     });
+     var Yb = Qb(734),
+       Vb = Qb(44938),
+       Hb = Qb(39557);
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L31` → after: `L77-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L77-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L77-L145) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L31)

```diff
-       }), [ss, Cs])
+         return {
+           id: this.register(fb),
+           width: Qb,
+           height: Hb
+         }
+       }
+       part(bb) {
+         const Lb = this.decoded.get(bb);
+         if (void 0 !== Lb) return Lb;
+         const Qb = this.decode(bb).catch((Lb => {
+           throw this.decoded.delete(bb), Lb instanceof Vb.d ? Lb : new Vb.d("decode", `grayscale armour ${Yb.b[bb]}`, {
+             cause: Lb
+           })
+         }));
+         return this.decoded.set(bb, Qb), Qb
+       }
+ ... (53 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L44-L70` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L148-L159) · [Before (L44-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L44-L70)

```diff
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
- ... (11 more removed lines; see GitHub link above)
+       constructor(bb, Lb) {
+         var Qb, Sb, rb, fb;
+         let mb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = bb, this.onFailure = Lb, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, Hb.n)(this, bb)
+         }, this.fetchFile = null !== (rb = mb.fetchFile) && void 0 !== rb ? rb : bb => (0, Yb.f)(bb), this.greyscaleArmour = null !== (fb = mb.greyscaleArmour) && void 0 !== fb ? fb : Vb.e
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L72-L78` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L161-L162) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L72-L78)

```diff
-       receiveRound(ss) {
-         let Cs = "round" === ss[0] && "starting" !== ss[5] ? performance.now() + ss[4] : 0;
-         const ts = this.round.endsAt;
-         0 !== Cs && 0 !== ts && Math.abs(Cs - ts) < 1e3 && (Cs = ts), this.round = {
-           wire: ss,
-           endsAt: Cs
-         }, "round" === ss[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), Hs.j.vx(Ts, this.round, !0)
+       glbWritten(bb, Lb) {
+         this.glbWrittenImages.set(bb, zb(Lb))
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L80-L93` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L164-L166) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L80-L93)

```diff
-       receiveSelf(ss) {
-         let [Cs, ts, ks, os, Es, Ps, Os] = ss;
-         const zs = performance.now(),
-           hs = this.self.frozenEndsAt > zs;
-         this.self = {
-           reloadEndsAt: zs + Cs,
-           reloadMs: Math.max(1, ts),
-           frozenEndsAt: ks > 0 ? zs + ks : 0,
-           frozenMs: ks > 0 ? hs ? this.self.frozenMs : ks : 1,
-           thawing: os,
-           protectedEndsAt: Es > 0 ? zs + Es : 0,
-           frost: Ps,
-           frostMax: Math.max(1, Os)
-         }, Hs.j.vx(Ms, this.self, !0)
+       glbTaken(bb, Lb) {
+         const Qb = this.glbWrittenImages.get(bb);
+         this.glbWrittenImages.delete(bb), Lb && this.setGlbImages(bb, void 0 !== Qb && Qb.length > 0 ? Qb : void 0)
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L95-L101` → after: `L168-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L168-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L168-L193) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L95-L101)

```diff
-       receiveToast(ss) {
-         this.toasts = {
-           ...this.toasts,
-           [ss[0]]: {
-             wire: ss,
-             key: ++this.toastKey,
-             until: performance.now() + ss[4]
+       setGlbImages(bb, Lb) {
+         var Qb;
+         this.glbTakenCount.set(bb, (null !== (Qb = this.glbTakenCount.get(bb)) && void 0 !== Qb ? Qb : 0) + 1), void 0 === Lb ? this.glbImages.delete(bb) : this.glbImages.set(bb, Lb);
+         const Yb = [];
+         for (const {
+             key: Vb
+           }
+           of this.loading.values()) Vb.kind === Ab.Glb && Vb.word === bb && Yb.push(Vb);
+         for (let Vb = this.ready.length - 1; Vb >= 0; Vb--) {
+           const {
+             key: Lb,
+             id: Qb
+           } = this.ready[Vb];
+           Lb.kind === Ab.Glb && Lb.word === bb && (this.ready.splice(Vb, 1), null !== Qb && (this.answered.delete(Qb), this.release(Qb)), Yb.push(Lb))
+         }
+         this.loadAgain(Yb)
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L103` → after: `L195-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L195-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L195-L201) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L103)

```diff
-         }, Hs.j.vx(ws, this.toasts, !0)
+           const Vb = {
+             kind: Lb.getUint8(Qb + 1),
+             index: Lb.getUint8(Qb + 2),
+             word: Yb
+           };
+           bb === rb ? this.want(Vb) : bb === fb && this.loading.delete(ib(Vb))
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L105-L106` → after: `L203-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L203-L220) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L105-L106)

```diff
-       receiveMarkers(ss) {
-         this.markers = ss, this.markersAt = performance.now(), Hs.j.vx(Xs, this.markers, !0)
+       reload(bb, Lb) {
+         const Qb = Qb => bb.includes(Qb.kind) && (void 0 === Lb || Lb(Qb)),
+           Yb = new Map;
+         for (const Vb of this.answered.values()) Qb(Vb) && Yb.set(ib(Vb), Vb);
+         for (const [Vb, {
+             key: Hb
+           }] of this.loading) Qb(Hb) && Yb.set(Vb, Hb);
+         this.loadAgain(Yb.values())
+       }
+       loadAgain(bb) {
+         for (const Lb of bb) this.loading.delete(ib(Lb)), this.want(Lb)
+       }
+       drain(bb) {
+         if (null !== bb)
+           for (; this.ready.length > 0;) {
+             if (!bb(Sb, 0, this.ready[0].record)) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L108-L114` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L222-L225) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L108-L114)

```diff
-       receiveRoundEnd(ss) {
-         const Cs = "roundEnd" === ss[0] ? performance.now() + ss[6] : 0;
-         this.roundEnd = {
-           wire: ss,
-           key: this.roundEnd.key + 1,
-           nextAt: Cs
-         }, Hs.j.vx(As, this.roundEnd, !0)
+       dispose() {
+         this.lG = !0, this.loading.clear(), this.ready.length = 0;
+         for (const bb of this.answered.keys()) this.release(bb);
+         this.answered.clear()
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L116-L123` → after: `L227-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L227-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L227-L251) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L116-L123)

```diff
-       receiveItem(ss) {
-         let [Cs, ts, ks, os] = ss;
-         this.item = {
-           item: Cs,
-           charges: ts,
-           endsAt: performance.now() + ks,
-           ms: Math.max(1, os)
-         }, Hs.j.vx(us, this.item, !0)
+       want(bb) {
+         const Lb = ib(bb);
+         if (this.loading.has(Lb)) return;
+         const Qb = {
+           key: bb
+         };
+         this.loading.set(Lb, Qb), this.loadKey(bb).then((Yb => {
+           this.lG || this.loading.get(Lb) !== Qb ? this.release(Yb.id) : (this.loading.delete(Lb), this.answered.set(Yb.id, bb), this.ready.push({
+             record: lb(bb, wb, Yb),
+             key: bb,
+             id: Yb.id
+           }))
+         }), (Yb => {
+           if (this.lG || this.loading.get(Lb) !== Qb) return;
+           this.loading.delete(Lb), this.onFailure({
+             key: bb,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L125-L126` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L253-L279) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L125-L126)

```diff
-       receiveBoard(ss) {
-         this.board = ss, Hs.j.vx(ns, this.board, !0)
+       async loadKey(bb) {
+         switch (bb.kind) {
+           case Ab.Glb:
+             return this.load(await this.glbImage(bb), "none");
+           case Ab.LifeformAtlas:
+             return this.load(ab(await this.sources.lifeformAtlasUrl(bb.word), bb), "none", !0);
+           case Ab.ArmourAtlas:
+             return this.load(ab(await this.sources.armourAtlasUrl(), bb), "none");
+           case Ab.Cape:
+             return this.load(ab(await this.sources.capeUrl(bb.word), bb), "none");
+           case Ab.AttachmentImage:
+             return this.load(ab(await this.sources.attachmentImageUrl(bb.word), bb), "none");
+           case Ab.GroupAtlas:
+             return this.load(ab(await this.sources.groupAtlasUrl(bb.word), bb), "none");
+           case Ab.BlockImage:
+             return this.load(ab(await this.sources.blockImageUrl(bb.word), bb), "none");
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L128-L129` → after: `L281-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L281-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L281-L300) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L128-L129)

```diff
-       receiveFrozenBy(ss) {
-         this.frozenBy = ss, Hs.j.vx(Ss, this.frozenBy, !0)
+       async glbImage(bb) {
+         var Lb;
+         let Qb = this.glbImages.get(bb.word);
+         if (void 0 === Qb) {
+           const Lb = this.glbTakenCount.get(bb.word),
+             Yb = ab(await this.sources.glbUrl(bb.word), bb);
+           try {
+             Qb = zb(await this.fetchFile(Yb))
+           } catch (Vb) {
+             throw new Hb.d("fetch", Yb, {
+               cause: Vb
+             })
+           }
+           this.glbTakenCount.get(bb.word) === Lb && this.glbImages.set(bb.word, Qb)
+         }
+         const Yb = null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb[bb.index];
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L136` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L306-L308) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L136)

```diff
-         className: Cs
+         kind: Lb,
+         index: Qb,
+         word: Yb
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L138-L161` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L310) · [Before (L138-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L138-L161)

```diff
-       return (0, ls.jsx)("svg", {
-         className: Cs,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, ls.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((ss => (0, ls.jsxs)("g", {
-             transform: `rotate(${ss})`,
-             children: [(0, ls.jsx)("line", {
-               x1: "0",
-               y1: "-10",
-               x2: "0",
-               y2: "10"
- ... (8 more removed lines; see GitHub link above)
+       return `${Lb}:${Qb}:${Yb}`
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L164-L208` → after: `L313-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L313-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L313-L317) · [Before (L164-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L164-L208)

```diff
-     function Gs(ss) {
-       let {
-         className: Cs
-       } = ss;
-       return (0, ls.jsxs)("svg", {
-         className: Cs,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, ls.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, ls.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
- ... (29 more removed lines; see GitHub link above)
+     function ab(bb, Lb) {
+       if (null === bb) throw new Hb.d("fetch", `no URL for image ${ib(Lb)}`, {
+         cause: null
+       });
+       return bb
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L211-L241` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L320-L324) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L211-L241)

```diff
-     function as(ss) {
-       let {
-         className: Cs
-       } = ss;
-       return (0, ls.jsxs)("svg", {
-         className: Cs,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, ls.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, ls.jsx)("rect", {
-           x: "2",
- ... (15 more removed lines; see GitHub link above)
+     function lb(bb, Lb, Qb) {
+       var Yb, Vb, Hb;
+       const Sb = new Uint8Array(16),
+         rb = new DataView(Sb.buffer);
+       return rb.setUint8(0, bb.kind), rb.setUint8(1, bb.index), rb.setUint8(2, Lb), rb.setUint32(4, bb.word, !0), rb.setUint32(8, null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Yb ? Yb : 0, !0), rb.setUint16(12, Math.min(null !== (Vb = null === Qb ||  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L245-L259` → after: `L331-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L331-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L331-L351) · [Before (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L245-L259)

```diff
-       let {
-         className: Cs
-       } = ss;
-       return (0, ls.jsx)("svg", {
-         className: Cs,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, ls.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
+       var Lb;
+       const Qb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
+       if (bb.byteLength < 20 || Qb.getUint32(0, !0) !== Nb || Qb.getUint32(16, !0) !== sb) return [];
+       let Yb, Vb = 20 + Qb.getUint32(12, !0);
+       try {
+         Yb = JSON.parse((new TextDecoder).decode(bb.subarray(20, Vb)))
+       } catch {
+         return []
+       }
+       for (; Vb + 8 <= bb.byteLength && Qb.getUint32(Vb + 4, !0) !== xb;) Vb += 8 + Qb.getUint32(Vb, !0);
+       const Hb = null !== (Lb = Yb.images) && void 0 !== Lb ? Lb : [];
+       if (0 === Hb.length || Vb + 8 > bb.byteLength) return Hb.map((() => null));
+       const Sb = bb.subarray(Vb + 8, Math.min(bb.byteLength, Vb + 8 + Qb.getUint32(Vb, !0)));
+       return Hb.map((bb => {
+         var Lb, Qb, Vb;
+         const Hb = void 0 === bb.bufferView || null === (Lb = Yb.bufferViews) || void 0 === Lb ? void 0 : Lb[bb.bufferView];
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L261-L537` → after: `L353-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L353-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L353-L417) · [Before (L261-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L261-L537)

```diff
-     const Bs = {
-       gift: {
-         Icon: as,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(ss) {
-           let {
-             className: Cs
-           } = ss;
-           return (0, ls.jsxs)("svg", {
-             className: Cs,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, ls.jsx)("rect", {
-               x: "3",
- ... (261 more removed lines; see GitHub link above)
+   },
+   44943: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Ab,
+       f: () => Hb,
+       i: () => Fb,
+       m: () => Sb
+     });
+     var Yb = Qb(44931),
+       Vb = Qb(39543);
+     const Hb = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+ ... (49 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L541-L554` → after: `L421-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L421-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L421-L452) · [Before (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L541-L554)

```diff
-     function bs(ss) {
-       let {
-         icon: Cs,
-         className: ts
-       } = ss;
-       if (!Cs || !(Cs in Bs)) return null;
-       const {
-         Icon: ks,
-         fill: os
-       } = Bs[Cs];
-       return (0, ls.jsx)("div", {
-         className: `FortsBadge Fill-${os}${ts?` ${ts}`:""}`,
-         children: (0, ls.jsx)(ks, {})
-       })
+     function Sb(bb, Lb) {
+       return {
+         ...bb,
+         armourAtlasUrl: () => {
+           var Qb, Yb;
+           return null !== (Qb = null === (Yb = Lb()) || void 0 === Yb ? void 0 : Yb.armourAtlasUrl()) && void 0 !== Qb ? Qb : bb.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: Qb => fb(Lb(), (bb => bb.LIFEFORM_ATLAS_PATHS[Qb]), (() => bb.lifeformAtlasUrl(Qb))),
+         groupAtlasUrl: Qb => fb(Lb(), (bb => bb.GROUP_ATLAS_PATHS[Qb]), (() => bb.groupAtlasUrl(Qb))),
+         particleItemUrl: Yb => mb(Lb(), (async () => {
+           const bb = await Qb.e(49).then((() => Qb(58273))).catch((() => null));
+           return (null === bb || void 0 === bb ? void 0 : bb.particleItemSprite(Yb)) || null
+         }), (() => bb.particleItemUrl(Yb))),
+         blockImageUrl: Qb => mb(Lb(), (async () => {
+           var bb, Lb;
+           return null !== (bb = null === (Lb = await rb()) || void 0 === Lb ? void 0 : Lb.blockImageName(Qb)) && void 0 !== bb ? bb : null
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L556` → after: `L454-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L454-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L454-L462) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L556)

```diff
-     var cs = ts(36715);
+     async function mb(bb, Lb, Qb) {
+       if (null !== bb) {
+         const Qb = await Lb(),
+           Yb = null === Qb ? null : bb.textureUrl(Qb);
+         if (null !== Yb) return Yb
+       }
+       return Qb()
+     }
+     const Ab = 0;
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L559-L578` → after: `L465-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L465-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L465-L473) · [Before (L559-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L559-L578)

```diff
-       const [Cs, ts] = (0, Ps.useState)(null);
-       return (0, Ps.useLayoutEffect)((() => {
-         if (!ss) return;
-         const Cs = [cs.e, cs.f].map((ss => document.querySelector(`.${ss}`))).filter((ss => null !== ss)),
-           ks = () => {
-             const ks = ss.getBoundingClientRect();
-             let os = null;
-             for (const ss of Cs) {
-               const Cs = ss.getBoundingClientRect();
-               var Es;
-               if (Cs.width > 0 && ks.left < Cs.right + cs.d && ks.right > Cs.left - cs.d) os = Math.max(null !== (Es = os) && void 0 !== Es ? Es : 0, Math.ceil(Cs.bottom) + cs.d / 2)
-             }
-             ts(os)
-           };
-         ks();
-         const os = new ResizeObserver(ks);
- ... (4 more removed lines; see GitHub link above)
+       const Lb = [Yb.i.ArmourAtlas, Yb.i.LifeformAtlas, Yb.i.GroupAtlas, Yb.i.BlockImage, Yb.i.Particle];
+       bb.reload(Lb, (bb => {
+         switch (bb.kind) {
+           case Yb.i.Particle:
+             return bb.index === Yb.j.Item;
+           case Yb.i.LifeformAtlas:
+             return bb.word !== Ab;
+           default:
+             return !0
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L580` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L475) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L580)

```diff
-       }), [ss]), Cs
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L582-L596` → after: `L477-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L477-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L477-L485) · [Before (L582-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L582-L596)

```diff
-     const Rs = {
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
-       },
-       Ls = {
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
-         },
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
-         }
-       };
+   },
+   44882: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb,
+       e: () => rb,
+       h: () => Vb,
+       i: () => Hb
+     });
+     const Yb = 1e3;
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L598-L653` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L487-L490) · [Before (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L598-L653)

```diff
-     function gs(ss) {
-       let {
-         toast: Cs,
-         team: ts
-       } = ss;
-       const {
-         t: ks
-       } = (0, xs.F)(), os = function(ss) {
-         const [, Cs] = (0, Ps.useState)(0);
-         return (0, Ps.useEffect)((() => {
-           const ts = ss ? ss.until - performance.now() : 0;
-           if (ts <= 0) return;
-           const ks = window.setTimeout((() => {
-             Cs((ss => ss + 1))
-           }), ts);
-           return () => {
- ... (40 more removed lines; see GitHub link above)
+     function Vb() {
+       fb((() => {
+         window.location.reload()
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L656-L669` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L493-L494) · [Before (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L656-L669)

```diff
-     function Us(ss) {
-       let {
-         icon: Cs,
-         text: ts
-       } = ss;
-       return (0, ls.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, ls.jsx)(bs, {
-           icon: Cs,
-           className: "FortsStepBadge"
-         }), (0, ls.jsx)("span", {
-           children: ts
-         })]
-       })
+     function Hb() {
+       return new Promise((() => {}))
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L783` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L498-L500) · [Before (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L749-L783)

```diff
-       let {
-         store: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, xs.F)(), [ks, os] = (0, Ds.g)(ns, Cs.board);
-       return ks || 0 !== os.length ? (0, ls.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [ks && (0, ls.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [ts("snowballFortsHud:nextMapLabel"), (0, ls.jsx)("b", {
-             children: ks
-           })]
-         }), os.length > 0 && (0, ls.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, ls.jsx)(Fs, {
- ... (19 more removed lines; see GitHub link above)
+       fb((() => {
+         window.location.replace(bb(window.location.href))
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L799-L841` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L504) · [Before (L799-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L799-L841)

```diff
-       let {
-         store: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, xs.F)(), ks = (0, Ds.g)(us, Cs.item), os = (0, fs.i)(ks.endsAt);
-       if (!ks.item || os <= 0) return null;
-       const Ps = Es[ks.item];
-       return (0, ls.jsxs)("div", {
-         className: hs()("FortsItemChip", `Item-${ks.item}`),
-         children: [(0, ls.jsx)(bs, {
-           icon: ks.item,
-           className: "FortsItemBadge"
-         }), (0, ls.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, ls.jsxs)("div", {
- ... (27 more removed lines; see GitHub link above)
+       Promise.resolve().then((() => Qb(116))).then((Lb => {
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L843` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L506) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L843)

```diff
-           item: ts
+           currentUrl: Qb
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L845-L868` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L508-L512) · [Before (L845-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L845-L868)

```diff
-         const {
-           t: ks
-         } = (0, xs.F)(), {
-           Icon: os,
-           fill: Es
-         } = Bs[ts && ts in Bs ? ts : "crate"];
-         return (0, ls.jsxs)("div", {
-           ref: Cs,
-           className: "FortsMarker Kind-crate",
-           children: [(0, ls.jsx)("div", {
-             className: `FortsCrateBadge Fill-${Es}`,
-             children: (0, ls.jsx)(os, {
-               className: "FortsMarkerIcon"
-             })
-           }), (0, ls.jsx)("span", {
-             children: ks(ts && ts in is ? is[ts] : "snowballFortsHud:grab")
- ... (8 more removed lines; see GitHub link above)
+         Sb((() => Qb.mergeSearchParamsInto(bb)))
+       }), (() => {
+         Sb((() => bb))
+       }))
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L871-L915` → after: `L515-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L515-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L515-L543) · [Before (L871-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L871-L915)

```diff
-       let {
-         store: Cs,
-         reticle: ts,
-         markers: ks
-       } = ss;
-       const os = (0, Ds.g)(Ts, Cs.round),
-         Es = (0, Ds.g)(Ms, Cs.self),
-         Ps = (0, Ds.g)(ws, Cs.toasts),
-         Os = (0, Ds.g)(Xs, Cs.markers),
-         zs = (0, Ds.g)(Ss, Cs.frozenBy),
-         hs = "roundEnd" === (0, Ds.g)(As, Cs.roundEnd).wire[0],
-         xs = "round" === os.wire[0] ? os.wire[1] : null;
-       return (0, ls.jsxs)(ls.Fragment, {
-         children: [(0, ls.jsx)(tC, {
-           wire: Os,
-           markers: ks
- ... (29 more removed lines; see GitHub link above)
+       null !== window.onbeforeunload ? Promise.resolve().then((() => Qb(2169))).then((Lb => {
+         let {
+           prepareForUnloadWithoutConfirmation: Qb
+         } = Lb;
+         try {
+           Qb()
+         } catch (Yb) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Yb), window.onbeforeunload = null
+         }
+         bb()
+       }), (() => {
+         window.onbeforeunload = null, bb()
+       })) : bb()
+     }
+   },
+   44862: (bb, Lb, Qb) => {
+ ... (13 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L918-L935` → after: `L546-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L546-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L546-L576) · [Before (L918-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L918-L935)

```diff
-     const es = (0, Ps.memo)((function(ss) {
-       let {
-         round: Cs,
-         markers: ts
-       } = ss;
-       const {
-         t: ks
-       } = (0, xs.F)(), [os, Es] = (0, Ps.useState)(null), Os = Ks(os), zs = "round" === Cs.wire[0] ? Cs.wire[5] : null;
-       if ((0, Ps.useLayoutEffect)((() => {
-           if (!os) return;
-           const ss = os.querySelector(".FortsClock"),
-             Cs = () => {
-               ts.setTopBarBottom((null !== ss && void 0 !== ss ? ss : os).getBoundingClientRect().bottom), ts.refreshRootFont()
-             };
-           Cs();
-           const ks = new ResizeObserver(Cs);
- ... (2 more removed lines; see GitHub link above)
+     async function mb() {
+       return await (0, Hb.g)(void 0, !0), (0, Yb.v)((0, rb.p)())
+     }
+   },
+   44892: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => xb,
+       e: () => wb,
+       f: () => lb,
+       j: () => sb,
+       m: () => Nb,
+       p: () => zb
+     });
+     var Yb = Qb(872),
+       Vb = Qb(23),
+       Hb = Qb(30),
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L937-L980` → after: `L578-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L578-L584) · [Before (L937-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L937-L980)

```diff
-         }), [os, Os, zs, ts]), "round" !== Cs.wire[0]) return null;
-       const [, ps, Ds, qs, , fs] = Cs.wire, Hs = Ds / qs * 100;
-       return (0, ls.jsxs)("div", {
-         ref: Es,
-         className: hs()("FortsTopBar", `You-${ps}`, `Phase-${fs}`),
-         style: null === Os ? void 0 : {
-           top: Os
-         },
-         children: [(0, ls.jsxs)("div", {
-           className: "FortsCrest Ice",
-           children: [(0, ls.jsx)(Vs, {
-             className: "FortsCrestIcon"
-           }), (0, ls.jsx)("span", {
-             children: ks("snowballFortsHud:ice")
-           }), "Ice" === ps && (0, ls.jsx)("em", {
-             children: ks("snowballFortsHud:you")
- ... (28 more removed lines; see GitHub link above)
+         }(Vb.c.get("clientEscMenuOptions"), Lb);
+       return Qb.sampleCount > 1 && (0, fb.b)() && (Qb.sampleCount = 1), Qb.n = null !== (bb = (0, fb.o)()) && void 0 !== bb ? bb : Qb.n, Yb.f.includes((0, Ab.getSoftwareRenderer)()) && (Qb.sampleCount = 1, Qb.n = Math.max(Qb.n, (0, Sb.w)(Fb.t.pixelScale, Lb))), Qb
+     }
+     let Xb = null,
+       Gb = null;
+     const Tb = new Set;
+     let kb = null;
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L982-L1006` → after: `L586-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L586-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L586-L595) · [Before (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L982-L1006)

```diff
-     function Ns(ss) {
-       let {
-         round: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, xs.F)(), ks = Math.max(0, Math.ceil((0, fs.i)(Cs.endsAt)));
-       if ("round" !== Cs.wire[0]) return null;
-       const os = Cs.wire[5],
-         Es = "starting" === os ? Math.ceil(Cs.wire[4] / 1e3) : ks;
-       return (0, ls.jsxs)("div", {
-         className: hs()("FortsClock", {
-           Urgent: "starting" !== os && ks <= 10
-         }),
-         children: ["blizzard" === os && (0, ls.jsx)("span", {
-           className: "FortsClockTag",
- ... (9 more removed lines; see GitHub link above)
+     function ib() {
+       for (const bb of Tb) bb()
+     }
+ 
+     function ab() {
+       if (null === Xb) {
+         const bb = document.createElement("div");
+         bb.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", bb.setAttribute("aria-hidden", "true"), document.body.append(bb), Gb = bb, Xb = new Sb.b(bb, ib)
+       }
+       return Xb
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1043-L1069` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L599-L601) · [Before (L1043-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1043-L1069)

```diff
-       let {
-         self: Cs
-       } = ss;
-       const {
-         frost: ts,
-         frostMax: ks,
-         frozenEndsAt: os
-       } = Cs;
-       return ts <= 0 || 0 !== os ? null : (0, ls.jsxs)(ls.Fragment, {
-         children: [(0, ls.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: ts / ks
-           }
-         }), (0, ls.jsx)("div", {
-           className: hs()("FortsFrostBar", {
- ... (11 more removed lines; see GitHub link above)
+       const Lb = (0, Sb.l)(),
+         [Qb, Yb] = ab().size(Lb);
+       return (0, Sb.h)(Qb, Yb, Lb, bb.n)
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1073-L1125` → after: `L605-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L605-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L605-L610) · [Before (L1073-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1073-L1125)

```diff
-       let {
-         self: Cs,
-         frozenByName: ts,
-         markers: ks
-       } = ss;
-       const {
-         t: os
-       } = (0, xs.F)(), Es = (0, fs.i)(Cs.frozenEndsAt), Ps = 0 !== Cs.frozenEndsAt && Es > 0, Os = (0, fs.i)(Cs.protectedEndsAt) > 0 && 0 !== Cs.protectedEndsAt;
-       return qs("FortsStateFrozen", Ps), Ps ? (0, ls.jsxs)("div", {
-         className: hs()("FortsFrozen", {
-           Thawing: Cs.thawing
-         }),
-         children: [(0, ls.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, ls.jsxs)("div", {
-           className: "FortsFrozenCard",
- ... (37 more removed lines; see GitHub link above)
+       var Lb, Qb, Yb, Vb;
+       const Hb = (0, Sb.l)(),
+         [fb, mb] = ab().size(Hb);
+       if (fb <= 0 || mb <= 0) return null;
+       const Ab = (0, Sb.h)(fb, mb, Hb, wb().n);
+       return (0, Sb.f)(bb, Ab), bb.style.left = `${null!==(Lb=null===(Qb=kb)||void 0===Qb?void 0:Qb.rect.left)&&void 0!==Lb?Lb:0}px`, bb.style.top = `${null!==(Yb=null===(Vb=kb)||void 0===Vb?void 0:Vb.rect.top)&&void 0!==Yb?Yb:0}px`, (0, rb.rb)(bb.style, kb), Ab
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1228-L1272` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L614) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1228-L1272)

```diff
-       let {
-         toast: Cs,
-         className: ts
-       } = ss;
-       const ks = function(ss) {
-         const [, Cs] = (0, Ps.useState)(0);
-         (0, Ps.useEffect)((() => {
-           if (!ss) return;
-           const ts = [ss.until, ss.until + kC].map((ss => window.setTimeout((() => {
-             Cs((ss => ss + 1))
-           }), Math.max(0, ss - performance.now()))));
-           return () => {
-             for (const ss of ts) window.clearTimeout(ss)
-           }
-         }), [ss]);
-         const ts = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       kb = bb, ab(), (0, rb.jb)(Gb.style, bb, ""), ib()
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1274-L1312` → after: `L616-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L616-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L616-L628) · [Before (L1274-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1274-L1312)

```diff
-     var EC = ts(41629),
-       PC = ts(41683);
-     const OC = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class zC {
-       constructor(ss, Cs, ts) {
-         this.api = ss, this.localPlayerId = Cs, this.store = ts, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = hC(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ss => {
-           this.bar = ss ? {
-             root: ss,
- ... (23 more removed lines; see GitHub link above)
+ 
+     function xb(bb, Lb) {
+       bb.style.imageRendering = (0, Sb.N)(Lb.pixelated)
+     }
+ 
+     function zb(bb, Lb) {
+       const Qb = (0, Hb.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+           xb(bb, wb()), Lb()
+         })),
+         Yb = (0, fb.x)(Lb),
+         Vb = (0, mb.n)(Lb);
+       return ab(), Tb.add(Lb), () => {
+         Qb(), Yb(), Vb(), Tb.delete(Lb)
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1314-L1321` → after: `L630-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L630-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L630-L642) · [Before (L1314-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1314-L1321)

```diff
-       bindRing(ss) {
-         let Cs = this.ringRefs.get(ss);
-         return Cs || (Cs = Cs => {
-           Cs ? this.rings.set(ss, {
-             group: Cs,
-             paths: [...Cs.querySelectorAll("path")]
-           }) : this.rings.delete(ss)
-         }, this.ringRefs.set(ss, Cs)), Cs
+     }
+   },
+   44952: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Hb
+     });
+     var Yb = Qb(44956),
+       Vb = Qb(44943);
+     const Hb = new class {
+       constructor(bb) {
+         this.pack = bb, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, bb.onWanted((() => {
+           this.release()
+         }))
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1323-L1324` → after: `L644-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L644-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L644-L649) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1323-L1324)

```diff
-       setTopBarBottom(ss) {
-         this.topBarBottom = ss
+       setGame(bb) {
+         if (void 0 === bb && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const Lb = this.inGame();
+         if (this.game = bb, this.update(), this.inGame() !== Lb)
+           for (const Qb of this.gameListeners) Qb()
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1326-L1327` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L651-L652) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1326-L1327)

```diff
-       refreshRootFont() {
-         this.rootFontPx = hC()
+       inGame() {
+         return void 0 !== this.game
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1329-L1373` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L654-L656) · [Before (L1329-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1329-L1373)

```diff
-       frame(ss) {
-         const Cs = (50 - ss.screenBandPct.y) / 100 * this.viewport.height,
-           ts = {
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + Cs
-           },
-           os = this.api.checkValid(this.localPlayerId) ? this.api.cV(this.localPlayerId) : null,
-           Es = performance.now(),
-           Ps = this.store.self.frozenEndsAt > Es;
-         this.root && Ps !== this.shownSelfFrozen && (this.shownSelfFrozen = Ps, this.root.classList.toggle("SelfFrozen", Ps)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ss => {
-           let [Cs] = ss;
-           return "frozenFriend" === Cs
-         })).length));
-         let Os = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
- ... (29 more removed lines; see GitHub link above)
+       onGameChange(bb) {
+         return this.gameListeners.add(bb), () => {
+           this.gameListeners.delete(bb)
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1380-L1397` → after: `L659-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L659-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L659-L699) · [Before (L1380-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1380-L1397)

```diff
-       runThaw(ss, Cs, ts, ks, Es, Ps) {
-         let Os = this.thaw.get(ss);
-         Os || (Os = {
-           shownPct: 0,
-           enteredAt: 0,
-           inRange: !1,
-           seconds: ""
-         }, this.thaw.set(ss, Os)), ts && !Os.inRange && (Os.enteredAt = Ps);
-         let zs = 0;
-         var hs;
-         (Es && (zs = ks + (Ps - this.store.markersAt) / os * 100), ts && (zs = Math.max(zs, (Ps - Os.enteredAt) / os * 100)), zs = ts || Es ? Math.min(100, Math.max(zs, Os.shownPct)) : 0, ts !== Os.inRange && (Os.inRange = ts, Cs.marker.classList.toggle("InRange", ts)), Math.roun … [truncated]
-         Os.shownPct = zs;
-         const ps = pC(zs);
-         return Cs.seconds && ps !== Os.seconds && (Os.seconds = ps, Cs.seconds.textContent = ps), zs
-       }
-       showFlags(ss, Cs, ts, ks) {
- ... (2 more removed lines; see GitHub link above)
+       unwantedLeave(bb) {
+         bb && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
+       }
+       rejoinHold() {
+         return this.hold
+       }
+       releaseHold(bb) {
+         null !== bb && bb === this.hold && this.release()
+       }
+       release() {
+         if (null === this.hold) return;
+         const bb = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, bb && this.setGame(void 0)
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1399-L1412` → after: `L701-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L701-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L701-L713) · [Before (L1399-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1399-L1412)

```diff
-       spreadOnScreen(ss) {
-         const {
-           width: Cs,
-           height: ts
-         } = this.viewport;
-         for (let ks = 0; ks < 4; ks++) {
-           const ks = this.screenPlaced.find((ks => Math.hypot((ks.x - ss.x) / 100 * Cs, (ks.y - ss.y) / 100 * ts) < 52));
-           if (!ks) break;
-           const os = ss.x >= ks.x ? 1 : -1;
-           ss.x = Math.max(2, Math.min(98, ks.x + os * (60 / Cs) * 100))
-         }
-         this.screenPlaced.push({
-           x: ss.x,
-           y: ss.y
+     }
+     async function fb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.G,
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Ab(await mb(bb, Lb), "string" === typeof bb ? bb : null, Qb)
+     }
+     async function mb(bb, Lb) {
+       if ("string" !== typeof bb) return bb;
+       try {
+         return await Lb(bb)
+       } catch (Qb) {
+         throw new rb("fetch", bb, {
+           cause: Qb
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1415-L1426` → after: `L716-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L716-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L716-L729) · [Before (L1415-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1415-L1426)

```diff
-       spreadOnEdge(ss) {
-         const {
-           width: Cs,
-           height: ts
-         } = this.viewport, ks = Math.abs(ss.x - 50) / 100 >= Math.abs(ss.y - 50) / 100 - .001 && (ss.x < 10 || ss.x > 90);
-         for (let os = 0; os < 6; os++) {
-           if (!this.edgePlaced.some((ks => Math.hypot((ks.x - ss.x) / 100 * Cs, (ks.y - ss.y) / 100 * ts) < 48))) break;
-           ks ? ss.y = Math.min(90, ss.y + 48 / ts * 100) : ss.x = Math.min(90, ss.x + 48 / Cs * 100)
-         }
-         this.edgePlaced.push({
-           x: ss.x,
-           y: ss.y
+     }
+     async function Ab(bb, Lb, Qb) {
+       try {
+         const Lb = new Blob([bb.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(Lb, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: Qb
+         })
+       } catch (Yb) {
+         throw new rb("decode", null !== Lb && void 0 !== Lb ? Lb : `${bb.byteLength} bytes`, {
+           cause: Yb
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1429-L1441` → after: `L732-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L732-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L732-L746) · [Before (L1429-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1429-L1441)

```diff
-       showBar(ss) {
-         var Cs;
-         if (!this.bar) return;
-         const ts = Math.round(ss);
-         if (ts === this.barShownPct) return;
-         const ks = ts >= 0;
-         if (ks !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", ks), this.barShownPct = ts, ts < 0) return;
-         null === (Cs = this.bar.fill) || void 0 === Cs || Cs.style.setProperty("transform", `scaleX(${ts/100})`);
-         const os = pC(ss);
-         this.bar.seconds && os !== this.barSeconds && (this.barSeconds = os, this.bar.seconds.textContent = os)
-       }
-       keepThawFor(ss) {
-         ss !== this.shownCount && (this.shownCount = ss, this.thaw.clear())
+     }
+     let Fb = null;
+     const wb = new Map;
+     let Xb = 1;
+     const Gb = new Map,
+       Tb = new Map,
+       kb = new Map;
+     let ib = null;
+ 
+     function ab(bb) {
+       var Lb;
+       if (Fb = bb, null !== bb) {
+         null === (Lb = bb.qrb) || void 0 === Lb || Lb.call(bb, sb);
+         for (const [Lb, Qb] of wb) lb(bb, Lb, Qb);
+         wb.clear()
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1443-L1456` → after: `L748-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L748-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L748-L784) · [Before (L1443-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1443-L1456)

```diff
-       drawRing(ss, Cs, ts, os, Es, Ps) {
-         var Os;
-         const zs = this.rings.get(ss);
-         if (!zs) return;
-         const hs = Ps <= ks;
-         zs.group.classList.contains("InRange") !== hs && zs.group.classList.toggle("InRange", hs);
-         let ps = "";
-         if (Ps <= 24) {
-           let ss = !1;
-           for (let Ps = 0; Ps <= 40; Ps++) {
-             const Os = Ps / 40 * Math.PI * 2;
-             this.target[0] = ts + Math.cos(Os) * ks, this.target[1] = os + .06, this.target[2] = Es + Math.sin(Os) * ks;
-             const zs = Cs.projectWorldPosToViewport(this.target);
-             zs ? (ps += `${ss?"L":"M"}${zs.x.toFixed(2)} ${zs.y.toFixed(2)}`, ss = !0) : ss = !1
+     }
+ 
+     function lb(bb, Lb, Qb) {
+       Gb.has(Lb) && void 0 !== bb.yrb ? bb.yrb(Lb, Qb) : bb.urb(Lb, Qb)
+     }
+ 
+     function Nb(bb, Lb) {
+       Fb ? lb(Fb, bb, Lb) : wb.set(bb, Lb)
+     }
+ 
+     function sb(bb) {
+       const Lb = Gb.get(bb);
+       void 0 === Lb || Lb.decoding || (Lb.decoding = !0, Ab(Lb.bytes, Lb.url, Lb.orientation).then((Qb => {
+         Lb.decoding = !1, Gb.get(bb) === Lb ? (Lb.failures = 0, Nb(bb, Qb)) : Qb.close()
+       }), (Qb => {
+         Lb.decoding = !1, Lb.failures++, 1 === Lb.failures && console.warn(`shellImages: decoding image ${bb} again failed; trying again until it decodes`, Qb), setTimeout((() => {
+ ... (21 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1458-L1467` → after: `L786-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L786-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L786-L806) · [Before (L1458-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1458-L1467)

```diff
-         }
-         if ((null === (Os = zs.paths[0]) || void 0 === Os ? void 0 : Os.getAttribute("d")) !== ps)
-           for (const ks of zs.paths) ks.setAttribute("d", ps)
-       }
-       turnArrow(ss) {
-         const [Cs, ts, ks] = this.store.frozenBy;
-         if (!this.arrow || !Cs || !this.api.checkValid(this.localPlayerId)) return;
-         const os = this.api.cV(this.localPlayerId),
-           Es = Math.round(180 * (Math.atan2(ts - os[0], ks - os[2]) - ss) / Math.PI);
-         Es !== this.shownArrowDeg && (this.shownArrowDeg = Es, this.arrow.style.transform = `rotate(${Es}deg)`)
+           return ib
+         }()) {
+         const Yb = function(bb, Lb, Qb, Yb) {
+           const Vb = `${Qb} ${bb}`,
+             Hb = Tb.get(Vb);
+           if (void 0 === Hb) {
+             const Hb = {
+               key: Vb,
+               holders: new Set([Yb]),
+               loaded: Pb(bb, Lb, Qb, !0)
+             };
+             return Tb.set(Vb, Hb), Hb.loaded.then((bb => {
+               kb.set(bb.id, Hb)
+             }), (() => {
+               Tb.get(Vb) === Hb && Tb.delete(Vb)
+             })), Hb.loaded
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1470-L1526` → after: `L810-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L810-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L810-L828) · [Before (L1470-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1470-L1526)

```diff
-     const hC = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       pC = ss => `${Math.max(0,(100-ss)/100*1.5).toFixed(1)}s`,
-       xC = "FortsHudActive";
-     class DC {
-       constructor(ss, Cs, ts) {
-         this.api = ss, this.localPlayerId = Cs, this.store = ts, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ss => {
-           this.element = ss, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = ss => {
-           this.frostElement = ss
-         }, document.body.classList.add(xC)
-       }
-       frame() {
-         const ss = this.element;
-         if (!ss) return;
-         const Cs = performance.now(),
-           {
- ... (41 more removed lines; see GitHub link above)
+     async function Pb(bb, Lb, Qb, Yb) {
+       const Hb = "string" === typeof bb ? bb : null,
+         Sb = await mb(bb, Lb),
+         rb = await Ab(Sb, Hb, Qb),
+         {
+           width: fb,
+           height: Fb
+         } = rb,
+         wb = Xb++;
+       return Yb && fb * Fb * 4 >= Vb && Gb.set(wb, {
+         bytes: Sb.slice(),
+         url: Hb,
+         orientation: Qb,
+         decoding: !1,
+         failures: 0
+       }), Nb(wb, rb), {
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1529-L1601` → after: `L831-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L831-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L831-L834) · [Before (L1529-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1529-L1601)

```diff
-     var qC = ts(3402),
-       fC = ts(91);
-     const HC = [22, 7, 22],
-       TC = [6, 8],
-       MC = .35,
-       wC = 1 / .6,
-       XC = {
-         light: 30,
-         heavy: 120
-       },
-       AC = {
-         light: 12,
-         heavy: 50
-       };
-     class SC {
-       constructor(ss) {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function gb(bb, Lb) {
+       const Qb = kb.get(Lb);
+       void 0 !== Qb && (!Qb.holders.delete(bb) || Qb.holders.size > 0) || eb(Lb)
```

#### 52. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1603-L1639` → after: `L836-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L836-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L836-L839) · [Before (L1603-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1603-L1639)

```diff
-     class uC {
-       constructor(ss) {
-         this.api = ss, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(ss, Cs, ts) {
-         const ks = document.createElement("div");
-         ks.className = ts ? "FortsSplat Froze" : "FortsSplat", ks.hidden = !0;
-         for (let os = 0; os < 8; os++) {
-           const ss = document.createElement("i");
-           ss.style.rotate = 45 * os + "deg", ks.append(ss)
-         }
-         if (ts) {
-           const ss = document.createElement("b");
-           ss.textContent = "FROZEN!", ks.append(ss)
-         }
-         this.root.append(ks), this.splats.push({
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Jb(bb) {
+       const Lb = kb.get(bb);
+       void 0 !== Lb && Lb.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${bb} is shared: releaseHeldImage releases it once its last holder does`) : eb(bb)
```

#### 53. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1641-L1704` → after: `L841-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L841-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/307.js#L841-L886) · [Before (L1641-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/307.js#L1641-L1704)

```diff
-     const nC = function(ss, Cs, ts, ks) {
-       let {
-         localPlayerId: os
-       } = ks;
-       const Es = new vs;
-       let zs = null,
-         hs = null,
-         ps = null;
-       const xs = new SC(Es);
-       let Ds = null,
-         qs = null;
-       return {
-         onCreate: ss => {
-           Ds = ss, zs = new DC(ss, os, Es), hs = new zC(ss, os, Es), ps = new uC(ss), qs = (0, Os.S)((0, Ps.createElement)(ds, {
-             store: Es,
-             reticle: zs,
- ... (48 more removed lines; see GitHub link above)
+ 
+     function eb(bb) {
+       var Lb;
+       const Qb = kb.get(bb);
+       void 0 !== Qb && (kb.delete(bb), Tb.get(Qb.key) === Qb && Tb.delete(Qb.key)), Gb.delete(bb);
+       const Yb = wb.get(bb);
+       if (Yb) return Yb.close(), void wb.delete(bb);
+       null === (Lb = Fb) || void 0 === Lb || Lb.Wrb(bb)
+     }
+   },
+   44860: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/bloxd_wasm_models_bg.cfd43b2223bae0119a43.wasm"
+   },
+   44856: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/bloxd_wasm_workers_bg.db90bcf491add5da29dd.wasm"
+   },
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   43121: (ss, Cs, ts) => {
+   42140: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6` → after: `L6-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L6-L105) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L6)

```diff
-       b: () => hs
+       c: () => fb,
+       f: () => Sb,
+       h: () => rb,
+       j: () => mb,
+       n: () => Fb,
+       p: () => wb,
+       r: () => Ab
+     });
+     const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Vb = [0, 1, 2, 0, 2, 3],
+       Hb = [4, 5];
+ 
+     function Sb(bb, Lb, Qb, Yb, Vb) {
+       for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
+     }
+ 
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L9` → after: `L107-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L107-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L107-L812) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L8-L9)

```diff
-     var ks = ts(6194);
-     const os = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+     var Yb = Qb(73);
+     const Vb = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (690 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L16` → after: `L815-L15385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L815-L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L815-L15385) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L12-L16)

```diff
-       return new Promise(((Cs, ts) => {
-         ss.onsuccess = () => {
-           Cs(ss.result)
-         }, ss.onerror = () => {
-           ts(ss.error)
+       return {
+         input: GL,
+         inputAmount: 1,
+         output: bb,
+         outputAmount: 1
+       }
+     }
+     const iL = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Sy … [truncated]
+       aL = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
+       lL = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
+       NL = function(bb, Lb) {
+         return {
+           input: bb,
+           inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           output: Lb,
+           outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+ ... (14555 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L18` → after: `L15387-L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15387-L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15387-L15474) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L18)

```diff
-       }))
+         this.green.setSources(Lb), this.pink.setSources(Qb)
+       }
+       onAfterRender(bb) {
+         const Lb = performance.now(),
+           Qb = 0 === this.lastMs ? 0 : Math.min(Lb - this.lastMs, 250) / 1e3;
+         if (this.lastMs = Lb, 0 === this.colliders.length || !bb.particlesEnabled()) return;
+         const Yb = bb.getCameraPosition();
+         this.green.pF(bb, Qb, Yb), this.pink.pF(bb, Qb, Yb)
+       }
+       dispose() {
+         this.green.dispose(), this.pink.dispose(), this.colliders = []
+       }
+     }
+     const Ak = 1.04,
+       Fk = Sk([1, 120 / 255, 220 / 255]),
+       wk = Sk([1, .25, .25], .35);
+ ... (72 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L22-L31` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15478) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L22-L31)

```diff
-       return new Promise(((Cs, ts) => {
-         ss.oncomplete = () => {
-           Cs()
-         }, ss.onerror = () => {
-           ts(ss.error)
-         }, ss.onabort = () => {
-           var Cs;
-           ts(null !== (Cs = ss.error) && void 0 !== Cs ? Cs : new Error("IndexedDB transaction aborted"))
-         }
-       }))
+       return Lb => bb.isBlockInLoadedChunk(Lb[0], Lb[1], Lb[2]) && 0 === bb.getBlockId(Lb[0], Lb[1], Lb[2])
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L35` → after: `L15482-L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15482-L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15482-L15490) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L35)

```diff
-       return IDBKeyRange.bound([ss], [ss, []])
+       return bb.map((bb => {
+         let {
+           free: Lb,
+           blocked: Qb,
+           gaps: Yb,
+           supports: Vb
+         } = bb;
+         return `${Lb.join(";")}|${Qb.join(";")}|${Yb.join(";")}|${Vb.join(";")}`
+       })).join("/")
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L38-L39` → after: `L15493-L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15493-L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15493-L15502) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L38-L39)

```diff
-     function zs(ss, Cs) {
-       return IDBKeyRange.bound([ss, Cs], [ss, Cs, []])
+     function xk(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
+       const Hb = Lb[0],
+         Sb = {
+           positions: [],
+           indices: []
+         };
+       for (const [rb, fb, mb] of Lb) lk(Sb, rb - Hb[0] + .5, fb - Hb[1] + .5, mb - Hb[2] + .5, Yb, Vb);
+       return bb.createGameMesh(Sb, Qb, Hb)
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L42-L46` → after: `L15505-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15505-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15505-L15506) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L42-L46)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
+       constructor(bb) {
+         this.store = bb, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L48-L52` → after: `L15508-L15518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15508-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15508-L15518) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L48-L52)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+       onAfterRender(bb, Lb, Qb) {
+         var Yb;
+         const Vb = null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name;
+         if (Vb !== RQ && Vb !== vQ) return void("" !== this.shownKey && this.show(bb, "", []));
+         const Hb = performance.now();
+         if (Hb - this.lastCheckMs >= 200 && (this.lastCheckMs = Hb, Vb === RQ ? this.check(bb, Qb) : this.preview(bb, Qb)), this.pulses.length > 0) {
+           const Lb = 1 + .12 * Math.sin(Hb / 1e3 * 1.25 * Math.PI * 2),
+             Qb = [Lb, Lb, Lb];
+           for (const Yb of this.pulses) bb.setGameMesh(Yb, {
+             scale: Qb
+           })
```
