# Changed — Bundle Modifications Report (Part 026 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `26 / 79` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/645.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/645.js` (133 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9)

#### 74. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L493-L494` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L831-L832) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L493-L494)

```diff
-       get depthStencilTexture() {
-         return this._renderTarget?._depthStencilTexture ?? null
+       forward2(UU) {
+         -1 == this.ins ? this.forward(UU) : UU == this.ins ? this.next() : (this.ins -= UU, this.off += UU)
```

#### 75. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L497-L574` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L837) · [Before (L497-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L497-L574)

```diff
-         let Cr, br, Sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Rr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Nr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           yr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           qr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Kr.f.TRILINEAR_SAMPLINGMODE,
-           Br = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           er = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-           Zr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           vr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
-           wr = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
-           xr = arguments.length > 13 ? arguments[13] : void 0,
-           jr = arguments.length > 14 ? arguments[14] : void 0,
-           gr = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
-           cr = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
-           lr = !0,
-           fr = !1;
- ... (62 more removed lines; see GitHub link above)
+         this.from = UU, this.to = oU, this.flags = yU
```

#### 76. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L576-L577` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L839-L840) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L576-L577)

```diff
-       set samples(rr) {
-         this._renderTarget && (this._samples = this._renderTarget.setSamples(rr))
+       get anchor() {
+         return 32 & this.flags ? this.to : this.from
```

#### 77. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L579-L593` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L842-L843) · [Before (L579-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L579-L593)

```diff
-       addPostProcess(rr) {
-         if (!this._postProcessManager) {
-           const rr = this.rM();
-           if (!rr) return;
-           this._postProcessManager = new Cr.c(rr), this._postProcesses = new Array
-         }
-         this._postProcesses.push(rr), this._postProcesses[0].autoClear = !1
-       }
-       clearPostProcesses() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._postProcesses) {
-           if (rr)
-             for (const rr of this._postProcesses) rr.dispose();
-           this._postProcesses = []
-         }
+       get head() {
+         return 32 & this.flags ? this.from : this.to
```

#### 78. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L595-L686` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L845-L846) · [Before (L595-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L595-L686)

```diff
-       removePostProcess(rr) {
-         if (!this._postProcesses) return;
-         const Lr = this._postProcesses.indexOf(rr); - 1 !== Lr && (this._postProcesses.splice(Lr, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
-       }
-       resetRefreshCounter() {
-         this._objectRenderer.resetRefreshCounter()
-       }
-       get refreshRate() {
-         return this._objectRenderer.refreshRate
-       }
-       set refreshRate(rr) {
-         this._objectRenderer.refreshRate = rr
-       }
-       _shouldRender() {
-         return this._objectRenderer.shouldRender()
-       }
- ... (76 more removed lines; see GitHub link above)
+       get empty() {
+         return this.from == this.to
```

#### 79. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L688-L689` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L848-L849) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L688-L689)

```diff
-       _prepareFrame(rr, Lr, tr, pr) {
-         this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(Lr, tr) : pr && rr.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(Lr, tr)
+       get assoc() {
+         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
```

#### 80. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L691-L696` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L851-L853) · [Before (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L691-L696)

```diff
-       _renderToTarget(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const sr = this.rM();
-         if (!sr) return;
-         const Kr = sr.zB();
-         this._currentFaceIndex = rr, this._currentLayer = pr, this._currentUseCameraPostProcess = Lr, this._currentDumpForDebug = tr, this._prepareFrame(sr, rr, pr, Lr), this._objectRenderer.render(rr + pr, !0), this._unbindFrameBuffer(Kr, rr), this._texture && this.isCube && 5 = … [truncated]
+       get bidiLevel() {
+         let UU = 7 & this.flags;
+         return 7 == UU ? null : UU
```

#### 81. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L698-L717` → after: `L855-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L855-L857) · [Before (L698-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L698-L717)

```diff
-       setRenderingOrder(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._objectRenderer.setRenderingOrder(rr, Lr, tr, pr)
-       }
-       setRenderingAutoClearDepthStencil(rr, Lr) {
-         this._objectRenderer.setRenderingAutoClearDepthStencil(rr, Lr)
-       }
-       clone() {
-         const rr = this.getSize(),
-           Lr = new Zr(this.name, rr, this.rM(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.g … [truncated]
-         return Lr.hasAlpha = this.hasAlpha, Lr.level = this.level, Lr.coordinatesMode = this.coordinatesMode, this.renderList && (Lr.renderList = this.renderList.slice(0)), Lr
-       }
-       serialize() {
-         if (!this.name) return null;
- ... (4 more removed lines; see GitHub link above)
+       get goalColumn() {
+         let UU = this.flags >> 6;
+         return 16777215 == UU ? void 0 : UU
```

#### 82. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L719-L720` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L859-L861) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L719-L720)

```diff
-       disposeFramebufferObjects() {
-         this._renderTarget?.dispose(!0)
+       map(UU) {
+         let oU, yU, qU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return this.empty ? oU = yU = UU.mapPos(this.from, qU) : (oU = UU.mapPos(this.from, 1), yU = UU.mapPos(this.to, -1)), oU == this.from && yU == this.to ? this : new LU(oU, yU, this.flags)
```

#### 83. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L722-L723` → after: `L863-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L863-L868) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L722-L723)

```diff
-       releaseInternalTexture() {
-         this._renderTarget?.releaseTextures(), this._texture = null
+       extend(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (UU <= this.anchor && oU >= this.anchor) return IU.range(UU, oU, void 0, void 0, yU);
+         let qU = Math.abs(UU - this.anchor) > Math.abs(oU - this.anchor) ? UU : oU;
+         return IU.range(this.anchor, qU, void 0, void 0, yU)
```

#### 84. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L725-L732` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L870-L872) · [Before (L725-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L725-L732)

```diff
-       dispose() {
-         this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this … [truncated]
-         const rr = this.rM();
-         if (!rr) return;
-         let Lr = rr.customRenderTargets.indexOf(this);
-         Lr >= 0 && rr.customRenderTargets.splice(Lr, 1);
-         for (const tr of rr.cameras) Lr = tr.customRenderTargets.indexOf(this), Lr >= 0 && tr.customRenderTargets.splice(Lr, 1);
-         this._renderTarget?.dispose(), this._renderTarget = null, this._texture = null, super.dispose()
+       eq(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.anchor == UU.anchor && this.head == UU.head && this.goalColumn == UU.goalColumn && (!oU || !this.empty || this.assoc == UU.assoc)
```

#### 85. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L734-L735` → after: `L874-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L874-L878) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L734-L735)

```diff
-       _rebuild() {
-         this._objectRenderer._rebuild(), this._postProcessManager && this._postProcessManager._rebuild()
+       toJSON() {
+         return {
+           anchor: this.anchor,
+           head: this.head
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L737-L738` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L880-L882) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L737-L738)

```diff
-       freeRenderingGroups() {
-         this._objectRenderer.freeRenderingGroups()
+       static fromJSON(UU) {
+         if (!UU || "number" != typeof UU.anchor || "number" != typeof UU.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return IU.range(UU.anchor, UU.head)
```

#### 87. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L740-L741` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L884-L885) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L740-L741)

```diff
-       getViewCount() {
-         return 1
+       static create(UU, oU, yU) {
+         return new LU(UU, oU, yU)
```

#### 88. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L762-L774` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L889-L890) · [Before (L762-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L762-L774)

```diff
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kr;
-         this._fullscreenViewport = new sr.b(0, 0, 1, 1);
-         const tr = Lr.positions ?? kr.positions,
-           Kr = Lr.indices ?? kr.indices;
-         this.engine = rr, this._vertexBuffers = {
-           [pr.m.PositionKind]: new pr.m(rr, tr, pr.m.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = rr.createIndexBuffer(Kr), this._indexBufferLength = Kr.length, this._onContextRestoredObserver = rr.VB.add((() => {
-           this._indexBuffer = rr.createIndexBuffer(Kr);
-           for (const rr in this._vertexBuffers) {
-             this._vertexBuffers[rr]._rebuild()
-           }
-         }))
+       constructor(UU, oU) {
+         this.JC = UU, this.mainIndex = oU
```

#### 89. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L776-L778` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L892-L894) · [Before (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L776-L778)

```diff
-       setViewport() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
-         this.engine.setViewport(rr)
+       map(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return UU.empty ? this : IU.create(this.JC.map((yU => yU.map(UU, oU))), this.mainIndex)
```

#### 90. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L780-L781` → after: `L896-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L896-L901) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L780-L781)

```diff
-       bindBuffers(rr) {
-         this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, rr)
+       eq(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.JC.length != UU.JC.length || this.mainIndex != UU.mainIndex) return !1;
+         for (let yU = 0; yU < this.JC.length; yU++)
+           if (!this.JC[yU].eq(UU.JC[yU], oU)) return !1;
+         return !0
```

#### 91. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L783-L786` → after: `L903-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L903-L904) · [Before (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L783-L786)

```diff
-       applyEffectWrapper(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.engine.setState(!0), this.engine.depthCullingState.depthTest = Lr, this.engine.stencilState.stencilTest = tr, this.engine.enableEffect(rr.drawWrapper), this.bindBuffers(rr.effect), rr.onApplyObservable.notifyObservers({})
+       get main() {
+         return this.JC[this.mainIndex]
```

#### 92. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L788-L789` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L906-L907) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L788-L789)

```diff
-       saveStates() {
-         this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
+       asSingle() {
+         return 1 == this.JC.length ? this : new IU([this.main], 0)
```

#### 93. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L791-L792` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L909-L911) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L791-L792)

```diff
-       restoreStates() {
-         this.engine.depthCullingState.depthTest = this._savedStateDepthTest, this.engine.stencilState.stencilTest = this._savedStateStencilTest
+       addRange(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return IU.create([UU].concat(this.JC), oU ? 0 : this.mainIndex + 1)
```

#### 94. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L794-L795` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L913-L916) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L794-L795)

```diff
-       draw() {
-         this.engine.drawElementsType(0, 0, this._indexBufferLength)
+       replaceRange(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
+           yU = this.JC.slice();
+         return yU[oU] = UU, IU.create(yU, this.mainIndex)
```

#### 95. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L797-L798` → after: `L918-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L918-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L918-L922) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L797-L798)

```diff
-       _isRenderTargetTexture(rr) {
-         return void 0 !== rr.renderTarget
+       toJSON() {
+         return {
+           JC: this.JC.map((UU => UU.toJSON())),
+           main: this.mainIndex
+         }
```

#### 96. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L800-L805` → after: `L924-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L924-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L924-L940) · [Before (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L800-L805)

```diff
-       render(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (!rr.effect.isReady()) return;
-         this.saveStates(), this.setViewport();
-         const tr = null === Lr ? null : this._isRenderTargetTexture(Lr) ? Lr.renderTarget : Lr;
-         tr && this.engine.bindFramebuffer(tr), this.applyEffectWrapper(rr), this.draw(), tr && this.engine.unBindFramebuffer(tr), this.restoreStates()
+       static fromJSON(UU) {
+         if (!UU || !Array.isArray(UU.JC) || "number" != typeof UU.main || UU.main >= UU.JC.length) throw new RangeError("Invalid JSON representation for EditorSelection");
+         return new IU(UU.JC.map((UU => LU.fromJSON(UU))), UU.main)
+       }
+       static single(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
+         return new IU([IU.range(UU, oU)], 0)
+       }
+       static create(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (0 == UU.length) throw new RangeError("A selection needs at least one range");
+         for (let yU = 0, qU = 0; qU < UU.length; qU++) {
+           let RU = UU[qU];
+           if (RU.empty ? RU.from <= yU : RU.from < yU) return IU.normalized(UU.slice(), oU);
+           yU = RU.to
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L807-L809` → after: `L942-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L942-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L942-L965) · [Before (L807-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L807-L809)

```diff
-       dispose() {
-         const rr = this._vertexBuffers[pr.m.PositionKind];
-         rr && (rr.dispose(), delete this._vertexBuffers[pr.m.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.VB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
+       static cursor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 ? arguments[3] : void 0;
+         return LU.create(UU, UU, (0 == oU ? 0 : oU < 0 ? 8 : 16) | (null == yU ? 7 : Math.min(6, yU)) | (null !== qU && void 0 !== qU ? qU : 16777215) << 6)
+       }
+       static range(UU, oU, yU, qU, RU) {
+         let DU = (null !== yU && void 0 !== yU ? yU : 16777215) << 6 | (null == qU ? 7 : Math.min(6, qU));
+         return RU || UU == oU || (RU = oU < UU ? 1 : -1), oU < UU ? LU.create(oU, UU, 48 | DU) : LU.create(UU, oU, (RU ? RU < 0 ? 8 : 16 : 0) | DU)
+       }
+       static normalized(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = UU[oU];
+         UU.sort(((UU, oU) => UU.from - oU.from)), oU = UU.indexOf(yU);
+         for (let qU = 1; qU < UU.length; qU++) {
+           let yU = UU[qU],
+ ... (8 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L813-L814` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L975-L976) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L813-L814)

```diff
-       static RegisterShaderCodeProcessing(rr, Lr) {
-         Lr ? Rr._CustomShaderCodeProcessing[rr ?? ""] = Lr : delete Rr._CustomShaderCodeProcessing[rr ?? ""]
+       constructor(UU, oU, yU, qU, RU) {
+         this.combine = UU, this.compareInput = oU, this.compare = yU, this.isStatic = qU, this.id = jU++, this.default = UU([]), this.extensions = "function" == typeof RU ? RU(this) : RU
```

#### 99. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L816-L817` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L978-L979) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L816-L817)

```diff
-       static _GetShaderCodeProcessing(rr) {
-         return Rr._CustomShaderCodeProcessing[rr] ?? Rr._CustomShaderCodeProcessing[""]
+       get reader() {
+         return this
```

#### 100. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L819-L820` → after: `L981-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L981-L983) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L819-L820)

```diff
-       get name() {
-         return this.options.name
+       static define() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new SU(UU.combine || (UU => UU), UU.compareInput || ((UU, oU) => UU === oU), UU.compare || (UU.combine ? (UU, oU) => UU === oU : dU), !!UU.static, UU.enables)
```

#### 101. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L822-L823` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L985-L986) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L822-L823)

```diff
-       set name(rr) {
-         this.options.name = rr
+       of(UU) {
+         return new uU([], this, 0, UU)
```

#### 102. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L825-L826` → after: `L988-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L988-L990) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L825-L826)

```diff
-       isReady() {
-         return this._drawWrapper.effect?.isReady() ?? !1
+       compute(UU, oU) {
+         if (this.isStatic) throw new Error("Can't compute a static facet");
+         return new uU(UU, this, 1, oU)
```

#### 103. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L828-L829` → after: `L992-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L992-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L992-L994) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L828-L829)

```diff
-       get drawWrapper() {
-         return this._drawWrapper
+       computeN(UU, oU) {
+         if (this.isStatic) throw new Error("Can't compute a static facet");
+         return new uU(UU, this, 2, oU)
```

#### 104. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L831-L832` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L996-L997) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L831-L832)

```diff
-       get effect() {
-         return this._drawWrapper.effect
+       from(UU, oU) {
+         return oU || (oU = UU => UU), this.compute([UU], (yU => oU(yU.field(UU))))
```

#### 105. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L834-L835` → after: `L999-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L999-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L999-L1006) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L834-L835)

```diff
-       set effect(rr) {
-         this._drawWrapper.effect = rr
+     }
+ 
+     function dU(UU, oU) {
+       return UU == oU || UU.length == oU.length && UU.every(((UU, yU) => UU === oU[yU]))
+     }
+     class uU {
+       constructor(UU, oU, yU, qU) {
+         this.dependencies = UU, this.facet = oU, this.type = yU, this.value = qU, this.id = jU++
```

#### 106. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L837-L984` → after: `L1008-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1008-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1008-L1018) · [Before (L837-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L837-L984)

```diff
-       constructor(rr) {
-         this.alphaMode = 0, this.onEffectCreatedObservable = new Kr.c(void 0, !0), this.onApplyObservable = new Kr.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
-           ...rr,
-           name: rr.name || "effectWrapper",
-           engine: rr.engine,
-           uniforms: rr.uniforms || rr.uniformNames || [],
-           uniformNames: void 0,
-           samplers: rr.samplers || rr.samplerNames || [],
-           samplerNames: void 0,
-           attributeNames: rr.attributeNames || ["position"],
-           uniformBuffers: rr.uniformBuffers || [],
-           defines: rr.defines || "",
-           useShaderStore: rr.useShaderStore || !1,
-           vertexUrl: rr.vertexUrl || rr.vertexShader || "postprocess",
-           vertexShader: void 0,
-           fragmentShader: rr.fragmentShader || "pass",
- ... (132 more removed lines; see GitHub link above)
+       dynamicSlot(UU) {
+         var oU;
+         let yU = this.value,
+           qU = this.facet.compareInput,
+           RU = this.id,
+           DU = UU[RU] >> 1,
+           VU = 2 == this.type,
+           kU = !1,
+           MU = !1,
+           ZU = [];
+         for (let nU of this.dependencies) "doc" == nU ? kU = !0 : "selection" == nU ? MU = !0 : 0 == (1 & (null !== (oU = UU[nU.id]) && void 0 !== oU ? oU : 1)) && ZU.push(UU[nU.id]);
```

#### 107. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L986-L1019` → after: `L1020-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1020-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1020-L1026) · [Before (L986-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L986-L1019)

```diff
-           canvas: rr,
-           dumpEngine: {
-             engine: pr,
-             renderer: Kr,
-             wrapper: Sr
-           }
-         }
-       }()), await Nr
-     }
-     let qr = (() => {
-       var rr;
-       let Lr, tr = [];
-       return rr = class {
-         static async EncodeImageAsync(rr, Lr, tr, pr, sr, Cr) {
-           const br = await yr(),
-             kr = br.dumpEngine;
- ... (18 more removed lines; see GitHub link above)
+           create: UU => (UU.values[DU] = yU(UU), 1),
+           update(UU, oU) {
+             if (kU && oU.docChanged || MU && (oU.docChanged || oU.selection) || EU(UU, ZU)) {
+               let oU = yU(UU);
+               if (VU ? !XU(oU, UU.values[DU], qU) : !qU(oU, UU.values[DU])) return UU.values[DU] = oU, 1
+             }
+             return 0
```

#### 108. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1021-L1049` → after: `L1028-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1028-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1028-L1035) · [Before (L1021-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1021-L1049)

```diff
-           metadata: sr
-         }, null, tr), sr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: sr
-         }), (0, pr.j)(rr, tr)
-       })(), rr
-     })();
-     const Br = qr.EncodeImageAsync;
-     async function ar(rr, Lr, tr, pr) {
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Kr = arguments.length > 5 ? arguments[5] : void 0,
-         Cr = arguments.length > 6 ? arguments[6] : void 0;
-       const br = await tr.readPixels(0, 0, rr, Lr);
-       Zr(rr, Lr, new Uint8Array(br.buffer), pr, sr, Kr, !0, void 0, Cr)
- ... (13 more removed lines; see GitHub link above)
+           reconfigure: (UU, oU) => {
+             let kU, MU = oU.config.address[RU];
+             if (null != MU) {
+               let RU = no(oU, MU);
+               if (this.dependencies.every((yU => yU instanceof SU ? oU.facet(yU) === UU.facet(yU) : !(yU instanceof iU) || oU.field(yU, !1) == UU.field(yU, !1))) || (VU ? XU(kU = yU(UU), RU, qU) : qU(kU = yU(UU), RU))) return UU.values[DU] = RU, 0
+             } else kU = yU(UU);
+             return UU.values[DU] = kU, 1
+           }
```

#### 109. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1059-L1063` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1040-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1040-L1044) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1059-L1063)

```diff
-     function Zr(rr, Lr, tr, pr) {
-       let sr = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== sr || pr || (sr = ""), er(rr, Lr, tr, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", sr, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         pr && pr(rr)
-       }))
+     function XU(UU, oU, yU) {
+       if (UU.length != oU.length) return !1;
+       for (let qU = 0; qU < UU.length; qU++)
+         if (!yU(UU[qU], oU[qU])) return !1;
+       return !0
```

#### 110. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1066-L1069` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1047-L1050) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1066-L1069)

```diff
-     function vr() {
-       Nr && (Nr?.then((rr => {
-         rr.canvas instanceof HTMLCanvasElement && rr.canvas.remove(), rr.dumpEngine && (rr.dumpEngine.engine.dispose(), rr.dumpEngine.renderer.dispose(), rr.dumpEngine.wrapper.dispose())
-       })), Nr = null)
+     function EU(UU, oU) {
+       let yU = !1;
+       for (let qU of oU) 1 & Zo(UU, qU) && (yU = !0);
+       return yU
```

#### 111. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1079-L1082` → after: `L1053-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1053-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1053-L1087) · [Before (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1079-L1082)

```diff
-     function jr() {
-       if (xr) return;
-       xr = !0;
-       Kr.j.DumpData = Zr, Kr.j.DumpDataAsync = er, Kr.j.DumpFramebuffer = ar
+     function WU(UU, oU, yU) {
+       let qU = yU.map((oU => UU[oU.id])),
+         RU = yU.map((UU => UU.type)),
+         DU = qU.filter((UU => !(1 & UU))),
+         VU = UU[oU.id] >> 1;
+ 
+       function kU(UU) {
+         let yU = [];
+         for (let oU = 0; oU < qU.length; oU++) {
+           let DU = no(UU, qU[oU]);
+           if (2 == RU[oU])
+             for (let UU of DU) yU.push(UU);
+           else yU.push(DU)
+         }
+         return oU.combine(yU)
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1084-L1089` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1089-L1090) · [Before (L1084-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1084-L1089)

```diff
-   },
-   55072: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => qr,
-       i: () => Br,
-       l: () => ar
+     const cU = SU.define({
+       static: !0
```

#### 113. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1091-L1100` → after: `L1092-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1092-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1092-L1094) · [Before (L1091-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1091-L1100)

```diff
-     var pr = tr(43254),
-       sr = tr(55076),
-       Kr = tr(42778),
-       Cr = tr(55057),
-       br = tr(42797),
-       kr = tr(55083),
-       Sr = tr(42784);
-     class Rr extends Cr.e {
-       getClassName() {
-         return "PassPostProcess"
+     class iU {
+       constructor(UU, oU, yU, qU, RU) {
+         this.id = UU, this.createF = oU, this.updateF = yU, this.compareF = qU, this.spec = RU, this.provides = void 0
```

#### 114. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1102-L1117` → after: `L1096-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1096-L1098) · [Before (L1102-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1102-L1117)

```diff
-       constructor(rr, Lr) {
-         let tr = arguments.length > 4 ? arguments[4] : void 0;
-         const pr = {
-           size: "number" === typeof Lr ? Lr : void 0,
-           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           samplingMode: arguments.length > 3 ? arguments[3] : void 0,
-           engine: tr,
-           reusable: arguments.length > 5 ? arguments[5] : void 0,
-           textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
-           blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           ...Lr
-         };
-         super(rr, kr.e.FragmentUrl, {
-           effectWrapper: "number" !== typeof Lr && Lr.effectWrapper ? void 0 : new kr.e(rr, tr, pr),
-           ...pr
-         })
+       static define(UU) {
+         let oU = new iU(jU++, UU.create, UU.update, UU.compare || ((UU, oU) => UU === oU), UU);
+         return UU.provide && (oU.provides = UU.provide(oU)), oU
```

#### 115. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1119-L1120` → after: `L1100-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1100-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1100-L1102) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1119-L1120)

```diff
-       static _Parse(rr, Lr, tr, pr) {
-         return br.e.Parse((() => new Rr(rr.name, rr.options, Lr, rr.renderTargetSamplingMode, rr._engine, rr.reusable)), rr, tr, pr)
+       create(UU) {
+         let oU = UU.facet(cU).find((UU => UU.field == this));
+         return ((null === oU || void 0 === oU ? void 0 : oU.create) || this.createF)(UU)
```

#### 116. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1122-L1165` → after: `L1104-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1104-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1104-L1111) · [Before (L1122-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1122-L1165)

```diff
-     }(() => {
-       var rr;
-       let Lr, tr = Cr.e,
-         pr = [];
-       rr = class extends tr {
-         get face() {
-           return this._effectWrapper.face
-         }
-         set face(rr) {
-           this._effectWrapper.face = rr
-         }
-         getClassName() {
-           return "PassCubePostProcess"
-         }
-         constructor(rr, Lr) {
-           let tr = arguments.length > 4 ? arguments[4] : void 0;
- ... (28 more removed lines; see GitHub link above)
+       slot(UU) {
+         let oU = UU[this.id] >> 1;
+         return {
+           create: UU => (UU.values[oU] = this.create(UU), 1),
+           update: (UU, yU) => {
+             let qU = UU.values[oU],
+               RU = this.updateF(qU, yU);
+             return this.compareF(qU, RU) ? 0 : (UU.values[oU] = RU, 1)
```

#### 117. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1167-L1172` → after: `L1113-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1113-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1113-L1157) · [Before (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1167-L1172)

```diff
-           metadata: sr
-         }, null, pr), sr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: sr
+           reconfigure: (UU, yU) => {
+             let qU, RU = UU.facet(cU),
+               DU = yU.facet(cU);
+             return (qU = RU.find((UU => UU.field == this))) && qU != DU.find((UU => UU.field == this)) ? (UU.values[oU] = qU.create(UU), 1) : null != yU.config.address[this.id] ? (UU.values[oU] = yU.field(this), 0) : (UU.values[oU] = this.create(UU), 1)
+           }
+         }
+       }
+       init(UU) {
+         return [this, cU.of({
+           field: this,
+           create: UU
+         })]
+       }
+       get extension() {
+         return this
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1174-L1177` → after: `L1159-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1159-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1159-L1189) · [Before (L1174-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1174-L1177)

```diff
-       })()
-     })();
-     var Nr = tr(39319),
-       yr = tr(42839);
+       }
+       get(UU) {
+         return UU.config.compartments.get(this)
+       }
+     }
+     class ko {
+       constructor(UU, oU) {
+         this.compartment = UU, this.inner = oU
+       }
+     }
+     class Mo {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         for (this.base = UU, this.compartments = oU, this.dynamicSlots = yU, this.address = qU, this.staticValues = RU, this.facets = DU, this.statusTemplate = []; this.statusTemplate.length < yU.length;) this.statusTemplate.push(0)
+       }
+       staticFacet(UU) {
+         let oU = this.address[UU.id];
+ ... (15 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1179-L1329` → after: `L1191-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1191-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1191-L1228) · [Before (L1179-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1179-L1329)

```diff
-     function qr(rr, Lr, tr, pr, sr, Kr, br, kr) {
-       const Sr = Lr.zB();
-       return Lr.isReady = !1, sr = sr ?? Lr.samplingMode, pr = pr ?? Lr.type, Kr = Kr ?? Lr.format, br = br ?? Lr.width, kr = kr ?? Lr.height, -1 === pr && (pr = 0), new Promise((Rr => {
-         const Nr = new Cr.e("postprocess", rr, null, null, 1, null, sr, Sr, !1, void 0, pr, void 0, null, !1, Kr);
-         Nr.externalTextureSamplerBinding = !0;
-         const yr = Sr.createRenderTargetTexture({
-           width: br,
-           height: kr
-         }, {
-           generateDepthBuffer: !1,
-           generateMipMaps: !1,
-           generateStencilBuffer: !1,
-           samplingMode: sr,
-           type: pr,
-           format: Kr
-         });
- ... (135 more removed lines; see GitHub link above)
+             function DU(UU, VU) {
+               let kU = RU.get(UU);
+               if (null != kU) {
+                 if (kU <= VU) return;
+                 let oU = qU[kU].indexOf(UU);
+                 oU > -1 && qU[kU].splice(oU, 1), UU instanceof ko && yU.delete(UU.compartment)
+               }
+               if (RU.set(UU, VU), Array.isArray(UU))
+                 for (let oU of UU) DU(oU, VU);
+               else if (UU instanceof ko) {
+                 if (yU.has(UU.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
+                 let qU = oU.get(UU.compartment) || UU.inner;
+                 yU.set(UU.compartment, qU), DU(qU, VU)
+               } else if (UU instanceof Do) DU(UU.inner, UU.prec);
+               else if (UU instanceof iU) qU[VU].push(UU), UU.provides && DU(UU.provides, VU);
+               else if (UU instanceof uU) qU[VU].push(UU), UU.facet.extensions && DU(UU.facet.extensions, oo);
+ ... (22 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1331-L1333` → after: `L1230-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1230-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1230-L1232) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1331-L1333)

```diff
-             throw Error("Render to texture failed.")
-           } finally {
-             ar.dispose(), Br.dispose()
+           else {
+             for (let oU of UU) 0 == oU.type ? (VU[oU.id] = kU.length << 1 | 1, kU.push(oU.value)) : (VU[oU.id] = MU.length << 1, MU.push((UU => oU.dynamicSlot(UU))));
+             VU[oU.id] = MU.length << 1, MU.push((yU => WU(yU, oU, UU)))
```

#### 121. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1346-L1358` → after: `L1235-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1235-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1235-L1451) · [Before (L1346-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1346-L1358)

```diff
-         vr = rr
-       }
-       const wr = er * Zr,
-         xr = 4 * wr;
-       if (vr.length !== xr) {
-         const rr = 0 === wr ? 0 : vr.length / wr;
-         if (1 === rr || 2 === rr || 3 === rr) {
-           const Lr = new Uint8Array(xr);
-           for (let tr = 0, pr = 0, sr = 0; tr < wr; tr++, sr += 4) {
-             const tr = vr[pr++];
-             if (1 === rr) {
-               Lr[sr] = tr, Lr[sr + 1] = tr, Lr[sr + 2] = tr, Lr[sr + 3] = 255;
-               continue
+         let nU = MU.map((UU => UU(VU)));
+         return new Mo(UU, DU, nU, VU, kU, RU)
+       }
+     }
+ 
+     function Zo(UU, oU) {
+       if (1 & oU) return 2;
+       let yU = oU >> 1,
+         qU = UU.status[yU];
+       if (4 == qU) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & qU) return qU;
+       UU.status[yU] = 4;
+       let RU = UU.computeSlot(UU, UU.config.dynamicSlots[yU]);
+       return UU.status[yU] = 2 | RU
+     }
+ 
+ ... (201 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1360-L1361` → after: `L1453-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1453-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1453-L1544) · [Before (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1360-L1361)

```diff
-             const Kr = vr[pr++];
-             2 !== rr ? (Lr[sr] = tr, Lr[sr + 1] = Kr, Lr[sr + 2] = vr[pr++], Lr[sr + 3] = 255) : (Lr[sr] = tr, Lr[sr + 1] = Kr, Lr[sr + 2] = 0, Lr[sr + 3] = 255)
+             return !1
+           }(oU)) return Ao.Word;
+         for (let yU = 0; yU < UU.length; yU++)
+           if (oU.indexOf(UU[yU]) > -1) return Ao.Word;
+         return Ao.Other
+       }
+     }
+     class No {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         this.config = UU, this.doc = oU, this.selection = yU, this.values = qU, this.status = UU.statusTemplate.slice(), this.computeSlot = RU, DU && (DU._state = this);
+         for (let VU = 0; VU < this.config.dynamicSlots.length; VU++) Zo(this, VU << 1);
+         this.computeSlot = null
+       }
+       field(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = this.config.address[UU.id];
+ ... (76 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1363` → after: `L1546-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1546-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1546-L1618) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1363)

```diff
-           return Lr
+         return oU
+       }
+       static fromJSON(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (!UU || "string" != typeof UU.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let qU = [];
+         if (yU)
+           for (let RU in yU)
+             if (Object.prototype.hasOwnProperty.call(UU, RU)) {
+               let oU = yU[RU],
+                 DU = UU[RU];
+               qU.push(oU.init((UU => oU.spec.fromJSON(DU, UU))))
+             } return No.create({
+           doc: UU.doc,
+           selection: IU.fromJSON(UU.selection),
+ ... (57 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1368-L1435` → after: `L1641-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1641-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1641-L1699) · [Before (L1368-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1368-L1435)

```diff
-     const ar = {
-       CreateResizedCopy: function(rr, Lr, tr) {
-         let Kr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const Cr = rr.rM(),
-           br = Cr.zB(),
-           kr = new sr.b("resized" + rr.name, {
-             width: Lr,
-             height: tr
-           }, Cr, !rr.noMipmap, !0, rr._texture.type, !1, rr.samplingMode, !1);
-         kr.wrapU = rr.wrapU, kr.wrapV = rr.wrapV, kr.uOffset = rr.uOffset, kr.vOffset = rr.vOffset, kr.uScale = rr.uScale, kr.vScale = rr.vScale, kr.uAng = rr.uAng, kr.vAng = rr.vAng, kr.wAng = rr.wAng, kr.coordinatesIndex = rr.coordinatesIndex, kr.level = rr.level, kr.anisotropi … [truncated]
-         const Sr = new Rr("pass", 1, null, Kr ? pr.f.BILINEAR_SAMPLINGMODE : pr.f.NEAREST_SAMPLINGMODE, br, !1, 0);
-         return Sr.externalTextureSamplerBinding = !0, Sr.onEffectCreatedObservable.addOnce((Lr => {
-           Lr.executeWhenCompiled((() => {
-             Sr.onApply = function(Lr) {
-               Lr.setTexture("textureSampler", rr)
-             };
- ... (52 more removed lines; see GitHub link above)
+     No.allowMultipleSelections = ho, No.tabSize = SU.define({
+       combine: UU => UU.length ? UU[0] : 4
+     }), No.lineSeparator = Po, No.readOnly = wo, No.phrases = SU.define({
+       compare(UU, oU) {
+         let yU = Object.keys(UU),
+           qU = Object.keys(oU);
+         return yU.length == qU.length && yU.every((yU => UU[yU] == oU[yU]))
+       }
+     }), No.languageData = To, No.changeFilter = po, No.transactionFilter = mo, No.transactionExtender = Co, Vo.reconfigure = so.define();
+     class vo {
+       eq(UU) {
+         return this == UU
+       }
+       range(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
+         return go.create(UU, oU, this)
+ ... (43 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1440-L1584` → after: `L1770-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1770-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1770-L1781) · [Before (L1440-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1440-L1584)

```diff
-           sL = [];
-         return rr = class {
-           static get ForceGLSL() {
-             return qr.g.ForceGLSL
-           }
-           static set ForceGLSL(rr) {
-             qr.g.ForceGLSL = rr
-           }
-           static RegisterShaderCodeProcessing(rr, Lr) {
-             qr.g.RegisterShaderCodeProcessing(rr, Lr)
-           }
-           get name() {
-             return this._effectWrapper.name
-           }
-           set name(rr) {
-             this._effectWrapper.name = rr
- ... (129 more removed lines; see GitHub link above)
+           qU = -1;
+         for (let DU = 0; DU < this.chunk.length; DU++) {
+           let RU = this.chunkPos[DU],
+             VU = this.chunk[DU],
+             kU = UU.touchesRange(RU, RU + VU.length);
+           if (!1 === kU) qU = Math.max(qU, VU.sZU), oU.push(VU), yU.push(UU.mapPos(RU));
+           else if (!0 === kU) {
+             let {
+               mapped: DU,
+               pos: kU
+             } = VU.map(RU, UU);
+             DU && (qU = Math.max(qU, DU.sZU), oU.push(DU), yU.push(kU))
```

#### 126. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1586-L1595` → after: `L1783-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1783-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1783-L1792) · [Before (L1586-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1586-L1595)

```diff
-           _createRenderTargetTexture(rr, Lr) {
-             let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             for (let sr = 0; sr < this._textureCache.length; sr++)
-               if (this._textureCache[sr].texture.width === rr.width && this._textureCache[sr].texture.height === rr.height && this._textureCache[sr].postProcessChannel === tr && this._textureCache[sr].texture._generateDepthBuffer === Lr.generateDepthBuffer && this._textureCache[s … [truncated]
-             const pr = this._engine.createRenderTargetTexture(rr, Lr);
-             return this._textureCache.push({
-               texture: pr,
-               postProcessChannel: tr,
-               lastUsedRenderId: -1
-             }), pr
+         }
+         let RU = this.nextLayer.map(UU);
+         return 0 == oU.length ? RU : new Bo(yU, oU, RU || Bo.empty, qU)
+       }
+       between(UU, oU, yU) {
+         if (!this.JT) {
+           for (let qU = 0; qU < this.chunk.length; qU++) {
+             let RU = this.chunkPos[qU],
+               DU = this.chunk[qU];
+             if (oU >= RU && UU <= RU + DU.length && !1 === DU.between(RU, UU - RU, oU - RU, yU)) return
```

#### 127. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1597-L1606` → after: `L1794-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1794-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1794-L1857) · [Before (L1597-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1597-L1606)

```diff
-           _flushTextureCache() {
-             const rr = this._renderId;
-             for (let Lr = this._textureCache.length - 1; Lr >= 0; Lr--)
-               if (rr - this._textureCache[Lr].lastUsedRenderId > 100) {
-                 let rr = !1;
-                 for (let tr = 0; tr < this._textures.length; tr++)
-                   if (this._textures.data[tr] === this._textureCache[Lr].texture) {
-                     rr = !0;
-                     break
-                   } rr || (this._textureCache[Lr].texture.dispose(), this._textureCache.splice(Lr, 1))
+           this.nextLayer.between(UU, oU, yU)
+         }
+       }
+       iter() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return Xo.from([this]).goto(UU)
+       }
+       get JT() {
+         return this.nextLayer == this
+       }
+       static iter(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return Xo.from(UU).goto(oU)
+       }
+       static compare(UU, oU, yU, qU) {
+         let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+ ... (48 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1651-L1670` → after: `L1956-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1956-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L1956-L2051) · [Before (L1651-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1651-L1670)

```diff
-           activate(rr) {
-             let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               tr = arguments.length > 2 ? arguments[2] : void 0;
-             const pr = null === rr || void 0 !== rr.cameraRigMode ? rr || this.Trr : null,
-               sr = pr?.rM() ?? rr,
-               Kr = sr.zB(),
-               Cr = Kr.getCaps().maxTextureSize,
-               br = (Lr ? Lr.width : this._engine.getRenderWidth(!0)) * this._options | 0,
-               kr = (Lr ? Lr.height : this._engine.getRenderHeight(!0)) * this._options | 0;
-             let Sr = this._options.width || br,
-               Rr = this._options.height || kr;
-             const Nr = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
-             let qr = null;
-             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
-               if (this.adaptScaleToCurrentViewport) {
-                 const rr = Kr.currentViewport;
- ... (4 more removed lines; see GitHub link above)
+         }
+       }
+       setRangeIndex(UU) {
+         if (UU == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = UU
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(UU) {
+         return this.from - UU.from || this.startSide - UU.startSide || this.rank - UU.rank || this.to - UU.to || this.endSide - UU.endSide
+       }
+     }
+ ... (80 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1672-L1705` → after: `L2053-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L2053-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L2053-L2070) · [Before (L1672-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1672-L1705)

```diff
-             return qr || (qr = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.jtr(br / Sr, kr / Rr), this._engine.bindFramebuffer(qr, 0, br, kr, this.forceFullscreenViewport)) : (this._scaleRatio.jtr(1, 1), this._engine.bindFramebuffer(qr, 0, void 0, void 0,  … [truncated]
-           }
-           get isSupported() {
-             return this._effectWrapper.drawWrapper.effect.isSupported
-           }
-           get aspectRatio() {
-             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
-           }
-           isReady() {
-             return this._effectWrapper.isReady()
-           }
-           apply() {
-             if (!this._effectWrapper.isReady()) return null;
-             let rr;
-             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.zB().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
-           }
- ... (18 more removed lines; see GitHub link above)
+             this.removeActive(qU), yU && fo(yU, qU)
+           } else {
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
+             }
+             if (this.cursor.from > UU) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let UU = this.cursor.value;
+               if (UU.point) {
+                 if (!(oU && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = UU, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = UU.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+ ... (2 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1708-L1964` → after: `L2073-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L2073-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L2073-L2077) · [Before (L1708-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1708-L1964)

```diff
-           serialize() {
-             const rr = Sr.e.Serialize(this),
-               Lr = this.getCamera() || this._scene && this._scene.activeCamera;
-             return rr.customType = "BABYLON." + this.getClassName(), rr.cameraId = Lr ? Lr.id : null, rr.reusable = this._reusable, rr.textureType = this._textureType, rr.fragmentUrl = this._fragmentUrl, rr.parameters = this._parameters, rr.samplers = this._samplers, rr.uniformBu … [truncated]
-           }
-           clone() {
-             const Lr = this.serialize();
-             Lr._engine = this._engine, Lr.cameraId = null;
-             const tr = rr.Parse(Lr, this._scene, "");
-             return tr ? (tr.onActivateObservable = this.onActivateObservable.clone(), tr.onSizeChangedObservable = this.onSizeChangedObservable.clone(), tr.onApplyObservable = this.onApplyObservable.clone(), tr.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), tr. … [truncated]
-           }
-           static Parse(rr, Lr, tr) {
-             const pr = (0, Rr.d)(rr.customType);
-             if (!pr || !pr._Parse) return null;
-             const sr = Lr ? Lr.getCameraById(rr.cameraId) : null;
-             return pr._Parse(rr, sr, Lr, tr)
- ... (241 more removed lines; see GitHub link above)
+         }
+         if (yU) {
+           this.openStart = 0;
+           for (let oU = yU.length - 1; oU >= 0 && yU[oU] < UU; oU--) this.openStart++
+         }
```

#### 131. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1966-L1976` → after: `L2079-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L2079-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L2079-L2088) · [Before (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1966-L1976)

```diff
-       constructor(rr) {
-         let Lr = arguments.length > 2 ? arguments[2] : void 0;
-         const tr = {
-           name: rr,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sr.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: Kr.FragmentUrl,
-           ...Lr
-         };
-         tr.engine || (tr.engine = sr.c.LastCreatedEngine), super(tr)
+       activeForPoint(UU) {
+         if (!this.active.length) return this.active;
+         let oU = [];
+         for (let yU = this.active.length - 1; yU >= 0 && !(this.activeRank[yU] < this.pointRank); yU--)(this.activeTo[yU] > UU || this.activeTo[yU] == UU && this.active[yU].endSide >= this.point.endSide) && oU.push(this.active[yU]);
+         return oU.reverse()
+       }
+       openEnd(UU) {
+         let oU = 0;
+         for (let yU = this.activeTo.length - 1; yU >= 0 && this.activeTo[yU] > UU; yU--) oU++;
+         return oU
```

#### 132. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1979-L1982` → after: `L2091-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L2091-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L2091-L2104) · [Before (L1979-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1979-L1982)

```diff
-     Kr.FragmentUrl = "pass";
-     class Cr extends pr.g {
-       _gatherImports(rr, Lr) {
-         rr ? (this._webGPUReady = !0, Lr.push(Promise.all([tr.e(706).then((() => tr(65683)))]))) : Lr.push(Promise.all([tr.e(707).then((() => tr(65690)))])), super._gatherImports(rr, Lr)
+ 
+     function co(UU, oU, yU, qU, RU, DU) {
+       UU.goto(oU), yU.goto(qU);
+       let VU = qU + RU,
+         kU = qU,
+         MU = qU - oU,
+         ZU = !!DU.boundChange;
+       for (let nU = !1;;) {
+         let oU = UU.to + MU - yU.to,
+           qU = oU || UU.endSide - yU.endSide,
+           RU = qU < 0 ? UU.to + MU : yU.to,
+           TU = Math.min(RU, VU);
+         if (UU.point || yU.point ? (UU.point && yU.point && to(UU.point, yU.point) && io(UU.activeForPoint(UU.to), yU.activeForPoint(yU.to)) || DU.comparePoint(kU, TU, UU.point, yU.point), nU = !1) : (nU && DU.boundChange(kU), TU > kU && !io(UU.active, yU.active) && DU.compareRan … [truncated]
+         kU = RU, qU <= 0 && UU.next(), qU >= 0 && yU.next()
```

#### 133. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L1984-L2017` → after: `L2106-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L2106-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/645.js#L2106-L2143) · [Before (L1984-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/645.js#L1984-L2017)

```diff
-       constructor(rr) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: rr,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sr.c.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: Cr.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
-       }
-       get face() {
-         return this._face
-       }
-       set face(rr) {
-         if (!(rr < 0 || rr > 5)) switch (this._face = rr, this._face) {
- ... (18 more removed lines; see GitHub link above)
+     }
+ 
+     function io(UU, oU) {
+       if (UU.length != oU.length) return !1;
+       for (let yU = 0; yU < UU.length; yU++)
+         if (UU[yU] != oU[yU] && !to(UU[yU], oU[yU])) return !1;
+       return !0
+     }
+ 
+     function fo(UU, oU) {
+       for (let yU = oU, qU = UU.length - 1; yU < qU; yU++) UU[yU] = UU[yU + 1];
+       UU.pop()
+     }
+ 
+     function Uy(UU, oU, yU) {
+       for (let qU = UU.length - 1; qU >= oU; qU--) UU[qU + 1] = UU[qU];
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/646.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/646.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d)

#### 1. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L4-L6)

```diff
-   55103: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       _HDRTextureLoader: () => Rr
+   55854: UU => {
+     function oU(UU) {
+       var oU = new Error("Cannot find module '" + UU + "'");
+       throw oU.code = "MODULE_NOT_FOUND", oU
+     }
+     oU.keys = () => [], oU.resolve = oU, oU.id = 55854, UU.exports = oU
+   },
+   55921: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU,
+       f: () => RU
```

#### 2. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8-L54` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L16-L19) · [Before (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L8-L54)

```diff
-     var pr = tr(39282);
-     class sr {
-       static ConvertPanoramaToCubemap(rr, Lr, tr, pr) {
-         let sr, Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!rr) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (rr.length != Lr * tr * 3) {
-           if (rr.length != Lr * tr * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           sr = 4
-         } else sr = 3;
-         return {
-           front: this.CreateCubemapTexture(pr, this.FACE_FRONT, rr, Lr, tr, Kr, Cr, sr),
-           back: this.CreateCubemapTexture(pr, this.FACE_BACK, rr, Lr, tr, Kr, Cr, sr),
-           left: this.CreateCubemapTexture(pr, this.FACE_LEFT, rr, Lr, tr, Kr, Cr, sr),
-           right: this.CreateCubemapTexture(pr, this.FACE_RIGHT, rr, Lr, tr, Kr, Cr, sr),
-           up: this.CreateCubemapTexture(pr, this.FACE_UP, rr, Lr, tr, Kr, Cr, sr),
- ... (31 more removed lines; see GitHub link above)
+     const qU = "Sends one question to the AI",
+       RU = {
+         title: qU,
+         "data-asks-ai": !0
```

#### 3. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L56-L75` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L21-L35) · [Before (L56-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L56-L75)

```diff
-       static CalcProjectionSpherical(rr, Lr, tr, pr, sr, Kr) {
-         let Cr = Math.atan2(rr.z, rr.x);
-         const br = Math.acos(rr.y);
-         for (; Cr < -Math.PI;) Cr += 2 * Math.PI;
-         for (; Cr > Math.PI;) Cr -= 2 * Math.PI;
-         let kr = Cr / Math.PI;
-         const Sr = br / Math.PI;
-         kr = .5 * kr + .5;
-         let Rr = Math.round(kr * tr);
-         Rr < 0 ? Rr = 0 : Rr >= tr && (Rr = tr - 1);
-         let Nr = Math.round(Sr * pr);
-         Nr < 0 ? Nr = 0 : Nr >= pr && (Nr = pr - 1);
-         const yr = Kr ? pr - Nr - 1 : Nr;
-         return {
-           r: Lr[yr * tr * sr + Rr * sr + 0],
-           g: Lr[yr * tr * sr + Rr * sr + 1],
- ... (4 more removed lines; see GitHub link above)
+   },
+   55827: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU
+     });
+     const qU = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 4. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L77-L81` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L37-L41) · [Before (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L77-L81)

```diff
-     function Kr(rr, Lr, tr, pr, sr, Kr) {
-       sr > 0 ? (sr = function(rr, Lr) {
-         return Lr > 1023 ? rr * Math.pow(2, 1023) * Math.pow(2, Lr - 1023) : Lr < -1074 ? rr * Math.pow(2, -1074) * Math.pow(2, Lr + 1074) : rr * Math.pow(2, Lr)
-       }(1, sr - 136), rr[Kr + 0] = Lr * sr, rr[Kr + 1] = tr * sr, rr[Kr + 2] = pr * sr) : (rr[Kr + 0] = 0, rr[Kr + 1] = 0, rr[Kr + 2] = 0)
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 5. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L83-L87` → after: `L43-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L43-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L43-L1862) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L83-L87)

```diff
-     function Cr(rr, Lr) {
-       let tr, pr = "";
-       for (let sr = Lr; sr < rr.length - Lr && (tr = String.fromCharCode(rr[sr]), "\n" != tr); sr++) pr += tr;
-       return pr
-     }
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1804 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L89-L110` → after: `L1864-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L1864-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L1864-L2229) · [Before (L89-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L89-L110)

```diff
-     function br(rr) {
-       let Lr = Cr(rr, 0);
-       if ("#" != Lr[0] || "?" != Lr[1]) throw "Bad HDR Format.";
-       let tr = !1,
-         pr = !1,
-         sr = 0;
-       do {
-         sr += Lr.length + 1, Lr = Cr(rr, sr), "FORMAT=32-bit_rle_rgbe" == Lr ? pr = !0 : 0 == Lr.length && (tr = !0)
-       } while (!tr);
-       if (!pr) throw "HDR Bad header format, unsupported FORMAT";
-       sr += Lr.length + 1, Lr = Cr(rr, sr);
-       const Kr = /^-Y (.*) \+X (.*)$/g.exec(Lr);
-       if (!Kr || Kr.length < 3) throw "HDR Bad header format, no size";
-       const br = parseInt(Kr[2]),
-         kr = parseInt(Kr[1]);
-       if (br < 8 || br > 32767) throw "HDR Bad header format, unsupported size";
- ... (6 more removed lines; see GitHub link above)
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (350 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L112-L138` → after: `L2231-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L2231-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L2231-L2273) · [Before (L112-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L112-L138)

```diff
-     function kr(rr, Lr) {
-       return function(rr, Lr) {
-         let tr = Lr.height;
-         const pr = Lr.width;
-         let sr, Cr, br, kr, Rr, Nr, yr, qr, Br = Lr.dataPosition;
-         const ar = new ArrayBuffer(4 * pr),
-           er = new Uint8Array(ar),
-           Zr = new ArrayBuffer(Lr.width * Lr.height * 4 * 3),
-           vr = new Float32Array(Zr);
-         for (; tr > 0;) {
-           if (sr = rr[Br++], Cr = rr[Br++], br = rr[Br++], kr = rr[Br++], 2 != sr || 2 != Cr || 128 & br || Lr.width < 8 || Lr.width > 32767) return Sr(rr, Lr);
-           if ((br << 8 | kr) != pr) throw "HDR Bad header format, wrong scan line width";
-           for (Nr = 0, qr = 0; qr < 4; qr++)
-             for (yr = (qr + 1) * pr; Nr < yr;)
-               if (sr = rr[Br++], Cr = rr[Br++], sr > 128) {
-                 if (Rr = sr - 128, 0 == Rr || Rr > yr - Nr) throw "HDR Bad Format, bad scanline data (run)";
- ... (11 more removed lines; see GitHub link above)
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L140-L171` → after: `L2275-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L2275-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L2275-L4313) · [Before (L140-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L140-L171)

```diff
-     function Sr(rr, Lr) {
-       let tr = Lr.height;
-       const pr = Lr.width;
-       let sr, Cr, br, kr, Sr, Rr = Lr.dataPosition;
-       const Nr = new ArrayBuffer(Lr.width * Lr.height * 4 * 3),
-         yr = new Float32Array(Nr);
-       for (; tr > 0;) {
-         for (Sr = 0; Sr < Lr.width; Sr++) sr = rr[Rr++], Cr = rr[Rr++], br = rr[Rr++], kr = rr[Rr++], Kr(yr, sr, Cr, br, kr, (Lr.height - tr) * pr * 3 + 3 * Sr);
-         tr--
-       }
-       return yr
-     }
-     sr.FACE_LEFT = [new pr.r(-1, -1, -1), new pr.r(1, -1, -1), new pr.r(-1, 1, -1), new pr.r(1, 1, -1)], sr.FACE_RIGHT = [new pr.r(1, -1, 1), new pr.r(-1, -1, 1), new pr.r(1, 1, 1), new pr.r(-1, 1, 1)], sr.FACE_FRONT = [new pr.r(1, -1, -1), new pr.r(1, -1, 1), new pr.r(1, 1, -1), … [truncated]
-     class Rr {
-       constructor() {
-         this.supportCascades = !1
- ... (16 more removed lines; see GitHub link above)
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
+ 
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
+ 
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
+ 
+ 	// Tools
+ 	| "Break Speed"
+ ... (2023 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L173` → after: `L4315-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L4315-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/646.js#L4315-L4324) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/646.js#L173)

```diff
-   }
+     oU.keys = () => [], oU.resolve = oU, oU.id = 55904, UU.exports = oU
+   },
+   55845: () => {},
+   55892: () => {},
+   55873: () => {},
+   55909: () => {},
+   55884: () => {},
+   55880: () => {},
+   55868: () => {},
+   55900: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/647.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/647.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe)

#### 1. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/647.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/647.js#L4-L6)

```diff
-   55108: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       _KTXTextureLoader: () => Br
+   55836: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
```

#### 2. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L8-L360` → after: `L8-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L8-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/647.js#L8-L1413) · [Before (L8-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/647.js#L8-L360)

```diff
-     var pr = tr(41029);
-     class sr {
-       constructor(rr, Lr) {
-         if (this.data = rr, this.isInvalid = !1, !sr.IsValid(rr)) return this.isInvalid = !0, void pr.b.Error("texture missing KTX identifier");
-         const tr = Uint32Array.BYTES_PER_ELEMENT,
-           Kr = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * tr),
-           Cr = 67305985 === Kr.getUint32(0, !0);
-         return this.glType = Kr.getUint32(1 * tr, Cr), this.glTypeSize = Kr.getUint32(2 * tr, Cr), this.glFormat = Kr.getUint32(3 * tr, Cr), this.glInternalFormat = Kr.getUint32(4 * tr, Cr), this.glBaseInternalFormat = Kr.getUint32(5 * tr, Cr), this.pixelWidth = Kr.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(rr, Lr) {
-         switch (this.loadType) {
-           case sr.COMPRESSED_2D:
-             this._upload2DCompressedLevels(rr, Lr);
-           case sr.TEX_2D:
-           case sr.COMPRESSED_3D:
-           case sr.TEX_3D:
- ... (337 more removed lines; see GitHub link above)
+     const qU = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (1390 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L362-L392` → after: `L1415-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1415-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/647.js#L1415-L6410) · [Before (L362-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/647.js#L362-L392)

```diff
-     class Br {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(rr, Lr, tr, pr) {
-         if (Array.isArray(rr)) return;
-         Lr._invertVScale = !Lr.invertY;
-         const Kr = Lr.zB(),
-           Cr = new sr(rr, 6),
-           br = qr(Cr.glInternalFormat);
-         null !== br ? (Lr.format = br, Lr._useSRGBBuffer = Kr._getUseSRGBBuffer(!0, !Lr.generateMipMaps), Lr._gammaSpace = !0) : Lr.format = Cr.glInternalFormat;
-         const kr = Cr.numberOfMipmapLevels > 1 && Lr.generateMipMaps;
-         Kr._unpackFlipY(!0), Cr.uploadLevels(Lr, Lr.generateMipMaps), Lr.width = Cr.pixelWidth, Lr.height = Cr.pixelHeight, Kr._setCubeMapTextureParams(Lr, kr, Cr.numberOfMipmapLevels - 1), Lr.isReady = !0, Lr.onLoadedObservable.notifyObservers(Lr), Lr.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(rr, Lr, tr, Kr) {
-         if (sr.IsValid(rr)) {
- ... (15 more removed lines; see GitHub link above)
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (4980 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L394` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/647.js#L6412) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/647.js#L394)

```diff
-   55112: (rr, Lr, tr) => {
+   55833: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L396` → after: `L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR6414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/647.js#L6414) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/647.js#L396)

```diff
-       d: () => sr
+       c: () => qU
```

#### 6. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L398-L458` → after: `L6416-L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L6416-L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/647.js#L6416-L7370) · [Before (L398-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/647.js#L398-L458)

```diff
-     class pr {
-       constructor(rr) {
-         this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
-           workerPromise: Promise.resolve(rr),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
-           rr.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(rr) {
-         this._executeOnIdleWorker(rr) || this._pendingActions.push(rr)
-       }
- ... (45 more removed lines; see GitHub link above)
+     const qU = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (939 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/648.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/648.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd)

#### 1. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/648.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/648.js#L4-L6)

```diff
-   55117: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       _TGATextureLoader: () => br
+   55842: (UU, oU, yU) => {
+     function qU() {
+       return qU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var oU = 1; oU < arguments.length; oU++) {
+           var yU = arguments[oU];
+           for (var qU in yU)({}).hasOwnProperty.call(yU, qU) && (UU[qU] = yU[qU])
+         }
+         return UU
+       }, qU.apply(null, arguments)
+     }
+     yU.d(oU, {
+       e: () => hU,
+       i: () => kU
```

#### 2. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L8` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/648.js#L18-L117) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/648.js#L8)

```diff
-     var pr = tr(41029);
+     var RU = !1;
+     try {
+       RU = "undefined" !== typeof localStorage
+     } catch (pU) {}
+     var DU = "undefined" !== typeof process,
+       VU = RU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || DU && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(UU) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L11` → after: `L120-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L120-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/648.js#L120-L150) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/648.js#L11)

```diff
-       let Lr = 0;
+       throw new Error("Method '" + UU + "' is not implemented.")
+     }
+ 
+     function ZU(UU, oU) {
+       return function() {
+         for (var yU = arguments.length, qU = new Array(yU), RU = 0; RU < yU; RU++) qU[RU] = arguments[RU];
+         var DU = oU.apply(void 0, qU),
+           kU = "string" === typeof DU ? DU.slice(0, 80) + "..." : DU;
+         return VU.apply(void 0, ["> " + UU].concat(qU)), VU("< " + kU), DU
+       }
+     }
+     var nU = function(UU) {
+         return qU({}, UU.getDefaultCompilerOptions(), {
+           jsx: UU.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L13-L66` → after: `L152-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L152-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/648.js#L152-L218) · [Before (L13-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/648.js#L13-L66)

```diff
-         id_length: rr[Lr++],
-         colormap_type: rr[Lr++],
-         image_type: rr[Lr++],
-         colormap_index: rr[Lr++] | rr[Lr++] << 8,
-         colormap_length: rr[Lr++] | rr[Lr++] << 8,
-         colormap_size: rr[Lr++],
-         origin: [rr[Lr++] | rr[Lr++] << 8, rr[Lr++] | rr[Lr++] << 8],
-         width: rr[Lr++] | rr[Lr++] << 8,
-         height: rr[Lr++] | rr[Lr++] << 8,
-         pixel_size: rr[Lr++],
-         flags: rr[17]
-       }
-     }
- 
-     function Kr(rr, Lr) {
-       if (Lr.length < 19) return void pr.b.Error("Unable to load TGA file - Not enough data to contain header");
- ... (38 more removed lines; see GitHub link above)
+         args: [],
+         createDirectory: function() {
+           return MU("createDirectory")
+         },
+         directoryExists: ZU("directoryExists", (function(oU) {
+           return Array.from(UU.keys()).some((function(UU) {
+             return UU.startsWith(oU)
+           }))
+         })),
+         exit: function() {
+           return MU("exit")
+         },
+         fileExists: ZU("fileExists", (function(oU) {
+           return UU.has(oU) || UU.has(TU(oU))
+         })),
+         getCurrentDirectory: function() {
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L68-L170` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/648.js#L220-L228) · [Before (L68-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/648.js#L68-L170)

```diff
-       } else br = Lr.subarray(tr, tr + (Sr ? Kr.width * Kr.height : yr));
-       switch ((48 & Kr.flags) >> 4) {
-         default:
-         case 2:
-           Br = 0, er = 1, wr = Kr.width, ar = 0, Zr = 1, vr = Kr.height;
-           break;
-         case 0:
-           Br = 0, er = 1, wr = Kr.width, ar = Kr.height - 1, Zr = -1, vr = -1;
-           break;
-         case 3:
-           Br = Kr.width - 1, er = -1, wr = -1, ar = 0, Zr = 1, vr = Kr.height;
-           break;
-         case 1:
-           Br = Kr.width - 1, er = -1, wr = -1, ar = Kr.height - 1, Zr = -1, vr = -1
-       }
-       const xr = "_getImageData" + (Rr ? "Grey" : "") + Kr.pixel_size + "bits",
- ... (87 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(oU) {
+           var yU = RU.has(oU.fileName);
+           return UU.writeFile(oU.fileName, oU.text), RU.set(oU.fileName, oU), yU
+         },
+         deleteFile: function(oU) {
+           var yU = RU.has(oU.fileName);
+           return RU.delete(oU.fileName), UU.deleteFile(oU.fileName), yU
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/649.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/649.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007)

#### 1. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L4-L287` → after: `L4-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L4-L2307) · [Before (L4-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L4-L287)

```diff
-   55125: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       ReadExrDataAsync: () => NL,
-       _ExrTextureLoader: () => RL
-     });
-     var pr = tr(41029),
-       sr = tr(39319),
-       Kr = tr(42839);
-     const Cr = 4,
-       br = 4,
-       kr = 1,
-       Sr = 2,
-       Rr = 8,
-       Nr = 65536,
-       yr = Nr >> 3,
-       qr = 14,
- ... (268 more removed lines; see GitHub link above)
+   55863: (UU, oU, yU) => {
+     var qU = "/index.js",
+       RU = {};
+     (UU => {
+       var oU = Object.defineProperty,
+         RU = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (UU, yU) => {
+           for (var qU in yU) oU(UU, qU, {
+             get: yU[qU],
+             enumerable: !0
+           })
+         }),
+         DU = {};
+       RU(DU, {
+         ANONYMOUS: () => E3,
+         AccessFlags: () => MD,
+         AssertionLevel: () => ly,
+ ... (2288 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L289-L290` → after: `L2309-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2309-L2310) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L289-L290)

```diff
-       }(Kr)
-     }
+         return qU
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L292-L294` → after: `L2312-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2312-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2312-L2317) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L292-L294)

```diff
-     function Mr(rr) {
-       return 63 & rr
-     }
+       function wU(UU, oU, yU) {
+         const qU = [];
+         Fq.assertEqual(UU.length, oU.length);
+         for (let RU = 0; RU < UU.length; RU++) qU.push(yU(UU[RU], oU[RU], RU));
+         return qU
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L296-L298` → after: `L2319-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2319-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2319-L2324) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L296-L298)

```diff
-     function hr(rr) {
-       return rr >> 6
-     }
+       function KU(UU, oU) {
+         if (UU.length <= 1) return UU;
+         const yU = [];
+         for (let qU = 0, RU = UU.length; qU < RU; qU++) 0 !== qU && yU.push(oU), yU.push(UU[qU]);
+         return yU
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L300-L332` → after: `L2326-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2326-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2326-L2395) · [Before (L300-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L300-L332)

```diff
-     function mr(rr, Lr, tr, pr, sr, Kr) {
-       const Cr = tr.value,
-         br = lr(Lr, tr),
-         kr = lr(Lr, tr);
-       tr.value += 4;
-       const Sr = lr(Lr, tr);
-       if (tr.value += 4, br < 0 || br >= Br || kr < 0 || kr >= Br) throw new Error("Wrong HUF_ENCSIZE");
-       const Rr = new Array(Br),
-         Nr = new Array(ar);
-       ! function(rr) {
-         for (let Lr = 0; Lr < ar; Lr++) rr[Lr] = {}, rr[Lr].len = 0, rr[Lr].lit = 0, rr[Lr].p = null
-       }(Nr);
-       if (Xr(rr, tr, pr - (tr.value - Cr), br, kr, Rr), Sr > 8 * (pr - (tr.value - Cr))) throw new Error("Wrong hufUncompress");
-       ! function(rr, Lr, tr, pr) {
-         for (; Lr <= tr; Lr++) {
-           const tr = hr(rr[Lr]),
- ... (17 more removed lines; see GitHub link above)
+       function FU(UU, oU) {
+         if (void 0 !== UU)
+           for (let yU = 0; yU < UU.length; yU++)
+             if (!oU(UU[yU], yU)) return !1;
+         return !0
+       }
+ 
+       function eU(UU, oU, yU) {
+         if (void 0 !== UU)
+           for (let qU = yU ?? 0; qU < UU.length; qU++) {
+             const yU = UU[qU];
+             if (oU(yU, qU)) return yU
+           }
+       }
+ 
+       function lU(UU, oU, yU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L336-L363` → after: `L2400-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2400-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2400-L2434) · [Before (L336-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L336-L363)

```diff
-       }(Rr, br, kr, Nr),
-       function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
-         let Sr = 0,
-           Rr = 0;
-         const Nr = Cr,
-           yr = Math.trunc(pr.value + (sr + 7) / 8);
-         for (; pr.value < yr;) {
-           let sr = Ar(Sr, Rr, tr, pr);
-           for (Sr = sr.c, Rr = sr.lc; Rr >= qr;) {
-             const Cr = Lr[Sr >> Rr - qr & er];
-             if (Cr.len) {
-               Rr -= Cr.len;
-               const rr = dr(Cr.lit, Kr, Sr, Rr, tr, pr, br, kr, Nr);
-               rr && (Sr = rr.c, Rr = rr.lc)
-             } else {
-               if (!Cr.p) throw new Error("hufDecode issues");
- ... (12 more removed lines; see GitHub link above)
+         return UU
+       }
+ 
+       function YU(UU, oU) {
+         let yU = 0;
+         for (let qU = 0; qU < UU.length; qU++) oU(UU[qU], qU, UU) && (UU[yU] = UU[qU], yU++);
+         UU.length = yU
+       }
+ 
+       function QU(UU) {
+         UU.length = 0
+       }
+ 
+       function AU(UU, oU) {
+         let yU;
+         if (void 0 !== UU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L367-L374` → after: `L2446-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2446-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2446-L2464) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L367-L374)

```diff
-         const Br = 8 - sr & 7;
-         for (Sr >>= Br, Rr -= Br; Rr > 0;) {
-           const rr = Lr[Sr << qr - Rr & er];
-           if (!rr.len) throw new Error("HufDecode issues");
-           {
-             Rr -= rr.len;
-             const Lr = dr(rr.lit, Kr, Sr, Rr, tr, pr, br, kr, Nr);
-             Lr && (Sr = Lr.c, Rr = Lr.lc)
+         return oU
+       }
+ 
+       function NU(UU, oU) {
+         let yU;
+         if (void 0 !== UU)
+           for (let qU = 0; qU < UU.length; qU++) {
+             const RU = oU(UU[qU], qU);
+             RU && (yU = Ry(RU) ? no(yU, RU) : ko(yU, RU))
+           }
+         return yU ?? ZU
+       }
+ 
+       function zU(UU, oU) {
+         const yU = [];
+         if (void 0 !== UU)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L377-L380` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2474) · [Before (L377-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L377-L380)

```diff
-       }(Rr, Nr, rr, tr, Sr, kr, Kr, sr, {
-         value: 0
-       })
-     }
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L382-L384` → after: `L2476-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2476-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2476-L2485) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L382-L384)

```diff
-     function Gr(rr) {
-       return 65535 & rr
-     }
+       function tU(UU, oU) {
+         let yU;
+         if (void 0 !== UU)
+           for (let qU = 0; qU < UU.length; qU++) {
+             const RU = UU[qU],
+               DU = oU(RU, qU);
+             (yU || RU !== DU || Ry(DU)) && (yU || (yU = UU.slice(0, qU)), Ry(DU) ? no(yU, DU) : yU.push(DU))
+           }
+         return yU ?? UU
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L386-L389` → after: `L2487-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2487-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2487-L2495) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L386-L389)

```diff
-     function Qr(rr) {
-       const Lr = Gr(rr);
-       return Lr > 32767 ? Lr - 65536 : Lr
-     }
+       function gU(UU, oU) {
+         const yU = [];
+         for (let qU = 0; qU < UU.length; qU++) {
+           const RU = oU(UU[qU], qU);
+           if (void 0 === RU) return;
+           yU.push(RU)
+         }
+         return yU
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L391-L397` → after: `L2497-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2497-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2497-L2504) · [Before (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L391-L397)

```diff
-     function Vr(rr, Lr) {
-       const tr = Qr(rr),
-         pr = Qr(Lr),
-         sr = tr + (1 & pr) + (pr >> 1);
-       return {
-         a: sr,
-         b: sr - pr
+       function LU(UU, oU) {
+         const yU = [];
+         if (void 0 !== UU)
+           for (let qU = 0; qU < UU.length; qU++) {
+             const RU = oU(UU[qU], qU);
+             void 0 !== RU && yU.push(RU)
+           }
+         return yU
```

#### 12. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L401-L436` → after: `L2507-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2507-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2507-L2539) · [Before (L401-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L401-L436)

```diff
-     function zr(rr, Lr) {
-       const tr = Gr(rr),
-         pr = Gr(Lr),
-         sr = tr - (pr >> 1) & or;
-       return {
-         a: pr + sr - Pr & or,
-         b: sr
-       }
-     }
- 
-     function Ur(rr, Lr, tr, pr, sr, Kr, Cr) {
-       const br = Cr < 16384,
-         kr = tr > sr ? sr : tr;
-       let Sr, Rr, Nr = 1;
-       for (; Nr <= kr;) Nr <<= 1;
-       for (Nr >>= 1, Sr = Nr, Nr >>= 1; Nr >= 1;) {
- ... (20 more removed lines; see GitHub link above)
+       function* IU(UU, oU) {
+         for (const yU of UU) {
+           const UU = oU(yU);
+           void 0 !== UU && (yield UU)
+         }
+       }
+ 
+       function BU(UU, oU, yU) {
+         if (UU.has(oU)) return UU.get(oU);
+         const qU = yU();
+         return UU.set(oU, qU), qU
+       }
+ 
+       function jU(UU, oU) {
+         return !UU.has(oU) && (UU.add(oU), !0)
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L438-L442` → after: `L2541-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2541-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2541-L2545) · [Before (L438-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L438-L442)

```diff
-           }
-           if (tr & Nr) {
-             const tr = sr + kr;
-             let pr;
-             pr = br ? Vr(rr[sr + Lr], rr[tr + Lr]) : zr(rr[sr + Lr], rr[tr + Lr]), ar = pr.a, rr[tr + Lr] = pr.b, rr[sr + Lr] = ar
+             if (kU < MU) {
+               const oU = yU(UU.slice(kU, MU), DU, kU, MU);
+               oU && qU.push(oU), kU = MU
+             }
+             DU = VU, MU++
```

#### 14. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L445-L452` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2548-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2548-L2564) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L445-L452)

```diff
-         if (sr & Nr) {
-           let sr = Rr;
-           const Kr = Rr + pr * (tr - Sr);
-           for (; sr <= Kr; sr += Br) {
-             const tr = sr + qr;
-             let pr;
-             pr = br ? Vr(rr[sr + Lr], rr[tr + Lr]) : zr(rr[sr + Lr], rr[tr + Lr]), ar = pr.a, rr[tr + Lr] = pr.b, rr[sr + Lr] = ar
-           }
+         return qU
+       }
+ 
+       function uU(UU, oU) {
+         if (void 0 === UU) return;
+         const yU = new Map;
+         return UU.forEach(((UU, qU) => {
+           const [RU, DU] = oU(qU, UU);
+           yU.set(RU, DU)
+         })), yU
+       }
+ 
+       function XU(UU, oU) {
+         if (void 0 !== UU) {
+           if (void 0 === oU) return UU.length > 0;
+           for (let yU = 0; yU < UU.length; yU++)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L454` → after: `L2566-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2566-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2566-L2580) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L454)

```diff
-         Sr = Nr, Nr >>= 1
+         return !1
+       }
+ 
+       function EU(UU, oU, yU) {
+         let qU;
+         for (let RU = 0; RU < UU.length; RU++) oU(UU[RU]) ? qU = void 0 === qU ? RU : qU : void 0 !== qU && (yU(qU, RU), qU = void 0);
+         void 0 !== qU && yU(qU, UU.length)
+       }
+ 
+       function WU(UU, oU) {
+         return void 0 === oU || 0 === oU.length ? UU : void 0 === UU || 0 === UU.length ? oU : [...UU, ...oU]
+       }
+ 
+       function cU(UU, oU) {
+         return oU
```

#### 16. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L459-L461` → after: `L2583-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2583-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2583-L2600) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L459-L461)

```diff
-     function rL(rr) {
-       return new DataView(rr.array.buffer, rr.offset.value, rr.size)
-     }
+       function iU(UU) {
+         return UU.map(cU)
+       }
+ 
+       function fU(UU, oU, yU) {
+         const qU = iU(UU);
+         ! function(UU, oU, yU) {
+           oU.sort(((oU, qU) => yU(UU[oU], UU[qU]) || Jy(oU, qU)))
+         }(UU, qU, yU);
+         let RU = UU[qU[0]];
+         const DU = [qU[0]];
+         for (let VU = 1; VU < qU.length; VU++) {
+           const yU = qU[VU],
+             kU = UU[yU];
+           oU(RU, kU) || (DU.push(yU), RU = kU)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L463-L466` → after: `L2602-L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2602-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2602-L2603) · [Before (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L463-L466)

```diff
-     function LL(rr) {
-       const Lr = rr.viewer.buffer.slice(rr.offset.value, rr.offset.value + rr.size),
-         tr = new Uint8Array(function(rr) {
-           let Lr = rr.byteLength;
+       function Uo(UU, oU, yU) {
+         return 0 === UU.length ? [] : 1 === UU.length ? UU.slice() : yU ? fU(UU, oU, yU) : function(UU, oU) {
```

#### 18. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L468-L518` → after: `L2605-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2605-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2605-L2621) · [Before (L468-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L468-L518)

```diff
-           let pr = 0;
-           const sr = new DataView(rr);
-           for (; Lr > 0;) {
-             const rr = sr.getInt8(pr++);
-             if (rr < 0) {
-               const Kr = -rr;
-               Lr -= Kr + 1;
-               for (let rr = 0; rr < Kr; rr++) tr.push(sr.getUint8(pr++))
-             } else {
-               const Kr = rr;
-               Lr -= 2;
-               const Cr = sr.getUint8(pr++);
-               for (let rr = 0; rr < Kr + 1; rr++) tr.push(Cr)
-             }
-           }
-           return tr
- ... (35 more removed lines; see GitHub link above)
+           for (let qU = 0; qU < UU.length; qU++) To(yU, UU[qU], oU);
+           return yU
+         }(UU, oU)
+       }
+ 
+       function oo() {
+         return []
+       }
+ 
+       function yo(UU, oU, yU, qU, RU) {
+         if (0 === UU.length) return UU.push(oU), !0;
+         const DU = Yo(UU, oU, py, yU);
+         if (DU < 0) {
+           if (qU && !RU) {
+             const yU = ~DU;
+             if (yU > 0 && qU(oU, UU[yU - 1])) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L521-L522` → after: `L2625-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2625-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2625-L2626) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L521-L522)

```diff
-       return new DataView(sr.buffer)
-     }
+         return !!RU && (UU.splice(DU, 0, oU), !0)
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L524-L714` → after: `L2628-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2628-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2628-L2640) · [Before (L524-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L524-L714)

```diff
-     function sL(rr) {
-       const Lr = rr.viewer,
-         tr = {
-           value: rr.offset.value
-         },
-         pr = new Uint16Array(rr.width * rr.scanlineBlockSize * (rr.channels * rr.type)),
-         sr = new Uint8Array(yr);
-       let Kr = 0;
-       const Cr = new Array(rr.channels);
-       for (let Sr = 0; Sr < rr.channels; Sr++) Cr[Sr] = {}, Cr[Sr].start = Kr, Cr[Sr].end = Cr[Sr].start, Cr[Sr].nx = rr.width, Cr[Sr].ny = rr.lines, Cr[Sr].size = rr.type, Kr += Cr[Sr].nx * Cr[Sr].ny * Cr[Sr].size;
-       const br = ur(Lr, tr),
-         kr = ur(Lr, tr);
-       if (kr >= yr) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (br <= kr)
-         for (let Sr = 0; Sr < kr - br + 1; Sr++) sr[Sr + br] = fr(Lr, tr);
-       const Rr = new Uint16Array(Nr),
- ... (175 more removed lines; see GitHub link above)
+       function qo(UU, oU, yU) {
+         return function(UU, oU) {
+           if (0 === UU.length) return ZU;
+           let yU = UU[0];
+           const qU = [yU];
+           for (let RU = 1; RU < UU.length; RU++) {
+             const DU = UU[RU];
+             switch (oU(DU, yU)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return Fq.fail("Array is unsorted.")
```

#### 21. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L719-L723` → after: `L2684-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2684-L2686) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L719-L723)

```diff
-     }
-     bL.DefaultOutputType = KL.HalfFloat, bL.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class RL {
-       constructor() {
-         this.supportCascades = !1
+ 
+       function ko(UU, oU) {
+         return void 0 === oU ? UU : void 0 === UU ? [oU] : (UU.push(oU), UU)
```

#### 22. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L725-L726` → after: `L2688-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2688-L2690) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L725-L726)

```diff
-       loadCubeData(rr, Lr, tr, pr, sr) {
-         throw ".exr not supported in Cube."
+ 
+       function Mo(UU, oU) {
+         return void 0 === UU ? oU : void 0 === oU ? UU : Ry(UU) ? Ry(oU) ? WU(UU, oU) : ko(UU, oU) : Ry(oU) ? ko(oU, UU) : [UU, oU]
```

#### 23. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L728-L744` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2692-L2694) · [Before (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L728-L744)

```diff
-       loadData(rr, Lr, tr) {
-         const sr = new DataView(rr.buffer),
-           Kr = {
-             value: 0
-           },
-           Cr = Wr(sr, Kr);
-         kL(Cr, sr, Kr, bL.DefaultOutputType).then((rr => {
-           SL(rr, Cr, sr, Kr);
-           const pr = Cr.dataWindow.xMax - Cr.dataWindow.xMin + 1,
-             br = Cr.dataWindow.yMax - Cr.dataWindow.yMin + 1;
-           tr(pr, br, Lr.generateMipMaps, !1, (() => {
-             const tr = Lr.zB();
-             Lr.format = Cr.format, Lr.type = rr.textureType, Lr.invertY = !1, Lr._gammaSpace = !Cr.linearSpace, rr.byteArray && tr._uploadDataToTextureDirectly(Lr, rr.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((rr => {
-           pr.b.Error("Failed to load EXR texture: ", rr)
- ... (1 more removed lines; see GitHub link above)
+ 
+       function Zo(UU, oU) {
+         return oU < 0 ? UU.length + oU : oU
```

#### 24. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L746-L765` → after: `L2696-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2696-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2696-L2818) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L746-L765)

```diff
-     }
-     async function NL(rr) {
-       const Lr = new DataView(rr),
-         tr = {
-           value: 0
-         },
-         sr = Wr(Lr, tr);
-       try {
-         const rr = await kL(sr, Lr, tr, KL.Float);
-         return SL(rr, sr, Lr, tr), rr.byteArray ? {
-           width: sr.dataWindow.xMax - sr.dataWindow.xMin + 1,
-           height: sr.dataWindow.yMax - sr.dataWindow.yMin + 1,
-           data: new Float32Array(rr.byteArray)
-         } : (pr.b.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+ 
+       function no(UU, oU, yU, qU) {
+         if (void 0 === oU || 0 === oU.length) return UU;
+         if (void 0 === UU) return oU.slice(yU, qU);
+         yU = void 0 === yU ? 0 : Zo(oU, yU), qU = void 0 === qU ? oU.length : Zo(oU, qU);
+         for (let RU = yU; RU < qU && RU < oU.length; RU++) void 0 !== oU[RU] && UU.push(oU[RU]);
+         return UU
+       }
+ 
+       function To(UU, oU, yU) {
+         return !aU(UU, oU, yU) && (UU.push(oU), !0)
+       }
+ 
+       function ho(UU, oU, yU) {
+         return void 0 !== UU ? (To(UU, oU, yU), UU) : [oU]
+       }
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L767-L770` → after: `L2820-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L2820-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L2820-L125584) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+ 
+       function No(UU) {
+         const oU = [];
+         for (const yU in UU) Ho.call(UU, yU) && oU.push(yU);
+         return oU
+       }
+ 
+       function zo(UU) {
+         const oU = [];
+         do {
+           const yU = Object.getOwnPropertyNames(UU);
+           for (const UU of yU) To(oU, UU)
+         } while (UU = Object.getPrototypeOf(UU));
+         return oU
+       }
+ 
+ ... (122749 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L772` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/649.js#L125586) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/649.js#L772)

```diff
-     }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/650.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/650.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0)

#### 1. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/650.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/650.js#L4)

```diff
-   55292: (rr, Lr, tr) => {
+   55947: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/650.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/650.js#L6)

```diff
-       c: () => Cr
+       collectImportedWorldCodePluginNames: () => ZU
```

#### 3. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L8-L14` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/650.js#L8-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/650.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "bumpVertex",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(3756),
+       RU = yU(39730),
+       DU = yU(55863),
+       VU = yU.n(DU);
+ 
+     function kU(UU) {
+       return VU().isImportDeclaration(UU) && VU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
+         const oU = UU.importClause;
+         if (!oU) return !0;
+         if (oU.isTypeOnly) return !1;
+         const yU = oU.namedBindings;
+         return !(yU && !VU().isNamespaceImport(yU)) || !!oU.name || yU.elements.some((UU => !UU.isTypeOnly))
+       }(UU) || VU().isExportDeclaration(UU) && UU.moduleSpecifier && VU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
+         return !UU.isTypeOnly && (!UU.exportClause || !VU().isNamedExports(UU.exportClause) || 0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly)))
+       }(UU) ? UU.moduleSpecifier.text : VU().isImportEqualsDeclaration(UU) && !UU.isTypeOnly && VU().isExternalModuleReference(UU.moduleReference) && UU.moduleReference.expression && VU().isStringLiteral(UU.moduleReference.expression) ? UU.moduleReference.expression.text : VU().i … [truncated]
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L17-L27` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/650.js#L66-L69) · [Before (L17-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/650.js#L17-L27)

```diff
-   55208: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bumpVertexDeclaration",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+   55904: UU => {
+     function oU(UU) {
+       var oU = new Error("Cannot find module '" + UU + "'");
+       throw oU.code = "MODULE_NOT_FOUND", oU
```

#### 5. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L30-L106` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/650.js#L73-L79) · [Before (L30-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/650.js#L30-L106)

```diff
-   55157: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55143), tr(55148);
-     const sr = "defaultUboDeclaration",
-       Kr = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55133: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
- ... (61 more removed lines; see GitHub link above)
+   55892: () => {},
+   55873: () => {},
+   55909: () => {},
+   55884: () => {},
+   55880: () => {},
+   55868: () => {},
+   55900: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/651.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/651.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada)

#### 1. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/651.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/651.js#L4-L6)

```diff
-   55267: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
+   55924: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => sU
```

#### 2. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L8-L352` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/651.js#L8-L21) · [Before (L8-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/651.js#L8-L352)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimation",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55174: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimationDeclaration",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
- ... (329 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(6242),
+       DU = yU(2028),
+       VU = yU(1350),
+       kU = yU.n(VU),
+       MU = yU(1799),
+       ZU = yU(1440),
+       nU = yU(6233),
+       TU = yU(6238),
+       hU = yU(6240),
+       PU = yU(1548);
+ 
+     function pU(UU) {
+       return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 3. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L354-L365` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/651.js#L23-L27) · [Before (L354-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/651.js#L354-L365)

```diff
-   },
-   55315: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "shadowsVertex",
-       Kr = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     nU.e.registerLanguage("javascript", TU.d), nU.e.registerLanguage("typescript", hU.d);
+ 
+     function mU(UU, oU) {
+       const yU = pU(UU).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${oU}" title="${yU}" aria-label="${yU}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L367-L378` → after: `L29-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L29-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/651.js#L29-L46) · [Before (L367-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/651.js#L367-L378)

```diff
-   },
-   55164: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "uvAttributeDeclaration",
-       Kr = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+ 
+     function CU(UU, oU) {
+       const yU = [],
+         qU = UU.toLowerCase(),
+         RU = oU.toLowerCase();
+       let DU = 0;
+       for (; DU < UU.length;) {
+         const VU = qU.indexOf(RU, DU);
+         if (-1 === VU) {
+           yU.push(UU.slice(DU));
+           break
+         }
+         VU > DU && yU.push(UU.slice(DU, VU)), yU.push((0, PU.jsx)("mark", {
+           className: "DocsHighlight",
+           children: UU.slice(VU, VU + oU.length)
+         }, VU)), DU = VU + oU.length
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L380-L388` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/651.js#L48-L51) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/651.js#L380-L388)

```diff
-   },
-   55278: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "uvVariableDeclaration",
-       Kr = "#if !defined(UV{X}) && defined(MAINUV{X})\nvec2 uv{X}=vec2(0.,0.);\n#endif\n#ifdef MAINUV{X}\nvMainUV{X}=uv{X};\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var wU = yU(1721),
+       KU = yU(1695),
+       FU = yU(39795),
+       eU = yU(39804);
```

#### 6. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L390-L405` → after: `L53-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L53-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/651.js#L53-L423) · [Before (L390-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/651.js#L390-L405)

```diff
-       name: sr,
-       shader: Kr
-     }
-   },
-   55322: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "vertexColorMixing",
-       Kr = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+ ... (355 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/652.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/652.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e)

#### 1. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/652.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/652.js#L4-L6)

```diff
-   55333: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   55936: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       openSeasonPassRewardsCreditedPopup: () => VU
```

#### 2. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L8-L183` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/652.js#L8-L36) · [Before (L8-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/652.js#L8-L183)

```diff
-     var pr = tr(42634);
-     const sr = "decalFragmentDeclaration",
-       Kr = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55461: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "depthPrePass",
-       Kr = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
- ... (160 more removed lines; see GitHub link above)
+     var qU = yU(1687),
+       RU = yU(1691),
+       DU = yU(1548);
+ 
+     function VU(UU) {
+       qU.NotificationProvider.showCustomPopup({
+         body: oU => (0, DU.jsx)(RU.g, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: oU
+           },
+           children: (0, DU.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/653.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/653.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29)

#### 1. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L4-L290` → after: `L4-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L4-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/653.js#L4-L107) · [Before (L4-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/653.js#L4-L290)

```diff
-   55452: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bumpFragment",
-       Kr = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55428: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
- ... (271 more removed lines; see GitHub link above)
+   55949: (UU, oU, yU) => {
+     yU.d(oU, {
+       ensureLocalBloxdTypes: () => wU
+     });
+     var qU = yU(6261),
+       RU = yU(55836),
+       DU = yU(55833),
+       VU = yU(39716),
+       kU = yU(39730),
+       MU = yU(39743);
+     const ZU = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function nU(UU) {
+ ... (88 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/654.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/654.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9)

#### 1. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/654.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/654.js#L4-L6)

```diff
-   55267: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
+   56073: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       installImageBitmapTextureLoader: () => ZU
```

#### 2. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L8-L14` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/654.js#L8-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/654.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimation",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(43259),
+       RU = yU(56075),
+       DU = yU(5050);
+ 
+     function VU(UU, oU) {
+       if ("string" === typeof UU) {
+         const yU = (0, DU.n)(UU);
+         return yU ? new Blob([(0, DU.c)(yU.base64)], {
+           type: yU.mimeType || oU
+         }) : null
+       }
+       return UU instanceof Blob ? UU : new Blob([UU], {
+         type: oU
+       })
+     }
+     const kU = function(UU, oU, yU, qU) {
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L17` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/654.js#L66) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/654.js#L17)

```diff
-   55174: (rr, Lr, tr) => {
+   56075: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L19` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/654.js#L68-L69) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/654.js#L19)

```diff
-       d: () => Cr
+       b: () => qU.h,
+       f: () => qU.q
```

#### 5. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L21-L241` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/654.js#L71-L72) · [Before (L21-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/654.js#L21-L241)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimationDeclaration",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55172: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bonesDeclaration",
-       Kr = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (205 more removed lines; see GitHub link above)
+     var qU = yU(43432);
+     (0, qU.x)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/655.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/655.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422)

#### 1. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L4` → after: `L4-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L4-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/655.js#L4-L1089) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/655.js#L4)

```diff
-   55157: (rr, Lr, tr) => {
+   56169: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU
+     });
+     var qU = yU(56155),
+       RU = yU(56175);
+ 
+     function DU(UU) {
+       (0, RU.e)(UU), (0, qU.y)(UU);
+       const oU = UU._surfaces;
+       for (const yU of oU) yU._renderingContexts.length = 0, yU._ro?.disconnect(), yU._context.unconfigure();
+       oU.length = 0;
+       try {
+         UU._disposeManagedResources?.(), UU._disposeStorageBuffers?.()
+       } finally {
+         UU._device.destroy()
+ ... (1070 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L8-L15` → after: `L1093-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L1093-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/655.js#L1093-L1191) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/655.js#L8-L15)

```diff
-     var pr = tr(42634);
-     tr(55143), tr(55148);
-     const sr = "defaultUboDeclaration",
-       Kr = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(56099),
+       RU = yU(56107),
+       DU = yU(56115),
+       VU = yU(56119),
+       kU = yU(56134);
+     async function MU(UU, oU) {
+       let MU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const [ZU, nU] = function(UU) {
+         const oU = UU,
+           yU = [
+             [oU.displayWidth, oU.displayHeight],
+             [oU.videoWidth, oU.videoHeight],
+             [oU.naturalWidth, oU.naturalHeight],
+             [oU.width, oU.height]
+           ];
+         for (const [qU, RU] of yU)
+ ... (83 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L18` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/655.js#L1194) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/655.js#L18)

```diff
-   55331: (rr, Lr, tr) => {
+   56125: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L20` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/655.js#L1196-L1197) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/655.js#L20)

```diff
-       defaultPixelShader: () => Ur
+       generateMipmaps: () => PU,
+       recordMipmaps: () => pU
```

#### 5. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L22-L90` → after: `L1199-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L1199-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/655.js#L1199-L1378) · [Before (L22-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/655.js#L22-L90)

```diff
-     var pr = tr(42634),
-       sr = tr(55333);
-     const Kr = "defaultFragmentDeclaration",
-       Cr = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     pr.b.IncludesShadersStore[Kr] || (pr.b.IncludesShadersStore[Kr] = Cr);
-     const br = {
-       name: Kr,
-       shader: Cr
-     };
-     var kr = tr(55143),
-       Sr = tr(55148),
-       Rr = tr(55157),
-       Nr = tr(55339),
-       yr = tr(55346),
-       qr = tr(55353),
-       Br = tr(55194),
- ... (53 more removed lines; see GitHub link above)
+     var qU = yU(56107),
+       RU = yU(56119),
+       DU = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var VU = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       kU = null,
+       MU = null,
+       ZU = null,
+       nU = null,
+       TU = null;
+ 
+     function hU(UU) {
+       const oU = UU._device;
+       oU !== TU && (kU?.clear(), kU = null, MU = null, ZU = null, nU = null, TU = null, TU = oU), MU ??= oU.createShaderModule({
+ ... (164 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/656.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/656.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719)

#### 1. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L4)

```diff
-   55446: (rr, Lr, tr) => {
+   56214: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L8-L14` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L8-L16) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L17` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L147) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L17)

```diff
-   55433: (rr, Lr, tr) => {
+   56209: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L19` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L149) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L19)

```diff
-       c: () => Cr
+       DDSTools: () => pU
```

#### 5. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L21-L27` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L151-L159) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L21-L27)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(40012),
+       RU = yU(41680),
+       DU = yU(56214),
+       VU = yU(43452);
+     const kU = 131072,
+       MU = 131072;
+ 
+     function ZU(UU) {
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L29-L40` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L161-L427) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L29-L40)

```diff
-   },
-   55472: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogFragment",
-       Kr = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     const nU = ZU("DXT1"),
+       TU = ZU("DXT3"),
+       hU = ZU("DXT5"),
+       PU = ZU("DX10");
+     class pU {
+       static GetDDSInfo(UU) {
+         const oU = new Int32Array(UU.buffer, UU.byteOffset, 31),
+           yU = new Int32Array(UU.buffer, UU.byteOffset, 35);
+         let qU = 1;
+         oU[2] & kU && (qU = Math.max(1, oU[7]));
+         const RU = oU[21],
+           DU = RU === PU ? yU[32] : 0;
+         let VU = 0;
+         switch (RU) {
+           case 113:
+             VU = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L42-L146` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/656.js#L429) · [Before (L42-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/656.js#L42-L146)

```diff
-   },
-   55442: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogFragmentDeclaration",
-       Kr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55169: (rr, Lr, tr) => {
-     tr.d(Lr, {
- ... (89 more removed lines; see GitHub link above)
+     pU.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/657.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/657.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1)

#### 1. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L2)

```diff
- export const ids = [657];
+ export const ids = [656, 657];
```

#### 2. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L4)

```diff
-   55446: (rr, Lr, tr) => {
+   56225: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _DDSTextureLoader: () => DU
+     });
+     var qU = yU(43371),
+       RU = yU(56209);
+     class DU {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(UU, oU, yU, DU) {
+         const VU = oU.Ep();
+         let kU, MU = !1,
+           ZU = 1e3;
+         if (Array.isArray(UU))
+           for (let qU = 0; qU < UU.length; qU++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L14` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L47-L55) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L17` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L186) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L17)

```diff
-   55433: (rr, Lr, tr) => {
+   56209: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L19` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L188) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L19)

```diff
-       c: () => Cr
+       DDSTools: () => pU
```

#### 6. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L21-L27` → after: `L190-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L190-L198) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L21-L27)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(40012),
+       RU = yU(41680),
+       DU = yU(56214),
+       VU = yU(43452);
+     const kU = 131072,
+       MU = 131072;
+ 
+     function ZU(UU) {
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
```

#### 7. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L29-L40` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L200-L466) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L29-L40)

```diff
-   },
-   55472: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogFragment",
-       Kr = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     const nU = ZU("DXT1"),
+       TU = ZU("DXT3"),
+       hU = ZU("DXT5"),
+       PU = ZU("DX10");
+     class pU {
+       static GetDDSInfo(UU) {
+         const oU = new Int32Array(UU.buffer, UU.byteOffset, 31),
+           yU = new Int32Array(UU.buffer, UU.byteOffset, 35);
+         let qU = 1;
+         oU[2] & kU && (qU = Math.max(1, oU[7]));
+         const RU = oU[21],
+           DU = RU === PU ? yU[32] : 0;
+         let VU = 0;
+         switch (RU) {
+           case 113:
+             VU = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L42-L122` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/657.js#L468) · [Before (L42-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/657.js#L42-L122)

```diff
-   },
-   55442: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogFragmentDeclaration",
-       Kr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55169: (rr, Lr, tr) => {
-     tr.d(Lr, {
- ... (65 more removed lines; see GitHub link above)
+     pU.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/658.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/658.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43)

#### 1. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L4` → after: `L4-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L4-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/658.js#L4-L248) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/658.js#L4)

```diff
-   55169: (rr, Lr, tr) => {
+   56237: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _ENVTextureLoader: () => OU
+     });
+     var qU = yU(43315),
+       RU = yU(39975),
+       DU = yU(40012),
+       VU = yU(43371),
+       kU = yU(43224),
+       MU = yU(43375),
+       ZU = (yU(43476), yU(56240)),
+       nU = yU(41680),
+       TU = (yU(56249), yU(56269), yU(43449));
+     const hU = "image/png",
+       PU = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+ ... (229 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L6` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/658.js#L250) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/658.js#L6)

```diff
-       c: () => Cr
+       e: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L14` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/658.js#L252-L274) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/658.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "helperFunctions",
-       Kr = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(56214),
+       RU = yU(43375);
+     let DU = !1;
+ 
+     function VU() {
+       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L17-L19` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/658.js#L277-L279) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/658.js#L17-L19)

```diff
-   65625: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       rgbdDecodePixelShader: () => kr
+   56214: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => ZU
```

#### 5. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L21-L30` → after: `L281-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L281-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/658.js#L281-L462) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/658.js#L21-L30)

```diff
-     var pr = tr(42634),
-       sr = tr(55169);
-     const Kr = "rgbdDecodePixelShader",
-       Cr = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     pr.b.ShadersStore[Kr] || (pr.b.ShadersStore[Kr] = Cr);
-     const br = [sr.c];
-     for (const Sr of br) pr.b.IncludesShadersStore[Sr.name] || (pr.b.IncludesShadersStore[Sr.name] = Sr.shader);
-     const kr = {
-       name: Kr,
-       shader: Cr
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
+     }
+     class ZU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+ ... (166 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/659.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/659.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d)

#### 1. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/659.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/659.js#L4-L6)

```diff
-   55169: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   56223: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _IESTextureLoader: () => kU
```

#### 2. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/659.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/659.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "helperFunctions",
-       Kr = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(40012);
+ 
+     function RU(UU) {
+       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
```

#### 3. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L16-L30` → after: `L13-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L13-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/659.js#L13-L100) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/659.js#L16-L30)

```diff
-   },
-   65635: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       rgbdEncodePixelShader: () => kr
-     });
-     var pr = tr(42634),
-       sr = tr(55169);
-     const Kr = "rgbdEncodePixelShader",
-       Cr = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     pr.b.ShadersStore[Kr] || (pr.b.ShadersStore[Kr] = Cr);
-     const br = [sr.c];
-     for (const Sr of br) pr.b.IncludesShadersStore[Sr.name] || (pr.b.IncludesShadersStore[Sr.name] = Sr.shader);
-     const kr = {
-       name: Kr,
-       shader: Cr
+ 
+     function DU(UU, oU, yU) {
+       for (; yU.length !== oU;) {
+         const oU = RU(UU.lines[UU.index++]);
+         yU.push(...oU)
+       }
+     }
+ 
+     function VU(UU, oU, yU) {
+       let RU = 0,
+         DU = 0,
+         VU = 0,
+         kU = 0,
+         MU = 0,
+         ZU = 0;
+       for (let qU = 0; qU < UU.numberOfHorizontalAngles - 1; qU++)
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/660.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/660.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2)

#### 1. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/660.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/660.js#L4-L6)

```diff
-   55267: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
+   56233: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _BasisTextureLoader: () => KU
```

#### 2. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/660.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/660.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimation",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU, RU = yU(43483),
+       DU = yU(41680),
+       VU = yU(43857),
+       kU = yU(43224);
+ 
+     function MU() {
+       const UU = 0,
+         oU = 1,
+         yU = 2,
+         qU = 3,
+         RU = 6,
+         DU = 8,
+         VU = 9,
+         kU = 10,
+         MU = 14;
+       let ZU = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L13-L170` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/660.js#L137-L284) · [Before (L13-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/660.js#L13-L170)

```diff
-       name: sr,
-       shader: Kr
-     }
-   },
-   55174: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimationDeclaration",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
- ... (142 more removed lines; see GitHub link above)
+       JSModuleURL: `${RU.m._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${RU.m._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let nU = null,
+       TU = null,
+       hU = 0;
+     const PU = async () => (nU || (nU = new Promise(((UU, oU) => {
+       TU ? UU(TU) : RU.m.LoadFileAsync(RU.m.GetBabylonScriptURL(ZU.WasmModuleURL)).then((yU => {
+         if ("function" !== typeof URL) return oU("Basis transcoder requires an environment with a URL constructor");
+         const qU = URL.createObjectURL(new Blob([`(${MU})()`], {
+           type: "application/javascript"
+         }));
+         TU = new Worker(qU), async function(UU, oU, yU) {
+           return await new Promise(((qU, DU) => {
+             const VU = oU => {
+               "init" === oU.data.action ? (UU.removeEventListener("message", VU), qU(UU)) : "error" === oU.data.action && DU(oU.data.error || "error initializing worker")
+ ... (132 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/661.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/661.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53)

#### 1. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L4)

```diff
-   55182: (rr, Lr, tr) => {
+   56255: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L6)

```diff
-       b: () => Cr
+       c: () => wU
```

#### 3. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L8-L14` → after: `L8-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L8-L341) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "instancesDeclaration",
-       Kr = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(40003),
+       RU = yU(39975),
+       DU = yU(43857),
+       VU = yU(43527),
+       kU = yU(43315),
+       MU = yU(41680),
+       ZU = yU(43514),
+       nU = yU(43543),
+       TU = yU(39985),
+       hU = yU(43272),
+       PU = yU(43497),
+       pU = yU(43571);
+     class mU {
+       get renderList() {
+         return this._renderList
+       }
+ ... (318 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L17` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L747) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L17)

```diff
-   55258: (rr, Lr, tr) => {
+   56242: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L19` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L749-L750) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L19)

```diff
-       b: () => Cr
+       c: () => ZU,
+       d: () => nU
```

#### 6. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L21-L24` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L752-L756) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "instancesVertex",
-       Kr = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU = yU(43520),
+       RU = yU(41034),
+       DU = yU(40003),
+       VU = yU(43240),
+       kU = yU(43693);
```

#### 7. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L26-L27` → after: `L758-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L758-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L758-L810) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L26-L27)

```diff
-       name: sr,
-       shader: Kr
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class ZU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU;
+         this._fullscreenViewport = new RU.b(0, 0, 1, 1);
+         const yU = oU.positions ?? MU.positions,
+           DU = oU.indices ?? MU.indices;
+         this.engine = UU, this._vertexBuffers = {
+           [qU.n.PositionKind]: new qU.n(UU, yU, qU.n.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = UU.createIndexBuffer(DU), this._indexBufferLength = DU.length, this._onContextRestoredObserver = UU.Xp.add((() => {
+           this._indexBuffer = UU.createIndexBuffer(DU);
+           for (const UU in this._vertexBuffers) {
+             this._vertexBuffers[UU]._rebuild()
+           }
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L30` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L936) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L30)

```diff
-   66106: (rr, Lr, tr) => {
+   56269: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L32` → after: `L938-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L938-L944) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L32)

```diff
-       greasedLineVertexShader: () => Sr
+       Dispose: () => KU,
+       DumpData: () => wU,
+       DumpDataAsync: () => CU,
+       DumpFramebuffer: () => mU,
+       DumpTools: () => FU,
+       EncodeImageAsync: () => pU,
+       RegisterDumpTools: () => lU
```

#### 10. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L34-L41` → after: `L946-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L946-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L946-L1070) · [Before (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L34-L41)

```diff
-     var pr = tr(42634),
-       sr = tr(55182),
-       Kr = tr(55258);
-     const Cr = "greasedLineVertexShader",
-       br = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
-     pr.b.ShadersStore[Cr] || (pr.b.ShadersStore[Cr] = br);
-     const kr = [sr.b, Kr.b];
-     for (const Rr of kr) pr.b.IncludesShadersStore[Rr.name] || (pr.b.IncludesShadersStore[Rr.name] = Rr.shader);
+     var qU = yU(43384),
+       RU = yU(56242),
+       DU = yU(43483),
+       VU = yU(40012),
+       kU = yU(39996),
+       MU = yU(41680),
+       ZU = yU(43447),
+       nU = yU(43388);
+     let TU = null;
+     async function hU() {
+       return TU || (TU = async function() {
+         const UU = kU.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         UU instanceof OffscreenCanvas && MU.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: oU
+         } = await Promise.resolve().then((() => yU(43237)));
+ ... (109 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L43-L44` → after: `L1072-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L1072-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/661.js#L1072-L2018) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/661.js#L43-L44)

```diff
-       name: Cr,
-       shader: br
+       DumpData: wU,
+       DumpDataAsync: CU,
+       DumpFramebuffer: mU,
+       Dispose: KU
+     };
+     let eU = !1;
+ 
+     function lU() {
+       if (eU) return;
+       eU = !0;
+       DU.m.DumpData = wU, DU.m.DumpDataAsync = CU, DU.m.DumpFramebuffer = mU
+     }
+   },
+   56252: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => PU,
+ ... (931 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/662.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/662.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1)

#### 1. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L4-L6)

```diff
-   55292: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   56278: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _HDRTextureLoader: () => nU
```

#### 2. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "bumpVertex",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(39975);
+     class RU {
+       static ConvertPanoramaToCubemap(UU, oU, yU, qU) {
+         let RU, DU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           VU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (UU.length != oU * yU * 3) {
+           if (UU.length != oU * yU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           RU = 4
+         } else RU = 3;
+         return {
+           front: this.CreateCubemapTexture(qU, this.FACE_FRONT, UU, oU, yU, DU, VU, RU),
+           back: this.CreateCubemapTexture(qU, this.FACE_BACK, UU, oU, yU, DU, VU, RU),
+           left: this.CreateCubemapTexture(qU, this.FACE_LEFT, UU, oU, yU, DU, VU, RU),
+           right: this.CreateCubemapTexture(qU, this.FACE_RIGHT, UU, oU, yU, DU, VU, RU),
+           up: this.CreateCubemapTexture(qU, this.FACE_UP, UU, oU, yU, DU, VU, RU),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L16-L27)

```diff
-   },
-   55208: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bumpVertexDeclaration",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+ 
+     function DU(UU, oU, yU, qU, RU, DU) {
+       RU > 0 ? (RU = function(UU, oU) {
+         return oU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, oU - 1023) : oU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, oU + 1074) : UU * Math.pow(2, oU)
+       }(1, RU - 136), UU[DU + 0] = oU * RU, UU[DU + 1] = yU * RU, UU[DU + 2] = qU * RU) : (UU[DU + 0] = 0, UU[DU + 1] = 0, UU[DU + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L29-L40)

```diff
-   },
-   65757: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "harmonicsFunctions",
-       Kr = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+ 
+     function VU(UU, oU) {
+       let yU, qU = "";
+       for (let RU = oU; RU < UU.length - oU && (yU = String.fromCharCode(UU[RU]), "\n" != yU); RU++) qU += yU;
+       return qU
```

#### 5. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L42-L53)

```diff
-   },
-   65748: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "pbrBRDFFunctions",
-       Kr = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+ 
+     function kU(UU) {
+       let oU = VU(UU, 0);
+       if ("#" != oU[0] || "?" != oU[1]) throw "Bad HDR Format.";
+       let yU = !1,
+         qU = !1,
+         RU = 0;
+       do {
+         RU += oU.length + 1, oU = VU(UU, RU), "FORMAT=32-bit_rle_rgbe" == oU ? qU = !0 : 0 == oU.length && (yU = !0)
+       } while (!yU);
+       if (!qU) throw "HDR Bad header format, unsupported FORMAT";
+       RU += oU.length + 1, oU = VU(UU, RU);
+       const DU = /^-Y (.*) \+X (.*)$/g.exec(oU);
+       if (!DU || DU.length < 3) throw "HDR Bad header format, no size";
+       const kU = parseInt(DU[2]),
+         MU = parseInt(DU[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L55-L67` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L111-L137) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L55-L67)

```diff
-   },
-   65741: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55143), tr(55148);
-     const sr = "pbrUboDeclaration",
-       Kr = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+ 
+     function MU(UU, oU) {
+       return function(UU, oU) {
+         let yU = oU.height;
+         const qU = oU.width;
+         let RU, VU, kU, MU, nU, TU, hU, PU, pU = oU.dataPosition;
+         const mU = new ArrayBuffer(4 * qU),
+           CU = new Uint8Array(mU),
+           wU = new ArrayBuffer(oU.width * oU.height * 4 * 3),
+           KU = new Float32Array(wU);
+         for (; yU > 0;) {
+           if (RU = UU[pU++], VU = UU[pU++], kU = UU[pU++], MU = UU[pU++], 2 != RU || 2 != VU || 128 & kU || oU.width < 8 || oU.width > 32767) return ZU(UU, oU);
+           if ((kU << 8 | MU) != qU) throw "HDR Bad header format, wrong scan line width";
+           for (TU = 0, PU = 0; PU < 4; PU++)
+             for (hU = (PU + 1) * qU; TU < hU;)
+               if (RU = UU[pU++], VU = UU[pU++], RU > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/662.js` (Changed code · before: `L69-L125` → after: `L139-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-35bf68dd4af928a4e859a24748ea2bc1f8ed96eca6816ba76c36f3bf8db0b3b1) · [After (L139-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/662.js#L139-L171) · [Before (L69-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/662.js#L69-L125)

```diff
-   },
-   65738: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       pbrVertexShader: () => mr
-     });
-     var pr = tr(42634),
-       sr = tr(55136);
-     const Kr = "pbrVertexDeclaration",
-       Cr = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
-     pr.b.IncludesShadersStore[Kr] || (pr.b.IncludesShadersStore[Kr] = Cr);
-     const br = {
-       name: Kr,
-       shader: Cr
-     };
-     var kr = tr(55143),
-       Sr = tr(55148),
- ... (41 more removed lines; see GitHub link above)
+ 
+     function ZU(UU, oU) {
+       let yU = oU.height;
+       const qU = oU.width;
+       let RU, VU, kU, MU, ZU, nU = oU.dataPosition;
+       const TU = new ArrayBuffer(oU.width * oU.height * 4 * 3),
+         hU = new Float32Array(TU);
+       for (; yU > 0;) {
+         for (ZU = 0; ZU < oU.width; ZU++) RU = UU[nU++], VU = UU[nU++], kU = UU[nU++], MU = UU[nU++], DU(hU, RU, VU, kU, MU, (oU.height - yU) * qU * 3 + 3 * ZU);
+         yU--
+       }
+       return hU
+     }
+     RU.FACE_LEFT = [new qU.q(-1, -1, -1), new qU.q(1, -1, -1), new qU.q(-1, 1, -1), new qU.q(1, 1, -1)], RU.FACE_RIGHT = [new qU.q(1, -1, 1), new qU.q(-1, -1, 1), new qU.q(1, 1, 1), new qU.q(-1, 1, 1)], RU.FACE_FRONT = [new qU.q(1, -1, -1), new qU.q(1, -1, 1), new qU.q(1, 1, -1), … [truncated]
+     class nU {
+       constructor() {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/663.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/663.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca)

#### 1. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/663.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/663.js#L4-L6)

```diff
-   55299: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
+   56285: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _KTXTextureLoader: () => pU
```

#### 2. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L8-L14` → after: `L8-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L8-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/663.js#L8-L391) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/663.js#L8-L14)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertex",
-       Kr = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
+     var qU = yU(41680);
+     class RU {
+       constructor(UU, oU) {
+         if (this.data = UU, this.isInvalid = !1, !RU.IsValid(UU)) return this.isInvalid = !0, void qU.d.Error("texture missing KTX identifier");
+         const yU = Uint32Array.BYTES_PER_ELEMENT,
+           DU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * yU),
+           VU = 67305985 === DU.getUint32(0, !0);
+         return this.glType = DU.getUint32(1 * yU, VU), this.glTypeSize = DU.getUint32(2 * yU, VU), this.glFormat = DU.getUint32(3 * yU, VU), this.glInternalFormat = DU.getUint32(4 * yU, VU), this.glBaseInternalFormat = DU.getUint32(5 * yU, VU), this.pixelWidth = DU.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(UU, oU) {
+         switch (this.loadType) {
+           case RU.COMPRESSED_2D:
+             this._upload2DCompressedLevels(UU, oU);
+           case RU.TEX_2D:
+           case RU.COMPRESSED_3D:
+           case RU.TEX_3D:
+ ... (368 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L17` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/663.js#L394) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/663.js#L17)

```diff
-   55213: (rr, Lr, tr) => {
+   56294: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/663.js` (Changed code · before: `L21-L100` → after: `L398-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554caR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c1b36f027d2a50414fbd6d8518499dca2a075cabbbb89df1e0d2d5e9b3f554ca) · [After (L398-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/663.js#L398-L457) · [Before (L21-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/663.js#L21-L100)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertexDeclaration",
-       Kr = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55307: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogVertex",
-       Kr = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (64 more removed lines; see GitHub link above)
+     class qU {
+       constructor(UU) {
+         this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
+           workerPromise: Promise.resolve(UU),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
+           UU.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(UU) {
+         this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
+       }
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/664.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/664.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac)

#### 1. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/664.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/664.js#L4-L6)

```diff
-   55299: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
+   56301: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       _TGATextureLoader: () => kU
```

#### 2. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/664.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/664.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertex",
-       Kr = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU = yU(41680);
+ 
+     function RU(UU) {
+       let oU = 0;
+       return {
+         id_length: UU[oU++],
+         colormap_type: UU[oU++],
+         image_type: UU[oU++],
+         colormap_index: UU[oU++] | UU[oU++] << 8,
+         colormap_length: UU[oU++] | UU[oU++] << 8,
+         colormap_size: UU[oU++],
+         origin: [UU[oU++] | UU[oU++] << 8, UU[oU++] | UU[oU++] << 8],
+         width: UU[oU++] | UU[oU++] << 8,
+         height: UU[oU++] | UU[oU++] << 8,
+         pixel_size: UU[oU++],
+         flags: UU[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/664.js` (Changed code · before: `L13-L100` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abacR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-be961f7deccca76cd1123a467214f5fb9c0edf868e3a22bc91385cb718c6abac) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/664.js#L88-L171) · [Before (L13-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/664.js#L13-L100)

```diff
-       name: sr,
-       shader: Kr
-     }
-   },
-   55213: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "clipPlaneVertexDeclaration",
-       Kr = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
- ... (72 more removed lines; see GitHub link above)
+       GetTGAHeader: RU,
+       UploadContent: DU,
+       _getImageData8bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         const ZU = yU,
+           nU = oU,
+           TU = UU.width,
+           hU = UU.height;
+         let PU, pU, mU, CU = 0;
+         const wU = new Uint8Array(TU * hU * 4);
+         for (mU = qU; mU !== DU; mU += RU)
+           for (pU = VU; pU !== MU; pU += kU, CU++) PU = ZU[CU], wU[4 * (pU + TU * mU) + 3] = 255, wU[4 * (pU + TU * mU) + 2] = nU[3 * PU + 0], wU[4 * (pU + TU * mU) + 1] = nU[3 * PU + 1], wU[4 * (pU + TU * mU) + 0] = nU[3 * PU + 2];
+         return wU
+       },
+       _getImageData16bits: function(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         const ZU = yU,
+           nU = UU.width,
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/665.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/665.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29)

#### 1. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/665.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/665.js#L4-L6)

```diff
-   55452: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
+   56305: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       ReadExrDataAsync: () => To,
+       _ExrTextureLoader: () => no
```

#### 2. `bundles/bloxd.io/chunks/js/665.js` (Changed code · before: `L8-L80` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f2d6744010d98d307b33c8fcfac9553820e8c7bd8754b2f22de437711dd80f29) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/665.js#L9-L771) · [Before (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/665.js#L8-L80)

```diff
-     var pr = tr(42634);
-     const sr = "bumpFragment",
-       Kr = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55428: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     tr(55387);
-     const sr = "bumpFragmentFunctions",
- ... (57 more removed lines; see GitHub link above)
+     var qU = yU(41680),
+       RU = yU(40012),
+       DU = yU(43452);
+     const VU = 4,
+       kU = 4,
+       MU = 1,
+       ZU = 2,
+       nU = 8,
+       TU = 65536,
+       hU = TU >> 3,
+       PU = 14,
+       pU = 65537,
+       mU = 1 << PU,
+       CU = mU - 1,
+       wU = 59,
+       KU = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/666.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/666.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878)

#### 1. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L4)

```diff
-   55446: (rr, Lr, tr) => {
+   56486: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L6)

```diff
-       e: () => Cr
+       c: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpVertex",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L17)

```diff
-   55433: (rr, Lr, tr) => {
+   56378: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bumpVertexDeclaration",
+       DU = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 6. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L30)

```diff
-   55472: (rr, Lr, tr) => {
+   56327: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L32)

```diff
-       b: () => Cr
+       e: () => VU
```

#### 8. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L34-L37` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L34-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L34-L37)

```diff
-     var pr = tr(42634);
-     const sr = "fogFragment",
-       Kr = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU = yU(43243);
+     yU(56318), yU(56325);
+     const RU = "defaultUboDeclaration",
+       DU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L43-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L44-L46) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L43-L45)

```diff
-   55442: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
+   56307: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       defaultVertexShader: () => EU
```

#### 10. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L47-L50` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L48-L52) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L47-L50)

```diff
-     var pr = tr(42634);
-     const sr = "fogFragmentDeclaration",
-       Kr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     pr.b.IncludesShadersStore[sr] || (pr.b.IncludesShadersStore[sr] = Kr);
+     var qU = yU(43243),
+       RU = yU(56310);
+     const DU = "defaultVertexDeclaration",
+       VU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
```

#### 11. `bundles/bloxd.io/chunks/js/666.js` (Changed code · before: `L54-L69` → after: `L56-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8bd17fa6c6d33d9ed9f8ec6e6701430d1dffd93210e06b824411f0a4dfe6c878) · [After (L56-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/666.js#L56-L101) · [Before (L54-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/666.js#L54-L69)

```diff
-     }
-   },
-   55826: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       colorPixelShader: () => Nr
-     });
-     var pr = tr(42634),
-       sr = tr(55433),
-       Kr = tr(55442),
-       Cr = tr(55446),
-       br = tr(55472);
-     const kr = "colorPixelShader",
-       Sr = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     pr.b.ShadersStore[kr] || (pr.b.ShadersStore[kr] = Sr);
-     const Rr = [sr.c, Kr.e, Cr.e, br.b];
-     for (const yr of Rr) pr.b.IncludesShadersStore[yr.name] || (pr.b.IncludesShadersStore[yr.name] = yr.shader);
+     };
+     var MU = yU(56318),
+       ZU = yU(56325),
+       nU = yU(56327),
+       TU = yU(56336),
+       hU = yU(56342),
+       PU = yU(56349),
+       pU = yU(56353),
+       mU = yU(56356),
+       CU = yU(56358),
+       wU = yU(56367),
+       KU = yU(56376),
+       FU = yU(56378),
+       eU = yU(56386),
+       lU = yU(56394),
+       sU = yU(56403),
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/667.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/667.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a)

#### 1. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L4-L48` → after: `L4-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L4-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/667.js#L4-L125) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/667.js#L4-L48)

```diff
-   55634: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bumpVertex",
-       Kr = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55542: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
- ... (29 more removed lines; see GitHub link above)
+   56460: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56353: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (106 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L50-L61` → after: `L127-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L127-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/667.js#L127-L346) · [Before (L50-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/667.js#L50-L61)

```diff
-       Kr = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55493: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56356: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "instancesDeclaration",
+       DU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+ ... (204 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/667.js` (Changed code · before: `L63-L120` → after: `L348-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636aR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c0c30e781ec02154a81fc92bcd6fb0609b6a4d87da05581a0317f18a01aa636a) · [After (L348-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/667.js#L348-L401) · [Before (L63-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/667.js#L63-L120)

```diff
-       Kr = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55488: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       defaultVertexShaderWGSL: () => Mr
-     });
-     var pr = tr(42634),
-       sr = tr(55493),
-       Kr = tr(55495),
-       Cr = tr(55504),
-       br = tr(55507),
- ... (42 more removed lines; see GitHub link above)
+       DU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56500: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "shadowsVertex",
+       DU = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\nvPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;\n#ifdef USE_REVERSE_DEPTHBUFFER\nvDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/668.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/668.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910)

#### 1. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L4)

```diff
-   55523: (rr, Lr, tr) => {
+   56511: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L6)

```diff
-       c: () => Cr
+       b: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "instancesDeclaration",
-       Kr = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "decalFragmentDeclaration",
+       DU = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L17)

```diff
-   55601: (rr, Lr, tr) => {
+   56627: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L19)

```diff
-       e: () => Cr
+       c: () => VU
```

#### 6. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L21-L24)

```diff
-     var pr = tr(42634);
-     const sr = "instancesVertex",
-       Kr = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "depthPrePass",
+       DU = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L30)

```diff
-   55495: (rr, Lr, tr) => {
+   56531: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L32)

```diff
-       b: () => Cr
+       e: () => VU
```

#### 9. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L34-L37)

```diff
-     var pr = tr(42634);
-     const sr = "meshUboDeclaration",
-       Kr = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "lightFragmentDeclaration",
+       DU = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L43)

```diff
-   55493: (rr, Lr, tr) => {
+   56538: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L45)

```diff
-       c: () => Cr
+       e: () => VU
```

#### 12. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L47-L50)

```diff
-     var pr = tr(42634);
-     const sr = "sceneUboDeclaration",
-       Kr = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "lightUboDeclaration",
+       DU = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 13. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L56-L58)

```diff
-   66094: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       greasedLineVertexShaderWGSL: () => Nr
+   56542: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
```

#### 14. `bundles/bloxd.io/chunks/js/668.js` (Changed code · before: `L60-L69` → after: `L60-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-06b0ffe09c298cd7d9fc58337c2e354da869f4f0477b071a9e4ecde90c07c910) · [After (L60-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/668.js#L60-L180) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/668.js#L60-L69)

```diff
-     var pr = tr(42634),
-       sr = tr(55523),
-       Kr = tr(55493),
-       Cr = tr(55495),
-       br = tr(55601);
-     const kr = "greasedLineVertexShader",
-       Sr = "#include<instancesDeclaration>\n#include<sceneUboDeclaration>\n#include<meshUboDeclaration>\nattribute grl_widths: f32;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute grl_offsets: vec3f; \n#endif\nattribute grl_colorPointers: f32;attribute position: vec3f;varying grlCoun … [truncated]
-     pr.b.ShadersStoreWGSL[kr] || (pr.b.ShadersStoreWGSL[kr] = Sr);
-     const Rr = [sr.c, Kr.c, Cr.b, br.e];
-     for (const yr of Rr) pr.b.IncludesShadersStoreWGSL[yr.name] || (pr.b.IncludesShadersStoreWGSL[yr.name] = yr.shader);
+     var qU = yU(43243);
+     const RU = "ltcHelperFunctions",
+       DU = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56367: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "mainUVVaryingDeclaration",
+       DU = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+ ... (105 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/669.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/669.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5)

#### 1. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L4)

```diff
-   55504: (rr, Lr, tr) => {
+   56619: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L6` → after: `L6-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L6-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L6-L46) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L6)

```diff
-       d: () => Cr
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bumpFragment",
+       DU = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56597: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L8-L12` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L48-L51) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L8-L12)

```diff
-     var pr = tr(42634);
-     tr(55493), tr(55495);
-     const sr = "defaultUboDeclaration",
-       Kr = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L18` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L57) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L18)

```diff
-   55509: (rr, Lr, tr) => {
+   56605: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L22` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L61-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L61-L74) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L22)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56342: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
```

#### 6. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L24-L25` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L76-L77) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L24-L25)

```diff
-       Kr = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 7. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L31` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L83) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L31)

```diff
-   55493: (rr, Lr, tr) => {
+   56517: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L35-L38` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L87-L90) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L35-L38)

```diff
-     var pr = tr(42634);
-     const sr = "sceneUboDeclaration",
-       Kr = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "objectIdFunctions",
+       DU = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 9. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L44-L69` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L96-L103) · [Before (L44-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L44-L69)

```diff
-   55667: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       defaultPixelShaderWGSL: () => zr
-     });
-     var pr = tr(42634),
-       sr = tr(55493),
-       Kr = tr(55495),
-       Cr = tr(55504),
-       br = tr(55672),
-       kr = tr(55675),
-       Sr = tr(55684),
-       Rr = tr(55533),
-       Nr = tr(55509),
-       yr = tr(55692),
-       qr = tr(55695),
-       Br = tr(55700);
- ... (10 more removed lines; see GitHub link above)
+   67261: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrDielectricReflectance",
+       DU = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L73-L78` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L107-L116) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L73-L78)

```diff
-     };
-     var jr = tr(55702),
-       gr = tr(55708);
-     const cr = "fresnelFunction",
-       lr = "#ifdef FRESNEL\nfn computeFresnelTerm(viewDirection: vec3f,worldNormal: vec3f,bias: f32,power: f32)->f32\n{let fresnelTerm: f32=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[cr] || (pr.b.IncludesShadersStoreWGSL[cr] = lr);
+     }
+   },
+   67270: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrGeometryInfo",
+       DU = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 11. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L82-L97` → after: `L120-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L120-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L120-L261) · [Before (L82-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L82-L97)

```diff
-     };
-     var ur = tr(55713),
-       Hr = tr(55720),
-       Er = tr(55722),
-       Yr = tr(55726),
-       Fr = tr(55734),
-       ir = tr(55739),
-       nr = tr(55748),
-       Dr = tr(55575),
-       Tr = tr(55751),
-       Jr = tr(55760),
-       Wr = tr(55763),
-       Pr = tr(55770);
-     const or = "defaultFragmentAlpha",
-       Or = "#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpa … [truncated]
-     pr.b.IncludesShadersStoreWGSL[or] || (pr.b.IncludesShadersStoreWGSL[or] = Or);
+     }
+   },
+   67276: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "openpbrIblFunctions",
+       DU = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67287: (UU, oU, yU) => {
+ ... (126 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/669.js` (Changed code · before: `L102-L112` → after: `L266-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0144da34224d8142cc67facf7d1d7f03b0d0d9fa8d41d771c86ff1166d6d85b5) · [After (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/669.js#L266-L287) · [Before (L102-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/669.js#L102-L112)

```diff
-     var dr = tr(55772),
-       Ir = tr(55779),
-       Xr = tr(55787),
-       Mr = tr(55789),
-       hr = tr(55798),
-       mr = tr(55804);
-     const Gr = "defaultPixelShader",
-       Qr = "#include<defaultUboDeclaration>\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && … [truncated]
-     pr.b.ShadersStoreWGSL[Gr] || (pr.b.ShadersStoreWGSL[Gr] = Qr);
-     const Vr = [sr.c, Kr.b, Cr.d, br.d, kr.d, Sr.d, Rr.e, Nr.e, yr.d, qr.d, Br.b, Zr, xr, jr.b, gr.d, fr, ur.c, Hr.b, Er.b, Yr.c, Fr.e, ir.e, nr.c, Dr.b, Tr.d, Jr.b, Wr.c, Pr.e, Ar, dr.b, Ir.d, Xr.c, Mr.c, hr.b, mr.e];
-     for (const Ur of Vr) pr.b.IncludesShadersStoreWGSL[Ur.name] || (pr.b.IncludesShadersStoreWGSL[Ur.name] = Ur.shader);
+     var ZU = yU(56591),
+       nU = yU(56563),
+       TU = yU(56597),
+       hU = yU(56342),
+       PU = yU(67054),
+       pU = yU(67256),
+       mU = yU(56318),
+       CU = yU(67030),
+       wU = yU(67261),
+       KU = yU(67100),
+       FU = yU(56568),
+       eU = yU(67270),
+       lU = yU(67276),
+       sU = yU(56616),
+       rU = yU(56619),
+       aU = yU(67287),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/670.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/670.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35)

#### 1. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L4-L17` → after: `L4-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L4-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/670.js#L4-L134) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/670.js#L4-L17)

```diff
-   55509: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "helperFunctions",
-       Kr = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   65845: (rr, Lr, tr) => {
+   56460: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56353: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+ ... (115 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L21-L34` → after: `L138-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L138-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/670.js#L138-L190) · [Before (L21-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/670.js#L21-L34)

```diff
-     var pr = tr(42634);
-     const sr = "pbrBRDFFunctions",
-       Kr = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55493: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
+     var qU = yU(43243);
+     const RU = "morphTargetsVertex",
+       DU = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56423: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "morphTargetsVertexDeclaration",
+       DU = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/670.js` (Changed code · before: `L36-L37` → after: `L192-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-545d1feb143d58271b943b4ecfd6e543b06e3b15f60248ed61ce490a48c25d35) · [After (L192-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/670.js#L192-L237) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/670.js#L36-L37)

```diff
-       Kr = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   67341: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       geometryVertexShader: () => YU
+     });
+     var qU = yU(43243),
+       RU = yU(56349),
+       DU = yU(56353),
+       VU = yU(56415),
+       kU = yU(56423),
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/671.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/671.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0)

#### 1. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/671.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/671.js#L4)

```diff
-   55610: (rr, Lr, tr) => {
+   56327: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/671.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/671.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimation",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     yU(56318), yU(56325);
+     const RU = "defaultUboDeclaration",
+       DU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L17-L199` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/671.js#L18) · [Before (L17-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/671.js#L17-L199)

```diff
-   55517: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimationDeclaration",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55515: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
- ... (167 more removed lines; see GitHub link above)
+   56509: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/671.js` (Changed code · before: `L201-L223` → after: `L20-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-75e199d6be53eedb8e5e19140e07a818f13eb9ce85db285da25281480d7c21b0) · [After (L20-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/671.js#L20-L87) · [Before (L201-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/671.js#L201-L223)

```diff
-       geometryVertexShaderWGSL: () => gr
-     });
-     var pr = tr(42634),
-       sr = tr(55515),
-       Kr = tr(55517),
-       Cr = tr(55568),
-       br = tr(55571),
-       kr = tr(55523),
-       Sr = tr(55493),
-       Rr = tr(55549),
-       Nr = tr(65853),
-       yr = tr(55589),
-       qr = tr(55596),
-       Br = tr(55601),
-       ar = tr(55606),
-       er = tr(55610),
- ... (7 more removed lines; see GitHub link above)
+       defaultPixelShader: () => fU
+     });
+     var qU = yU(43243),
+       RU = yU(56511);
+     const DU = "defaultFragmentDeclaration",
+       VU = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     qU.c.IncludesShadersStore[DU] || (qU.c.IncludesShadersStore[DU] = VU);
+     const kU = {
+       name: DU,
+       shader: VU
+     };
+     var MU = yU(56318),
+       ZU = yU(56325),
+       nU = yU(56327),
+       TU = yU(56517),
+       hU = yU(56526),
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/672.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/672.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9)

#### 1. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L4-L69)

```diff
-   55610: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "bakedVertexAnimation",
-       Kr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55517: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
- ... (50 more removed lines; see GitHub link above)
+   56616: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L73-L76` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L8-L11) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L73-L76)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneVertexDeclaration",
-       Kr = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "clipPlaneFragment",
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 3. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L82` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L17) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L82)

```diff
-   55651: (rr, Lr, tr) => {
+   56605: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L86-L102` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L21-L24) · [Before (L86-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L86-L102)

```diff
-     var pr = tr(42634);
-     const sr = "fogVertex",
-       Kr = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55558: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogVertexDeclaration",
-       Kr = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "clipPlaneFragmentDeclaration",
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 5. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L108` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L30) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L108)

```diff
-   55523: (rr, Lr, tr) => {
+   56641: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L110-L149` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L32) · [Before (L110-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L110-L149)

```diff
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "instancesDeclaration",
-       Kr = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55601: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
- ... (24 more removed lines; see GitHub link above)
+       d: () => VU
```

#### 7. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L151-L154` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L34-L37) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L151-L154)

```diff
-     var pr = tr(42634);
-     const sr = "logDepthDeclaration",
-       Kr = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogFragment",
+       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 8. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L160` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L43) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L160)

```diff
-   55663: (rr, Lr, tr) => {
+   56608: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L164-L167` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L47-L50) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L164-L167)

```diff
-     var pr = tr(42634);
-     const sr = "logDepthVertex",
-       Kr = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogFragmentDeclaration",
+       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L173-L212` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L56) · [Before (L173-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L173-L212)

```diff
-   55533: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "mainUVVaryingDeclaration",
-       Kr = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55495: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
- ... (24 more removed lines; see GitHub link above)
+   56342: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L216-L219` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L60-L63) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L216-L219)

```diff
-     var pr = tr(42634);
-     const sr = "morphTargetsVertexDeclaration",
-       Kr = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute position{X} : vec3<f32>;\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute normal{X} : vec3<f32>;\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute tangent{X} : vec3<f32>;\n#endif\n# … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L225` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L69) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L225)

```diff
-   55589: (rr, Lr, tr) => {
+   56574: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L229-L232` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L73-L76) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L229-L232)

```diff
-     var pr = tr(42634);
-     const sr = "morphTargetsVertexGlobal",
-       Kr = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nvar vertexID : f32;\n#endif\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "imageProcessingDeclaration",
+       DU = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 14. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L238-L251` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L82) · [Before (L238-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L238-L251)

```diff
-   55568: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "morphTargetsVertexGlobalDeclaration",
-       Kr = "#ifdef MORPHTARGETS\nuniform morphTargetInfluences : array<f32,NUM_MORPH_INFLUENCERS>;\n#ifdef MORPHTARGETS_TEXTURE \nuniform morphTargetTextureIndices : array<f32,NUM_MORPH_INFLUENCERS>;uniform morphTargetTextureInfo : vec3<f32>;var morphTargets : texture_2d_array<f3 … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55614: (rr, Lr, tr) => {
+   56583: (UU, oU, yU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L255-L258` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L86-L89) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L255-L258)

```diff
-     var pr = tr(42634);
-     const sr = "prePassVertex",
-       Kr = "#ifdef PREPASS_DEPTH\nvertexOutputs.vViewPos=(scene.view*worldPos).rgb;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvertexOutputs.vNormViewDepth=((scene.view*worldPos).z-uniforms.cameraInfo.x)/(uniforms.cameraInfo.y-uniforms.cameraInfo.x);\n#endif\n#ifdef PREPASS_L … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "imageProcessingFunctions",
+       DU = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 16. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L264` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L95) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L264)

```diff
-   55527: (rr, Lr, tr) => {
+   56429: (UU, oU, yU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L266` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L97) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L266)

```diff
-       d: () => Cr
+       e: () => VU
```

#### 18. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L268-L271` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L99-L102) · [Before (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L268-L271)

```diff
-     var pr = tr(42634);
-     const sr = "prePassVertexDeclaration",
-       Kr = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELO … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 19. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L277` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L108) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L277)

```diff
-   55538: (rr, Lr, tr) => {
+   56635: (UU, oU, yU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L281-L284` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L112-L115) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L281-L284)

```diff
-     var pr = tr(42634);
-     const sr = "samplerVertexDeclaration",
-       Kr = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying v_VARYINGNAME_UV: vec2f;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "logDepthFragment",
+       DU = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 21. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L290` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L121) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L290)

```diff
-   55628: (rr, Lr, tr) => {
+   56517: (UU, oU, yU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L294-L297` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L125-L128) · [Before (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L294-L297)

```diff
-     var pr = tr(42634);
-     const sr = "samplerVertexImplementation",
-       Kr = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nif (uniforms.v_INFONAME_==0.)\n{vertexOutputs.v_VARYINGNAME_UV= (uniforms._MATRIXNAME_Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\n#ifdef UV2\nelse if (uniforms.v_INFONAME_==1.)\n{vertexOutputs.v_VARYINGNAME_UV= (unifor … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "objectIdFunctions",
+       DU = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 23. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L303` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L134) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L303)

```diff
-   55654: (rr, Lr, tr) => {
+   56526: (UU, oU, yU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/672.js` (Changed code · before: `L307-L375` → after: `L138-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4f10069e53d69995dd39b504d9a9cff5c894b98f9b69bc94bb55b020c0dccce9) · [After (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/672.js#L138-L142) · [Before (L307-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/672.js#L307-L375)

```diff
-     var pr = tr(42634);
-     const sr = "shadowsVertex",
-       Kr = "#ifdef SHADOWS\n#if defined(SHADOWCSM{X})\n#ifdef SCENE_UBO\nvertexOutputs.vPositionFromCamera{X}=scene.view*worldPos;\n#else\nvertexOutputs.vPositionFromCamera{X}=uniforms.view*worldPos;\n#endif\n#if SHADOWCSMNUM_CASCADES{X}>0\nvertexOutputs.vPositionFromLight{X}_0=u … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55507: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "uvAttributeDeclaration",
-       Kr = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
- ... (53 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     yU(56517);
+     const RU = "prePassDeclaration",
+       DU = "#ifdef PREPASS\n#extension GL_EXT_draw_buffers : require\n#ifdef PREPASS_MESH_BLEND_TAG\n#if {X}>0\n#if PREPASS_MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if  … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/673.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/673.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470)

#### 1. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L4)

```diff
-   55760: (rr, Lr, tr) => {
+   56616: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L8)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 3. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L10-L11)

```diff
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+       DU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L17)

```diff
-   55748: (rr, Lr, tr) => {
+   56605: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L19)

```diff
-       c: () => Cr
+       e: () => VU
```

#### 6. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L21)

```diff
-     var pr = tr(42634);
+     var qU = yU(43243);
```

#### 7. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L23-L76` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L23-L24) · [Before (L23-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L23-L76)

```diff
-       Kr = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55700: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "clusteredLightingFunctions",
-       Kr = "struct ClusteredLight {vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\nvLightDirection: vec4f,\nvLightFalloff: vec4f,}\nfn getClusteredLight(lightDataTexture: texture_2d<f32>,index: u32)->ClusteredLight {return ClusteredLight(\ntextureLoad(lightData … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
- ... (38 more removed lines; see GitHub link above)
+       DU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 8. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L82-L108` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L30) · [Before (L82-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L82-L108)

```diff
-   55720: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "imageProcessingDeclaration",
-       Kr = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55722: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
- ... (11 more removed lines; see GitHub link above)
+   56641: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L112-L128` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L34-L37) · [Before (L112-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L112-L128)

```diff
-     var pr = tr(42634);
-     const sr = "lightUboDeclaration",
-       Kr = "#ifdef LIGHT{X}\nstruct Light{X}\n{vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\n#ifdef SPOTLIGHT{X}\nvLightDirection: vec4f,\nvLightFalloff: vec4f,\n#elif defined(POINTLIGHT{X})\nvLightFalloff: vec4f,\n#elif defined(HEMILIGHT{X})\nvLightGround: v … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55575: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "logDepthDeclaration",
-       Kr = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "fogFragment",
+       DU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 10. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L134` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L43) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L134)

```diff
-   55787: (rr, Lr, tr) => {
+   56608: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L138-L141` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L47-L50) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L138-L141)

```diff
-     var pr = tr(42634);
-     const sr = "logDepthFragment",
-       Kr = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "fogFragmentDeclaration",
+       DU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 12. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L147` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L56) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L147)

```diff
-   55695: (rr, Lr, tr) => {
+   56342: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L151-L154` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L60-L63) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L151-L154)

```diff
-     var pr = tr(42634);
-     const sr = "ltcHelperFunctions",
-       Kr = "fn LTCUv(N: vec3f,V: vec3f,roughness: f32)->vec2f {var LUTSIZE: f32=64.0;var LUTSCALE: f32=( LUTSIZE-1.0 )/LUTSIZE;var LUTBIAS:f32=0.5/LUTSIZE;var dotNV:f32=saturate( dot( N,V ) );var uv:vec2f=vec2f( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}\nfn … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 14. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L160` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L69) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L160)

```diff
-   55533: (rr, Lr, tr) => {
+   56429: (UU, oU, yU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L164-L180` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L73-L76) · [Before (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L164-L180)

```diff
-     var pr = tr(42634);
-     const sr = "mainUVVaryingDeclaration",
-       Kr = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55798: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "meshBlendTagFragmentOutput",
-       Kr = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "logDepthDeclaration",
+       DU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 16. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L186` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L82) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L186)

```diff
-   55495: (rr, Lr, tr) => {
+   56635: (UU, oU, yU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L190-L272` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L86-L89) · [Before (L190-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L190-L272)

```diff
-     var pr = tr(42634);
-     const sr = "meshUboDeclaration",
-       Kr = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55672: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "objectIdFunctions",
-       Kr = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
- ... (67 more removed lines; see GitHub link above)
+     var qU = yU(43243);
+     const RU = "logDepthFragment",
+       DU = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 18. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L278-L280` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L95-L97) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L278-L280)

```diff
-   55702: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
+   66840: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       skyPixelShader: () => wU
```

#### 19. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L282-L285` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L99-L109) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L282-L285)

```diff
-     var pr = tr(42634);
-     const sr = "shadowsFragmentFunctions",
-       Kr = "#ifdef SHADOWS\n#ifndef SHADOWFLOAT\nfn unpack(color: vec4f)->f32\n{const bit_shift: vec4f= vec4f(1.0/(255.0*255.0*255.0),1.0/(255.0*255.0),1.0/255.0,1.0);return dot(color,bit_shift);}\n#endif\nfn computeFallOff(value: f32,clipSpace: vec2f,frustumEdgeFalloff: f32)->f3 … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243),
+       RU = yU(56605),
+       DU = yU(56429),
+       VU = yU(56608),
+       kU = yU(56342),
+       MU = yU(56616),
+       ZU = yU(56635),
+       nU = yU(56641);
+     const TU = "imageProcessingCompatibility",
+       hU = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     qU.c.IncludesShadersStore[TU] || (qU.c.IncludesShadersStore[TU] = hU);
```

#### 20. `bundles/bloxd.io/chunks/js/673.js` (Changed code · before: `L287-L298` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a234bca836ed4d7ef97ac1783728a583f6c9b1308de6d3a19d098f37383f7470) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/673.js#L111-L118) · [Before (L287-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/673.js#L287-L298)

```diff
-       name: sr,
-       shader: Kr
-     }
-   },
-   55726: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "textureRepetitionFunctions",
-       Kr = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+         name: TU,
+         shader: hU
+       },
+       pU = "skyPixelShader",
+       mU = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+     qU.c.ShadersStore[pU] || (qU.c.ShadersStore[pU] = mU);
+     const CU = [RU.e, DU.e, VU.c, kU.d, MU.b, ZU.b, nU.d, PU];
+     for (const KU of CU) qU.c.IncludesShadersStore[KU.name] || (qU.c.IncludesShadersStore[KU.name] = KU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/674.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/674.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148)

#### 1. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/674.js#L4)

```diff
-   55760: (rr, Lr, tr) => {
+   56342: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/674.js#L6)

```diff
-       b: () => Cr
+       d: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/674.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/674.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/674.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/674.js#L17-L19)

```diff
-   55748: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   66903: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       rgbdDecodePixelShader: () => MU
```

#### 5. `bundles/bloxd.io/chunks/js/674.js` (Changed code · before: `L21-L189` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2ccff150dd71aa24676e288bbf79feaccaf878b6d87c214dfde5a3cff6905148) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/674.js#L21-L27) · [Before (L21-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/674.js#L21-L189)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55789: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogFragment",
-       Kr = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
- ... (153 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56342);
+     const DU = "rgbdDecodePixelShader",
+       VU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     qU.c.ShadersStore[DU] || (qU.c.ShadersStore[DU] = VU);
+     const kU = [RU.d];
+     for (const ZU of kU) qU.c.IncludesShadersStore[ZU.name] || (qU.c.IncludesShadersStore[ZU.name] = ZU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/675.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/675.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70)

#### 1. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/675.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/675.js#L4)

```diff
-   55760: (rr, Lr, tr) => {
+   56342: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/675.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/675.js#L6)

```diff
-       b: () => Cr
+       d: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/675.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/675.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragment",
-       Kr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "helperFunctions",
+       DU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/675.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/675.js#L17-L19)

```diff
-   55748: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
+   66917: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       rgbdEncodePixelShader: () => MU
```

#### 5. `bundles/bloxd.io/chunks/js/675.js` (Changed code · before: `L21-L118` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-80f77804f5ced39042e50827b8396bb42e3b2aa3771679c53ecc3a2c23c81a70) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/675.js#L21-L27) · [Before (L21-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/675.js#L21-L118)

```diff
-     var pr = tr(42634);
-     const sr = "clipPlaneFragmentDeclaration",
-       Kr = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
-     const Cr = {
-       name: sr,
-       shader: Kr
-     }
-   },
-   55789: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(42634);
-     const sr = "fogFragment",
-       Kr = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
- ... (82 more removed lines; see GitHub link above)
+     var qU = yU(43243),
+       RU = yU(56342);
+     const DU = "rgbdEncodePixelShader",
+       VU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     qU.c.ShadersStore[DU] || (qU.c.ShadersStore[DU] = VU);
+     const kU = [RU.d];
+     for (const ZU of kU) qU.c.IncludesShadersStore[ZU.name] || (qU.c.IncludesShadersStore[ZU.name] = ZU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/676.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/676.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f)

#### 1. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/676.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/676.js#L4)

```diff
-   55509: (rr, Lr, tr) => {
+   56460: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/676.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/676.js#L6)

```diff
-       e: () => Cr
+       c: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/676.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/676.js#L8-L11)

```diff
-     var pr = tr(42634);
-     const sr = "helperFunctions",
-       Kr = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     pr.b.IncludesShadersStoreWGSL[sr] || (pr.b.IncludesShadersStoreWGSL[sr] = Kr);
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimation",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
```

#### 4. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L17` → after: `L17-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L17-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/676.js#L17-L147) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/676.js#L17)

```diff
-   65619: (rr, Lr, tr) => {
+   56353: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(43243);
+     const RU = "bakedVertexAnimationDeclaration",
+       DU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     qU.c.IncludesShadersStore[RU] || (qU.c.IncludesShadersStore[RU] = DU);
+     const VU = {
+       name: RU,
+       shader: DU
+     }
+   },
+   56349: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU
+ ... (115 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L19` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/676.js#L149) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/676.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => kr
+       colorVertexShader: () => KU
```

#### 6. `bundles/bloxd.io/chunks/js/676.js` (Changed code · before: `L21-L27` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7d25d8ee537145c7fb4f33eccc682b964f4a595f75853953766b2ca2c8a3c4f) · [After (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/676.js#L151-L167) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/676.js#L21-L27)

```diff
-     var pr = tr(42634),
-       sr = tr(55509);
-     const Kr = "rgbdDecodePixelShader",
-       Cr = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     pr.b.ShadersStoreWGSL[Kr] || (pr.b.ShadersStoreWGSL[Kr] = Cr);
-     const br = [sr.e];
-     for (const Sr of br) pr.b.IncludesShadersStoreWGSL[Sr.name] || (pr.b.IncludesShadersStoreWGSL[Sr.name] = Sr.shader);
+     var qU = yU(43243),
+       RU = yU(56349),
+       DU = yU(56353),
+       VU = yU(56386),
+       kU = yU(56394),
+       MU = yU(56356),
+       ZU = yU(56452),
+       nU = yU(56457),
+       TU = yU(56460),
+       hU = yU(56492),
+       PU = yU(56498),
+       pU = yU(56502);
+     const mU = "colorVertexShader",
+       CU = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     qU.c.ShadersStore[mU] || (qU.c.ShadersStore[mU] = CU);
+     const wU = [RU.b, DU.e, VU.b, kU.c, MU.b, ZU.b, nU.e, TU.c, hU.c, PU.d, pU.c];
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/677.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/677.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f)

#### 1. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/677.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/677.js#L4)

```diff
-   55509: (rr, Lr, tr) => {
+   56356: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/677.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-997ddf3991d29ae4ad4833b52808a1cec18d48ed3de2c245b06b1c96e0cd7e3f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/677.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/677.js#L6)

```diff
-       e: () => Cr
+       b: () => VU
```
