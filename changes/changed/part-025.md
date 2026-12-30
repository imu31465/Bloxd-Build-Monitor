# Changed — Bundle Modifications Report (Part 025 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `25 / 85` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (572 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 417. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8104-L8123` → after: `L6376-L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6376-L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6376-L6380) · [Before (L8104-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8104-L8123)

```diff
-           const Bm = VD((() => {
-             const mm = Hm.getSelection();
-             if (!mm || Dm && (null == mm ? void 0 : mm.isCollapsed)) return;
-             Dm = mm.isCollapsed || !1;
-             const Bm = [],
-               Pm = mm.rangeCount || 0;
-             for (let Hm = 0; Hm < Pm; Hm++) {
-               const Am = mm.getRangeAt(Hm),
-                 {
-                   startContainer: Dm,
-                   startOffset: Pm,
-                   endContainer: Lm,
-                   endOffset: Fm
-                 } = Am;
-               FD(Dm, dm, xm, !0) || FD(Lm, dm, xm, !0) || Bm.push({
-                 start: Um.getId(Dm),
- ... (4 more removed lines; see GitHub link above)
+           if (this._currentRenderTarget) {
+             const Qm = this._currentRenderTarget.texture?.format;
+             if (void 0 !== Qm && (0, Pm.f)(Qm)) {
+               const Qm = this._currentRenderTarget.texture?.type;
+               void 0 !== Qm && (0, Pm.h)(Qm) ? (Am._TempClearColorUint32[0] = 255 * mm.r, Am._TempClearColorUint32[1] = 255 * mm.g, Am._TempClearColorUint32[2] = 255 * mm.b, Am._TempClearColorUint32[3] = 255 * mm.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Am._TempClearColorUin … [truncated]
```

#### 418. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8125-L8148` → after: `L6382-L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6382-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6382-L6566) · [Before (L8125-L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8125-L8148)

```diff
-             Am({
-               ub: Bm
-             })
-           }));
-           return Bm(), HD("selectionchange", Bm)
-         }(mm),
-         lm = function(mm) {
-           let {
-             doc: Hm,
-             customElementCb: Um
-           } = mm;
-           const dm = Hm.defaultView;
-           return dm && dm.customElements ? iA(dm.customElements, "define", (function(mm) {
-             return function(Hm, dm, xm) {
-               try {
-                 Um({
- ... (8 more removed lines; see GitHub link above)
+           }
+           xm && (this._gl.clearColor(mm.r, mm.g, mm.b, void 0 !== mm.a ? mm.a : 1), nm |= this._gl.COLOR_BUFFER_BIT)
+         }
+         Qm && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), nm |= this._gl.DEPTH_BUFFER_BIT), am && (this._gl.clearStencil(Xm), nm |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(nm)
+       }
+       _clearColorAttachment(mm, xm, Qm, am) {
+         if ((0, Pm.f)(Qm)) {
+           const Qm = (0, Pm.h)(am),
+             Xm = Qm ? Am._TempClearColorUint32 : Am._TempClearColorInt32;
+           return Xm[0] = xm.r, Xm[1] = xm.g, Xm[2] = xm.b, Xm[3] = xm.a, void(Qm ? this._gl.clearBufferuiv(this._gl.COLOR, mm, Xm) : this._gl.clearBufferiv(this._gl.COLOR, mm, Xm))
+         }
+         Am._TempClearColorFloat32[0] = xm.r, Am._TempClearColorFloat32[1] = xm.g, Am._TempClearColorFloat32[2] = xm.b, Am._TempClearColorFloat32[3] = xm.a, this._gl.clearBufferfv(this._gl.COLOR, mm, Am._TempClearColorFloat32)
+       }
+       _viewport(mm, xm, Qm, am) {
+         mm === this._viewportCached.x && xm === this._viewportCached.y && Qm === this._viewportCached.z && am === this._viewportCached.w || (this._viewportCached.x = mm, this._viewportCached.y = xm, this._viewportCached.z = Qm, this._viewportCached.w = am, this._gl.viewport(mm, x … [truncated]
+       }
+ ... (169 more added lines; see GitHub link above)
```

#### 419. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8150-L8162` → after: `L6568-L27863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6568-L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6568-L27863) · [Before (L8150-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8150-L8162)

```diff
-           })) : () => {}
-         }(mm),
-         Im = [];
-       for (const Nm of mm.plugins) Im.push(Nm.observer(Nm.callback, Um, Nm.options));
-       return VD((() => {
-         WD.forEach((mm => mm.reset())), null == dm || dm.disconnect(), xm(), Am(), Dm(), Bm(), Pm(), Lm(), Fm(), hm(), bm(), am(), km(), Rm(), lm(), Im.forEach((mm => mm()))
-       }))
-     }
- 
-     function xB(mm) {
-       return "undefined" !== typeof window[mm]
-     }
- 
+         }
+         this._bindIndexBufferWithCache(xm)
+       }
+       _unbindVertexArrayObject() {
+         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       }
+       bindBuffers(mm, xm, Qm, am) {
+         this._cachedVertexBuffers === mm && this._cachedEffectForVertexBuffers === Qm || (this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = Qm, this._bindVertexBuffersAttributes(mm, Qm, am)), this._bindIndexBufferWithCache(xm)
+       }
+       unbindInstanceAttributes() {
+         let mm;
+         for (let xm = 0, Qm = this._currentInstanceLocations.length; xm < Qm; xm++) {
+           const Qm = this._currentInstanceBuffers[xm];
+           mm != Qm && Qm.references && (mm = Qm, this.bindArrayBuffer(Qm));
+           const am = this._currentInstanceLocations[xm];
+           this._gl.vertexAttribDivisor(am, 0)
+ ... (21280 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8164` → after: `L27865-L29590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27865-L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L27865-L29590) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8164)

```diff
-       return Boolean("undefined" !== typeof window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
+       return am[mm]
+     }
+   },
+   43967: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     class am {
+       constructor() {
+         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
+       }
+       static get IsCustomRequestAvailable() {
+         return Object.keys(am.CustomRequestHeaders).length > 0 || am.CustomRequestModifiers.length > 0
+       }
+       static _CleanUrl(mm) {
+         return mm = (mm = mm.replace("file:http:", "http:")).replace("file:https:", "https:")
+ ... (1710 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8168` → after: `L29594-L30164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29594-L30164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L29594-L30164) · [Before (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8168)

```diff
-         Am(this, "iframeIdToRemoteIdMap", new WeakMap), Am(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = mm
+         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+       }
+       get meshUnderPointer() {
+         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
+       }
+       getMeshUnderPointerByPointerId(mm) {
+         return this._meshUnderPointerId[mm] || null
+       }
+       get unTranslatedPointer() {
+         return new Km.m(this._unTranslatedPointerX, this._unTranslatedPointerY)
+       }
+       get pointerX() {
+         return this._pointerX
+       }
+       set pointerX(mm) {
+         this._pointerX = mm
+ ... (555 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8170-L8174` → after: `L30166-L30167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30166-L30167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30166-L30167) · [Before (L8170-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8170-L8174)

```diff
-       getId(mm, Hm, Um, dm) {
-         const xm = Um || this.getIdToRemoteIdMap(mm),
-           Am = dm || this.getRemoteIdToIdMap(mm);
-         let Dm = xm.get(Hm);
-         return Dm || (Dm = this.generateIdFn(), xm.set(Hm, Dm), Am.set(Dm, Hm)), Dm
+       get activeCamera() {
+         return this._activeCamera
```

#### 423. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8176-L8179` → after: `L30169-L30170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30169-L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30169-L30170) · [Before (L8176-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8176-L8179)

```diff
-       getIds(mm, Hm) {
-         const Um = this.getIdToRemoteIdMap(mm),
-           dm = this.getRemoteIdToIdMap(mm);
-         return Hm.map((Hm => this.getId(mm, Hm, Um, dm)))
+       set activeCamera(mm) {
+         mm !== this._activeCamera && (this._activeCamera = mm, this.onActiveCameraChanged.notifyObservers(this))
```

#### 424. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8181-L8185` → after: `L30172-L30173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30172-L30173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30172-L30173) · [Before (L8181-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8181-L8185)

```diff
-       getRemoteId(mm, Hm, Um) {
-         const dm = Um || this.getRemoteIdToIdMap(mm);
-         if ("number" !== typeof Hm) return Hm;
-         const xm = dm.get(Hm);
-         return xm || -1
+       get _hasDefaultMaterial() {
+         return nQ.DefaultMaterialFactory !== nQ._OriginalDefaultMaterialFactory
```

#### 425. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8187-L8189` → after: `L30175-L30176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30175-L30176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30175-L30176) · [Before (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8187-L8189)

```diff
-       getRemoteIds(mm, Hm) {
-         const Um = this.getRemoteIdToIdMap(mm);
-         return Hm.map((Hm => this.getRemoteId(mm, Hm, Um)))
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = nQ.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 426. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8191-L8193` → after: `L30178-L30179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30178-L30179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30178-L30179) · [Before (L8191-L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8191-L8193)

```diff
-       reset(mm) {
-         if (!mm) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(mm), this.iframeRemoteIdToIdMap.delete(mm)
+       set defaultMaterial(mm) {
+         this._defaultMaterial = mm
```

#### 427. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8195-L8197` → after: `L30181-L30182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30181-L30182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30181-L30182) · [Before (L8195-L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(mm) {
-         let Hm = this.iframeIdToRemoteIdMap.get(mm);
-         return Hm || (Hm = new Map, this.iframeIdToRemoteIdMap.set(mm, Hm)), Hm
+       set texturesEnabled(mm) {
+         this._texturesEnabled !== mm && (this._texturesEnabled = mm, this.markAllMaterialsAsDirty(1))
```

#### 428. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8199-L8201` → after: `L30184-L30185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30184-L30185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30184-L30185) · [Before (L8199-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(mm) {
-         let Hm = this.iframeRemoteIdToIdMap.get(mm);
-         return Hm || (Hm = new Map, this.iframeRemoteIdToIdMap.set(mm, Hm)), Hm
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 429. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8203-L8206` → after: `L30187-L30188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30187-L30188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30187-L30188) · [Before (L8203-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8203-L8206)

```diff
-     }
-     class BB {
-       constructor(mm) {
-         Am(this, "iframes", new WeakMap), Am(this, "crossOriginIframeMap", new WeakMap), Am(this, "crossOriginIframeMirror", new DB(Wm)), Am(this, "crossOriginIframeStyleMirror"), Am(this, "crossOriginIframeRootIdMap", new WeakMap), Am(this, "mirror"), Am(this, "mutationCb"), Am( … [truncated]
+       get frameGraph() {
+         return this._frameGraph
```

#### 430. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8208-L8209` → after: `L30190-L30192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30190-L30192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30190-L30192) · [Before (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8208-L8209)

```diff
-       addIframe(mm) {
-         this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
+       set frameGraph(mm) {
+         if (this._frameGraph) return this._frameGraph = mm, void(mm || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = mm, mm && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 431. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8211-L8212` → after: `L30194-L30195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30194-L30195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30194-L30195) · [Before (L8211-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8211-L8212)

```diff
-       addLoadListener(mm) {
-         this.loadListener = mm
+       set skeletonsEnabled(mm) {
+         this._skeletonsEnabled !== mm && (this._skeletonsEnabled = mm, this.markAllMaterialsAsDirty(8))
```

#### 432. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8214-L8235` → after: `L30197-L30198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30197-L30198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30197-L30198) · [Before (L8214-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8214-L8235)

```diff
-       attachIframe(mm, Hm) {
-         var Um, dm;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(mm),
-             nextId: null,
-             node: Hm
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (Um = mm.contentWindow) || Um.addEventListener("message", this.handleMessage.bind(this))), null == (dm = this.loadListener) || dm.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocumen … [truncated]
-       }
-       handleMessage(mm) {
-         const Hm = mm;
- ... (6 more removed lines; see GitHub link above)
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 433. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8237-L8311` → after: `L30200-L30201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30200-L30201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30200-L30201) · [Before (L8237-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8237-L8311)

```diff
-       transformCrossOriginEvent(mm, Hm) {
-         var Um;
-         switch (Hm.type) {
-           case ZD.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(Hm.data.node, mm);
-             const Um = Hm.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(mm, Um), this.patchRootIdOnNode(Hm.data.node, Um), {
-               timestamp: Hm.timestamp,
-               type: ZD.IncrementalSnapshot,
-               data: {
-                 source: CD.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(mm),
-                   nextId: null,
-                   node: Hm.data.node
-                 }],
- ... (59 more removed lines; see GitHub link above)
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = nQ.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 434. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8313-L8315` → after: `L30203-L30204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30203-L30204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30203-L30204) · [Before (L8313-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8313-L8315)

```diff
-       replace(mm, Hm, Um, dm) {
-         for (const xm of dm)(Array.isArray(Hm[xm]) || "number" === typeof Hm[xm]) && (Array.isArray(Hm[xm]) ? Hm[xm] = mm.getIds(Um, Hm[xm]) : Hm[xm] = mm.getId(Um, Hm[xm]));
-         return Hm
+       get renderingManager() {
+         return this._renderingManager
```

#### 435. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8317-L8318` → after: `L30206-L30207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30206-L30207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30206-L30207) · [Before (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8317-L8318)

```diff
-       replaceIds(mm, Hm, Um) {
-         return this.replace(this.crossOriginIframeMirror, mm, Hm, Um)
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 436. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8320-L8321` → after: `L30209-L30213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30209-L30213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30209-L30213) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8320-L8321)

```diff
-       replaceStyleIds(mm, Hm, Um) {
-         return this.replace(this.crossOriginIframeStyleMirror, mm, Hm, Um)
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const mm of this._transientComponents) mm.register();
+           this._transientComponents.length = 0
+         }
```

#### 437. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8323-L8326` → after: `L30215-L30218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30215-L30218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30215-L30218) · [Before (L8323-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8323-L8326)

```diff
-       replaceIdOnNode(mm, Hm) {
-         this.replaceIds(mm, Hm, ["id", "rootId"]), "childNodes" in mm && mm.childNodes.forEach((mm => {
-           this.replaceIdOnNode(mm, Hm)
-         }))
+       _addComponent(mm) {
+         this._components.push(mm), this._transientComponents.push(mm);
+         const xm = mm;
+         xm.addFromContainer && xm.serialize && this._serializableComponents.push(xm)
```

#### 438. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8328-L8331` → after: `L30220-L30223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30220-L30223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30220-L30223) · [Before (L8328-L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8328-L8331)

```diff
-       patchRootIdOnNode(mm, Hm) {
-         mm.type === TD.Document || mm.rootId || (mm.rootId = Hm), "childNodes" in mm && mm.childNodes.forEach((mm => {
-           this.patchRootIdOnNode(mm, Hm)
-         }))
+       _getComponent(mm) {
+         for (const xm of this._components)
+           if (xm.name === mm) return xm;
+         return null
```

#### 439. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8333-L8362` → after: `L30225-L30226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30225-L30226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30225-L30226) · [Before (L8333-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8333-L8362)

```diff
-     }
-     class PB {
-       constructor(mm) {
-         Am(this, "shadowDoms", new WeakSet), Am(this, "mutationCb"), Am(this, "scrollCb"), Am(this, "bypassOptions"), Am(this, "mirror"), Am(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mir … [truncated]
-       }
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
-       }
-       addShadowRoot(mm, Hm) {
-         if (!Km(mm)) return;
-         if (this.shadowDoms.has(mm)) return;
-         this.shadowDoms.add(mm);
-         const [Um] = fD({
-           ...this.bypassOptions,
-           doc: Hm,
-           mutationCb: this.mutationCb,
- ... (14 more removed lines; see GitHub link above)
+       get uniqueId() {
+         return this._uniqueId
```

#### 440. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8364-L8365` → after: `L30228-L30245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30228-L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30228-L30245) · [Before (L8364-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8364-L8365)

```diff
-       observeAttachShadow(mm) {
-         mm.contentWindow && mm.contentDocument && this.patchAttachShadow(mm.contentWindow.Element, mm.contentDocument)
+       constructor(mm, xm) {
+         this._inputManager = new im(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new jm.i(.2, .2, .3, 1), this.onClearColorChangedObservable = new nm.b, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new nm.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const Qm = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...xm
+ ... (2 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8367-L8375` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30247-L30248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30247-L30248) · [Before (L8367-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8367-L8375)

```diff
-       patchAttachShadow(mm, Hm) {
-         const Um = this;
-         this.restoreHandlers.push(iA(mm.prototype, "attachShadow", (function(mm) {
-           return function(dm) {
-             const xm = mm.call(this, dm),
-               Am = mD.shadowRoot(this);
-             return Am && jD(this) && Um.addShadowRoot(Am, Hm), xm
-           }
-         })))
+       getClassName() {
+         return "Scene"
```

#### 442. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8377-L8382` → after: `L30250-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30250-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30250-L30251) · [Before (L8377-L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8377-L8382)

```diff
-       reset() {
-         this.restoreHandlers.forEach((mm => {
-           try {
-             mm()
-           } catch (Hm) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 443. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8384-L8404` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30253-L30254) · [Before (L8384-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8384-L8404)

```diff
-     }
-     for (var LB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FB = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), hB = 0; hB < 64; hB++) FB[LB.charCodeAt(hB)] = hB;
-     const bB = new Map;
-     const aB = (mm, Hm, Um) => {
-       if (!mm || !lB(mm, Hm) && "object" !== typeof mm) return;
-       const dm = function(mm, Hm) {
-         let Um = bB.get(mm);
-         return Um || (Um = new Map, bB.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
-       }(Um, mm.constructor.name);
-       let xm = dm.indexOf(mm);
-       return -1 === xm && (xm = dm.length, dm.push(mm)), xm
-     };
- 
-     function kB(mm, Hm, Um) {
-       if (mm instanceof Array) return mm.map((mm => kB(mm, Hm, Um)));
-       if (null === mm) return mm;
- ... (5 more removed lines; see GitHub link above)
+       _getDefaultSubMeshCandidates(mm) {
+         return this._defaultSubMeshCandidates.data = mm.uxm, this._defaultSubMeshCandidates.length = mm.uxm.length, this._defaultSubMeshCandidates
```

#### 444. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8406-L8416` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30256-L30257) · [Before (L8406-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8406-L8416)

```diff
-       if (mm instanceof ArrayBuffer) {
-         return {
-           rr_type: mm.constructor.name,
-           base64: function(mm) {
-             var Hm, Um = new Uint8Array(mm),
-               dm = Um.length,
-               xm = "";
-             for (Hm = 0; Hm < dm; Hm += 3) xm += LB[Um[Hm] >> 2], xm += LB[(3 & Um[Hm]) << 4 | Um[Hm + 1] >> 4], xm += LB[(15 & Um[Hm + 1]) << 2 | Um[Hm + 2] >> 6], xm += LB[63 & Um[Hm + 2]];
-             return dm % 3 === 2 ? xm = xm.substring(0, xm.length - 1) + "=" : dm % 3 === 1 && (xm = xm.substring(0, xm.length - 2) + "=="), xm
-           }(mm)
-         }
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = mm => this._getDefaultSubMeshCandidates(mm), this.getIntersectingSubMeshCandidates = (mm, xm) => this._getDefaultSubMeshCandidates(mm), this.getCollidingSubMeshCandida … [truncated]
```

#### 445. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8418-L8422` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30259-L30260) · [Before (L8418-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8418-L8422)

```diff
-       if (mm instanceof DataView) {
-         return {
-           rr_type: mm.constructor.name,
-           args: [kB(mm.buffer, Hm, Um), mm.byteOffset, mm.byteLength]
-         }
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 446. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8424-L8432` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30262-L30263) · [Before (L8424-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8424-L8432)

```diff
-       if (mm instanceof HTMLImageElement) {
-         const Hm = mm.constructor.name,
-           {
-             src: Um
-           } = mm;
-         return {
-           rr_type: Hm,
-           src: Um
-         }
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 447. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8434-L8438` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30265-L30266) · [Before (L8434-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8434-L8438)

```diff
-       if (mm instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: mm.toDataURL()
-         }
+       set pointerX(mm) {
+         this._inputManager.pointerX = mm
```

#### 448. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8440-L8444` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30268-L30269) · [Before (L8440-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8440-L8444)

```diff
-       if (mm instanceof ImageData) {
-         return {
-           rr_type: mm.constructor.name,
-           args: [kB(mm.data, Hm, Um), mm.width, mm.height]
-         }
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 449. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8446-L8450` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30271-L30272) · [Before (L8446-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8446-L8450)

```diff
-       if (lB(mm, Hm) || "object" === typeof mm) {
-         return {
-           rr_type: mm.constructor.name,
-           index: aB(mm, Hm, Um)
-         }
+       set pointerY(mm) {
+         this._inputManager.pointerY = mm
```

#### 450. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8452-L8483` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30274-L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30274-L30275) · [Before (L8452-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8452-L8483)

```diff
-       return mm
-     }
-     const RB = (mm, Hm, Um) => mm.map((mm => kB(mm, Hm, Um))),
-       lB = (mm, Hm) => {
-         const Um = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" ===  … [truncated]
-         return Boolean(Um.find((Um => mm instanceof Hm[Um])))
-       };
- 
-     function IB(mm, Hm, Um, dm) {
-       const xm = [];
-       try {
-         const Am = iA(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
-           return function(xm) {
-             for (var Am = arguments.length, Dm = new Array(Am > 1 ? Am - 1 : 0), Bm = 1; Bm < Am; Bm++) Dm[Bm - 1] = arguments[Bm];
-             if (!FD(this, Hm, Um, !0)) {
-               const mm = function(mm) {
- ... (16 more removed lines; see GitHub link above)
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 451. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8485-L8486` → after: `L30277-L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30277-L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30277-L30278) · [Before (L8485-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8485-L8486)

```diff
-       return () => {
-         xm.forEach((mm => mm()))
+       getCachedEffect() {
+         return this._cachedEffect
```

#### 452. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8488-L8548` → after: `L30280-L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30280-L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30280-L30281) · [Before (L8488-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8488-L8548)

```diff
-     }
- 
-     function NB(mm, Hm, Um, dm, xm, Am) {
-       const Dm = [],
-         Bm = Object.getOwnPropertyNames(mm);
-       for (const Pm of Bm)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Pm)) try {
-           if ("function" !== typeof mm[Pm]) continue;
-           const Bm = iA(mm, Pm, (function(mm) {
-             return function() {
-               for (var Dm = arguments.length, Bm = new Array(Dm), Lm = 0; Lm < Dm; Lm++) Bm[Lm] = arguments[Lm];
-               const Fm = mm.apply(this, Bm);
-               if (aB(Fm, Am, this), "tagName" in this.canvas && !FD(this.canvas, dm, xm, !0)) {
-                 const mm = RB(Bm, Am, this),
-                   dm = {
-                     type: Hm,
- ... (45 more removed lines; see GitHub link above)
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 453. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8550-L8569` → after: `L30283-L30285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30283-L30285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30283-L30285) · [Before (L8550-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8550-L8569)

```diff
-     }
-     class KB {
-       constructor(mm) {
-         Am(this, "pendingCanvasMutations", new Map), Am(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), Am(this, "mirror"), Am(this, "mutationCb"), Am(this, "resetObservers"), Am(this, "frozen", !1), Am(this, "locked", !1), Am(this, "processMutation", ((mm, Hm) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: Hm = "all",
-           win: Um,
-           blockClass: dm,
-           blockSelector: xm,
-           recordCanvas: Dm,
-           dataURLOptions: Bm
- ... (4 more removed lines; see GitHub link above)
+       isCachedMaterialInvalid(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== xm || this._cachedMaterial !== mm || this._cachedVisibility !== Qm
```

#### 454. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8571-L8572` → after: `L30287-L30288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30287-L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30287-L30288) · [Before (L8571-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       mD() {
+         return this._engine
```

#### 455. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8574-L8575` → after: `L30290-L30291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30290-L30291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30290-L30291) · [Before (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 456. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8577-L8578` → after: `L30293-L30294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30293-L30294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30293-L30294) · [Before (L8577-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 457. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8580-L8581` → after: `L30296-L30297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30296-L30297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30296-L30297) · [Before (L8580-L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 458. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8583-L8584` → after: `L30299-L30300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30299-L30300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30299-L30300) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 459. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8586-L8652` → after: `L30302-L30303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30302-L30303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30302-L30303) · [Before (L8586-L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8586-L8652)

```diff
-       initCanvasFPSObserver(mm, Hm, Um, dm, xm) {
-         const Am = IB(Hm, Um, dm, !0),
-           Dm = new Map,
-           Bm = new MB;
-         Bm.onmessage = mm => {
-           const {
-             id: Hm
-           } = mm.data;
-           if (Dm.set(Hm, !1), !("base64" in mm.data)) return;
-           const {
-             base64: Um,
-             type: dm,
-             width: xm,
-             height: Am
-           } = mm.data;
-           this.mutationCb({
- ... (51 more removed lines; see GitHub link above)
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 460. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8654-L8701` → after: `L30305-L30306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30305-L30306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30305-L30306) · [Before (L8654-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8654-L8701)

```diff
-       initCanvasMutationObserver(mm, Hm, Um) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const dm = IB(mm, Hm, Um, !1),
-           xm = function(mm, Hm, Um, dm) {
-             const xm = [],
-               Am = Object.getOwnPropertyNames(Hm.CanvasRenderingContext2D.prototype);
-             for (const Dm of Am) try {
-               if ("function" !== typeof Hm.CanvasRenderingContext2D.prototype[Dm]) continue;
-               const Am = iA(Hm.CanvasRenderingContext2D.prototype, Dm, (function(xm) {
-                 return function() {
-                   for (var Am = arguments.length, Bm = new Array(Am), Pm = 0; Pm < Am; Pm++) Bm[Pm] = arguments[Pm];
-                   return FD(this.canvas, Um, dm, !0) || setTimeout((() => {
-                     const Um = RB(Bm, Hm, this);
-                     mm(this.canvas, {
-                       type: zD["2D"],
-                       property: Dm,
- ... (32 more removed lines; see GitHub link above)
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 461. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8703-L8704` → after: `L30308-L30309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30308-L30309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30308-L30309) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       getActiveBones() {
+         return this._activeBones.current
```

#### 462. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8706-L8736` → after: `L30311-L30312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30311-L30312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30311-L30312) · [Before (L8706-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const mm = Hm => {
-           this.rafStamps.latestId = Hm, requestAnimationFrame(mm)
-         };
-         requestAnimationFrame(mm)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((mm, Hm) => {
-           const Um = this.mirror.getId(Hm);
-           this.flushPendingCanvasMutationFor(Hm, Um)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(mm, Hm) {
-         if (this.frozen || this.locked) return;
-         const Um = this.pendingCanvasMutations.get(mm);
-         if (!Um || -1 === Hm) return;
- ... (15 more removed lines; see GitHub link above)
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 463. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8738-L8752` → after: `L30314-L30315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30314-L30315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30314-L30315) · [Before (L8738-L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8738-L8752)

```diff
-     }
-     class QB {
-       constructor(mm) {
-         Am(this, "trackedLinkElements", new WeakSet), Am(this, "mutationCb"), Am(this, "adoptedStyleSheetCb"), Am(this, "styleMirror", new cD), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb
-       }
-       attachLinkElement(mm, Hm) {
-         "_cssText" in Hm.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: Hm.id,
-             attributes: Hm.attributes
-           }]
-         }), this.trackLinkElement(mm)
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 464. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8754-L8755` → after: `L30317-L30318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30317-L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30317-L30318) · [Before (L8754-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8754-L8755)

```diff
-       trackLinkElement(mm) {
-         this.trackedLinkElements.has(mm) || (this.trackedLinkElements.add(mm), this.trackStylesheetInLinkElement(mm))
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 465. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8757-L8774` → after: `L30320-L30321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30320-L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30320-L30321) · [Before (L8757-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8757-L8774)

```diff
-       adoptStyleSheets(mm, Hm) {
-         if (0 === mm.length) return;
-         const Um = {
-             id: Hm,
-             styleIds: []
-           },
-           dm = [];
-         for (const xm of mm) {
-           let mm;
-           this.styleMirror.has(xm) ? mm = this.styleMirror.getId(xm) : (mm = this.styleMirror.add(xm), dm.push({
-             styleId: mm,
-             rules: Array.from(xm.rules || CSSRule, ((mm, Hm) => ({
-               rule: qm(mm, xm.href),
-               index: Hm
-             })))
-           })), Um.styleIds.push(mm)
- ... (2 more removed lines; see GitHub link above)
+       getRenderId() {
+         return this._renderId
```

#### 466. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8776-L8777` → after: `L30323-L30324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30323-L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30323-L30324) · [Before (L8776-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       getFrameId() {
+         return this._frameId
```

#### 467. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8779-L8783` → after: `L30326-L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30326-L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30326-L30327) · [Before (L8779-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(mm) {}
-     }
-     class qB {
-       constructor() {
-         Am(this, "nodeMap", new WeakMap), Am(this, "active", !1)
+       incrementRenderId() {
+         this._renderId++
```

#### 468. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8785-L8787` → after: `L30329-L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30329-L30330) · [Before (L8785-L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8785-L8787)

```diff
-       inOtherBuffer(mm, Hm) {
-         const Um = this.nodeMap.get(mm);
-         return Um && Array.from(Um).some((mm => mm !== Hm))
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 469. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8789-L8792` → after: `L30332-L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30332-L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30332-L30333) · [Before (L8789-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8789-L8792)

```diff
-       add(mm, Hm) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(mm, (this.nodeMap.get(mm) || new Set).add(Hm))
+       simulatePointerMove(mm, xm) {
+         return this._inputManager.simulatePointerMove(mm, xm), this
```

#### 470. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8794-L8800` → after: `L30335-L30336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30335-L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30335-L30336) · [Before (L8794-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let cB, vB, XB, tB = !1;
-     try {
-       if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
-         const mm = document.createElement("iframe");
-         document.body.appendChild(mm), Array.from = (null == (dm = mm.contentWindow) ? void 0 : dm.Array.from) || Array.from, document.body.removeChild(mm)
+       simulatePointerDown(mm, xm) {
+         return this._inputManager.simulatePointerDown(mm, xm), this
```

#### 471. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8802-L8916` → after: `L30338-L30366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30338-L30366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30338-L30366) · [Before (L8802-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8802-L8916)

```diff
-     } catch (kP) {
-       console.debug("Unable to override Array.from", kP)
-     }
-     const jB = Xm();
- 
-     function ZB() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: Hm,
-         checkoutEveryNms: Um,
-         checkoutEveryNth: dm,
-         blockClass: xm = "rr-block",
-         blockSelector: Am = null,
-         ignoreClass: Dm = "rr-ignore",
-         ignoreSelector: Bm = null,
-         maskTextClass: Pm = "rr-mask",
- ... (99 more removed lines; see GitHub link above)
+       simulatePointerUp(mm, xm, Qm) {
+         return this._inputManager.simulatePointerUp(mm, xm, Qm), this
+       }
+       isPointerCaptured() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._inputManager.isPointerCaptured(mm)
+       }
+       attachControl() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._inputManager.attachControl(mm, xm, Qm)
+       }
+       detachControl() {
+         this._inputManager.detachControl()
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8918-L8923` → after: `L30368-L30370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30368-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30368-L30370) · [Before (L8918-L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8918-L8923)

```diff
-         }),
-         Em = mm => cB({
-           type: ZD.IncrementalSnapshot,
-           data: {
-             source: CD.CanvasMutation,
-             ...mm
+           const Om = am.hasThinInstances || "InstancedMesh" === am.getClassName() || "InstancedLinesMesh" === am.getClassName() || Qm.getCaps().instancedArrays && am.instances.length > 0;
+           for (let mm = 0, xm = this._isReadyForMeshStage; mm < xm.length; mm++) {
+             xm[mm].action(am, Om) || (Xm = !1)
```

#### 473. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8925-L9222` → after: `L30372-L30383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30372-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30372-L30383) · [Before (L8925-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8925-L9222)

```diff
-         }),
-         Vm = new QB({
-           mutationCb: gm,
-           adoptedStyleSheetCb: mm => cB({
-             type: ZD.IncrementalSnapshot,
-             data: {
-               source: CD.AdoptedStyleSheet,
-               ...mm
-             }
-           })
-         }),
-         Wm = new BB({
-           mirror: jB,
-           mutationCb: gm,
-           stylesheetManager: Vm,
-           recordCrossOriginIframes: Qm,
- ... (282 more removed lines; see GitHub link above)
+           if (!xm) continue;
+           const nm = am.material || this.defaultMaterial;
+           if (nm)
+             if (nm._storeEffectOnSubMeshes)
+               for (const mm of am.uxm) {
+                 const xm = mm.fxm();
+                 xm && xm.hasRenderTargetTextures && null != xm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(xm) && (this._processedMaterials.push(xm), this._materialsRenderTargets.concatWithNoDuplicate(xm.getRenderTargetTextures()))
+               } else nm.hasRenderTargetTextures && null != nm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(nm) && (this._processedMaterials.push(nm), this._materialsRenderTargets.concatWithNoDuplicate(nm.getRenderTargetTextures()))
+         }
+         if (xm) {
+           for (mm = 0; mm < this._materialsRenderTargets.length; ++mm) {
+             this._materialsRenderTargets.data[mm].isReadyForRendering() || (Xm = !1)
```

#### 474. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9224` → after: `L30385-L30420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30385-L30420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30385-L30420) · [Before (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9224)

```diff
-         }));
+           for (mm = 0; mm < this.customRenderTargets.length; ++mm) {
+             this.customRenderTargets[mm].isReadyForRendering() || (Xm = !1)
+           }
+         }
+         for (mm = 0; mm < this.geometries.length; mm++) {
+           2 === this.geometries[mm].delayLoadState && (Xm = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const Om of this.activeCameras) Om.isReady(!0) || (Xm = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (Xm = !1));
+         for (const Om of this.particleSystems) Om.isReady() || (Xm = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const Om of this.proceduralTextures) Om.isReady() || (Xm = !1);
+         if (this.layers)
+           for (const Om of this.layers) Om.isReady() || (Xm = !1);
+         if (this.effectLayers)
+ ... (20 more added lines; see GitHub link above)
```

#### 475. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9226` → after: `L30422-L30424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30422-L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30422-L30424) · [Before (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9226)

```diff
-           vB(), mm.push(Hm(document)), tB = !0
+           mm(), setTimeout((() => {
+             this.unregisterBeforeRender(xm)
+           }))
```

#### 476. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9228-L9248` → after: `L30426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30426) · [Before (L9228-L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9228-L9248)

```diff
-         return ["interactive", "complete"].includes(document.readyState) ? Um() : (mm.push(HD("DOMContentLoaded", (() => {
-           cB({
-             type: ZD.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === qm && Um()
-         }))), mm.push(HD("load", (() => {
-           cB({
-             type: ZD.Load,
-             data: {}
-           }), "load" === qm && Um()
-         }), window))), () => {
-           mm.forEach((mm => {
-             try {
-               mm()
-             } catch (Hm) {
-               String(Hm).toLowerCase().includes("cross-origin") || console.warn(Hm)
- ... (5 more removed lines; see GitHub link above)
+         this.registerBeforeRender(xm)
```

#### 477. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9250-L9268` → after: `L30428-L30480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30428-L30480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30428-L30480) · [Before (L9250-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9250-L9268)

```diff
-     }
- 
-     function CB() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in Hm.documentElement.style && !0 !== mm.__forceSmoothScrollPolyfill__) return;
-       const Um = mm.HTMLElement || mm.Element,
-         dm = {
-           scroll: mm.scroll || mm.scrollTo,
-           scrollBy: mm.scrollBy,
-           elementScroll: Um.prototype.scroll || Bm,
-           scrollIntoView: Um.prototype.scrollIntoView
-         },
-         xm = mm.performance && mm.performance.now ? mm.performance.now.bind(mm.performance) : Date.now;
-       const Am = (Dm = mm.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Dm) ? 1 : 0);
-       var Dm;
- ... (3 more removed lines; see GitHub link above)
+       executeOnceBeforeRender(mm, xm) {
+         void 0 !== xm ? setTimeout((() => {
+           this._executeOnceBeforeRender(mm)
+         }), xm) : this._executeOnceBeforeRender(mm)
+       }
+       addPendingData(mm) {
+         this._pendingData.push(mm)
+       }
+       removePendingData(mm) {
+         const xm = this.isLoading,
+           Qm = this._pendingData.indexOf(mm); - 1 !== Qm && this._pendingData.splice(Qm, 1), xm && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+       }
+       get isLoading() {
+ ... (37 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9270-L9274` → after: `L30482-L30483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30482-L30483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30482-L30483) · [Before (L9270-L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9270-L9274)

```diff
- 
-       function Pm(mm) {
-         if (null === mm || "object" !== typeof mm || void 0 === mm.behavior || "auto" === mm.behavior || "instant" === mm.behavior) return !0;
-         if ("object" === typeof mm && "smooth" === mm.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + mm.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       getViewMatrix() {
+         return this._viewMatrix
```

#### 479. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9276-L9278` → after: `L30485-L30486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30485-L30486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30485-L30486) · [Before (L9276-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9276-L9278)

```diff
- 
-       function Lm(mm, Hm) {
-         return "Y" === Hm ? mm.clientHeight + Am < mm.scrollHeight : "X" === Hm ? mm.clientWidth + Am < mm.scrollWidth : void 0
+       getProjectionMatrix() {
+         return this._projectionMatrix
```

#### 480. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9280-L9283` → after: `L30488-L30489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30488-L30489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30488-L30489) · [Before (L9280-L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9280-L9283)

```diff
- 
-       function Fm(Hm, Um) {
-         const dm = mm.getComputedStyle(Hm, null)["overflow" + Um];
-         return "auto" === dm || "scroll" === dm
+       getInverseProjectionMatrix() {
+         return this._inverseProjectionMatrix
```

#### 481. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9285-L9289` → after: `L30491-L30492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30491-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30491-L30492) · [Before (L9285-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9285-L9289)

```diff
- 
-       function hm(mm) {
-         const Hm = Lm(mm, "Y") && Fm(mm, "Y"),
-           Um = Lm(mm, "X") && Fm(mm, "X");
-         return Hm || Um
+       getTransformMatrix() {
+         return this._transformMatrix
```

#### 482. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9291-L9295` → after: `L30494-L30495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30494-L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30494-L30495) · [Before (L9291-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9291-L9295)

```diff
- 
-       function bm(Hm) {
-         let Um, dm, Am, Dm = (xm() - Hm.startTime) / 468;
-         var Bm;
-         Dm = Dm > 1 ? 1 : Dm, Bm = Dm, Um = .5 * (1 - Math.cos(Math.PI * Bm)), dm = Hm.startX + (Hm.x - Hm.startX) * Um, Am = Hm.startY + (Hm.y - Hm.startY) * Um, Hm.method.call(Hm.scrollable, dm, Am), dm === Hm.x && Am === Hm.y || mm.requestAnimationFrame(bm.bind(mm, Hm))
+       setTransformMatrix(mm, xm, Qm, am) {
+         this._multiviewSceneUboIsActive = !!(Qm && am && this._multiviewSceneUbo), this._viewUpdateFlag === mm.updateFlag && this._projectionUpdateFlag === xm.updateFlag || (this._viewUpdateFlag = mm.updateFlag, this._projectionUpdateFlag = xm.updateFlag, this._viewMatrix = mm, t … [truncated]
```

#### 483. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9297-L9309` → after: `L30497-L30498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30497-L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30497-L30498) · [Before (L9297-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9297-L9309)

```diff
- 
-       function am(Um, Am, Dm) {
-         let Pm, Lm, Fm, hm;
-         const am = xm();
-         Um === Hm.body ? (Pm = mm, Lm = mm.scrollX || mm.pageXOffset, Fm = mm.scrollY || mm.pageYOffset, hm = dm.scroll) : (Pm = Um, Lm = Um.scrollLeft, Fm = Um.scrollTop, hm = Bm), bm({
-           scrollable: Pm,
-           method: hm,
-           startTime: am,
-           startX: Lm,
-           startY: Fm,
-           x: Am,
-           y: Dm
-         })
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 484. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9311-L9346` → after: `L30500-L30503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30500-L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30500-L30503) · [Before (L9311-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9311-L9346)

```diff
-       mm.scroll = mm.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== Pm(arguments[0]) ? am.call(mm, Hm.body, void 0 !== arguments[0].left ? ~~arguments[0].left : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : mm.scrollY || mm.pageYOffset) : dm.scroll.call(mm, void 0 !== a … [truncated]
-       }, mm.scrollBy = function() {
-         void 0 !== arguments[0] && (Pm(arguments[0]) ? dm.scrollBy.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : am.ca … [truncated]
-       }, Um.prototype.scroll = Um.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === Pm(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void dm.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const mm = arguments[0].left,
-           Hm = arguments[0].top;
-         am.call(this, this, "undefined" === typeof mm ? this.scrollLeft : ~~mm, "undefined" === typeof Hm ? this.scrollTop : ~~Hm)
-       }, Um.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== Pm(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       createSceneUniformBuffer(mm, xm) {
+         const Qm = "boolean" === typeof xm ? xm : xm?.trackUBOsInFrame,
+           am = new em.c(this._engine, void 0, !1, mm ?? "xx", void 0, Qm);
+         return am.addUniform("viewProjection", 16), am.addUniform("view", 16), am.addUniform("projection", 16), am.addUniform("vEyePosition", 4), am.addUniform("inverseProjection", 16), am
```

#### 485. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9348-L9368` → after: `L30505-L30506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30505-L30506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30505-L30506) · [Before (L9348-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9348-L9368)

```diff
-     }
-     ZB.addCustomEvent = (mm, Hm) => {
-       if (!tB) throw new Error("please add custom event after start recording");
-       cB({
-         type: ZD.Custom,
-         data: {
-           tag: mm,
-           payload: Hm
-         }
-       })
-     }, ZB.freezePage = () => {
-       WD.forEach((mm => mm.freeze()))
-     }, ZB.takeFullSnapshot = mm => {
-       if (!tB) throw new Error("please take full snapshot after start recording");
-       vB(mm)
-     }, ZB.mirror = jB;
- ... (5 more removed lines; see GitHub link above)
+       setSceneUniformBuffer(mm) {
+         this._sceneUbo = mm, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 486. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9370-L9377` → after: `L30508-L30509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30508-L30509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30508-L30509) · [Before (L9370-L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9370-L9377)

```diff
-       addAction(mm) {
-         const Hm = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= mm.delay) this.actions.push(mm);
-         else {
-           const Hm = this.findActionIndex(mm);
-           this.actions.splice(Hm, 0, mm)
-         }
-         Hm && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
```

#### 487. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9379-L9380` → after: `L30511-L30512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30511-L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30511-L30512) · [Before (L9379-L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9379-L9380)

```diff
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : Km.n.ZeroReadOnly
```

#### 488. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9382-L9383` → after: `L30514-L30515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30514-L30515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30514-L30515) · [Before (L9382-L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9382-L9383)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
+       getUniqueId() {
+         return zm.UniqueId
```

#### 489. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9385-L9390` → after: `L30517-L30523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30517-L30523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30517-L30523) · [Before (L9385-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9385-L9390)

```diff
-       rafCheck() {
-         const mm = performance.now();
-         for (this.timeOffset += (mm - this.lastTimestamp) * this.speed, this.lastTimestamp = mm; this.actions.length;) {
-           const mm = this.actions[0];
-           if (!(this.timeOffset >= mm.delay)) break;
-           this.actions.shift(), mm.doAction()
+       addMesh(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(mm), mm._resyncLightSources(), mm.parent || mm._addToSceneRootNodes(), Xm.b.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(mm)
+           })), xm)) {
+           const xm = mm.getChildMeshes();
+           for (const mm of xm) this.addMesh(mm)
```

#### 490. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9397-L9398` → after: `L30526-L30533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30526-L30533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30526-L30533) · [Before (L9397-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9397-L9398)

```diff
-       setSpeed(mm) {
-         this.speed = mm
+       removeMesh(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = this.meshes.indexOf(mm);
+         if (-1 !== Qm && (this.meshes.splice(Qm, 1), mm.parent || mm._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(mm), this.onMeshRemovedObservable.notifyObservers(mm), xm) {
+           const xm = mm.getChildMeshes();
+           for (const mm of xm) this.removeMesh(mm)
+         }
+         return Qm
```

#### 491. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9400-L9401` → after: `L30535-L30536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30535-L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30535-L30536) · [Before (L9400-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       addTransformNode(mm) {
+         this._blockEntityCollection || mm.Vxm() === this && -1 !== mm._indexInSceneTransformNodesArray || (mm._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(mm), mm.parent || mm._addToSceneRootNodes(), this.onNewTransformNodeAddedObservabl … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9403-L9411` → after: `L30538-L30543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30538-L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30538-L30543) · [Before (L9403-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9403-L9411)

```diff
-       findActionIndex(mm) {
-         let Hm = 0,
-           Um = this.actions.length - 1;
-         for (; Hm <= Um;) {
-           const dm = Math.floor((Hm + Um) / 2);
-           if (this.actions[dm].delay < mm.delay) Hm = dm + 1;
-           else {
-             if (!(this.actions[dm].delay > mm.delay)) return dm + 1;
-             Um = dm - 1
+       removeTransformNode(mm) {
+         const xm = mm._indexInSceneTransformNodesArray;
+         if (-1 !== xm) {
+           if (xm !== this.transformNodes.length - 1) {
+             const mm = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[xm] = mm, mm._indexInSceneTransformNodesArray = xm
```

#### 493. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9414` → after: `L30547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30547) · [Before (L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9414)

```diff
-         return Hm
+         return this.onTransformNodeRemovedObservable.notifyObservers(mm), xm
```

#### 494. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9416-L9422` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30549-L30551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30549-L30551) · [Before (L9416-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9416-L9422)

```diff
-     }
- 
-     function oB(mm, Hm) {
-       if (mm.type === ZD.IncrementalSnapshot && mm.data.source === CD.MouseMove && mm.data.positions && mm.data.positions.length) {
-         const Um = mm.data.positions[0].timeOffset,
-           dm = mm.timestamp + Um;
-         return mm.delay = dm - Hm, dm - Hm
+       removeSkeleton(mm) {
+         const xm = this.skeletons.indexOf(mm);
+         return -1 !== xm && (this.skeletons.splice(xm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), xm
```

#### 495. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9424-L9437` → after: `L30553-L30561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30553-L30561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30553-L30561) · [Before (L9424-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9424-L9437)

```diff
-       return mm.delay = mm.timestamp - Hm, mm.delay
-     }
- 
-     function zB(mm, Hm) {
-       var Um = "function" == typeof Symbol && mm[Symbol.iterator];
-       if (!Um) return mm;
-       var dm, xm, Am = Um.call(mm),
-         Dm = [];
-       try {
-         for (;
-           (void 0 === Hm || Hm-- > 0) && !(dm = Am.next()).done;) Dm.push(dm.value)
-       } catch (Bm) {
-         xm = {
-           error: Bm
+       removeMorphTargetManager(mm) {
+         const xm = this.morphTargetManagers.indexOf(mm);
+         return -1 !== xm && this.morphTargetManagers.splice(xm, 1), xm
+       }
+       removeLight(mm) {
+         const xm = this.lights.indexOf(mm);
+         if (-1 !== xm) {
+           for (const xm of this.meshes) xm._removeLightSource(mm, !1);
+           this.lights.splice(xm, 1), this.sortLightsByPriority(), mm.parent || mm._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(mm)
```

#### 496. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9439-L9443` → after: `L30563-L30568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30563-L30568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30563-L30568) · [Before (L9439-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9439-L9443)

```diff
-       } finally {
-         try {
-           dm && !dm.done && (Um = Am.return) && Um.call(Am)
-         } finally {
-           if (xm) throw xm.error
+         return xm
+       }
+       removeCamera(mm) {
+         const xm = this.cameras.indexOf(mm);
+         if (-1 !== xm && (this.cameras.splice(xm, 1), mm.parent || mm._removeFromSceneRootNodes()), this.activeCameras) {
+           const xm = this.activeCameras.indexOf(mm); - 1 !== xm && this.activeCameras.splice(xm, 1)
```

#### 497. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9446-L9461` → after: `L30572-L30574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30572-L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30572-L30574) · [Before (L9446-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9446-L9461)

```diff
-       return Dm
-     }
-     var JB, uB;
-     (uB = JB || (JB = {}))[uB.NotStarted = 0] = "NotStarted", uB[uB.Running = 1] = "Running", uB[uB.Stopped = 2] = "Stopped";
-     var TB = {
-       type: "xstate.init"
-     };
- 
-     function eB(mm) {
-       return void 0 === mm ? [] : [].concat(mm)
-     }
- 
-     function SB(mm) {
-       return {
-         type: "xstate.assign",
-         assignment: mm
+       removeParticleSystem(mm) {
+         const xm = this.particleSystems.indexOf(mm);
+         return -1 !== xm && (this.particleSystems.splice(xm, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(mm), xm
```

#### 498. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9463-L9476` → after: `L30576-L30578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30576-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30576-L30578) · [Before (L9463-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9463-L9476)

```diff
-     }
- 
-     function rB(mm, Hm) {
-       return "string" == typeof(mm = "string" == typeof mm && Hm && Hm[mm] ? Hm[mm] : mm) ? {
-         type: mm
-       } : "function" == typeof mm ? {
-         type: mm.name,
-         exec: mm
-       } : mm
-     }
- 
-     function gB(mm) {
-       return function(Hm) {
-         return mm === Hm
+       removeAnimation(mm) {
+         const xm = this.animations.indexOf(mm);
+         return -1 !== xm && this.animations.splice(xm, 1), xm
```

#### 499. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9478-L9492` → after: `L30580-L30583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30580-L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30580-L30583) · [Before (L9478-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9478-L9492)

```diff
-     }
- 
-     function yB(mm) {
-       return "string" == typeof mm ? {
-         type: mm
-       } : mm
-     }
- 
-     function EB(mm, Hm) {
-       return {
-         value: mm,
-         context: Hm,
-         actions: [],
-         changed: !1,
-         matches: gB(mm)
+       stopAnimation(mm, xm, Qm) {}
+       removeAnimationGroup(mm) {
+         const xm = this.animationGroups.indexOf(mm);
+         return -1 !== xm && this.animationGroups.splice(xm, 1), this.onAnimationGroupRemovedObservable.notifyObservers(mm), xm
```

#### 500. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9494-L9719` → after: `L30585-L30594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30585-L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30585-L30594) · [Before (L9494-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9494-L9719)

```diff
-     }
- 
-     function VB(mm, Hm, Um) {
-       var dm = Hm,
-         xm = !1;
-       return [mm.filter((function(mm) {
-         if ("xstate.assign" === mm.type) {
-           xm = !0;
-           var Hm = Object.assign({}, dm);
-           return "function" == typeof mm.assignment ? Hm = mm.assignment(dm, Um) : Object.keys(mm.assignment).forEach((function(xm) {
-             Hm[xm] = "function" == typeof mm.assignment[xm] ? mm.assignment[xm](dm, Um) : mm.assignment[xm]
-           })), dm = Hm, !1
-         }
-         return !0
-       })), dm, xm]
-     }
- ... (210 more removed lines; see GitHub link above)
+       removeMultiMaterial(mm) {
+         const xm = this.multiMaterials.indexOf(mm);
+         return -1 !== xm && this.multiMaterials.splice(xm, 1), this.onMultiMaterialRemovedObservable.notifyObservers(mm), xm
+       }
+       removeMaterial(mm) {
+         const xm = mm._indexInSceneMaterialArray;
+         if (-1 !== xm && xm < this.materials.length) {
+           if (xm !== this.materials.length - 1) {
+             const mm = this.materials[this.materials.length - 1];
+             this.materials[xm] = mm, mm._indexInSceneMaterialArray = xm
```

#### 501. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9722-L9811` → after: `L30598-L30629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30598-L30629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30598-L30629) · [Before (L9722-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9722-L9811)

```diff
-       }, {
-         actions: {
-           castEvent: SB({
-             lastPlayedEvent: (mm, Hm) => "CAST_EVENT" === Hm.type ? Hm.payload.event : mm.lastPlayedEvent
-           }),
-           recordTimeOffset: SB(((mm, Hm) => {
-             let Um = mm.timeOffset;
-             return "payload" in Hm && "timeOffset" in Hm.payload && (Um = Hm.payload.timeOffset), {
-               ...mm,
-               timeOffset: Um,
-               baselineTime: mm.events[0].timestamp + Um
-             }
-           })),
-           play(mm) {
-             var Hm;
-             const {
- ... (74 more removed lines; see GitHub link above)
+         return this.onMaterialRemovedObservable.notifyObservers(mm), xm
+       }
+       removeActionManager(mm) {
+         const xm = this.actionManagers.indexOf(mm);
+         return -1 !== xm && this.actionManagers.splice(xm, 1), xm
+       }
+       removeTexture(mm) {
+         const xm = this.textures.indexOf(mm);
+         return -1 !== xm && this.textures.splice(xm, 1), this.onTextureRemovedObservable.notifyObservers(mm), xm
+       }
+       removeFrameGraph(mm) {
+         const xm = this.frameGraphs.indexOf(mm);
+         return -1 !== xm && this.frameGraphs.splice(xm, 1), this.onFrameGraphRemovedObservable.notifyObservers(mm), xm
+       }
+       removeObjectRenderer(mm) {
+         const xm = this.objectRenderers.indexOf(mm);
+ ... (16 more added lines; see GitHub link above)
```

#### 502. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9814-L9867` → after: `L30632-L30726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30632-L30726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30632-L30726) · [Before (L9814-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9814-L9867)

```diff
-       }))
-     }
-     const wB = new Map;
- 
-     function YB(mm, Hm) {
-       let Um = wB.get(mm);
-       return Um || (Um = new Map, wB.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
-     }
- 
-     function iB(mm, Hm, Um) {
-       return async dm => {
-         if (dm && "object" === typeof dm && "rr_type" in dm) {
-           if (Um && (Um.isUnchanged = !1), "ImageBitmap" === dm.rr_type && "args" in dm) {
-             const xm = await iB(mm, Hm, Um)(dm.args);
-             return await createImageBitmap.apply(null, xm)
-           }
- ... (38 more removed lines; see GitHub link above)
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(Cm.c.CompareLightsPriority)
+       }
+       addCamera(mm) {
+         this._blockEntityCollection || (this.cameras.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(mm)
+         })), mm.parent || mm._addToSceneRootNodes())
+       }
+       addSkeleton(mm) {
+         this._blockEntityCollection || (this.skeletons.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(mm)
+         })))
+       }
+       addParticleSystem(mm) {
+         this._blockEntityCollection || (this.particleSystems.push(mm), Xm.b.SetImmediate((() => {
+ ... (79 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9869-L9870` → after: `L30728-L30784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30728-L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30728-L30784) · [Before (L9869-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9869-L9870)

```diff
-         } else if (Array.isArray(dm)) {
-           return await Promise.all(dm.map(iB(mm, Hm, Um)))
+         return null
+       }
+       getMaterialByUniqueID(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(mm, xm)
+       }
+       getMaterialByUniqueId(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(xm, (xm => xm.uniqueId === mm))
+       }
+       getMaterialById(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(xm, (xm => xm.id === mm))
+       }
+       getMaterialByName(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (41 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9872` → after: `L30786-L30804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30786-L30804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30786-L30804) · [Before (L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9872)

```diff
-         return dm
+         return null
+       }
+       getBoneByName(mm) {
+         for (let xm = 0; xm < this.skeletons.length; xm++) {
+           const Qm = this.skeletons[xm];
+           for (let xm = 0; xm < Qm.bones.length; xm++)
+             if (Qm.bones[xm].name === mm) return Qm.bones[xm]
+         }
+         return null
+       }
+       getLightByName(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].name === mm) return this.lights[xm];
+         return null
+       }
+       getLightById(mm) {
+ ... (3 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9874-L9906` → after: `L30806-L30809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30806-L30809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30806-L30809) · [Before (L9874-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9874-L9906)

```diff
-     }
-     const mP = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function HP(mm) {
-       let {
-         mutation: Hm,
-         target: Um,
-         type: dm,
-         imageMap: xm,
-         errorHandler: Am
-       } = mm;
-       try {
-         const mm = function(mm, Hm) {
-           try {
-             return Hm === zD.WebGL ? mm.getContext("webgl") || mm.getContext("experimental-webgl") : mm.getContext("webgl2")
-           } catch (Um) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       getLightByUniqueId(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].uniqueId === mm) return this.lights[xm];
+         return null
```

#### 506. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9908-L9932` → after: `L30811-L30847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30811-L30847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30811-L30847) · [Before (L9908-L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9908-L9932)

```diff
-     }
-     async function UP(mm) {
-       let {
-         event: Hm,
-         mutation: Um,
-         target: dm,
-         imageMap: xm,
-         canvasEventMap: Am,
-         errorHandler: Dm
-       } = mm;
-       try {
-         const mm = Am.get(Hm) || Um,
-           Bm = "commands" in mm ? mm.commands : [mm];
-         if ([zD.WebGL, zD.WebGL2].includes(Um.type)) {
-           for (let mm = 0; mm < Bm.length; mm++) {
-             const Hm = Bm[mm];
- ... (9 more removed lines; see GitHub link above)
+       getParticleSystemById(mm) {
+         for (let xm = 0; xm < this.particleSystems.length; xm++)
+           if (this.particleSystems[xm].id === mm) return this.particleSystems[xm];
+         return null
+       }
+       getGeometryById(mm) {
+         for (let xm = 0; xm < this.geometries.length; xm++)
+           if (this.geometries[xm].id === mm) return this.geometries[xm];
+         return null
+       }
+       _getGeometryByUniqueId(mm) {
+         if (this._geometriesByUniqueId) {
+           const xm = this._geometriesByUniqueId[mm];
+           if (void 0 !== xm) return this.geometries[xm]
+         } else
+           for (let xm = 0; xm < this.geometries.length; xm++)
+ ... (21 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9934-L9963` → after: `L30849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30849) · [Before (L9934-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9934-L9963)

```diff
-         await async function(mm) {
-           let {
-             event: Hm,
-             mutations: Um,
-             target: dm,
-             imageMap: xm,
-             errorHandler: Am
-           } = mm;
-           const Dm = dm.getContext("2d");
-           if (!Dm) return void Am(Um[0], new Error("Canvas context is null"));
-           const Bm = Um.map((async mm => Promise.all(mm.args.map(iB(xm, Dm)))));
-           (await Promise.all(Bm)).forEach(((mm, dm) => {
-             const Bm = Um[dm];
-             try {
-               if (Bm.setter) return void(Dm[Bm.property] = Bm.args[0]);
-               const Um = Dm[Bm.property];
- ... (14 more removed lines; see GitHub link above)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[mm.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(mm), !0
```

#### 508. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9965-L9969` → after: `L30851-L30861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30851-L30861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30851-L30861) · [Before (L9965-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9965-L9969)

```diff
-     }
-     class dP {
-       constructor(mm) {
-         Am(this, "mediaMap", new Map), Am(this, "warn"), Am(this, "service"), Am(this, "speedService"), Am(this, "emitter"), Am(this, "getCurrentTime"), Am(this, "metadataCallbackMap", new Map), this.warn = mm.warn, this.service = mm.service, this.speedService = mm.speedService,  … [truncated]
-           this.syncAllMediaElements()
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(mm) {
+         for (let xm = 0; xm < this.meshes.length; xm++)
+           if (this.meshes[xm].id === mm) return this.meshes[xm];
+         return null
+       }
+       getMeshesById(mm) {
+         return this.meshes.filter((function(xm) {
+           return xm.id === mm
```

#### 509. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9972-L9977` → after: `L30864-L30876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30864-L30876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30864-L30876) · [Before (L9972-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9972-L9977)

```diff
-       syncAllMediaElements() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((Hm, Um) => {
-           this.syncTargetWithState(Um), mm.pause && Um.pause()
+       getTransformNodeById(mm) {
+         for (let xm = 0; xm < this.transformNodes.length; xm++)
+           if (this.transformNodes[xm].id === mm) return this.transformNodes[xm];
+         return null
+       }
+       getTransformNodeByUniqueId(mm) {
+         for (let xm = 0; xm < this.transformNodes.length; xm++)
+           if (this.transformNodes[xm].uniqueId === mm) return this.transformNodes[xm];
+         return null
+       }
+       getTransformNodesById(mm) {
+         return this.transformNodes.filter((function(xm) {
+           return xm.id === mm
```

#### 510. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9980-L9981` → after: `L30879-L30882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30879-L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30879-L30882) · [Before (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       getMeshByUniqueId(mm) {
+         for (let xm = 0; xm < this.meshes.length; xm++)
+           if (this.meshes[xm].uniqueId === mm) return this.meshes[xm];
+         return null
```

#### 511. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9983-L9986` → after: `L30884-L30887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30884-L30887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30884-L30887) · [Before (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       getLastMeshById(mm) {
+         for (let xm = this.meshes.length - 1; xm >= 0; xm--)
+           if (this.meshes[xm].id === mm) return this.meshes[xm];
+         return null
```

#### 512. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9988-L10016` → after: `L30889-L30892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30889-L30892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30889-L30892) · [Before (L9988-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L9988-L10016)

```diff
-       seekTo(mm) {
-         let {
-           time: Hm,
-           target: Um,
-           mediaState: dm
-         } = mm;
-         if (dm.isPlaying) {
-           const mm = (Hm - dm.lastInteractionTimeOffset) / 1e3 * dm.playbackRate,
-             xm = "duration" in Um && Um.duration;
-           if (Number.isNaN(xm)) return void this.waitForMetadata(Um);
-           let Am = dm.currentTimeAtLastInteraction + mm;
-           Um.loop && !1 !== xm && (Am %= xm), Um.currentTime = Am
-         } else Um.pause(), Um.currentTime = dm.currentTimeAtLastInteraction
-       }
-       waitForMetadata(mm) {
-         if (this.metadataCallbackMap.has(mm)) return;
- ... (13 more removed lines; see GitHub link above)
+       getLastTransformNodeById(mm) {
+         for (let xm = this.transformNodes.length - 1; xm >= 0; xm--)
+           if (this.transformNodes[xm].id === mm) return this.transformNodes[xm];
+         return null
```

#### 513. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10018-L10040` → after: `L30894-L30907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30894-L30907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30894-L30907) · [Before (L10018-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10018-L10040)

```diff
-       getMediaStateFromMutation(mm) {
-         let {
-           target: Hm,
-           timeOffset: Um,
-           mutation: dm
-         } = mm;
-         const xm = this.mediaMap.get(Hm),
-           {
-             type: Am,
-             playbackRate: Dm,
-             currentTime: Bm,
-             muted: Pm,
-             volume: Lm,
-             loop: Fm
-           } = dm;
-         return {
- ... (7 more removed lines; see GitHub link above)
+       getLastEntryById(mm) {
+         let xm;
+         for (xm = this.meshes.length - 1; xm >= 0; xm--)
+           if (this.meshes[xm].id === mm) return this.meshes[xm];
+         for (xm = this.transformNodes.length - 1; xm >= 0; xm--)
+           if (this.transformNodes[xm].id === mm) return this.transformNodes[xm];
+         for (xm = this.cameras.length - 1; xm >= 0; xm--)
+           if (this.cameras[xm].id === mm) return this.cameras[xm];
+         for (xm = this.lights.length - 1; xm >= 0; xm--)
+           if (this.lights[xm].id === mm) return this.lights[xm];
+         for (xm = this.skeletons.length - 1; xm >= 0; xm--) {
+           const Qm = this.skeletons[xm];
+           for (let xm = Qm.bones.length - 1; xm >= 0; xm--)
+             if (Qm.bones[xm].id === mm) return Qm.bones[xm]
```

#### 514. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10043-L10059` → after: `L30911-L30976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30911-L30976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30911-L30976) · [Before (L10043-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10043-L10059)

```diff
-       syncTargetWithState(mm) {
-         const Hm = this.mediaMap.get(mm);
-         if (!Hm) return;
-         const {
-           muted: Um,
-           loop: dm,
-           volume: xm,
-           isPlaying: Am
-         } = Hm, Dm = this.service.state.matches("paused"), Bm = Hm.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: mm,
-             mediaState: Hm
-           }), mm.volume !== xm && (mm.volume = xm), mm.muted = Um, mm.loop = dm, mm.playbackRate !== Bm && (mm.playbackRate = Bm), Am && !Dm ? mm.play() : mm.pause()
-         } catch (Pm) {
- ... (1 more removed lines; see GitHub link above)
+       getNodeById(mm) {
+         const xm = this.getMeshById(mm);
+         if (xm) return xm;
+         const Qm = this.getTransformNodeById(mm);
+         if (Qm) return Qm;
+         const am = this.getLightById(mm);
+         if (am) return am;
+         const Xm = this.getCameraById(mm);
+         if (Xm) return Xm;
+         const Om = this.getBoneById(mm);
+         return Om || null
+       }
+       getNodeByName(mm) {
+         const xm = this.getMeshByName(mm);
+         if (xm) return xm;
+         const Qm = this.getTransformNodeByName(mm);
+ ... (50 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10062-L10100` → after: `L30980-L30988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30980-L30988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30980-L30988) · [Before (L10062-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10062-L10100)

```diff
-       addMediaElements(mm, Hm, Um) {
-         if (!["AUDIO", "VIDEO"].includes(mm.nodeName)) return;
-         const dm = mm,
-           xm = Um.getMeta(dm);
-         if (!xm || !("attributes" in xm)) return;
-         const Am = this.service.state.matches("paused"),
-           Dm = xm.attributes;
-         let Bm = !1;
-         Bm = Dm.rr_mediaState ? "played" === Dm.rr_mediaState : null !== dm.getAttribute("autoplay"), Bm && Am && dm.pause();
-         let Pm = 1;
-         "number" === typeof Dm.rr_mediaPlaybackRate && (Pm = Dm.rr_mediaPlaybackRate);
-         let Lm = !1;
-         Lm = "boolean" === typeof Dm.rr_mediaMuted ? Dm.rr_mediaMuted : null !== dm.getAttribute("muted");
-         let Fm = !1;
-         Fm = "boolean" === typeof Dm.rr_mediaLoop ? Dm.rr_mediaLoop : null !== dm.getAttribute("loop");
-         let hm = 1;
- ... (23 more removed lines; see GitHub link above)
+       getMorphTargetByName(mm) {
+         for (let xm = 0; xm < this.morphTargetManagers.length; ++xm) {
+           const Qm = this.morphTargetManagers[xm];
+           for (let xm = 0; xm < Qm.numTargets; ++xm) {
+             const am = Qm.getTarget(xm);
+             if (am.name === mm) return am
+           }
+         }
+         return null
```

#### 516. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10102-L10103` → after: `L30990-L30995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30990-L30995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30990-L30995) · [Before (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10102-L10103)

```diff
-       isSupportedMediaElement(mm) {
-         return ["AUDIO", "VIDEO"].includes(mm.nodeName)
+       getPostProcessByName(mm) {
+         for (let xm = 0; xm < this.postProcesses.length; ++xm) {
+           const Qm = this.postProcesses[xm];
+           if (Qm.name === mm) return Qm
+         }
+         return null
```

#### 517. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10105-L10106` → after: `L30997-L30998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30997-L30998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30997-L30998) · [Before (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       isActiveMesh(mm) {
+         return -1 !== this._activeMeshes.indexOf(mm)
```

#### 518. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10108-L10143` → after: `L31000-L31018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31000-L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31000-L31018) · [Before (L10108-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10108-L10143)

```diff
-     }
- 
-     function xP(mm, Hm) {
-       if ("DIALOG" !== mm.nodeName || mm instanceof dA) return;
-       const Um = mm,
-         dm = Um.open,
-         xm = dm && Um.matches("dialog:modal"),
-         Am = Um.getAttribute("rr_open_mode"),
-         Dm = "string" === typeof(null == Hm ? void 0 : Hm.attributes.open) || "string" === typeof Um.getAttribute("open"),
-         Bm = "modal" === Am;
-       dm && !(xm && "non-modal" === Am || !xm && Bm) || (Um.isConnected ? (dm && Um.close(), Dm && (Bm ? Um.showModal() : Um.show())) : console.warn("dialog is not attached to the dom", Um))
-     }
- 
-     function AP(mm, Hm) {
-       if ("DIALOG" !== mm.nodeName || mm instanceof dA) return;
-       const Um = mm;
- ... (20 more removed lines; see GitHub link above)
+       get uid() {
+         return this._uid || (this._uid = am.f.RandomId()), this._uid
+       }
+       addExternalData(mm, xm) {
+         return this._externalData || (this._externalData = new Ym), this._externalData.add(mm, xm)
+       }
+       getExternalData(mm) {
+         return this._externalData ? this._externalData.get(mm) : null
+       }
+       getOrAddExternalDataWithFactory(mm, xm) {
+         return this._externalData || (this._externalData = new Ym), this._externalData.getOrAddWithFactory(mm, xm)
+       }
+       removeExternalData(mm) {
+         return this._externalData.remove(mm)
+       }
+       _evaluateSubMesh(mm, xm, Qm, am) {
+ ... (3 more added lines; see GitHub link above)
```

#### 519. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10146-L10221` → after: `L31023-L31078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31023-L31078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31023-L31078) · [Before (L10146-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10146-L10221)

```diff
-       },
-       BP = "[replayer]",
-       PP = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function LP(mm) {
-       return mm.type == ZD.IncrementalSnapshot && (mm.data.source == CD.TouchMove || mm.data.source == CD.MouseInteraction && mm.data.type == nD.TouchStart)
-     }
-     class FP {
-       constructor(mm, Hm) {
-         var Um = this;
-         if (Am(this, "wrapper"), Am(this, "iframe"), Am(this, "UNSAFE_replayCanvas", !1), Am(this, "service"), Am(this, "speedService"), Am(this, "config"), Am(this, "usingVirtualDom", !1), Am(this, "virtualDom", new cA), Am(this, "mouse"), Am(this, "mouseTail", null), Am(this, " … [truncated]
- ... (60 more removed lines; see GitHub link above)
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(mm) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== mm && (mm && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = mm)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let mm = 0; mm < this.activeCameras.length; mm++) {
+             const xm = this.activeCameras[mm];
+             xm && xm._activeMeshes && xm._activeMeshes.dispose()
+           }
+ ... (40 more added lines; see GitHub link above)
```

#### 520. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10223-L10240` → after: `L31080-L31139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31080-L31139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31080-L31139) · [Before (L10223-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10223-L10240)

```diff
-             return () => {
-               Hm && Hm();
-               for (const Hm of Um.config.plugins || []) Hm.handler && Hm.handler(mm, dm, {
-                 replayer: Um
-               });
-               Um.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: mm
-                 }
-               });
-               const xm = Um.service.state.context.events.length - 1;
-               if (!Um.config.liveMode && mm === Um.service.state.context.events[xm]) {
-                 const Hm = () => {
-                   xm < Um.service.state.context.events.length - 1 || (Um.backToNormal(), Um.service.send("END"), Um.emitter.emit(uD.Finish))
-                 };
- ... (2 more removed lines; see GitHub link above)
+           })), this
+         }
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Om, this._skipEvaluateActiveMeshesCompletely = mm, am)
+               for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
+             xm && xm()
+           } else Qm && Qm("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let mm = 0; mm < this.meshes.length; mm++) {
+           const xm = this.meshes[mm];
+           xm._internalAbstractMeshDataInfo && (xm._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+ ... (44 more added lines; see GitHub link above)
```

#### 521. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10242` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31141) · [Before (L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10242)

```diff
-               Um.emitter.emit(uD.EventCast, mm)
+               xm._activate(this._renderId, !1) && (xm.isAnInstance ? xm._internalAbstractMeshDataInfo._actAsRegularMesh && (gm = xm) : gm._internalAbstractMeshDataInfo._onlyForInstances = !1, gm._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(xm, gm)), xm._postActi … [truncated]
```

#### 522. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10244-L10291` → after: `L31143-L31221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31143-L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31143-L31221) · [Before (L10244-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10244-L10291)

```diff
-           })), !(null == Hm ? void 0 : Hm.liveMode) && mm.length < 2) throw new Error("Replayer need at least 2 events.");
-         const dm = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
- ... (32 more removed lines; see GitHub link above)
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let mm = 0; mm < this.particleSystems.length; mm++) {
+             const xm = this.particleSystems[mm];
+             if (!xm.isStarted() || !xm.emitter) continue;
+             const Qm = xm.emitter;
+             Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate(), this._renderingManager.dispatchParticles(xm))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(mm) {
+         this._skeletonsEnabled && mm.skeleton && (this._activeSkeletons.pushNoDuplicate(mm.skeleton) && (mm.skeleton.prepare(), this._activeBones.addCount(mm.skeleton.bones.length, !1)), mm.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(mm) && this.frameG … [truncated]
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10299-L10305` → after: `L31224-L31279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31224-L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31224-L31279) · [Before (L10299-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10299-L10305)

```diff
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const mm in this.legacy_missingNodeRetryMap) try {
-                 const Hm = this.legacy_missingNodeRetryMap[mm],
-                   dm = KA(Hm.node, this.mirror, this.virtualDom.mirror);
-                 pA(dm, Hm.node, Um, this.virtualDom.mirror), Hm.node = dm
-               } catch (Hm) {
-                 this.warn(Hm)
+             xm && mm && (xm.renderList.data = mm, xm.renderList.length = mm.length), am.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const xm = this.getBoundingBoxRenderer?.();
+             xm && !mm && (mm = xm.renderList.length > 0 ? xm.renderList.data.slice() : [], mm.length = xm.renderList.length);
+             for (let mm = 0, Qm = this._cameraDrawRenderTargetStage; mm < Qm.length; mm++) {
+               Om = Qm[mm].action(this.activeCamera) || Om
+             }
+             xm && mm && (xm.renderList.data = mm, xm.renderList.length = mm.length)
+           }
+           this._intermediateRendering = !1
+         }
+         Om && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || mm._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let am = 0, gm = this._beforeCameraDrawStage; am < gm.length; am++) {
+           gm[am].action(this.activeCamera)
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 524. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10307-L10311` → after: `L31281-L31308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31281-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31281-L31308) · [Before (L10307-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10307-L10311)

```diff
-             this.constructedStyleMutations.forEach((mm => {
-               this.applyStyleSheetMutation(mm)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((mm => {
-               this.applyAdoptedStyleSheet(mm)
-             })), this.adoptedStyleSheets = []
+             }
+         }
+       }
+       _advancePhysicsEngineStep(mm) {}
+       _animate(mm) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let mm = Math.max(nQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), nQ.MaxDeltaTime)) + this._timeAccumulator;
+           const xm = this._engine.getTimeStep(),
+             Qm = 1e3 / xm / 1e3;
+           let am = 0;
+           const Xm = this._engine.getLockstepMaxSteps();
+           let Om = Math.floor(mm / xm);
+           for (Om = Math.min(Om, Xm); mm > 0 && am < Om;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = xm * Qm, this._animate(xm), this.onAfterAnimationsObservable.notifyObservers(this), this.wxm && this._advancePhysicsEngineStep(xm), this.onAfterStep … [truncated]
+           this._timeAccumulator = mm < 0 ? 0 : mm
+         } else {
+ ... (12 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10313-L10315` → after: `L31310-L31337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31310-L31337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31310-L31337) · [Before (L10313-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10313-L10315)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [mm, Hm] = this.lastMouseDownEvent;
-             mm.dispatchEvent(Hm)
+       }
+       resetDrawCache(mm) {
+         if (this.meshes)
+           for (const xm of this.meshes) xm.resetDrawCache(mm)
+       }
+       _renderWithFrameGraph() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           xm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, mm)
+           for (const Qm of this.cameras)
+             if (Qm.update(), 0 !== Qm.cameraRigMode)
+               for (let mm = 0; mm < Qm._rigCameras.length; mm++) Qm._rigCameras[mm].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(xm)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 526. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10317-L10355` → after: `L31339-L31353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31339-L31353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31339-L31353) · [Before (L10317-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10317-L10355)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(uD.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const xm = new nB([], {
-           speed: this.config.speed
-         });
-         this.service = GB({
-           events: mm.map((mm => Hm && Hm.unpackFn ? Hm.unpackFn(mm) : mm)).sort(((mm, Hm) => mm.timestamp - Hm.timestamp)),
-           timer: xm,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (23 more removed lines; see GitHub link above)
+           am.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Qm = 0, am = this._beforeClearStage; Qm < am.length; Qm++) {
+           am[Qm].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const xm = this.getActiveMeshCandidates(),
+             Qm = xm.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let mm = 0; mm < Qm; mm++) {
+                 const Qm = xm.data[mm];
+                 Qm._internalAbstractMeshDataInfo._wasActiveLastFrame && Qm.computeWorldMatrix()
```

#### 527. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10357-L10367` → after: `L31355-L31370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31355-L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31355-L31370) · [Before (L10357-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10357-L10367)

```diff
-             },
-             skipping: {
-               on: {
-                 BACK_TO_NORMAL: {
-                   target: "normal",
-                   actions: ["restoreSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
+             if (this.particlesEnabled) {
+               const mm = this._activeParticleSystems.length;
+               for (let xm = 0; xm < mm; xm++) this._activeParticleSystems.data[xm].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let am = 0; am < Qm; am++) {
+               const Qm = xm.data[am];
+               Qm._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Qm.isBlocked || (this._totalVertices.addCount(Qm.getTotalVertices(), !1), Qm.isReady() && Qm.isEnabled() && !Qm.Vy.hasAZeroComponent && (Qm.computeWorldMatrix(mm), Qm.actionManager && Qm.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let mm = 0; mm < this.particleSystems.length; mm++) {
+                 const xm = this.particleSystems[mm];
+                 if (!xm.isStarted() || !xm.emitter) continue;
+                 const Qm = xm.emitter;
+                 Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate())
```

#### 528. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10371-L10380` → after: `L31424-L31488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31424-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31424-L31488) · [Before (L10371-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10371-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (mm, Hm) => {
-               "payload" in Hm && mm.timer.setSpeed(Hm.payload.speed)
-             },
-             recordSpeed: SB({
-               normalSpeed: mm => mm.timer.speed
-             }),
-             restoreSpeed: mm => {
-               mm.timer.setSpeed(mm.normalSpeed)
+           this._engine.currentRenderPassId = mm?.renderPassId ?? 0, this.activeCamera = mm, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let xm = 0, Qm = this._beforeClearStage; xm < Qm.length; xm++) {
+             Qm[xm].action()
+           }
+           this._clearFrameBuffer(this.activeCamera);
+           for (let xm = 0, Qm = this._gatherRenderTargetsStage; xm < Qm.length; xm++) {
+             Qm[xm].action(this._renderTargets)
+           }
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let xm = 0; xm < this.activeCameras.length; xm++) this._processSubCameras(this.activeCameras[xm], xm > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+ ... (49 more added lines; see GitHub link above)
```

#### 529. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10408-L10411` → after: `L31493-L31513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31493-L31513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31493-L31513) · [Before (L10408-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10408-L10411)

```diff
-         Bm && setTimeout((() => {
-           var mm;
-           this.firstFullSnapshot || (this.firstFullSnapshot = Bm, this.rebuildFullSnapshot(Bm), null == (mm = this.iframe.contentWindow) || mm.scrollTo(Bm.data.initialOffset))
-         }), 1), this.service.state.context.events.find(LP) && this.mouse.classList.add("touch-device")
+         am = this._engine._virtualScenes.indexOf(this), am > -1 && this._engine._virtualScenes.splice(am, 1), this._engine.wipeCaches(!0), this.Dxm.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
+       }
+       _disposeList(mm, xm) {
+         const Qm = mm.slice(0);
+         xm = xm ?? (mm => mm.dispose());
+         for (const am of Qm) xm(am);
+         mm.length = 0
+       }
+       get Pxm() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let mm = 0; mm < this.meshes.length; mm++) {
+           const xm = this.meshes[mm].geometry;
+           xm && xm.clearCachedData()
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 530. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10413-L10414` → after: `L31515-L31533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31515-L31533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31515-L31533) · [Before (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       getWorldExtends(mm) {
+         const xm = new Km.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Qm = new Km.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         mm = mm || (() => !0);
+         const am = this.meshes.filter(mm);
+         for (const Xm of am) {
+           if (Xm.computeWorldMatrix(!0), !Xm.uxm || 0 === Xm.uxm.length || Xm.infiniteDistance) continue;
+           const mm = Xm.getBoundingInfo(),
+             am = mm.boundingBox.minimumWorld,
+             Om = mm.boundingBox.maximumWorld;
+           Km.n.CheckExtends(am, xm, Qm), Km.n.CheckExtends(Om, xm, Qm)
+         }
+         return xm.x === Number.MAX_VALUE ? {
+           min: Km.n.Zero(),
+           max: Km.n.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10416-L10417` → after: `L31535-L31536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31535-L31536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31535-L31536) · [Before (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10416-L10417)

```diff
-       on(mm, Hm) {
-         return this.emitter.on(mm, Hm), this
+       createPickingRay(mm, xm, Qm, am) {
+         throw (0, Am.j)("Ray")
```

#### 532. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10419-L10420` → after: `L31538-L31539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31538-L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31538-L31539) · [Before (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10419-L10420)

```diff
-       off(mm, Hm) {
-         return this.emitter.off(mm, Hm), this
+       createPickingRayToRef(mm, xm, Qm, am, Xm) {
+         throw (0, Am.j)("Ray")
```

#### 533. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10422-L10430` → after: `L31541-L31542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31541-L31542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31541-L31542) · [Before (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10422-L10430)

```diff
-       setConfig(mm) {
-         Object.keys(mm).forEach((Hm => {
-           mm[Hm], this.config[Hm] = mm[Hm]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof mm.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: mm.speed
-           }
-         }), "undefined" !== typeof mm.mouseTail && (!1 === mm.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       createPickingRayInCameraSpace(mm, xm, Qm) {
+         throw (0, Am.j)("Ray")
```

#### 534. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10432-L10439` → after: `L31544-L31545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31544-L31545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31544-L31545) · [Before (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10432-L10439)

```diff
-       getMetaData() {
-         const mm = this.service.state.context.events[0],
-           Hm = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: mm.timestamp,
-           endTime: Hm.timestamp,
-           totalTime: Hm.timestamp - mm.timestamp
-         }
+       createPickingRayInCameraSpaceToRef(mm, xm, Qm, am) {
+         throw (0, Am.j)("Ray")
```

#### 535. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10441-L10442` → after: `L31547-L31549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31547-L31549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31547-L31549) · [Before (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       wF(mm, xm, Qm, am, Xm, Om) {
+         const nm = (0, Am.j)("Ray", !0);
+         return nm && xQ.c.Warn(nm), new Fm.d
```

#### 536. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10444-L10449` → after: `L31551-L31553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31551-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31551-L31553) · [Before (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: mm,
-           events: Hm
-         } = this.service.state.context;
-         return mm - Hm[0].timestamp
+       pickWithBoundingInfo(mm, xm, Qm, am, Xm) {
+         const Om = (0, Am.j)("Ray", !0);
+         return Om && xQ.c.Warn(Om), new Fm.d
```

#### 537. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10451-L10452` → after: `L31555-L31556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31555-L31556) · [Before (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10451-L10452)

```diff
-       getMirror() {
-         return this.mirror
+       pickWithRay(mm, xm, Qm, am) {
+         throw (0, Am.j)("Ray")
```

#### 538. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10454-L10464` → after: `L31558-L31559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31558-L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31558-L31559) · [Before (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10454-L10464)

```diff
-       play() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var Hm, Um;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: mm
-           }
-         }), null == (Um = null == (Hm = this.iframe.contentDocument) ? void 0 : Hm.getElementsByTagName("html")[0]) || Um.classList.remove("rrweb-paused"), this.emitter.emit(uD.Start)
+       multiPick(mm, xm, Qm, am, Xm) {
+         throw (0, Am.j)("Ray")
```

#### 539. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10466-L10472` → after: `L31561-L31562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31561-L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31561-L31562) · [Before (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10466-L10472)

```diff
-       pause(mm) {
-         var Hm, Um;
-         void 0 === mm && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof mm && (this.play(mm), this.service.send({
-           type: "PAUSE"
-         })), null == (Um = null == (Hm = this.iframe.contentDocument) ? void 0 : Hm.getElementsByTagName("html")[0]) || Um.classList.add("rrweb-paused"), this.emitter.emit(uD.Pause)
+       multiPickWithRay(mm, xm, Qm) {
+         throw (0, Am.j)("Ray")
```

#### 540. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10474-L10476` → after: `L31564-L31565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31564-L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31564-L31565) · [Before (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10474-L10476)

```diff
-       resume() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(mm), this.emitter.emit(uD.Resume)
+       setPointerOverMesh(mm, xm, Qm) {
+         this._inputManager.setPointerOverMesh(mm, xm, Qm)
```

#### 541. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10478-L10479` → after: `L31567-L31568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31567-L31568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31567-L31568) · [Before (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10478-L10479)

```diff
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(uD.Destroy)
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 542. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10481-L10487` → after: `L31570-L31577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31570-L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31570-L31577) · [Before (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10481-L10487)

```diff
-       startLive(mm) {
-         this.service.send({
-           type: "TO_LIVE",
-           payload: {
-             baselineTime: mm
-           }
-         })
+       _rebuildGeometries() {
+         for (const mm of this.geometries) mm._rebuild();
+         for (const mm of this.meshes) mm._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const mm of this._components) mm.rebuild();
+         for (const mm of this.particleSystems) mm.rebuild();
+         if (this.spriteManagers)
+           for (const mm of this.spriteManagers) mm.rebuild()
```

#### 543. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10489-L10496` → after: `L31579-L31581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31579-L31581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31579-L31581) · [Before (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10489-L10496)

```diff
-       addEvent(mm) {
-         const Hm = this.config.unpackFn ? this.config.unpackFn(mm) : mm;
-         LP(Hm) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: Hm
-           }
-         })))
+       _rebuildTextures() {
+         for (const mm of this.textures) mm._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 544. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10498-L10499` → after: `L31583-L31590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31583-L31590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31583-L31590) · [Before (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       _getByTags(mm, xm, Qm) {
+         if (void 0 === xm) return mm;
+         const am = [];
+         for (const Xm in mm) {
+           const Om = mm[Xm];
+           cm.b && cm.b.MatchesQuery(Om, xm) && (!Qm || Qm(Om)) && am.push(Om)
+         }
+         return am
```

#### 545. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10501-L10502` → after: `L31592-L31593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31592-L31593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31592-L31593) · [Before (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       getMeshesByTags(mm, xm) {
+         return this._getByTags(this.meshes, mm, xm)
```

#### 546. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10504-L10505` → after: `L31595-L31596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31595-L31596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31595-L31596) · [Before (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = YU()
+       getCamerasByTags(mm, xm) {
+         return this._getByTags(this.cameras, mm, xm)
```

#### 547. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10507-L10555` → after: `L31598-L31599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31598-L31599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31598-L31599) · [Before (L10507-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10507-L10555)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var Hm;
-           if (!mm.root.isConnected) throw new Error(iU);
-           const Um = mm.root.ownerDocument.createElement("iframe");
-           for (const [xm, Am] of Object.entries(mm.iframeAttributes || {})) "sandbox" !== xm && Um.setAttribute(xm, Am);
-           Um.setAttribute("sandbox", "allow-same-origin"), mm.root.appendChild(Um);
-           const dm = Um.contentDocument;
-           if (!dm || !Um.contentWindow) throw null == (Hm = Um.parentNode) || Hm.removeChild(Um), new Error(iU);
-           return md.add(dm), Um
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (CB(this.iframe.contentWindow, this.iframe.contentDocument), RD(this.iframe.contentWindow))
-       }
-       rebuildFullSnapshot(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (33 more removed lines; see GitHub link above)
+       getLightsByTags(mm, xm) {
+         return this._getByTags(this.lights, mm, xm)
```

#### 548. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10557-L10575` → after: `L31601-L31602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31601-L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31601-L31602) · [Before (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10557-L10575)

```diff
-       insertStyleRules(mm, Hm) {
-         var Um;
-         const dm = (xm = this.config.blockClass, [`.${xm} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var xm;
-         if (this.config.pauseAnimation && dm.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), dm.length)
-           if (this.usingVirtualDom) {
-             const Um = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(Um, SA(Um, this.virtualDom.unserializedId)), mm.insertBefore(Um, Hm), Um.rules.push({
-               source: CD.StyleSheetRule,
-               adds: dm.map(((mm, Hm) => ({
-                 rule: mm,
-                 index: Hm
-               })))
-             })
-           } else {
-             const xm = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       getMaterialByTags(mm, xm) {
+         return this._getByTags(this.materials, mm, xm).concat(this._getByTags(this.multiMaterials, mm, xm))
```

#### 549. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10577-L10619` → after: `L31604-L31605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31604-L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31604-L31605) · [Before (L10577-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10577-L10619)

```diff
-       attachDocumentToIframe(mm, Hm) {
-         const Um = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           dm = [],
-           xm = new Set,
-           Am = (mm, Am) => {
-             "DIALOG" === mm.nodeName && xm.add(mm), this.collectIframeAndAttachDocument(dm, mm);
-             const Dm = Um.getMeta(mm);
-             if ((null == Dm ? void 0 : Dm.type) === TD.Element && "HTML" === (null == Dm ? void 0 : Dm.tagName.toUpperCase())) {
-               const {
-                 documentElement: mm,
-                 head: Um
-               } = Hm.contentDocument;
-               this.insertStyleRules(mm, Um)
-             }
-             if (!this.usingVirtualDom)
-               for (const Hm of this.config.plugins || []) Hm.onBuild && Hm.onBuild(mm, {
- ... (27 more removed lines; see GitHub link above)
+       getTransformNodesByTags(mm, xm) {
+         return this._getByTags(this.transformNodes, mm, xm)
```

#### 550. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10621-L10653` → after: `L31607-L31611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31607-L31611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31607-L31611) · [Before (L10621-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10621-L10653)

```diff
-       waitForStylesheetLoad() {
-         var mm;
-         const Hm = null == (mm = this.iframe.contentDocument) ? void 0 : mm.head;
-         if (Hm) {
-           const mm = new Set;
-           let Um, dm = this.service.state;
-           const xm = () => {
-             dm = this.service.state
-           };
-           this.emitter.on(uD.Start, xm), this.emitter.on(uD.Pause, xm);
-           const Am = () => {
-             this.emitter.off(uD.Start, xm), this.emitter.off(uD.Pause, xm)
-           };
-           Hm.querySelectorAll('link[rel="stylesheet"]').forEach((Hm => {
-             Hm.sheet || (mm.add(Hm), Hm.addEventListener("load", (() => {
-               mm.delete(Hm), 0 === mm.size && -1 !== Um && (dm.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(uD.LoadStylesheetEnd), Um && clearTimeout(Um), Am())
- ... (17 more removed lines; see GitHub link above)
+       setRenderingOrder(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(mm, xm, Qm, am)
```

#### 551. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10655-L10661` → after: `L31613-L31616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31613-L31616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31613-L31616) · [Before (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10655-L10661)

```diff
-       preloadImages(mm, Hm) {
-         if ("drawImage" === mm.property && "string" === typeof mm.args[0] && !this.imageMap.has(Hm)) {
-           const mm = document.createElement("canvas"),
-             Hm = mm.getContext("2d"),
-             Um = null == Hm ? void 0 : Hm.createImageData(mm.width, mm.height);
-           null == Hm || Hm.putImageData(Um, 0, 0)
-         }
+       setRenderingAutoClearDepthStencil(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(mm, xm, Qm, am)
```

#### 552. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10663-L10687` → after: `L31618-L31619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31618-L31619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31618-L31619) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(mm, Hm) {
-         if (!this.canvasEventMap.has(Hm)) {
-           const Um = {
-             isUnchanged: !0
-           };
-           if ("commands" in mm) {
-             const dm = await Promise.all(mm.commands.map((async mm => {
-               const Hm = await Promise.all(mm.args.map(iB(this.imageMap, null, Um)));
-               return {
-                 ...mm,
-                 args: Hm
-               }
-             })));
-             !1 === Um.isUnchanged && this.canvasEventMap.set(Hm, {
-               ...mm,
-               commands: dm
- ... (9 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(mm) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(mm)
```

#### 553. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10689-L10833` → after: `L31621-L31656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31621-L31656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31621-L31656) · [Before (L10689-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10689-L10833)

```diff
-       applyIncremental(mm, Hm) {
-         var Um, dm, xm;
-         const {
-           data: Am
-         } = mm;
-         switch (Am.source) {
-           case CD.Mutation:
-             try {
-               this.applyMutation(Am, Hm)
-             } catch (Dm) {
-               this.warn(`Exception in mutation ${Dm.message||Dm}`, Am)
-             }
-             break;
-           case CD.Drag:
-           case CD.TouchMove:
-           case CD.MouseMove:
- ... (129 more removed lines; see GitHub link above)
+       _forceBlockMaterialDirtyMechanism(mm) {
+         this._blockMaterialDirtyMechanism = mm
+       }
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
+       }
+       set blockMaterialDirtyMechanism(mm) {
+         this._blockMaterialDirtyMechanism !== mm && (this._blockMaterialDirtyMechanism = mm, mm || this.markAllMaterialsAsDirty(127))
+       }
+       markAllMaterialsAsDirty(mm, xm) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const Qm of this.materials) xm && !xm(Qm) || Qm.markAsDirty(mm)
+       }
+       _loadFile(mm, xm, Qm, am, Xm, Om, nm) {
+         const gm = (0, Lm.m)(mm, xm, Qm, am ? this.offlineProvider : void 0, Xm, Om, nm);
+         return this._activeRequests.push(gm), gm.onCompleteObservable.add((mm => {
+ ... (20 more added lines; see GitHub link above)
```

#### 554. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10835-L10849` → after: `L31658-L31661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31658-L31661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31658-L31661) · [Before (L10835-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10835-L10849)

```diff
-               const mm = new FontFace(Am.family, Am.buffer ? new Uint8Array(JSON.parse(Am.fontSource)) : Am.fontSource, Am.descriptors);
-               null == (xm = this.iframe.contentDocument) || xm.fonts.add(mm)
-             } catch (Dm) {
-               this.warn(Dm)
-             }
-             break;
-           case CD.Selection:
-             if (Hm) {
-               this.lastSelectionData = Am;
-               break
-             }
-             this.applySelection(Am);
-             break;
-           case CD.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(Am) : this.applyAdoptedStyleSheet(Am)
+               await Om
+             } catch {}
+             this._delayedFileRequests?.delete(am)
+           })(), this._delayedFileRequests.set(am, Xm)
```

#### 555. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L10852-L11020` → after: `L31665-L31669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31665-L31669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31665-L31669) · [Before (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L10852-L11020)

```diff
-       applyMutation(mm, Hm) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && Hm && (this.usingVirtualDom = !0, TA(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const Pm in this.legacy_missingNodeRetryMap) try {
-             const mm = this.legacy_missingNodeRetryMap[Pm],
-               Hm = uA(mm.node, this.virtualDom, this.mirror);
-             Hm && (mm.node = Hm)
-           } catch (Bm) {
-             this.warn(Bm)
-           }
-         const Um = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         mm.removes = mm.removes.filter((Hm => !!Um.getNode(Hm.id) || (this.warnNodeNotFound(mm, Hm.id), !1))), mm.removes.forEach((Hm => {
-           var dm;
-           const xm = Um.getNode(Hm.id);
-           if (!xm) return;
-           let Am = Um.getNode(Hm.parentId);
-           if (!Am) return this.warnNodeNotFound(mm, Hm.parentId);
- ... (153 more removed lines; see GitHub link above)
+       _requestFile(mm, xm, Qm, am, Xm, Om, nm) {
+         const gm = (0, Lm.x)(mm, xm, Qm, am ? this.offlineProvider : void 0, Xm, Om, nm);
+         return this._activeRequests.push(gm), gm.onCompleteObservable.add((mm => {
+           this._activeRequests.splice(this._activeRequests.indexOf(mm), 1)
+         })), gm
```

#### 556. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11022-L11043` → after: `L31671-L31678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31671-L31678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31671-L31678) · [Before (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11022-L11043)

```diff
-       applyScroll(mm, Hm) {
-         var Um, dm;
-         const xm = this.mirror.getNode(mm.id);
-         if (!xm) return this.debugNodeNotFound(mm, mm.id);
-         const Am = this.mirror.getMeta(xm);
-         if (xm === this.iframe.contentDocument) null == (Um = this.iframe.contentWindow) || Um.scrollTo({
-           top: mm.y,
-           left: mm.x,
-           behavior: Hm ? "auto" : "smooth"
-         });
-         else if ((null == Am ? void 0 : Am.type) === TD.Document) null == (dm = xm.defaultView) || dm.scrollTo({
-           top: mm.y,
-           left: mm.x,
-           behavior: Hm ? "auto" : "smooth"
-         });
-         else try {
- ... (6 more removed lines; see GitHub link above)
+       async _requestFileAsync(mm, xm, Qm, am, Xm) {
+         return await new Promise(((Om, nm) => {
+           this._requestFile(mm, (mm => {
+             Om(mm)
+           }), xm, Qm, am, (mm => {
+             nm(mm)
+           }), Xm)
+         }))
```

#### 557. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11045-L11050` → after: `L31680-L31684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31680-L31684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31680-L31684) · [Before (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11045-L11050)

```diff
-       applyInput(mm) {
-         const Hm = this.mirror.getNode(mm.id);
-         if (!Hm) return this.debugNodeNotFound(mm, mm.id);
-         try {
-           Hm.checked = mm.isChecked, Hm.value = mm.text
-         } catch (Um) {}
+       _readFile(mm, xm, Qm, am, Xm) {
+         const Om = (0, Lm.t)(mm, xm, Qm, am, Xm);
+         return this._activeRequests.push(Om), Om.onCompleteObservable.add((mm => {
+           this._activeRequests.splice(this._activeRequests.indexOf(mm), 1)
+         })), Om
```

#### 558. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11052-L11076` → after: `L31686-L31691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31686-L31691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31686-L31691) · [Before (L11052-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11052-L11076)

```diff
-       applySelection(mm) {
-         try {
-           const Hm = new Set,
-             Um = mm.ub.map((mm => {
-               let {
-                 start: Um,
-                 startOffset: dm,
-                 end: xm,
-                 endOffset: Am
-               } = mm;
-               const Dm = this.mirror.getNode(Um),
-                 Bm = this.mirror.getNode(xm);
-               if (!Dm || !Bm) return;
-               const Pm = new Range;
-               Pm.setStart(Dm, dm), Pm.setEnd(Bm, Am);
-               const Lm = Dm.ownerDocument,
- ... (9 more removed lines; see GitHub link above)
+       async _readFileAsync(mm, xm, Qm) {
+         return await new Promise(((am, Xm) => {
+           this._readFile(mm, (mm => {
+             am(mm)
+           }), xm, Qm, (mm => {
+             Xm(mm)
```

#### 559. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11078` → after: `L31693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31693) · [Before (L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11078)

```diff
-         } catch (Hm) {}
+         }))
```

#### 560. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11080-L11122` → after: `L31695-L31696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31695-L31696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31695-L31696) · [Before (L11080-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11080-L11122)

```diff
-       applyStyleSheetMutation(mm) {
-         var Hm;
-         let Um = null;
-         mm.styleId ? Um = this.styleMirror.getStyle(mm.styleId) : mm.id && (Um = (null == (Hm = this.mirror.getNode(mm.id)) ? void 0 : Hm.sheet) || null), Um && (mm.source === CD.StyleSheetRule ? this.applyStyleSheetRule(mm, Um) : mm.source === CD.StyleDeclaration && this.applySt … [truncated]
-       }
-       applyStyleSheetRule(mm, Hm) {
-         var Um, dm, xm, Am;
-         if (null == (Um = mm.adds) || Um.forEach((mm => {
-             let {
-               rule: Um,
-               index: dm
-             } = mm;
-             try {
-               if (Array.isArray(dm)) {
-                 const {
-                   positions: mm,
- ... (27 more removed lines; see GitHub link above)
+       getPerfCollector() {
+         throw (0, Am.j)("performanceViewerSceneExtension")
```

#### 561. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11124-L11132` → after: `L31698-L31699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31698-L31699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31698-L31699) · [Before (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11124-L11132)

```diff
-       applyStyleDeclaration(mm, Hm) {
-         if (mm.set) {
-           const Um = KD(Hm.rules, mm.index);
-           (null == Um ? void 0 : Um.style) && Um.style.setProperty(mm.set.property, mm.set.value, mm.set.priority)
-         }
-         if (mm.remove) {
-           const Um = KD(Hm.rules, mm.index);
-           (null == Um ? void 0 : Um.style) && Um.style.removeProperty(mm.remove.property)
-         }
+       setActiveCameraByID(mm) {
+         return this.setActiveCameraById(mm)
```

#### 562. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11134-L11154` → after: `L31701-L31702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31701-L31702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31701-L31702) · [Before (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11134-L11154)

```diff
-       applyAdoptedStyleSheet(mm) {
-         var Hm;
-         const Um = this.mirror.getNode(mm.id);
-         if (!Um) return;
-         null == (Hm = mm.styles) || Hm.forEach((mm => {
-           var Hm;
-           let dm = null,
-             xm = null;
-           if (MD(Um) ? xm = (null == (Hm = Um.ownerDocument) ? void 0 : Hm.defaultView) || null : "#document" === Um.nodeName && (xm = Um.defaultView), xm) try {
-             dm = new xm.CSSStyleSheet, this.styleMirror.add(dm, mm.styleId), this.applyStyleSheetRule({
-               source: CD.StyleSheetRule,
-               adds: mm.rules
-             }, dm)
-           } catch (Am) {}
-         }));
-         let dm = 0;
- ... (5 more removed lines; see GitHub link above)
+       getMaterialByID(mm) {
+         return this.getMaterialById(mm)
```

#### 563. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11156-L11201` → after: `L31704-L31705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31704-L31705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31704-L31705) · [Before (L11156-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11156-L11201)

```diff
-       legacy_resolveMissingNode(mm, Hm, Um, dm) {
-         const {
-           previousId: xm,
-           nextId: Am
-         } = dm, Dm = xm && mm[xm], Bm = Am && mm[Am];
-         if (Dm) {
-           const {
-             node: dm,
-             mutation: xm
-           } = Dm;
-           Hm.insertBefore(dm, Um), delete mm[xm.node.id], delete this.legacy_missingNodeRetryMap[xm.node.id], (xm.previousId || xm.nextId) && this.legacy_resolveMissingNode(mm, Hm, dm, xm)
-         }
-         if (Bm) {
-           const {
-             node: dm,
-             mutation: xm
- ... (30 more removed lines; see GitHub link above)
+       getLastMaterialByID(mm) {
+         return this.getLastMaterialById(mm)
```

#### 564. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11203-L11209` → after: `L31707-L31708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31707-L31708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31707-L31708) · [Before (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11203-L11209)

```diff
-       hoverElements(mm) {
-         var Hm;
-         null == (Hm = this.lastHoveredRootNode || this.iframe.contentDocument) || Hm.querySelectorAll(".\\:hover").forEach((mm => {
-           mm.classList.remove(":hover")
-         })), this.lastHoveredRootNode = mm.getRootNode();
-         let Um = mm;
-         for (; Um;) Um.classList && Um.classList.add(":hover"), Um = Um.parentElement
+       getTextureByUniqueID(mm) {
+         return this.getTextureByUniqueId(mm)
```

#### 565. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11211-L11212` → after: `L31710-L31711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31710-L31711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31710-L31711) · [Before (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11211-L11212)

```diff
-       isUserInteraction(mm) {
-         return mm.type === ZD.IncrementalSnapshot && (mm.data.source > CD.Mutation && mm.data.source <= CD.Input)
+       getCameraByID(mm) {
+         return this.getCameraById(mm)
```

#### 566. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11214-L11219` → after: `L31713-L31714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31713-L31714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31713-L31714) · [Before (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(uD.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       getCameraByUniqueID(mm) {
+         return this.getCameraByUniqueId(mm)
```

#### 567. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11221-L11222` → after: `L31716-L31717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31716-L31717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31716-L31717) · [Before (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11221-L11222)

```diff
-       warnNodeNotFound(mm, Hm) {
-         this.warn(`Node with id '${Hm}' not found. `, mm)
+       getBoneByID(mm) {
+         return this.getBoneById(mm)
```

#### 568. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11224-L11225` → after: `L31719-L31720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31719-L31720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31719-L31720) · [Before (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(mm, Hm) {
-         this.warn("Has error on canvas update", Hm, "canvas mutation:", mm)
+       getLightByID(mm) {
+         return this.getLightById(mm)
```

#### 569. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11227-L11228` → after: `L31722-L31723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31722-L31723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31722-L31723) · [Before (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11227-L11228)

```diff
-       debugNodeNotFound(mm, Hm) {
-         this.debug(`Node with id '${Hm}' not found. `, mm)
+       getLightByUniqueID(mm) {
+         return this.getLightByUniqueId(mm)
```

#### 570. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11230-L11234` → after: `L31725-L31726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31725-L31726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31725-L31726) · [Before (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           this.config.logger.warn(BP, ...Hm)
-         }
+       getParticleSystemByID(mm) {
+         return this.getParticleSystemById(mm)
```

#### 571. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11236-L11239` → after: `L31728-L31786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31728-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31728-L31786) · [Before (L11236-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11236-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           this.config.logger.log(BP, ...Hm)
+       getGeometryByID(mm) {
+         return this.getGeometryById(mm)
+       }
+       getMeshByID(mm) {
+         return this.getMeshById(mm)
+       }
+       getMeshByUniqueID(mm) {
+         return this.getMeshByUniqueId(mm)
+       }
+       getLastMeshByID(mm) {
+         return this.getLastMeshById(mm)
+       }
+       getMeshesByID(mm) {
+         return this.getMeshesById(mm)
+       }
+       getTransformNodeByID(mm) {
+ ... (43 more added lines; see GitHub link above)
```

#### 572. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11243-L11249` → after: `L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L31852) · [Before (L11243-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: hP
-     } = ZB, {
-       freezePage: bP
-     } = ZB, {
-       takeFullSnapshot: aP
-     } = ZB
+     "function" === typeof SuppressedError && SuppressedError
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/341.js#L4)

```diff
-   44667: (mm, Hm, Um) => {
+   44276: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/341.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/341.js#L6)

```diff
-       PRESET_SOURCES: () => dm
+       default: () => EQ
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L9-L15` → after: `L1150-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1150-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/341.js#L1150-L1161) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/341.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L17-L26` → after: `L1163-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1163-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/341.js#L1163-L1167) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/341.js#L17-L26)

```diff
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       wx = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28-L37` → after: `L1169-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1169-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/341.js#L1169-L2614) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/341.js#L28-L37)

```diff
-       ultra: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       Ix = "(min-width: 0px)",
+       Ex = "(not (min-width: 0px))",
+       Bx = /@media\b[^{;]*/gi,
+       px = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       lx = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       Mx = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function ix(mm) {
+       const xm = mm.attributes,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.rel,
+         am = null === xm || void 0 === xm ? void 0 : xm.href;
+       return "link" === mm.tagName && "string" === typeof Qm && Qm.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof am ? am : null
+     }
+ 
+     function Wx(mm) {
+       const xm = new Map;
+ ... (1430 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/342.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/342.js#L1)

```diff
- /*! For license information please see sc9uua.342.82b931bb.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.342.c4914fc2.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/342.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/342.js#L5-L24)

```diff
-   44678: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       FirebaseError: () => dm.d,
-       SDK_VERSION: () => dm.e,
-       _DEFAULT_ENTRY_NAME: () => dm.f,
-       _addComponent: () => dm.g,
-       _addOrOverwriteComponent: () => dm.j,
-       _apps: () => dm.n,
-       _clearComponents: () => dm.r,
-       _components: () => dm.s,
-       _getProvider: () => dm.u,
-       _registerComponent: () => dm.v,
-       _removeServiceInstance: () => dm.x,
-       deleteApp: () => dm.B,
-       getApp: () => dm.G,
-       getApps: () => dm.C,
- ... (4 more removed lines; see GitHub link above)
+   44278: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => dn,
+       e: () => sn,
+       g: () => Gn,
+       h: () => KY
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L12-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/342.js#L12-L11249) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/342.js#L26-L27)

```diff
-     var dm = Um(44680);
-     (0, dm.N)("firebase", "9.23.0", "app")
+     var am, Xm = Object.defineProperty,
+       Om = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Xm(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
+       nm = Object.defineProperty,
+       gm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? nm(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
+       Ym = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Ym || {});
+     const cm = {
+ ... (11222 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/343.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/343.js#L5-L30)

```diff
-   44697: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       A: () => Xm,
-       E: () => Cm,
-       H: () => hm,
-       K: () => Fm,
-       M: () => bm,
-       P: () => rm,
-       Q: () => km,
-       R: () => lm,
-       V: () => cm,
-       Z: () => Nm,
-       ab: () => sm,
-       bb: () => Rm,
-       d: () => am,
-       db: () => Im,
- ... (10 more removed lines; see GitHub link above)
+   44308: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       PRESET_SOURCES: () => am
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L651-L1231` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/343.js#L9-L37) · [Before (L651-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/343.js#L651-L1231)

```diff
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       FH = new Am.h("app", "Firebase", LH);
-     class hH {
-       constructor(mm, Hm, Um) {
-         this._isDeleted = !1, this._options = Object.assign({}, mm), this._config = Object.assign({}, Hm), this._name = Hm.name, this._automaticDataCollectionEnabled = Hm.automaticDataCollectionEnabled, this._container = Um, this.container.kUm(new dm.g("app", (() => this), "PUBLI … [truncated]
- ... (565 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see sc9uua.344.155c276f.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.344.00f18d86.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/344.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/344.js#L5)

```diff
-   44710: (mm, Hm, Um) => {
+   44322: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/344.js#L7-L24) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/344.js#L7-L18)

```diff
-       getAnalytics: () => OH,
-       getGoogleAnalyticsClientId: () => YH,
-       initializeAnalytics: () => fH,
-       isSupported: () => GH,
-       logEvent: () => dU,
-       setAnalyticsCollectionEnabled: () => HU,
-       setConsent: () => xU,
-       setCurrentScreen: () => wH,
-       setDefaultEventParameters: () => UU,
-       setUserId: () => iH,
-       setUserProperties: () => mU,
-       settings: () => VH
+       FirebaseError: () => am.b,
+       SDK_VERSION: () => am.c,
+       _DEFAULT_ENTRY_NAME: () => am.f,
+       _addComponent: () => am.i,
+       _addOrOverwriteComponent: () => am.j,
+       _apps: () => am.k,
+       _clearComponents: () => am.m,
+       _components: () => am.q,
+       _getProvider: () => am.u,
+       _registerComponent: () => am.y,
+       _removeServiceInstance: () => am.z,
+       deleteApp: () => am.C,
+       getApp: () => am.F,
+       getApps: () => am.E,
+       initializeApp: () => am.I,
+       onLog: () => am.M,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/344.js#L26-L27) · [Before (L20-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/344.js#L20-L1039)

```diff
-     var dm = Um(44680),
-       xm = Um(44706),
-       Am = Um(44697),
-       Dm = Um(44689);
-     let Bm, Pm;
-     const Lm = new WeakMap,
-       Fm = new WeakMap,
-       hm = new WeakMap,
-       bm = new WeakMap,
-       am = new WeakMap;
-     let km = {
-       get(mm, Hm, Um) {
-         if (mm instanceof IDBTransaction) {
-           if ("done" === Hm) return Fm.get(mm);
-           if ("objectStoreNames" === Hm) return mm.objectStoreNames || hm.get(mm);
-           if ("store" === Hm) return Um.objectStoreNames[1] ? void 0 : Um.objectStore(Um.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var am = Qm(44329);
+     (0, am.O)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L1)

```diff
- /*! For license information please see sc9uua.345.bdd083d0.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.345.4821c853.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L3059` → after: `L5-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L5-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L5-L93) · [Before (L5-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L5-L3059)

```diff
-     44715: (mm, Hm, Um) => {
-         Um.r(Hm), Um.d(Hm, {
-           ActionCodeOperation: () => bm,
-           ActionCodeURL: () => YH,
-           AuthCredential: () => eH,
-           AuthErrorCodes: () => Im,
-           EmailAuthCredential: () => WH,
-           EmailAuthProvider: () => mU,
-           FacebookAuthProvider: () => xU,
-           FactorId: () => Pm,
-           GithubAuthProvider: () => DU,
-           GoogleAuthProvider: () => AU,
-           OAuthCredential: () => fH,
-           OAuthProvider: () => dU,
-           OperationType: () => hm,
-           PhoneAuthCredential: () => wH,
- ... (3039 more removed lines; see GitHub link above)
+   44343: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => em,
+       C: () => pm,
+       G: () => bm,
+       I: () => Dm,
+       L: () => Sm,
+       N: () => Pm,
+       P: () => tm,
+       S: () => Vm,
+       U: () => um,
+       W: () => sm,
+       Z: () => dm,
+       ab: () => Jm,
+       b: () => Fm,
+       d: () => km,
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3147-L3173` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L96-L116) · [Before (L3147-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3147-L3173)

```diff
-           }
-           async _set(mm, Hm) {
-             return this._withPendingWrite((async () => (await this._withRetries((Um => Jd(Um, mm, Hm))), this.localCache[mm] = Hm, this.notifyServiceWorker(mm))))
-           }
-           async _get(mm) {
-             const Hm = await this._withRetries((Hm => async function(mm, Hm) {
-               const Um = od(mm, !1).get(Hm),
-                 dm = await new nd(Um).toPromise();
-               return void 0 === dm ? null : dm.value
-             }(Hm, mm)));
-             return this.localCache[mm] = Hm, Hm
-           }
-           async _remove(mm) {
-             return this._withPendingWrite((async () => (await this._withRetries((Hm => ud(Hm, mm))), delete this.localCache[mm], this.notifyServiceWorker(mm))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             return xm.join("")
+           }(this.decodeStringToByteArray(mm, xm))
+         },
+         decodeStringToByteArray(mm, xm) {
+           this.init_();
+           const Qm = xm ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             am = [];
+           for (let Xm = 0; Xm < mm.length;) {
+             const xm = Qm[mm.charAt(Xm++)],
+               nm = Xm < mm.length ? Qm[mm.charAt(Xm)] : 0;
+             ++Xm;
+             const gm = Xm < mm.length ? Qm[mm.charAt(Xm)] : 64;
+             ++Xm;
+             const Ym = Xm < mm.length ? Qm[mm.charAt(Xm)] : 64;
+             if (++Xm, null == xm || null == nm || null == gm || null == Ym) throw new Om;
+             const cm = xm << 2 | nm >> 4;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3175-L3335` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L118) · [Before (L3175-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3175-L3335)

```diff
-               of mm) Um.add(dm), JSON.stringify(this.localCache[dm]) !== JSON.stringify(xm) && (this.notifyListeners(dm, xm), Hm.push(dm));
-             for (const dm of Object.keys(this.localCache)) this.localCache[dm] && !Um.has(dm) && (this.notifyListeners(dm, null), Hm.push(dm));
-             return Hm
-           }
-           notifyListeners(mm, Hm) {
-             this.localCache[mm] = Hm;
-             const Um = this.listeners[mm];
-             if (Um)
-               for (const dm of Array.from(Um)) dm(Hm)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
-           }
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
-           }
- ... (145 more removed lines; see GitHub link above)
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3337` → after: `L120-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L120-L160) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3337)

```diff
-           render() {
+           return am
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let mm = 0; mm < this.ENCODED_VALS.length; mm++) this.byteToCharMap_[mm] = this.ENCODED_VALS.charAt(mm), this.charToByteMap_[this.byteToCharMap_[mm]] = mm, this.byteToCharMapWebSafe_[mm] = this.ENCODED_VALS_WEBSAFE.charAt(mm), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class Om extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const nm = function(mm) {
+         return function(mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3339` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L162) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3339)

```diff
-               this.assertNotDestroyed()
+               mm = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
```

#### 7. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3341` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L164) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3341)

```diff
-               return Promise.reject(mm)
+               return
```

#### 8. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3343-L3352` → after: `L166-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L166-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L166-L267) · [Before (L3343-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3343-L3352)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((mm => {
-               throw this.renderPromise = null, mm
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((mm => {
-               this.container.removeChild(mm)
+             const xm = mm && gm(mm[1]);
+             return xm && JSON.parse(xm)
+           })()
+         } catch (mm) {
+           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${mm}`)
+         }
+       },
+       Km = mm => {
+         var xm, Qm;
+         return null === (Qm = null === (xm = cm()) || void 0 === xm ? void 0 : xm.emulatorHosts) || void 0 === Qm ? void 0 : Qm[mm]
+       },
+       ym = () => {
+         var mm;
+         return null === (mm = cm()) || void 0 === mm ? void 0 : mm.config
+       },
+       em = mm => {
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3354-L3427` → after: `L269-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L269-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L269-L369) · [Before (L3354-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3354-L3427)

```diff
-           }
-           validateStartingState() {
-             cm(!this.parameters.sitekey, this.auth, "argument-error"), cm(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cm("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(mm) {
-             return Hm => {
-               if (this.tokenChangeListeners.forEach((mm => mm(Hm))), "function" === typeof mm) mm(Hm);
-               else if ("string" === typeof mm) {
-                 const Um = Xd()[mm];
-                 "function" === typeof Um && Um(Hm)
-               }
-             }
-           }
-           assertNotDestroyed() {
-             cm(!this.destroyed, this.auth, "internal-error")
-           }
- ... (58 more removed lines; see GitHub link above)
+           }(am, xm) : "Error",
+           Om = `${this.serviceName}: ${Xm} (${Qm}).`;
+         return new Zm(Qm, Om, xm)
+       }
+     }
+     const om = /\{\$([^}]+)}/g;
+ 
+     function Sm(mm) {
+       for (const xm in mm)
+         if (Object.prototype.hasOwnProperty.call(mm, xm)) return !1;
+       return !0
+     }
+ 
+     function Tm(mm, xm) {
+       if (mm === xm) return !0;
+       const Qm = Object.keys(mm),
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3429-L3536` → after: `L371-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L371-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L371-L483) · [Before (L3429-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3429-L3536)

```diff
-             let Am;
-             if (cm("string" === typeof xm, mm, "argument-error"), cm(Um.type === Od, mm, "argument-error"), Am = "string" === typeof Hm ? {
-                 phoneNumber: Hm
-               } : Hm, "session" in Am) {
-               const Hm = Am.session;
-               if ("phoneNumber" in Am) {
-                 cm("enroll" === Hm.type, mm, "internal-error");
-                 const Um = await
-                 function(mm, Hm) {
-                   return em(mm, "POST", "/v2/accounts/mfaEnrollment:start", Tm(mm, Hm))
-                 }(mm, {
-                   idToken: Hm.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: Am.phoneNumber,
-                     recaptchaToken: xm
-                   }
- ... (92 more removed lines; see GitHub link above)
+             this.finalError ? am.error(this.finalError) : am.complete()
+           } catch (mm) {}
+         })), this.observers.push(am), Xm
+       }
+       unsubscribeOne(mm) {
+         void 0 !== this.observers && void 0 !== this.observers[mm] && (delete this.observers[mm], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(mm) {
+         if (!this.finalized)
+           for (let xm = 0; xm < this.observers.length; xm++) this.sendOne(xm, mm)
+       }
+       sendOne(mm, xm) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[mm]) try {
+             xm(this.observers[mm])
+           } catch (Qm) {
+ ... (97 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3538-L3595` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L485-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L485-L502) · [Before (L3538-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3538-L3595)

```diff
-             return mm && (Hm.idToken = mm), Hm
-           }
-         }
- 
-         function Bx(mm) {
-           return MU(mm.auth, new Dx(mm), mm.bypassAuthState)
-         }
- 
-         function Px(mm) {
-           const {
-             auth: Hm,
-             user: Um
-           } = mm;
-           return cm(Um, Hm, "internal-error"), pU(Um, new Dx(mm), mm.bypassAuthState)
-         }
-         async function Lx(mm) {
- ... (42 more removed lines; see GitHub link above)
+           mm.addEventListener("complete", Xm), mm.addEventListener("error", Om), mm.addEventListener("abort", Om)
+         }));
+         cm.set(mm, xm)
+       }(mm), xm = mm, (nm || (nm = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((mm => xm instanceof mm)) ? new Proxy(mm, Fm) : mm);
+       var xm
+     }
+ 
+     function Dm(mm) {
+       if (mm instanceof IDBRequest) return function(mm) {
+         const xm = new Promise(((xm, Qm) => {
+           const am = () => {
+               mm.removeEventListener("success", Xm), mm.removeEventListener("error", Om)
+             },
+             Xm = () => {
+               xm(Dm(mm.result)), am()
+             },
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3597-L3600` → after: `L504-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L504-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L504-L860) · [Before (L3597-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3597-L3600)

```diff
-             try {
-               this.resolve(await this.getIdpTask(Dm)(Bm))
-             } catch (Pm) {
-               this.reject(Pm)
+           mm.addEventListener("success", Xm), mm.addEventListener("error", Om)
+         }));
+         return xm.then((xm => {
+           xm instanceof IDBCursor && Ym.set(xm, mm)
+         })).catch((() => {})), em.set(xm, mm), xm
+       }(mm);
+       if (ym.has(mm)) return ym.get(mm);
+       const xm = Vm(mm);
+       return xm !== mm && (ym.set(mm, xm), em.set(xm, mm)), xm
+     }
+     const um = mm => em.get(mm);
+     const Pm = ["get", "getKey", "getAll", "getAllKeys", "count"],
+       tm = ["put", "add", "delete", "clear"],
+       Jm = new Map;
+ 
+     function Am(mm, xm) {
+ ... (341 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3602-L3618` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L862-L864) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3602-L3618)

```diff
-           }
-           onError(mm) {
-             this.reject(mm)
-           }
-           getIdpTask(mm) {
-             switch (mm) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return Bx;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return Lx;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return Px;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             return {
+               heartbeatsToSend: Qm,
+               unsentEntries: am
```

#### 14. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3620-L3707` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L866-L897) · [Before (L3620-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3620-L3707)

```diff
-           }
-           resolve(mm) {
-             tm(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(mm), this.unregisterAndCleanUp()
-           }
-           reject(mm) {
-             tm(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(mm), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const hx = new nm(2e3, 1e4);
-         async function bx(mm, Hm, Um) {
-           const dm = nH(mm);
-           Qm(mm, Hm, HU);
-           const xm = Ax(dm, Um);
- ... (72 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           am = (0, Om.k)(JSON.stringify({
+             version: 2,
+             heartbeats: xm
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = mm, Qm.length > 0 ? (this._heartbeatsCache.heartbeats = Qm, await this.Txm.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Txm.overwrite(this._heartbeatsCache)), am
+       }
+     }
+ 
+     function Sx() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class Tx {
+       constructor(mm) {
+         this.app = mm, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3711` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L900-L901) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3711)

```diff
-             return this.bypassAuthState || Ix.set(this.auth._key(), (() => Promise.resolve(null))), mm()
+           }(this.app) || {
+             heartbeats: []
```

#### 16. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3775-L3831` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L904-L905) · [Before (L3775-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3775-L3831)

```diff
-         async function Xx(mm, Hm) {
-           let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const dm = nH(mm),
-             xm = Ax(dm, Hm),
-             Am = new Nx(dm, xm, Um),
-             Dm = await Am.execute();
-           return Dm && !Um && (delete Dm.user._redirectEventId, await dm._persistUserIfCurrent(Dm.user), await dm._setRedirectUser(null, Hm)), Dm
-         }
-         async function tx(mm) {
-           const Hm = cd(`${mm.uid}:::`);
-           return mm._redirectEventId = Hm, await mm.auth._setRedirectUser(mm), await mm.auth._persistUserIfCurrent(mm), Hm
-         }
-         class jx {
-           constructor(mm) {
-             this.auth = mm, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
-           }
- ... (41 more removed lines; see GitHub link above)
+         return {
+           heartbeats: []
```

#### 17. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3833-L3835` → after: `L907-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L907-L915) · [Before (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3833-L3835)

```diff
- 
-         function Zx(mm) {
-           return [mm.type, mm.eventId, mm.sessionId, mm.tenantId].filter((mm => mm)).join("-")
+       }
+       async overwrite(mm) {
+         var xm;
+         if (await this._canUseIndexedDBPromise) {
+           const Qm = await this.read();
+           return Zx(this.app, {
+             lastSentHeartbeatDate: null !== (xm = mm.lastSentHeartbeatDate) && void 0 !== xm ? xm : Qm.lastSentHeartbeatDate,
+             heartbeats: mm.heartbeats
+           })
```

#### 18. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3837-L3843` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L917-L925) · [Before (L3837-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3837-L3843)

```diff
- 
-         function Cx(mm) {
-           let {
-             type: Hm,
-             error: Um
-           } = mm;
-           return "unknown" === Hm && "auth/no-auth-event" === (null === Um || void 0 === Um ? void 0 : Um.code)
+       }
+       async add(mm) {
+         var xm;
+         if (await this._canUseIndexedDBPromise) {
+           const Qm = await this.read();
+           return Zx(this.app, {
+             lastSentHeartbeatDate: null !== (xm = mm.lastSentHeartbeatDate) && void 0 !== xm ? xm : Qm.lastSentHeartbeatDate,
+             heartbeats: [...Qm.heartbeats, ...mm.heartbeats]
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3845-L3855` → after: `L927-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L927-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L927-L975) · [Before (L3845-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3845-L3855)

```diff
-         const nx = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           ox = /^https?/;
-         async function zx(mm) {
-           if (mm.config.emulator) return;
-           const {
-             authorizedDomains: Hm
-           } = await async function(mm) {
-             return em(mm, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(mm);
-           for (const dm of Hm) try {
-             if (Jx(dm)) return
+       }
+     }
+ 
+     function rx(mm) {
+       return (0, Om.k)(JSON.stringify({
+         version: 2,
+         heartbeats: mm
+       })).length
+     }
+     var dx;
+     dx = "", Ox(new am.h("platform-logger", (mm => new Zm(mm)), "PRIVATE")), Ox(new am.h("heartbeat", (mm => new ox(mm)), "PRIVATE")), Dx(km, om, dx), Dx(km, om, "esm2017"), Dx("fire-js", "")
+   },
+   44337: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       h: () => Xm
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3917-L3960` → after: `L978-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L978-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L978-L1017) · [Before (L3917-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3917-L3960)

```diff
-         const rx = new nm(5e3, 15e3),
-           gx = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           yx = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (28 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(xm).promise
+       }
+       getImmediate(mm) {
+         var xm;
+         const Qm = this.normalizeInstanceIdentifier(null === mm || void 0 === mm ? void 0 : mm.identifier),
+           am = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.optional) && void 0 !== xm && xm;
+         if (!this.isInitialized(Qm) && !this.shouldAutoInitialize()) {
+           if (am) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: Qm
+           })
+         } catch (Xm) {
+           if (am) return null;
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3964-L3995` → after: `L1021-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1021-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L1021-L1071) · [Before (L3964-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3964-L3995)

```diff
- 
-         function Ox(mm, Hm, Um) {
-           let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const Dm = Math.max((window.screen.availHeight - Am) / 2, 0).toString(),
-             Bm = Math.max((window.screen.availWidth - xm) / 2, 0).toString();
-           let Pm = "";
-           const Lm = Object.assign(Object.assign({}, Vx), {
-               width: xm.toString(),
-               height: Am.toString(),
-               top: Dm,
-               left: Bm
-             }),
-             Fm = (0, dm.Q)().toLowerCase();
-           Um && (Pm = kH(Fm) ? "_blank" : Um), bH(Fm) && (Hm = Hm || "http://localhost", Lm.scrollbars = "yes");
-           const hm = Object.entries(Lm).reduce(((mm, Hm) => {
- ... (16 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om;
+         this.instancesDeferred.delete(mm), this.instancesOptions.delete(mm), this.instances.delete(mm)
+       }
+       async delete() {
+         const mm = Array.from(this.instances.values());
+         await Promise.all([...mm.filter((mm => "INTERNAL" in mm)).map((mm => mm.INTERNAL.delete())), ...mm.filter((mm => "_delete" in mm)).map((mm => mm._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om;
+         return this.instances.has(mm)
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L3997-L4018` → after: `L1073-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1073-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L1073-L1222) · [Before (L3997-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L3997-L4018)

```diff
-           return new Wx(bm)
-         }
-         const fx = "__/auth/handler",
-           Gx = "emulator/auth/handler",
-           wx = encodeURIComponent("fac");
-         async function Yx(mm, Hm, Um, Am, Dm, Bm) {
-             cm(mm.config.authDomain, mm, "auth-domain-config-required"), cm(mm.config.apiKey, mm, "invalid-api-key");
-             const Pm = {
-               apiKey: mm.config.apiKey,
-               appName: mm.name,
-               authType: Um,
-               redirectUrl: Am,
-               v: xm.e,
-               eventId: Dm
-             };
-             if (Hm instanceof HU) {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getOrInitializeService(mm) {
+         let {
+           instanceIdentifier: xm,
+           options: Qm = {}
+         } = mm, am = this.instances.get(xm);
+         if (!am && this.component && (am = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (Xm = xm, Xm === Om ? void 0 : Xm),
+             options: Qm
+           }), this.instances.set(xm, am), this.instancesOptions.set(xm, Qm), this.invokeOnInitCallbacks(am, xm), this.component.onInstanceCreated)) try {
+           this.component.onInstanceCreated(this.container, xm, am)
+         } catch (nm) {}
+         var Xm;
+         return am || null
+       }
+       normalizeInstanceIdentifier() {
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4020-L4026` → after: `L1224-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1224-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/345.js#L1224-L1237) · [Before (L4020-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/345.js#L4020-L4026)

```diff
-             mm.tenantId && (Pm.tid = mm.tenantId);
-             const Lm = Pm;
-             for (const dm of Object.keys(Lm)) void 0 === Lm[dm] && delete Lm[dm];
-             const Fm = await mm._getAppCheckToken(),
-               hm = Fm ? `#${wx}=${encodeURIComponent(Fm)}` : "";
-             return `${function(mm){let{config:Hm}=mm;if(!Hm.emulator)return`
-             https: //${Hm.authDomain}/${fx}`;return om(Hm,Gx)}(mm)}?${(0,dm.gb)(Lm).slice(1)}${hm}`}const ix="webStorageSupport";const mA=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Qd,this._completeRedirect … [truncated]
+           })).filter((mm => mm)).join(" ");
+           Qm >= (null !== am && void 0 !== am ? am : xm.logLevel) && mm({
+             level: Xm[Qm].toLowerCase(),
+             message: Ym,
+             args: nm,
+             type: xm.name
+           })
+         }
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const mm in modules) Object.freeze(modules[mm]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L4)

```diff
-   44718: (mm, Hm, Um) => {
+   44352: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L6-L9` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L7-L18) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => hm,
-       hashEmailForVenatus: () => Fm,
-       normaliseEmailForVenatus: () => Lm,
-       startVenatusHashedEmailId: () => bm
+       getAnalytics: () => qx,
+       getGoogleAnalyticsClientId: () => Rx,
+       initializeAnalytics: () => zx,
+       isSupported: () => Lx,
+       logEvent: () => aQ,
+       setAnalyticsCollectionEnabled: () => xQ,
+       setConsent: () => XQ,
+       setCurrentScreen: () => Cx,
+       setDefaultEventParameters: () => QQ,
+       setUserId: () => Hx,
+       setUserProperties: () => mQ,
+       settings: () => Wx
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L11-L21` → after: `L20-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L20-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L20-L188) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L11-L21)

```diff
-     var dm = Um(1060),
-       xm = Um(1176),
-       Am = Um(1748),
-       Dm = Um(6815),
-       Bm = Um(17),
-       Pm = Um(1385);
- 
-     function Lm(mm) {
-       const Hm = mm.trim().toLowerCase(),
-         Um = Hm.lastIndexOf("@");
-       return "gmail.com" !== Hm.slice(Um + 1) ? Hm : `${Hm.slice(0,Um).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     var am = Qm(44329),
+       Xm = Qm(44345),
+       Om = Qm(44343),
+       nm = Qm(44337);
+     let gm, Ym;
+     const cm = new WeakMap,
+       Km = new WeakMap,
+       ym = new WeakMap,
+       em = new WeakMap,
+       Fm = new WeakMap;
+     let bm = {
+       get(mm, xm, Qm) {
+         if (mm instanceof IDBTransaction) {
+           if ("done" === xm) return Km.get(mm);
+           if ("objectStoreNames" === xm) return mm.objectStoreNames || ym.get(mm);
+           if ("store" === xm) return Qm.objectStoreNames[1] ? void 0 : Qm.objectStore(Qm.objectStoreNames[0])
+ ... (153 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L24-L25` → after: `L191-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L191-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L191-L803) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L24-L25)

```diff
-       const Hm = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Lm(mm)));
-       return (0, Dm.h)(new Uint8Array(Hm))
+       const xm = await mm();
+       return xm.status >= 500 && xm.status < 600 ? mm() : xm
+     }
+ 
+     function Bm(mm) {
+       return new Promise((xm => {
+         setTimeout(xm, mm)
+       }))
+     }
+     const pm = /^[cdef][\w-]{21}$/;
+ 
+     function lm() {
+       try {
+         const mm = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(mm), mm[0] = 112 + mm[0] % 16;
+         const xm = function(mm) {
+ ... (597 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L28-L41` → after: `L806-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L806-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L806-L914) · [Before (L28-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L28-L41)

```diff
-       constructor(mm, Hm, Um) {
-         this.firebaseSdk = mm, this.setHashedEmail = Hm, this.clearHashedEmail = Um, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(mm) {
-         const Hm = ++this.latestUpdate,
-           Um = (0, dm.l)(xm.k, mm) ? await this.emailOf(mm) : null,
-           Am = null === Um ? null : await Fm(Um);
-         Hm === this.latestUpdate && Am !== this.sentHash && (this.sentHash = Am, null === Am ? this.clearHashedEmail() : this.setHashedEmail(Am))
-       }
-       async emailOf(mm) {
-         var Hm, Um;
-         const dm = null !== (Hm = await (null === (Um = await this.firebaseSdk()) || void 0 === Um ? void 0 : Um.getCurrentUserEmail(mm))) && void 0 !== Hm ? Hm : null;
-         return null === dm && console.warn(`AD: The ${mm} login has no email to hash for Venatus`), dm
-       }
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(mm) {
+         this.listeners.push(mm)
+       }
+       abort() {
+         this.listeners.forEach((mm => mm()))
+       }
+     }
+     let sx, Gx;
+ 
+     function fx(mm) {
+       Gx = mm
+     }
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L45-L47` → after: `L918-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L918-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L918-L963) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L45-L47)

```diff
-       const mm = new hm((() => Am.bloxdSdkManager.firebase()), (mm => {
-           window.__VM.push(((Hm, Um) => {
-             Um.Instances.userIdentityManager.setUserHashedUserEmail(mm), console.log("AD: Gave Venatus the hashed email ID", mm)
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.F)();
+       mm = (0, Om.C)(mm);
+       const xm = (0, am.u)(mm, Vx);
+       return xm.isInitialized() ? xm.getImmediate() : zx(mm)
+     }
+ 
+     function zx(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qm = (0, am.u)(mm, Vx);
+       if (Qm.isInitialized()) {
+         const mm = Qm.getImmediate();
+         if ((0, Om.u)(xm, Qm.getOptions())) return mm;
+         throw tx.create("already-initialized")
+       }
+       return Qm.initialize({
+         options: xm
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L49-L51` → after: `L965-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L965-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L965-L1012) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((mm, Hm) => {
-             Hm.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }))
+       }(px, wx[mm.app.options.appId])
+     }
+ 
+     function Hx(mm, xm, Qm) {
+       mm = (0, Om.C)(mm), async function(mm, xm, Qm, am) {
+         if (am && am.global) return mm("set", {
+           user_id: Qm
+         }), Promise.resolve();
+         mm("config", await xm, {
+           update: !0,
+           user_id: Qm
+         })
+       }(px, wx[mm.app.options.appId], xm, Qm).catch((mm => ux.error(mm)))
+     }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L53-L61` → after: `L1014-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1014-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/346.js#L1014-L1039) · [Before (L53-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/346.js#L53-L61)

```diff
-         })),
-         Hm = Hm => {
-           mm.onLogin(Hm.type).catch((mm => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", mm)
-           }))
-         },
-         Um = Pm.userContextManager.peekCurrentUserContext();
-       null !== Um && Hm(Um), Bm.l.subscribe("userContextUpdated", Hm)
-     }
+         }
+       }(px, wx[mm.app.options.appId], xm, Qm, am).catch((mm => ux.error(mm)))
+     }
+ 
+     function XQ(mm) {
+       px ? px("consent", "update", mm) : fx(mm)
+     }
+     const OQ = "@firebase/analytics",
+       nQ = "0.10.0";
+     (0, am.y)(new nm.h(Vx, ((mm, xm) => {
+       let {
+         options: Qm
+       } = xm;
+       return jx(mm.getProvider("app").getImmediate(), mm.getProvider("installations-internal").getImmediate(), Qm)
+     }), "PUBLIC")), (0, am.y)(new nm.h("analytics-internal", (function(mm) {
+       try {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L1435` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/347.js#L5-L4026) · [Before (L4-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/347.js#L4-L1435)

```diff
-   44727: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       $: () => Fd,
-       $c: () => km,
-       $d: () => Bd,
-       $e: () => jU,
-       Ac: () => bH,
-       B: () => EH,
-       Bd: () => rm,
-       Be: () => iU,
-       Cb: () => UU,
-       Cc: () => Xm,
-       Cd: () => aH,
-       Ce: () => nU,
-       Cf: () => xd,
-       Ec: () => FH,
- ... (1416 more removed lines; see GitHub link above)
+     44361: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           ActionCodeOperation: () => em,
+           ActionCodeURL: () => Rx,
+           AuthCredential: () => Ex,
+           AuthErrorCodes: () => um,
+           EmailAuthCredential: () => jx,
+           EmailAuthProvider: () => mQ,
+           FacebookAuthProvider: () => XQ,
+           FactorId: () => Ym,
+           GithubAuthProvider: () => nQ,
+           GoogleAuthProvider: () => OQ,
+           OAuthCredential: () => zx,
+           OAuthProvider: () => aQ,
+           OperationType: () => ym,
+           PhoneAuthCredential: () => Cx,
+ ... (4006 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/348.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/348.js#L4-L8)

```diff
-   44758: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Pm,
-       i: () => Bm,
-       m: () => Dm
+   44370: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       VenatusHashedEmailId: () => ym,
+       hashEmailForVenatus: () => Km,
+       normaliseEmailForVenatus: () => cm,
+       startVenatusHashedEmailId: () => em
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L10-L12` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/348.js#L11-L16) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/348.js#L10-L12)

```diff
-     var dm = Um(44766),
-       xm = Um(8570),
-       Am = Um(44771);
+     var am = Qm(1059),
+       Xm = Qm(1165),
+       Om = Qm(1733),
+       nm = Qm(6875),
+       gm = Qm(23),
+       Ym = Qm(1397);
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L15` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/348.js#L19-L21) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/348.js#L15)

```diff
-       return mm.payloadKind === xm.xc.Msgpack ? (0, dm.d)(mm.payload) : void 0
+       const xm = mm.trim().toLowerCase(),
+         Qm = xm.lastIndexOf("@");
+       return "gmail.com" !== xm.slice(Qm + 1) ? xm : `${xm.slice(0,Qm).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L17-L19` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/348.js#L23-L25) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/348.js#L17-L19)

```diff
- 
-     function Bm(mm, Hm) {
-       if (Hm.payloadKind === xm.xc.Bytes || Hm.payloadKind === xm.xc.MsgpackBin) return (0, Am.e)(mm, Hm.payload)
+     async function Km(mm) {
+       const xm = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(cm(mm)));
+       return (0, nm.e)(new Uint8Array(xm))
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L21-L45` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/348.js#L27-L40) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/348.js#L21-L45)

```diff
- 
-     function Pm(mm) {
-       return null !== mm && "object" === typeof mm
-     }
-   },
-   44779: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm,
-       e: () => bm,
-       g: () => am,
-       h: () => Fm,
-       j: () => lm
-     });
-     var dm = Um(8570),
-       xm = Um(42680);
-     const Am = new Map,
- ... (9 more removed lines; see GitHub link above)
+     class ym {
+       constructor(mm, xm, Qm) {
+         this.firebaseSdk = mm, this.setHashedEmail = xm, this.clearHashedEmail = Qm, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(mm) {
+         const xm = ++this.latestUpdate,
+           Qm = (0, am.g)(Xm.m, mm) ? await this.emailOf(mm) : null,
+           Om = null === Qm ? null : await Km(Qm);
+         xm === this.latestUpdate && Om !== this.sentHash && (this.sentHash = Om, null === Om ? this.clearHashedEmail() : this.setHashedEmail(Om))
+       }
+       async emailOf(mm) {
+         var xm, Qm;
+         const am = null !== (xm = await (null === (Qm = await this.firebaseSdk()) || void 0 === Qm ? void 0 : Qm.getCurrentUserEmail(mm))) && void 0 !== xm ? xm : null;
+         return null === am && console.warn(`AD: The ${mm} login has no email to hash for Venatus`), am
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L50-L1136` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/348.js#L45-L60) · [Before (L50-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/348.js#L50-L1136)

```diff
-       return 0 !== Pm
-     }
- 
-     function bm(mm) {
-       return Dm.add(mm), () => {
-         Dm.delete(mm)
-       }
-     }
- 
-     function am(mm) {
-       return Bm.add(mm), () => {
-         Bm.delete(mm)
-       }
-     }
-     const km = "A raw message listener threw";
- 
- ... (1071 more removed lines; see GitHub link above)
+       const mm = new ym((() => Om.bloxdSdkManager.firebase()), (mm => {
+           window.__VM.push(((xm, Qm) => {
+             Qm.Instances.userIdentityManager.setUserHashedUserEmail(mm), console.log("AD: Gave Venatus the hashed email ID", mm)
+           }))
+         }), (() => {
+           window.__VM.push(((mm, xm) => {
+             xm.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         xm = xm => {
+           mm.onLogin(xm.type).catch((mm => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", mm)
+           }))
+         },
+         Qm = Ym.userContextManager.peekCurrentUserContext();
+       null !== Qm && xm(Qm), gm.k.subscribe("userContextUpdated", xm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L4)

```diff
-   45044: (mm, Hm, Um) => {
+   44376: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L9-L11` → after: `L103-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L103-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L103-L145) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L9-L11)

```diff
-       o: () => lm,
-       r: () => Rm,
-       s: () => am
+       lb: () => Rx,
+       ld: () => gx,
+       lf: () => pQ,
+       lg: () => EQ,
+       mb: () => Hx,
+       me: () => Mm,
+       mg: () => tQ,
+       n: () => YQ,
+       nb: () => zm,
+       nf: () => va,
+       oc: () => qm,
+       od: () => Dm,
+       pb: () => Cx,
+       pc: () => fm,
+       pd: () => Vm,
+       pg: () => WQ,
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L13-L18` → after: `L147-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L147-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L147-L236) · [Before (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L13-L18)

```diff
-     const dm = 4,
-       xm = 1e4;
-     let Am = 0,
-       Dm = 0,
-       Bm = 0,
-       Pm = 0,
+     const am = -2147483648,
+       Xm = 12,
+       Om = 12,
+       nm = 4095,
+       gm = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Ym = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (74 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L20-L22` → after: `L238-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L238-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L238-L920) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L20-L22)

```diff
-       Fm = 0,
-       hm = !1;
-     const bm = [];
+       um = 4294967295,
+       Pm = 4,
+       tm = 123,
+       Jm = -2147483648,
+       Am = {
+         Off: 0,
+         All: 1,
+         Filter: 2
+       },
+       Zm = 51,
+       km = 5,
+       om = 4294967295,
+       Sm = 4294967295,
+       Tm = 128,
+       rm = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
+       dm = 16,
+ ... (667 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L25` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L923) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L25)

```diff
-       bm.push(mm), km()
+       return KQ.buffer !== mm.buffer && (KQ = new Uint8Array(mm.buffer)), KQ
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L28-L45` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L926-L929) · [Before (L28-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L28-L45)

```diff
-     function km() {
-       if (!hm) {
-         hm = !0;
-         try {
-           for (; Fm < dm && bm.length > 0;) {
-             const mm = bm.shift();
-             Fm++;
-             let Hm = !1;
-             const Um = () => {
-                 Hm || (Hm = !0, clearTimeout(dm), Fm--, km())
-               },
-               dm = setTimeout(Um, xm);
-             mm(Um)
-           }
-         } finally {
-           hm = !1
- ... (2 more removed lines; see GitHub link above)
+     function eQ(mm, xm, Qm) {
+       const am = mm.yy(66, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint8(am + 0, Qm), !0
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L48-L50` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L932-L935) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L48-L50)

```diff
-     function Rm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       Am += Um, Dm += Um * mm, Bm += Um * Hm
+     function FQ(mm, xm, Qm) {
+       const am = mm.yy(67, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L53-L54` → after: `L938-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L938-L941) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L53-L54)

```diff
-     function lm() {
-       Pm++
+     function bQ(mm, xm, Qm) {
+       const am = mm.yy(68, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint8(am + 0, Qm), !0
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L57-L58` → after: `L944-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L944-L948) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L57-L58)

```diff
-     function Im() {
-       Lm++
+     function VQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(69, xm, 4 + am.length);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setUint8(Xm + 0, Qm), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L61-L68` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L951-L955) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L61-L68)

```diff
-     function Nm() {
-       return {
-         keptImages: Am,
-         keptImageKiB: Math.round(Dm / 1024),
-         keptDecodedKiB: Math.round(Bm / 1024),
-         imageRedecodes: Pm,
-         imageRedecodeFailures: Lm
-       }
+     function DQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(128, xm, 4 + Xm.length);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setUint8(Om + 0, Qm), nm.setUint16(Om + 2, am, !0), yQ(nm).set(Xm, nm.byteOffset + Om + 4), !0
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L70-L116` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L957-L961) · [Before (L70-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L70-L116)

```diff
-   },
-   44935: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Km,
-       f: () => bm,
-       h: () => sm,
-       k: () => Mm,
-       l: () => pm,
-       p: () => Qm
-     });
-     var dm = Um(891),
-       xm = Um(14),
-       Am = Um(17),
-       Dm = Um(6606),
-       Bm = Um(1603),
-       Pm = Um(39925),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function uQ(mm, xm, Qm) {
+       const am = mm.yy(131, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setInt32(am + 0, Qm, !0), !0
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L119-L122` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L964-L967) · [Before (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L119-L122)

```diff
-     function sm(mm) {
-       const Hm = (0, Dm.m)(),
-         [Um, dm] = Nm().size(Hm);
-       return (0, Dm.i)(Um, dm, Hm, mm.n)
+     function PQ(mm, xm, Qm) {
+       const am = mm.yy(132, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 13. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L125-L131` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L970-L973) · [Before (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L125-L131)

```diff
-     function pm(mm) {
-       var Hm, Um, dm, xm;
-       const Am = (0, Dm.m)(),
-         [Pm, Lm] = Nm().size(Am);
-       if (Pm <= 0 || Lm <= 0) return null;
-       const Fm = (0, Dm.i)(Pm, Lm, Am, bm().n);
-       return (0, Dm.g)(mm, Fm), mm.style.left = `${null!==(Hm=null===(Um=lm)||void 0===Um?void 0:Um.rect.left)&&void 0!==Hm?Hm:0}px`, mm.style.top = `${null!==(dm=null===(xm=lm)||void 0===xm?void 0:xm.rect.top)&&void 0!==dm?dm:0}px`, (0, Bm.Gb)(mm.style, lm), Fm
+     function tQ(mm, xm, Qm) {
+       const am = mm.yy(133, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 14. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L134-L135` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L976-L979) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L134-L135)

```diff
-     function Mm(mm) {
-       lm = mm, Nm(), (0, Bm.xb)(km.style, mm, ""), Im()
+     function JQ(mm, xm, Qm) {
+       const am = mm.yy(144, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint8(am + 0, Qm), !0
```

#### 15. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L138-L139` → after: `L982-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L982-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L982-L1044) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L138-L139)

```diff
-     function Km(mm, Hm) {
-       mm.style.imageRendering = (0, Dm.R)(Hm.pixelated)
+     function AQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(145, xm, 12);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setInt32(Om + 0, Qm, !0), nm.setInt32(Om + 4, am, !0), nm.setInt32(Om + 8, Xm, !0), !0
+     }
+ 
+     function ZQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(256, xm, 4 + am.length);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setUint16(Xm + 0, Qm, !0), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
+     }
+ 
+     function kQ(mm, xm, Qm) {
+       const am = mm.yy(258, xm, 4);
+ ... (47 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L143-L150` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1048) · [Before (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L143-L150)

```diff
-       const Um = (0, Am.p)("appManagerUpdated|clientEscMenuOptions", (() => {
-           Km(mm, bm()), Hm()
-         })),
-         dm = (0, Pm.J)(Hm),
-         xm = (0, Lm.n)(Hm);
-       return Nm(), Rm.add(Hm), () => {
-         Um(), dm(), xm(), Rm.delete(Hm)
-       }
+       return !(mm.yy(325, xm, 0) < 0)
```

#### 17. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L208-L267` → after: `L1051-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1051-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1051-L1056) · [Before (L208-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L208-L267)

```diff
-     function cm(mm) {
-       qm = mm
-     }
-     async function Xm(mm, Hm, Um) {
-       const dm = qm,
-         xm = null === dm ? 0 : performance.now();
-       let Am, Dm = 0;
-       try {
-         const Hm = new Blob([mm.slice()], {
-             type: "image/png"
-           }),
-           xm = createImageBitmap(Hm, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             imageOrientation: Um
-           });
- ... (44 more removed lines; see GitHub link above)
+     function GQ(mm, xm, Qm, am, Xm, Om) {
+       const nm = mm.yy(384, xm, 16);
+       if (nm < 0) return !1;
+       const gm = mm.view;
+       return gm.setUint32(nm + 0, Qm, !0), gm.setUint32(nm + 4, am, !0), gm.setFloat32(nm + 8, Xm, !0), gm.setFloat32(nm + 12, Om, !0), !0
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L269-L298` → after: `L1058-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1058-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1058-L1064) · [Before (L269-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L269-L298)

```diff
-     function om(mm) {
-       if ("undefined" === typeof window) return null;
-       const Hm = new URLSearchParams(window.location.search).get(mm);
-       if (null !== Hm) return Hm;
-       try {
-         return window.localStorage.getItem(mm)
-       } catch {
-         return null
-       }
-     }
- 
-     function zm() {
-       var mm;
-       if (void 0 === (null === (mm = jm) || void 0 === mm ? void 0 : mm.AHm) || (0, Fm.j)()) return !1;
-       const Hm = om("labImageLevels");
-       return "on" === Hm || "off" === Hm ? "on" === Hm : (0, bm.e)()
- ... (14 more removed lines; see GitHub link above)
+     function fQ(mm, xm, Qm, am, Xm, Om, nm) {
+       const gm = mm.yy(385, xm, 36 + nm.length);
+       if (gm < 0) return !1;
+       const Ym = mm.view;
+       Ym.setUint32(gm + 0, Qm, !0), Ym.setUint32(gm + 4, am, !0);
+       for (let cm = 0; cm < 3; cm++) Ym.setFloat64(gm + 8 + 8 * cm, Xm[cm], !0);
+       return Ym.setUint32(gm + 32, Om, !0), yQ(Ym).set(nm, Ym.byteOffset + gm + 36), !0
```

#### 19. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L301-L302` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1067-L1074) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L301-L302)

```diff
-     function Tm(mm) {
-       return zm() ? em(mm()) : null
+     function hQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+       const cm = mm.yy(386, xm, 56 + Ym.length);
+       if (cm < 0) return !1;
+       const Km = mm.view;
+       Km.setUint32(cm + 0, Qm, !0), Km.setUint8(cm + 4, am);
+       for (let ym = 0; ym < 4; ym++) Km.setFloat32(cm + 8 + 4 * ym, Xm[ym], !0);
+       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 24 + 8 * ym, Om[ym], !0);
+       return Km.setUint32(cm + 48, nm, !0), Km.setUint32(cm + 52, gm, !0), yQ(Km).set(Ym, Km.byteOffset + cm + 56), !0
```

#### 20. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L305-L322` → after: `L1077-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1077-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1077-L1087) · [Before (L305-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L305-L322)

```diff
-     function em(mm) {
-       var Hm;
-       let {
-         width: Um,
-         height: dm,
-         texels: xm
-       } = mm;
-       if (void 0 === (null === (Hm = jm) || void 0 === Hm ? void 0 : Hm.AHm)) return null;
-       const Am = Cm++;
-       return jm.AHm(Am, Um, dm, xm), {
-         id: Am,
-         width: Um,
-         height: dm
-       }
-     }
-     const Sm = new Map,
- ... (2 more removed lines; see GitHub link above)
+     function UQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+       const cm = mm.yy(387, xm, 56);
+       if (cm < 0) return !1;
+       const Km = mm.view;
+       Km.setUint32(cm + 0, Qm, !0), Km.setUint16(cm + 4, am, !0), Km.setUint8(cm + 6, Xm);
+       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 8 + 8 * ym, Om[ym], !0);
+       for (let ym = 0; ym < 2; ym++) Km.setFloat32(cm + 32 + 4 * ym, nm[ym], !0);
+       Km.setFloat32(cm + 40, gm, !0);
+       for (let ym = 0; ym < 3; ym++) Km.setFloat32(cm + 44 + 4 * ym, Ym[ym], !0);
+       return !0
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L324-L330` → after: `L1089-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1089-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1089-L1113) · [Before (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L324-L330)

```diff
-     function ym(mm) {
-       var Hm;
-       if (jm = mm, null !== mm) {
-         null === (Hm = mm.QG) || void 0 === Hm || Hm.call(mm, Wm), zm() && (0, Am.t)();
-         for (const [Hm, Um] of Zm) Em(mm, Hm, Um);
-         Zm.clear()
-       }
+     function NQ(mm, xm, Qm) {
+       const am = mm.yy(388, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
+     }
+ 
+     function wQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(389, xm, 8);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setInt32(Xm + 0, Qm, !0), Om.setFloat32(Xm + 4, am, !0), !0
+     }
+ 
+     function IQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(390, xm, 8);
+       if (Xm < 0) return !1;
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L334` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1117-L1119) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L334)

```diff
-       nm.has(Hm) && void 0 !== mm.rG ? mm.rG(Hm, Um) : mm.vG(Hm, Um)
+       const am = mm.yy(392, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 23. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L337-L338` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1122-L1126) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L337-L338)

```diff
-     function Vm(mm, Hm) {
-       jm ? Em(jm, mm, Hm) : Zm.set(mm, Hm)
+     function pQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(393, xm, 12);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setUint32(Om + 0, Qm, !0), nm.setUint16(Om + 4, am, !0), nm.setFloat32(Om + 8, Xm, !0), !0
```

#### 24. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L341-L343` → after: `L1129-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1129-L1137) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L341-L343)

```diff
-     function Wm(mm) {
-       const Hm = nm.get(mm);
-       void 0 !== Hm && (Hm.wanted = !0, Om(mm, Hm))
+     function lQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em) {
+       const Fm = mm.yy(394, xm, 60 + em.length);
+       if (Fm < 0) return !1;
+       const bm = mm.view;
+       bm.setUint32(Fm + 0, Qm, !0), bm.setUint16(Fm + 4, am, !0), bm.setUint8(Fm + 6, Xm), bm.setUint8(Fm + 7, Om);
+       for (let Vm = 0; Vm < 3; Vm++) bm.setFloat64(Fm + 8 + 8 * Vm, nm[Vm], !0);
+       bm.setFloat32(Fm + 32, gm, !0), bm.setInt32(Fm + 36, Ym, !0);
+       for (let Vm = 0; Vm < 3; Vm++) bm.setFloat32(Fm + 40 + 4 * Vm, cm[Vm], !0);
+       return bm.setFloat32(Fm + 52, Km, !0), bm.setFloat32(Fm + 56, ym, !0), yQ(bm).set(em, bm.byteOffset + Fm + 60), !0
```

#### 25. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L346-L390` → after: `L1140-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1140-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1140-L1150) · [Before (L346-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L346-L390)

```diff
-     function Om(mm, Hm) {
-       if (Hm.trying || !Hm.wanted || nm.get(mm) !== Hm) return;
-       const Um = function(mm) {
-         const Hm = null === mm.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
-           Um = Hm && mm.failures >= pm && mm.failures % 2 === 0 ? "image" : "blob";
-         if (mm.unsettled[Um] < Nm) return Um;
-         const dm = "image" === Um ? "blob" : "image";
-         return ("blob" === dm || Hm) && mm.unsettled[dm] < Nm ? dm : null
-       }(Hm);
-       null !== Um ? (Hm.trying = !0, (0, hm.s)((dm => {
-         nm.get(mm) === Hm && Hm.wanted ? function(mm, Hm, Um, dm) {
-           Hm.unsettled[Um]++;
-           let xm = !1;
-           const Am = setTimeout((() => {
-               Bm(new Error(`unsettled after ${Im} ms`))
-             }), Im),
- ... (29 more removed lines; see GitHub link above)
+     function MQ(mm, xm, Qm) {
+       const am = mm.yy(398, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
+     }
+ 
+     function iQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(399, xm, 12);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setUint32(Om + 0, Qm, !0), nm.setUint32(Om + 4, am, !0), nm.setFloat32(Om + 8, Xm, !0), !0
```

#### 26. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L394-L397` → after: `L1154-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1154-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1154-L1164) · [Before (L394-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L394-L397)

```diff
-       const dm = jm;
-       if (void 0 === (null === dm || void 0 === dm ? void 0 : dm.DHm)) return null;
-       const xm = Cm++;
-       return dm.DHm(xm, Hm, Um, mm), xm
+       const am = mm.yy(400, xm, 128);
+       if (am < 0) return !1;
+       const Xm = mm.view;
+       for (let Om = 0; Om < 32; Om++) Xm.setFloat32(am + 0 + 4 * Om, Qm[Om], !0);
+       return !0
+     }
+ 
+     function jQ(mm, xm, Qm) {
+       const am = mm.yy(448, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setFloat32(am + 0, Qm, !0), !0
```

#### 27. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L401-L491` → after: `L1168-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1168-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1168-L1253) · [Before (L401-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L401-L491)

```diff
-       const xm = Cm++;
-       if ((0, Fm.j)()) {
-         const Am = mm.width * mm.height * 4;
-         nm.set(xm, {
-           bytes: Hm,
-           rederive: Um,
-           decodedBytes: Am,
-           url: dm,
-           orientation: "none",
-           wanted: !1,
-           trying: !1,
-           unsettled: {
-             blob: 0,
-             image: 0
-           },
-           blocked: !1,
- ... (75 more removed lines; see GitHub link above)
+       const Xm = mm.yy(450, xm, 12);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       for (let nm = 0; nm < 2; nm++) Om.setFloat32(Xm + 0 + 4 * nm, Qm[nm], !0);
+       return Om.setUint8(Xm + 8, am), !0
+     }
+ 
+     function zQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(452, xm, 8);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setFloat32(Xm + 0, Qm, !0), Om.setUint8(Xm + 4, am), !0
+     }
+ 
+     function LQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(454, xm, 4);
+ ... (70 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L495-L496` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1257) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L495-L496)

```diff
-       const Um = rm.get(Hm);
-       void 0 !== Um && (!Um.holders.delete(mm) || Um.holders.size > 0) || UH(Hm)
+       return !(mm.yy(576, xm, 0) < 0)
```

#### 29. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L499-L501` → after: `L1260-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1260-L1267) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L499-L501)

```diff
-     function HH(mm) {
-       const Hm = rm.get(mm);
-       void 0 !== Hm && Hm.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${mm} is shared: releaseHeldImage releases it once its last holder does`) : UH(mm)
+     function ga(mm, xm, Qm, am, Xm, Om) {
+       const nm = mm.yy(577, xm, 36 + Om.length);
+       if (nm < 0) return !1;
+       const gm = mm.view;
+       gm.setUint8(nm + 0, Qm);
+       for (let Ym = 0; Ym < 16; Ym++) gm.setUint8(nm + 4 + 1 * Ym, am[Ym]);
+       for (let Ym = 0; Ym < 16; Ym++) gm.setUint8(nm + 20 + 1 * Ym, Xm[Ym]);
+       return yQ(gm).set(Om, gm.byteOffset + nm + 36), !0
```

#### 30. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L504-L514` → after: `L1270-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1270-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/349.js#L1270-L1430) · [Before (L504-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/349.js#L504-L514)

```diff
-     function UH(mm) {
-       var Hm;
-       const Um = rm.get(mm);
-       void 0 !== Um && (rm.delete(mm), Sm.get(Um.key) === Um && Sm.delete(Um.key)),
-         function(mm) {
-           const Hm = nm.get(mm);
-           void 0 !== Hm && (nm.delete(mm), (0, hm.r)(Hm.bytes.byteLength, Hm.decodedBytes, -1))
-         }(mm);
-       const dm = Zm.get(mm);
-       if (dm) return dm.close(), void Zm.delete(mm);
-       null === (Hm = jm) || void 0 === Hm || Hm.WG(mm)
+     function Ya(mm, xm, Qm, am) {
+       const Xm = mm.yy(578, xm, 4 + am.length);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setUint8(Xm + 0, Qm), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
+     }
+ 
+     function va(mm, xm, Qm, am, Xm, Om, nm, gm) {
+       const Ym = mm.yy(579, xm, 36);
+       if (Ym < 0) return !1;
+       const cm = mm.view;
+       return cm.setFloat64(Ym + 0, Qm, !0), cm.setFloat64(Ym + 8, am, !0), cm.setFloat64(Ym + 16, Xm, !0), cm.setFloat64(Ym + 24, Om, !0), cm.setUint16(Ym + 32, nm, !0), cm.setUint8(Ym + 34, gm), !0
+     }
+     class ca {
+       constructor(mm, xm) {
+         this.core = mm, this.afterCall = xm
+ ... (145 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L4-L26) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   45128: (mm, Hm, Um) => {
+   44409: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Ym,
+       f: () => gm,
+       j: () => nm
+     });
+     var am = Qm(44412),
+       Xm = Qm(8528),
+       Om = Qm(44421);
+ 
+     function nm(mm) {
+       return mm.payloadKind === Xm.oc.Msgpack ? (0, am.d)(mm.payload) : void 0
+     }
+ 
+     function gm(mm, xm) {
+       if (xm.payloadKind === Xm.oc.Bytes || xm.payloadKind === Xm.oc.MsgpackBin) return (0, Om.e)(mm, xm.payload)
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L10-L15` → after: `L99-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L99-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L99-L272) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L10-L15)

```diff
-     var dm = Um(2711),
-       xm = Um(1597),
-       Am = Um(44753),
-       Dm = Um(44758),
-       Bm = Um(44779);
-     const Pm = new class {
+     const am = new TextDecoder;
+ 
+     function Xm(mm) {
+       const xm = new Om(mm),
+         Qm = xm.value();
+       if (xm.at !== mm.length) throw new Error(`msgpack: ${mm.length-xm.at} bytes after the value`);
+       return Qm
+     }
+     class Om {
+       constructor(mm) {
+         this.bytes = mm, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(mm.buffer, mm.byteOffset, mm.byteLength)
+       }
+       value() {
+         const mm = this.u8();
+         if (mm <= 127) return mm;
+         if (mm >= 224) return mm - 256;
+ ... (158 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17-L37` → after: `L274-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L274-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L274-L387) · [Before (L17-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L17-L37)

```diff
-         this.members = new Map
-       }
-       apply(mm) {
-         const Hm = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const dm of mm.RD) {
-           let mm = this.members.get(dm.lD);
-           if (mm || (mm = {
-               name: null,
-               settings: {}
-             }, this.members.set(dm.lD, mm), Hm.added.push(dm.lD)), null !== dm.ND && (mm.name = dm.ND), null !== dm.sD || dm.pD.length > 0) {
-             const Um = null === dm.sD ? {} : JSON.parse(dm.sD);
-             Object.assign(mm.settings, Um);
- ... (5 more removed lines; see GitHub link above)
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(mm, xm) {
+         if (xm > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof mm) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(mm ? 195 : 194);
+           case "number":
+             return void this.number(mm);
+           case "bigint":
+             return void this.bigint(mm);
+ ... (98 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L39-L47` → after: `L389-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L389-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L389-L402) · [Before (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L39-L47)

```diff
-         }
-         for (const dm of mm.MD) {
-           const mm = this.members.get(dm);
-           var Um;
-           if (mm) this.members.delete(dm), Hm.removed.push({
-             playerId: dm,
-             name: null !== (Um = mm.name) && void 0 !== Um ? Um : void 0
-           })
-         }
+           return mm
+         }
+         return Xm.decode(this.buf.subarray(xm, Qm))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(mm) {
+         const xm = this.take(mm);
+         return this.buf.slice(xm, xm + mm)
+       }
+       index(mm) {
+         const xm = this.long();
+         if (!(xm >= 0 && xm < mm)) throw new RangeError(`avro: index ${xm} of ${mm}`);
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L50-L123` → after: `L405-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L405-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L405-L418) · [Before (L50-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L50-L123)

```diff
-       has(mm) {
-         return this.members.has(mm)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(mm) {
-         var Hm, Um;
-         return null !== (Hm = null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : void 0
-       }
-       getSettings(mm) {
-         var Hm;
-         return null === (Hm = this.members.get(mm)) || void 0 === Hm ? void 0 : Hm.settings
-       }
-       getSetting(mm, Hm) {
-         var Um;
- ... (58 more removed lines; see GitHub link above)
+       xy(mm) {
+         const xm = [];
+         for (let Qm = this.long(); 0 !== Qm; Qm = this.long()) {
+           Qm = this.block(Qm);
+           for (let am = 0; am < Qm; am++) xm.push(mm(this))
+         }
+         return xm
+       }
+       map(mm) {
+         const xm = {};
+         for (let Qm = this.long(); 0 !== Qm; Qm = this.long()) {
+           Qm = this.block(Qm);
+           for (let am = 0; am < Qm; am++) {
+             xm[this.str()] = mm(this)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L125-L144` → after: `L420-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L420-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L420-L455) · [Before (L125-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L125-L144)

```diff
-           of Hm) Lm[mm] = {
-           ...Lm[mm],
-           [Um]: dm
-         };
-         am({
-           kind: "cosmetics",
-           updates: Hm
-         })
-       }
-     })), (0, Bm.e)((() => {
-       Pm.clear(), Lm = {}, dm.d.clear(), am({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, Bm.g)((() => {
-       Pm.clear(), am({
- ... (4 more removed lines; see GitHub link above)
+         }
+         return xm
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(mm) {
+         let xm = mm;
+         if (xm < 0 && (xm = -xm, this.long()), xm > this.buf.length - this.at) throw new RangeError(`avro: block of ${xm} items in ${this.buf.length-this.at} bytes`);
+         return xm
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const mm = this.long();
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L146-L148` → after: `L457-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L457-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L457-L484) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L146-L148)

```diff
-   56180: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       packetTapSource: () => bm
+   44401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       $: () => Ym,
+       B: () => Fm,
+       F: () => Sm,
+       G: () => om,
+       J: () => Zm,
+       L: () => Km,
+       M: () => ym,
+       Q: () => Tm,
+       U: () => bm,
+       W: () => tm,
+       Y: () => Vm,
+       bb: () => dm,
+       c: () => Am,
+       e: () => Dm,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L150-L274` → after: `L486-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L486-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/350.js#L486-L1136) · [Before (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/350.js#L150-L274)

```diff
-     var dm = Um(2727),
-       xm = Um(44727),
-       Am = Um(8555),
-       Dm = Um(45128),
-       Bm = Um(42722),
-       Pm = Um(14),
-       Lm = (Um(1762), Um(43141), Um(8570));
- 
-     function Fm(mm) {
-       const Hm = mm.host(),
-         Um = [],
-         dm = [NaN, NaN, NaN];
-       let Am = Number.MAX_SAFE_INTEGER,
-         Dm = !1;
-       if (null !== Hm && void 0 !== Hm && Hm.isCoreRunning)
-         if (Hm.api.readPosition(Hm.api.localId, dm)) {
- ... (109 more removed lines; see GitHub link above)
+     const am = 2,
+       Xm = 12,
+       Om = 27,
+       nm = 40,
+       gm = 52,
+       Ym = 59,
+       cm = 63,
+       Km = 83,
+       ym = 84,
+       em = 89,
+       Fm = 91,
+       bm = 93,
+       Vm = 94,
+       Dm = 95,
+       um = 97,
+       Pm = 101,
+ ... (635 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L9` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/351.js#L4-L10) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/351.js#L4-L9)

```diff
-   45182: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       iconPackKib: () => bm,
-       loadIconPack: () => Pm,
-       packedBlockTexture: () => Fm,
-       packedItemSprite: () => hm
+   44659: (mm, xm, Qm) => {
+     function am(mm) {
+       return "string" === typeof mm ? mm : mm.key
+     }
+     Qm.d(xm, {
+       c: () => Xm,
+       e: () => am
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L15-L34` → after: `L359-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L359-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/351.js#L359-L452) · [Before (L15-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/351.js#L15-L34)

```diff
-       Bm = new Set;
- 
-     function Pm() {
-       const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return Am ??= (async () => {
-         const Hm = await fetch(`${Um.p}${mm}`, {
-           priority: "low"
-         });
-         if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
-         const Am = await Hm.blob(),
-           Dm = new DataView(await Am.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           Bm = JSON.parse(await Am.slice(4, 4 + Dm).text());
-         let Pm = 4 + Dm;
-         const Lm = mm => {
-             const Hm = new Map;
-             for (const [Um, dm] of mm) Hm.set(Um, {
- ... (4 more removed lines; see GitHub link above)
+       pm = new Map;
+     let lm = null;
+ 
+     function Mm(mm) {
+       var xm;
+       if (dm = mm, null !== mm) {
+         null === (xm = mm.dW) || void 0 === xm || xm.call(mm, jm), Um() && (0, Om.A)();
+         for (const [xm, Qm] of sm) im(mm, xm, Qm);
+         sm.clear()
+       }
+     }
+ 
+     function im(mm, xm, Qm) {
+       fm.has(xm) && void 0 !== mm.iW ? mm.iW(xm, Qm) : mm.UW(xm, Qm)
+     }
+ 
+ ... (78 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L36-L49` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L454-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/351.js#L454-L532) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/351.js#L36-L49)

```diff
-           Fm = Lm(Bm.blocks),
-           hm = Lm(Bm.items);
-         if (Pm !== Am.size) throw new Error(`its header lists ${Pm} bytes of its ${Am.size}`);
-         return dm = Am, xm = {
-           blocks: Fm,
-           items: hm
-         }, !0
-       })().catch((mm => (Am = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Am
-     }
- 
-     function Lm(mm, Hm, Um) {
-       if (null === Um) return null;
-       const Am = `${mm}/${Hm}`;
-       if (null === dm || null === xm) return Bm.add(Am), Um;
+           blocked: !1,
+           failures: 0
+         }), (0, ym.o)(xm.byteLength, Om)
+       }
+       return Wm(Xm, mm), Xm
+     }
+     async function Rm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.C,
+         Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       if (Om && "string" === typeof xm && function() {
+           if (null === lm) {
+             if ("undefined" === typeof window) return !1;
+             lm = "off" !== hm("labAtlasReuse")
+           }
+ ... (63 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L51-L67` → after: `L534-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L534-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/351.js#L534-L552) · [Before (L51-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/351.js#L51-L67)

```diff
-       if (void 0 !== Pm) return Pm;
-       const Lm = xm[mm].get(Hm);
-       if (void 0 === Lm || Bm.has(Am)) return Um;
-       const Fm = URL.createObjectURL(dm.slice(Lm.start, Lm.end, "image/png"));
-       return Dm.set(Am, Fm), Fm
-     }
- 
-     function Fm(mm, Hm) {
-       return Lm("blocks", mm, Hm)
-     }
- 
-     function hm(mm, Hm) {
-       return Lm("items", mm, Hm)
-     }
- 
-     function bm() {
- ... (1 more removed lines; see GitHub link above)
+       void 0 !== Qm && (!Qm.holders.delete(mm) || Qm.holders.size > 0) || Qx(xm)
+     }
+ 
+     function xx(mm) {
+       const xm = pm.get(mm);
+       void 0 !== xm && xm.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${mm} is shared: releaseHeldImage releases it once its last holder does`) : Qx(mm)
+     }
+ 
+     function Qx(mm) {
+       var xm;
+       const Qm = pm.get(mm);
+       void 0 !== Qm && (pm.delete(mm), Bm.get(Qm.key) === Qm && Bm.delete(Qm.key)),
+         function(mm) {
+           const xm = fm.get(mm);
+           void 0 !== xm && (fm.delete(mm), (0, ym.o)(xm.bytes.byteLength, xm.decodedBytes, -1))
+         }(mm);
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   45349: (mm, Hm, Um) => {
+   44746: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L6)

```diff
-       d: () => SH
+       b: () => em,
+       e: () => Ym,
+       h: () => Km
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L8-L109` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L10-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L10-L36) · [Before (L8-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L8-L109)

```diff
-     var dm = Um(50),
-       xm = Um(65),
-       Am = Um(1319),
-       Dm = Um.n(Am),
-       Bm = Um(5132),
-       Pm = Um(42894),
-       Lm = Um(1471),
-       Fm = Um(39830),
-       hm = Um(2333),
-       bm = Um(45354),
-       am = Um(45284),
-       km = Um(1946),
-       Rm = Um(1822),
-       lm = Um(1844),
-       Im = Um(45356),
-       Nm = Um(45273),
- ... (86 more removed lines; see GitHub link above)
+     var am = Qm(2703),
+       Xm = Qm(1586),
+       Om = Qm(44401),
+       nm = Qm(44409),
+       gm = Qm(44428);
+     const Ym = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(mm) {
+         const xm = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const am of mm.KX) {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L111-L142` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L38-L45) · [Before (L111-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L111-L142)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function Cm(mm, Hm, Um, dm) {
-       return dm ? Um ? mm("achievements:otherFriendsHaveOne") : mm("achievements:otherFriendsHaveMany", {
-         count: Hm
-       }) : Um ? mm("achievements:friendsHaveOne") : mm("achievements:friendsHaveMany", {
-         count: Hm
-       })
-     }
- 
-     function nm(mm) {
-       let {
-         friend: Hm
- ... (16 more removed lines; see GitHub link above)
+           }
+         }
+         for (const am of mm.VX) {
+           const mm = this.members.get(am);
+           var Qm;
+           if (mm) this.members.delete(am), xm.removed.push({
+             playerId: am,
+             name: null !== (Qm = mm.name) && void 0 !== Qm ? Qm : void 0
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L161-L186` → after: `L50-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L50-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L50-L60) · [Before (L161-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L161-L186)

```diff
-     }
-     var zm = Um(42858),
-       Jm = Um(45276),
-       um = Um(45338),
-       Tm = Um(45258),
-       em = Um(45295),
-       Sm = Um(42888),
-       rm = Um(1544);
- 
-     function gm(mm) {
-       let {
-         badge: Hm,
-         snapshot: Um,
-         context: xm,
-         shownKey: Am,
-         onShowTier: Bm,
- ... (10 more removed lines; see GitHub link above)
+       has(mm) {
+         return this.members.has(mm)
+       }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(mm) {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : void 0
+       }
+       getSettings(mm) {
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L188-L382` → after: `L62-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L62-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L62-L72) · [Before (L188-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L188-L382)

```diff
-         null === Am || um.current || (null === (mm = nm.current) || void 0 === mm || mm.focus());
-         um.current = !1
-       }), [Am]), (0, jm.jsxs)(rm.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: Cm,
-         className: Dm()("AchievementCabinetDetail", (0, Nm.e)(sm.difficulty), {
-           MoreBelow: om
-         }),
-         children: [(0, jm.jsx)(km.N, {
-           className: "AchievementCabinetDetailClose",
-           ariaLabel: bm("notifications:close"),
-           onClick: Pm,
-           children: (0, jm.jsx)(lm.d, {
-             name: "xmark"
- ... (179 more removed lines; see GitHub link above)
+         return null === (xm = this.members.get(mm)) || void 0 === xm ? void 0 : xm.settings
+       }
+       getSetting(mm, xm) {
+         var Qm;
+         return null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.settings[xm]
+       }
+       clear() {
+         this.members.clear()
+       }
+     };
+     let cm = {};
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L385-L487` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L75) · [Before (L385-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L385-L487)

```diff
-       let {
-         badge: Hm,
-         snapshot: Um,
-         save: xm
-       } = mm;
-       const {
-         t: Am
-       } = (0, Lm.I)(), [Dm, Bm] = (0, dm.useState)(!1), Fm = (0, um.g)(), [hm, bm] = (0, dm.useState)(null), Im = mm => (0, am.c)(Hm, mm), Nm = Um.showcase.some(Im), sm = !Nm && Um.showcase.length >= Pm.f;
-       return (0, jm.jsxs)(jm.Fragment, {
-         children: [(0, jm.jsx)(Rm.d, {
-           tooltipInner: Am("achievements:showcaseFull"),
-           hideTooltip: !sm,
-           children: (0, jm.jsxs)(km.X, {
-             className: "AchievementCabinetDetailAction",
-             active: Nm,
-             disabled: sm || Dm || Fm,
- ... (87 more removed lines; see GitHub link above)
+       return cm[mm]
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L489` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L77) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L489)

```diff
-     var wm = Um(45289);
+     const ym = new Xm.e;
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L492-L558` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L80) · [Before (L492-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L492-L558)

```diff
-       let {
-         snapshot: Hm,
-         set: Um,
-         badges: dm,
-         summary: xm,
-         retiresAtMs: Am,
-         nowMs: Bm,
-         rarities: Pm,
-         picked: Fm,
-         onPick: hm,
-         dragProps: bm,
-         sectionRef: am
-       } = mm;
-       const {
-         t: km,
-         selectedLanguage: Rm
- ... (51 more removed lines; see GitHub link above)
+       return ym.add(mm)
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L562-L581` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L84-L88) · [Before (L562-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L562-L581)

```diff
-       let {
-         groups: Hm,
-         rarities: Um,
-         picked: dm,
-         onPick: xm,
-         dragProps: Am
-       } = mm;
-       const {
-         t: Dm,
-         selectedLanguage: Bm
-       } = (0, Lm.I)();
-       return (0, jm.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, jm.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, jm.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       ym.callEach(mm, "a roster listener")
+     }(0, gm.k)(Om.Q, (mm => {
+       const xm = (0, nm.f)(Om.Q, mm);
+       if (void 0 === xm) return;
+       const Qm = xm.KX.some((mm => {
```

#### 11. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L583-L584` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L90-L91) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L583-L584)

```diff
-             set: Pm,
-             badges: Lm
+             yX: xm,
+             eX: Qm
```

#### 12. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L586-L620` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L93-L94) · [Before (L586-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L586-L620)

```diff
-           return (0, jm.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [Pm && (0, jm.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, Sm.A)(Dm, Pm.scope)
-             }), (0, jm.jsx)(rm.d, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: Lm.map((mm => {
-                 const Hm = (0, Jm.n)(mm.face.definition);
-                 return (0, jm.jsx)(fm, {
-                   badge: mm,
-                   rarities: Um,
-                   picked: mm === dm,
-                   onPick: xm,
- ... (19 more removed lines; see GitHub link above)
+           return null !== Qm && Ym.has(xm) && Ym.getName(xm) !== Qm
+         })),
```

#### 13. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L622-L741` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L96-L109) · [Before (L622-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L622-L741)

```diff
-           before: Bm,
-           after: Pm
-         } = (0, hm.l)(xm, "x", Am),
-         Lm = (mm, Hm) => {
-           const Um = xm.current,
-             dm = mm * Um.clientWidth * .75,
-             Am = (0, hm.i)(Um, "x", Um.scrollLeft + dm),
-             Dm = mm < 0 ? Um.firstElementChild : Um.lastElementChild;
-           (mm < 0 ? !Am.before : !Am.after) && Dm instanceof HTMLElement && document.activeElement === Hm && CSS.supports("selector(:focus-visible)") && Hm.matches(":focus-visible") && Dm.focus({
-             preventScroll: !0
-           }), Um.scrollBy({
-             left: dm,
-             behavior: "smooth"
-           })
-         };
-       return (0, jm.jsxs)("div", {
- ... (104 more removed lines; see GitHub link above)
+           added: Xm,
+           removed: gm,
+           settingChanges: cm
+         } = Ym.apply(xm),
+         Km = new Set;
+       for (const am of cm)
+         for (const mm in am.settings) Km.add(mm);
+       const ym = Qm || Xm.length > 0 || gm.length > 0;
+       (ym || Km.has("hideNameSeed")) && function() {
+         const mm = new Map;
+         for (const xm of Ym.ids()) {
+           const Qm = Ym.getName(xm),
+             am = Ym.getSetting(xm, "hideNameSeed");
+           void 0 !== Qm && void 0 !== am && null !== am && mm.set(Qm, am)
```

#### 14. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L743-L927` → after: `L111-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L111-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L111-L123) · [Before (L743-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L743-L927)

```diff
-       }), [mm, Hm, Um, Am]), {
-         spaceRef: xm,
-         closing: Dm,
-         release: Bm,
-         onShelvesScroll: Pm
-       }
-     }
- 
-     function bH(mm, Hm, Um) {
-       const dm = [...mm];
-       return Um < dm.length ? [dm[Hm], dm[Um]] = [dm[Um], dm[Hm]] : dm.push(...dm.splice(Hm, 1)), dm
-     }
- 
-     function aH(mm, Hm, Um) {
-       let dm;
-       if ("shelf" === Hm.from) {
- ... (169 more removed lines; see GitHub link above)
+         am.e.replaceAll(mm)
+       }(), Fm({
+         kind: "roster",
+         members: ym,
+         settings: Km
+       })
+     })), (0, gm.k)(Om.F, (mm => {
+       const xm = (0, nm.f)(Om.F, mm);
+       if (void 0 !== xm) {
+         for (const {
+             LQ: mm,
+             CQ: Qm,
+             RQ: am
```

#### 15. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L929-L1050` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L125-L128) · [Before (L929-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L929-L1050)

```diff
-         },
-         Km = mm => {
-           const Hm = function(mm, Hm) {
-             switch (Hm.type) {
-               case "press": {
-                 if ("idle" !== mm.phase) return QH(mm, KH);
-                 const {
-                   pointerId: Um,
-                   x: dm,
-                   y: xm
-                 } = Hm;
-                 return QH({
-                   phase: "pending",
-                   pointerId: Um,
-                   startX: dm,
-                   startY: xm,
- ... (106 more removed lines; see GitHub link above)
+           of xm) cm[mm] = {
+           ...cm[mm],
+           [Qm]: am
+         };
```

#### 16. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1052` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L130-L131) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1052)

```diff
-           type: "cancel"
+           kind: "cosmetics",
+           updates: xm
```

#### 17. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1065-L1669` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L134-L137) · [Before (L1065-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1065-L1669)

```diff
-     }
- 
-     function oH(mm, Hm, Um) {
-       const [xm, Am] = (0, dm.useState)(null), [Dm, Bm] = (0, dm.useState)(null), [Pm, Lm] = (0, dm.useState)((() => window.matchMedia("(pointer: fine)").matches)), Fm = (0, dm.useRef)(void 0), hm = (0, dm.useCallback)((() => {
-         clearTimeout(Fm.current), Am(null), Bm(null)
-       }), []), bm = function(mm, Hm) {
-         const Um = (0, dm.useRef)(Hm);
-         Um.current = Hm;
-         const xm = (0, dm.useRef)(null),
-           Am = (0, dm.useCallback)((() => {
-             var mm;
-             null === (mm = xm.current) || void 0 === mm || mm.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, dm.useEffect)((() => Am), [Am]);
- ... (589 more removed lines; see GitHub link above)
+     })), (0, gm.e)((() => {
+       Ym.clear(), cm = {}, am.e.clear(), Fm({
+         kind: "reset",
+         resume: !1
```

#### 18. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1671-L1711` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L139-L142) · [Before (L1671-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1671-L1711)

```diff
-     }));
- 
-     function lm(mm) {
-       let {
-         view: Hm
-       } = mm;
-       const {
-         t: Um,
-         selectedLanguage: dm
-       } = (0, Dm.I)(), xm = null === Hm.unlockedAt;
-       return (0, bm.jsxs)(Bm.d, {
-         level: 2,
-         surface: xm ? "panel" : "card",
-         className: Am()("AchievementRow", {
-           Locked: xm
-         }),
- ... (25 more removed lines; see GitHub link above)
+     })), (0, gm.i)((() => {
+       Ym.clear(), Fm({
+         kind: "reset",
+         resume: !0
```

#### 19. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1713` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L144) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1713)

```diff
-     }
+     }))
```

#### 20. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1715-L1717` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L146-L148) · [Before (L1715-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1715-L1717)

```diff
-   45319: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Fm
+   55930: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       packetTapSource: () => em
```

#### 21. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1719-L1725` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L150-L156) · [Before (L1719-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1719-L1725)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(42411),
-       Dm = Um(1471),
-       Bm = Um(1844),
-       Pm = Um(42888),
-       Lm = Um(1361);
+     var am = Qm(2724),
+       Xm = Qm(44376),
+       Om = Qm(8514),
+       nm = Qm(44746),
+       gm = Qm(42310),
+       Ym = Qm(16),
+       cm = (Qm(1747), Qm(42745), Qm(8528));
```

#### 22. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1728-L1850` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L159-L177) · [Before (L1728-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1728-L1850)

```diff
-       let {
-         level: Hm,
-         totalXp: Um,
-         wide: dm = !1
-       } = mm;
-       const {
-         t: Fm,
-         selectedLanguage: hm
-       } = (0, Dm.I)();
-       if (!Am.e) return null;
-       const bm = hm.code,
-         am = (0, Pm.W)(Fm, bm, Hm);
-       let km;
-       return dm ? km = am : void 0 !== Um && (km = Fm("achievements:xp", {
-         xp: Um.toLocaleString(bm)
-       })), (0, Lm.jsxs)("div", {
- ... (107 more removed lines; see GitHub link above)
+       const xm = mm.host(),
+         Qm = [],
+         am = [NaN, NaN, NaN];
+       let Om = Number.MAX_SAFE_INTEGER,
+         nm = !1;
+       if (null !== xm && void 0 !== xm && xm.isCoreRunning)
+         if (xm.api.readPosition(xm.api.localId, am)) {
+           nm = xm.chunks.isLoaded(am[0], am[1], am[2]);
+           const mm = xm.api.apiView;
+           Om = Math.max(Math.abs(Xm.u.localVel(mm, 0, 0)), Math.abs(Xm.u.localVel(mm, 0, 1)), Math.abs(Xm.u.localVel(mm, 0, 2))), nm || Qm.push("the player's chunk isn't stored")
+         } else Qm.push("the local player hasn't spawned");
+       else Qm.push("no game session");
+       const gm = mm.header();
+       let Km = !0;
+       if (mm.rendererBound()) {
+         var ym, em;
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1852-L1865` → after: `L179-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L179-L190) · [Before (L1852-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1852-L1865)

```diff
-     }
-   },
-   45374: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm,
-       f: () => Am
-     });
-     var dm = Um(5127);
- 
-     function xm(mm, Hm) {
-       let Um = 0;
-       for (const Am in mm.unlocks) {
-         var xm;
-         (null === (xm = (0, dm.m)(Am)) || void 0 === xm ? void 0 : xm.scope) === Hm && Um++
+       const Fm = nm ? 0 : 1;
+       return {
+         gameState: Ym.e.get("gameState"),
+         playerChunkReady: nm,
+         pendingChunks: Fm,
+         pendingByQueue: {
+           playerChunk: Fm
+         },
+         sceneReady: Km,
+         notReady: Qm,
+         playerPosition: am,
+         playerSpeed: Om
```

#### 24. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1871-L2063` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L204-L206) · [Before (L1871-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L1871-L2063)

```diff
-       const {
-         creatorSet: Hm
-       } = mm, Um = [];
-       if (Hm) {
-         const {
-           scope: Am,
-           name: Dm
-         } = Hm.game, Bm = Hm.achievements.map((Hm => {
-           const Um = (0, dm.h)(Am, Hm.id),
-             xm = Object.hasOwn(mm.unlocks, Um) ? mm.unlocks[Um] : null,
-             Dm = Object.hasOwn(mm.counters, Um) ? mm.counters[Um] : 0;
-           return {
-             key: Um,
-             scope: Am,
-             id: Hm.id,
-             title: Hm.title,
- ... (177 more removed lines; see GitHub link above)
+       const xm = () => {
+           const mm = (0, gm.g)();
+           return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
```

#### 25. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2065-L2073` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L208) · [Before (L2065-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2065-L2073)

```diff
-         am = async mm => {
-           if (mm.length > 0) {
-             const Um = await Hm.claim(mm);
-             bm((mm => ({
-               ...mm,
-               claimed: [...mm.claimed, ...Um]
-             })))
-           }
-         };
+         Qm = [0, 0, 0];
```

#### 26. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2075-L2078` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L210-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L210-L221) · [Before (L2075-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2075-L2078)

```diff
-         snapshot: hm,
-         saveShowcase: async mm => {
-           const Um = await Hm.saveShowcase(mm);
-           bm((mm => ({
+         loadState: () => {
+           const Qm = Km({
+               host: gm.g,
+               ...mm
+             }),
+             am = xm(),
+             [Om, nm, Ym] = Qm.playerPosition;
+           let cm = 0;
+           if (am && Number.isFinite(Om) && Number.isFinite(nm) && Number.isFinite(Ym))
+             for (const [mm, xm, gm] of ym) am.chunks.isLoaded(Om + mm * Xm.I, nm + xm * Xm.I, Ym + gm * Xm.I) || cm++;
+           else cm = 1;
+           return {
```

#### 27. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2080-L2081` → after: `L223-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L223-L229) · [Before (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2080-L2081)

```diff
-             showcase: Um
-           })))
+             pendingChunks: cm,
+             pendingByQueue: {
+               ...Qm.pendingByQueue,
+               toRequest: cm,
+               pending: 0
+             }
+           }
```

#### 28. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2083-L2087` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L231-L242) · [Before (L2083-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2083-L2087)

```diff
-         claims: {
-           claim: am,
-           claimAll: () => {
-             var mm;
-             return am(null !== (mm = null === hm || void 0 === hm ? void 0 : hm.claimable) && void 0 !== mm ? mm : [])
+         ticksRun: () => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.header()) || void 0 === Qm ? void 0 : Qm.tickIndex) && void 0 !== xm ? xm : null
+         },
+         pose: () => {
+           const mm = xm();
+           if (null === mm || void 0 === mm || !mm.api.readPosition(mm.api.localId, Qm)) return null;
+           const am = mm.api.apiView;
+           return {
+             p: [Qm[0], Qm[1], Qm[2]],
+             h: Xm.u.heading(am, 0),
+             pi: Xm.u.pitch(am, 0)
```

#### 29. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2135-L2141` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L245-L249) · [Before (L2135-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2135-L2141)

```diff
-         sm = mm => {
-           var Hm;
-           const dm = Um.current,
-             xm = Lm.current.get(mm);
-           void 0 !== xm && (!0 !== (null === (Hm = Im.current) || void 0 === Hm ? void 0 : Hm.call(Im, xm)) && (null === xm.previousElementSibling ? dm.scrollTop = 0 : xm.scrollIntoView({
-             block: "start"
-           })), am.current = dm.scrollTop)
+         eye: () => {
+           const mm = xm();
+           if (!mm) return null;
+           const Qm = mm.api.apiView;
+           return [Xm.u.Amm(Qm, 0, 0), Xm.u.Amm(Qm, 0, 1), Xm.u.Amm(Qm, 0, 2)]
```

#### 30. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2143-L2144` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L251-L253) · [Before (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2143-L2144)

```diff
-         pm = () => {
-           null !== bm.current && sm(bm.current)
+         look: mm => {
+           const Qm = xm();
+           return !!Qm && (Qm.clientApi.turnCamera([mm[0], mm[1], mm[2]], 0), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2146-L2158` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L255-L258) · [Before (L2146-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2146-L2158)

```diff
-         Mm = () => {
-           const mm = Um.current,
-             dm = mm.getBoundingClientRect().top,
-             xm = Hm.map((mm => {
-               var Hm, Um;
-               return (null !== (Hm = null === (Um = Lm.current.get(mm)) || void 0 === Um ? void 0 : Um.getBoundingClientRect().top) && void 0 !== Hm ? Hm : 1 / 0) - dm
-             })),
-             Am = null === Bm && mm.scrollTop + mm.clientHeight >= mm.scrollHeight - 1;
-           Rm(Hm[function(mm, Hm) {
-             if (Hm) return mm.length - 1;
-             const Um = mm.findLastIndex((mm => mm <= 1));
-             return Math.max(0, Um)
-           }(xm, Am)])
+         move: mm => {
+           var Qm;
+           const am = xm();
+           return null !== (Qm = null === am || void 0 === am ? void 0 : am.padMove(mm.x, mm.y, mm.speed, mm.headingOffset, mm.padBits, 0)) && void 0 !== Qm && Qm
```

#### 32. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2160-L2179` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L260-L262) · [Before (L2160-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2160-L2179)

```diff
-         Km = () => {
-           null !== bm.current && (Nm(null), Mm())
-         };
-       (0, dm.useLayoutEffect)((() => {
-         null === bm.current || Hm.includes(bm.current) || Km()
-       })), (0, dm.useLayoutEffect)((() => {
-         const mm = bm.current;
-         null !== mm && (null === Bm || Hm.indexOf(Bm) < Hm.indexOf(mm)) && sm(mm)
-       }), [Dm]), (0, dm.useEffect)((() => {
-         const mm = new ResizeObserver(pm);
-         return mm.observe(Um.current), mm.observe(xm.current), () => {
-           mm.disconnect()
-         }
-       }), []);
-       const Qm = (0, dm.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         blockAt: (mm, Qm, am) => {
+           const Xm = xm();
+           return Xm ? Xm.chunks.qY(mm, Qm, am) : null
```

#### 33. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2181-L2186` → after: `L264-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L264-L268) · [Before (L2181-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2181-L2186)

```diff
-         placeHeld: pm,
-         sectionRef: mm => {
-           let Hm = Qm.current.get(mm);
-           return void 0 === Hm && (Hm = Hm => {
-             Hm ? Lm.current.set(mm, Hm) : Lm.current.delete(mm)
-           }, Qm.current.set(mm, Hm)), Hm
+         roomPlayers: () => nm.e.ids().length,
+         otherPlayerNames: () => {
+           var mm;
+           const Qm = null === (mm = xm()) || void 0 === mm ? void 0 : mm.api.localId;
+           return nm.e.ids().filter((mm => +mm !== Qm)).map((mm => nm.e.getName(mm))).filter((mm => !!mm))
```
