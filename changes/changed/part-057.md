# Changed — Bundle Modifications Report (Part 057 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `57 / 134` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 056](part-056.md) · [Part 058 →](part-058.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (522 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 196. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7118` → after: `L3340-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3340-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3340-L3379) · [Before (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7118)

```diff
-             this._onInputChanged(be.Keyboard, 0, Pe)
+             if (!1 !== Lr.updatePositionsArray && pr === Cr.m.PositionKind) {
+               const rr = this._internalAbstractMeshDataInfo._positions || [],
+                 Lr = rr.length;
+               if (rr.length = tr.length / 3, Lr < rr.length)
+                 for (let tr = Lr; tr < rr.length; tr++) rr[tr] = new Kr.r;
+               for (let pr = 0, sr = 0; pr < rr.length; pr++, sr += 3) rr[pr].jtr(tr[sr], tr[sr + 1], tr[sr + 2]);
+               this._internalAbstractMeshDataInfo._positions = rr
+             }
+             return tr
+           }
+           getNormalsData() {
+             let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+               Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             return this._getData({
+               applySkeleton: rr,
+               applyMorph: Lr,
+ ... (24 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7120-L7205` → after: `L3381-L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3381-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3381-L3470) · [Before (L7120-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7120-L7205)

```diff
-         }, this._keyboardBlurEvent = () => {
-           if (this._keyboardActive) {
-             const ee = this._inputs[be.Keyboard][0];
-             for (let Me = 0; Me < ee.length; Me++)
-               if (0 !== ee[Me]) {
-                 ee[Me] = 0;
-                 const Pe = le.CreateDeviceEvent(be.Keyboard, 0, Me, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(be.Keyboard, 0, Pe)
-               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
-           }
-         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
-       }
-       _handlePointerActions() {
-         this._maxTouchPoints = (0, Ze.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
-         for (let Be = 0; Be < this._maxTouchPoints; Be++) this._activeTouchIds[Be] = -1;
-         this._pointerMoveEvent = ee => {
- ... (70 more removed lines; see GitHub link above)
+           _afterComputeWorldMatrix() {
+             this.sa || (this._boundingInfoIsDirty = !0)
+           }
+           isInFrustum(rr) {
+             return this.YG().isInFrustum(rr, this.cullingStrategy)
+           }
+           isCompletelyInFrustum(rr) {
+             return this.YG().isCompletelyInFrustum(rr)
+           }
+           xSr(rr) {
+             let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+               tr = arguments.length > 2 ? arguments[2] : void 0;
+             const pr = this.YG(),
+               sr = rr.YG();
+             if (pr.intersects(sr, Lr)) return !0;
+             if (tr)
+ ... (74 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7218-L7229` → after: `L3473-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3473-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3473-L3518) · [Before (L7218-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7218-L7229)

```diff
-           });
-           this._elementToAttachTo.addEventListener("test", Me, Pe), this._elementToAttachTo.removeEventListener("test", Me, Pe)
-         } catch (Pe) {}
-         this._pointerBlurEvent = () => {
-           if (this.isDeviceAvailable(be.Mouse)) {
-             const ee = this._inputs[be.Mouse][0];
-             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
-             for (let Me = ve.LeftClick; Me <= ve.BrowserForward; Me++)
-               if (1 === ee[Me]) {
-                 ee[Me] = 0;
-                 const Pe = le.CreateDeviceEvent(be.Mouse, 0, Me, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(be.Mouse, 0, Pe)
+             if (!ar) return br.hit = !0, br.pickedMesh = this, br.distance = Kr.r.Distance(rr.origin, Nr.sSr.center), br.subMeshId = -1, br;
+             for (let Kr = 0; Kr < Br; Kr++) {
+               const pr = qr.data[Kr];
+               if (Br > 1 && !Cr && !pr.canIntersects(rr)) continue;
+               const sr = pr.intersects(rr, this._positions, this.zKr(), Lr, tr);
+               if (sr && (Lr || !yr || sr.distance < yr.distance) && (yr = sr, yr.subMeshId = pr._id, yr._internalSubMeshId = Kr, Lr)) break
+             }
+             if (yr) {
+               const Lr = sr ?? this.getWorldMatrix(),
+                 tr = Kr.k.ra[0],
+                 pr = Kr.k.ra[1];
+               Kr.r.TransformCoordinatesToRef(rr.origin, Lr, tr), rr.direction.scaleToRef(yr.distance, pr);
+               const Cr = Kr.r.TransformNormal(pr, Lr).addInPlace(tr);
+               return br.hit = !0, br.distance = Kr.r.Distance(tr, Cr), br.pickedPoint = Cr, br.pickedMesh = this, br.bu = yr.bu || 0, br.bv = yr.bv || 0, br.subMeshFaceId = yr.faceId, br.faceId = yr.faceId + qr.data[yr._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
+             }
+             return br
+ ... (30 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7231-L7239` → after: `L3520-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3520-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3520-L3559) · [Before (L7231-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7231-L7239)

```diff
-           }
-           if (this.isDeviceAvailable(be.Touch)) {
-             const ee = this._inputs[be.Touch];
-             for (let Me = 0; Me < this._activeTouchIds.length; Me++) {
-               const Pe = this._activeTouchIds[Me];
-               if (this._elementToAttachTo.hasPointerCapture?.(Pe) && this._elementToAttachTo.releasePointerCapture(Pe), -1 !== Pe && 1 === ee[Me]?.[ve.LeftClick]) {
-                 ee[Me][ve.LeftClick] = 0;
-                 const Be = le.CreateDeviceEvent(be.Touch, Me, ve.LeftClick, 0, this, this._elementToAttachTo, Pe);
-                 this._onInputChanged(be.Touch, Me, Be), this._activeTouchIds[Me] = -1, this._onDeviceDisconnected(be.Touch, Me)
+             }
+             this.releaseSubMeshes(pr._isDisposing);
+             const Kr = pr.zB();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Kr.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Kr.wipeCaches(), pr.Tm(this), this._parentContainer) {
+               const rr = this._parentContainer.meshes.indexOf(this);
+               rr > -1 && this._parentContainer.meshes.splice(rr, 1), this._parentContainer = null
+             }
+             if (tr && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !rr)
+               for (Lr = 0; Lr < pr.mY.length; Lr++) pr.mY[Lr].emitter === this && (pr.mY[Lr].dispose(), Lr--);
+             this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuil … [truncated]
+           }
+           _initFacetData() {
+             const rr = this._internalAbstractMeshDataInfo._facetData;
+             rr.facetNormals || (rr.facetNormals = []), rr.facetPositions || (rr.facetPositions = []), rr.facetPartitioning || (rr.facetPartitioning = new Array), rr.facetNb = this.zKr().length / 3 | 0, rr.partitioningSubdivisions = rr.partitioningSubdivisions ? rr.partitioningSub … [truncated]
+             for (let Lr = 0; Lr < rr.facetNb; Lr++) rr.facetNormals[Lr] = Kr.r.Zero(), rr.facetPositions[Lr] = Kr.r.Zero();
+             return rr.facetDataEnabled = !0, this
+ ... (24 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7243-L7250` → after: `L3670-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3670-L3674) · [Before (L7243-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7243-L7250)

```diff
-         }, this._pointerWheelEvent = ee => {
-           const Me = be.Mouse;
-           this._inputs[Me] || (this._inputs[Me] = []), this._inputs[Me][0] || (this._pointerActive = !0, this._registerDevice(Me, 0, Ve));
-           const Pe = this._inputs[Me][0];
-           if (Pe) {
-             Pe[ve.MouseWheelX] = ee.deltaX || 0, Pe[ve.MouseWheelY] = ee.deltaY || ee.wheelDelta || 0, Pe[ve.MouseWheelZ] = ee.deltaZ || 0;
-             const Be = ee;
-             void 0 === ee.pointerId && (ee.pointerId = this._mouseId), 0 !== Pe[ve.MouseWheelX] && (Be.inputIndex = ve.MouseWheelX, this._onInputChanged(Me, 0, Be)), 0 !== Pe[ve.MouseWheelY] && (Be.inputIndex = ve.MouseWheelY, this._onInputChanged(Me, 0, Be)), 0 !== Pe[ve.MouseWh … [truncated]
+           alignWithNormal(rr, Lr) {
+             Lr || (Lr = jr.d.Y);
+             const tr = Kr.k.ra[0],
+               pr = Kr.k.ra[1];
+             return Kr.r.CrossToRef(Lr, rr, pr), Kr.r.CrossToRef(rr, pr, tr), this.rotationQuaternion ? Kr.e.RotationQuaternionFromAxisToRef(tr, rr, pr, this.rotationQuaternion) : Kr.r.RotationFromAxisToRef(tr, rr, pr, this.rotation), this
```

#### 201. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7252-L7259` → after: `L3676-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3676-L3677) · [Before (L7252-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7252-L7259)

```diff
-         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ee => {
-           ee.buttons > 1 && this._pointerCancelEvent(ee)
-         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
-           passive: !1
-         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
-           if (this.isDeviceAvailable(be.Mouse)) {
-             const ee = this._inputs[be.Mouse][0];
-             ee[ve.MouseWheelX] = 0, ee[ve.MouseWheelY] = 0, ee[ve.MouseWheelZ] = 0
+           _checkOcclusionQuery() {
+             return !1
```

#### 202. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7261-L7270` → after: `L3679-L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3679-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3679-L3680) · [Before (L7261-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7261-L7270)

```diff
-         }))
-       }
-       _handleGamepadActions() {
-         this._gamepadConnectedEvent = ee => {
-           this._addGamePad(ee.gamepad)
-         }, this._gamepadDisconnectedEvent = ee => {
-           if (this._gamepads) {
-             const Me = this._getGamepadDeviceType(ee.gamepad.id),
-               Pe = ee.gamepad.index;
-             this._unregisterDevice(Me, Pe), delete this._gamepads[Pe]
+           disableEdgesRendering() {
+             throw (0, er.k)("EdgesRenderer")
```

#### 203. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7272` → after: `L3682-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3682-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3682-L3736) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7272)

```diff
-         }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
+           enableEdgesRendering(rr, Lr, tr) {
+             throw (0, er.k)("EdgesRenderer")
+           }
+           getConnectedParticleSystems() {
+             return this._scene.mY.filter((rr => rr.emitter === this))
+           }
+         }, (() => {
+           const tr = "function" === typeof Symbol && Symbol.metadata ? Object.create(yr[Symbol.metadata] ?? null) : void 0;
+           Lr = [cr.j.filter((function() {
+             return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && ! … [truncated]
+           }))], (0, pr.h)(rr, null, Lr, {
+             kind: "method",
+             name: "_ApplySkeleton",
+             static: !0,
+             private: !1,
+             access: {
+ ... (39 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7274-L7279` → after: `L3738-L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3738-L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3738-L3739) · [Before (L7274-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7274-L7279)

```diff
-       _updateDevice(ee, Me, Pe) {
-         const Be = navigator.getGamepads()[Me];
-         if (Be && ee === this._gamepads[Me]) {
-           const fe = this._inputs[ee][Me];
-           Pe >= Be.buttons.length ? fe[Pe] = Be.axes[Pe - Be.buttons.length].valueOf() : fe[Pe] = Be.buttons[Pe].value
-         }
+       set boundingBias(rr) {
+         this._boundingBias ? this._boundingBias.gJ(rr) : this._boundingBias = rr.clone(), this._updateBoundingInfo(!0, null)
```

#### 205. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7281-L7282` → after: `L3741-L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3741-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3741-L3743) · [Before (L7281-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7281-L7282)

```diff
-       _getGamepadDeviceType(ee) {
-         return -1 !== ee.indexOf("054c") ? -1 !== ee.indexOf("0ce6") ? be.DualSense : be.DualShock : -1 !== ee.indexOf("Xbox One") || -1 !== ee.search("Xbox 360") || -1 !== ee.search("xinput") || -1 !== ee.indexOf("045e") && -1 === ee.indexOf("Surface Dock") ? be.Xbox : -1 !== ee … [truncated]
+       static CreateGeometryForMesh(rr) {
+         const Lr = new Zr(Zr.RandomId(), rr.rM());
+         return Lr.applyToMesh(rr), Lr
```

#### 206. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7284-L7286` → after: `L3745-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3745-L3746) · [Before (L7284-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7284-L7286)

```diff
-       _getPointerType(ee) {
-         let Me = be.Mouse;
-         return ("touch" === ee.pointerType || "pen" === ee.pointerType || ee.touches) && (Me = be.Touch), Me
+       get meshes() {
+         return this._meshes
```

#### 207. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7288-L7292` → after: `L3748-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3748-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3748-L3755) · [Before (L7288-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7288-L7292)

```diff
-     }
-     class Le {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.deviceType = Me, this.deviceSlot = Pe, this.onInputChangedObservable = new Ne.d, this._deviceInputSystem = ee
+       constructor(rr, Lr, tr) {
+         let sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
+           minimum: new pr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new pr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Lr || Br.c.LastCreatedScene, this._scene && (this.id = rr, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 208. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7294-L7295` → after: `L3757-L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3757-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3757-L3758) · [Before (L7294-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7294-L7295)

```diff
-       getInput(ee) {
-         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ee)
+       get extend() {
+         return this._extend
```

#### 209. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7297-L7330` → after: `L3760-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3760-L3761) · [Before (L7297-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7297-L7330)

```diff
-     }
-     class Ce {
-       constructor(ee) {
-         this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ee => {
-           for (let Me = 0; Me < this._devices.length; Me++) {
-             const Pe = this._devices[Me];
-             for (const Be in Pe) {
-               const Pe = +Be;
-               ee._addDevice(new Le(this._deviceInputSystem, Me, Pe))
-             }
-           }
-           this._registeredManagers.push(ee)
-         }, this.unregisterManager = ee => {
-           const Me = this._registeredManagers.indexOf(ee);
-           Me > -1 && this._registeredManagers.splice(Me, 1)
-         };
- ... (18 more removed lines; see GitHub link above)
+       rM() {
+         return this._scene
```

#### 210. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7332-L7333` → after: `L3763-L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3763-L3764) · [Before (L7332-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7332-L7333)

```diff
-       dispose() {
-         this._deviceInputSystem.dispose()
+       zB() {
+         return this._engine
```

#### 211. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7335-L7342` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3766-L3767) · [Before (L7335-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7335-L7342)

```diff
-     }
-     class We {
-       getDeviceSource(ee, Me) {
-         if (void 0 === Me) {
-           if (void 0 === this._firstDevice[ee]) return null;
-           Me = this._firstDevice[ee]
-         }
-         return this._devices[ee] && void 0 !== this._devices[ee][Me] ? this._devices[ee][Me] : null
+       isReady() {
+         return 1 === this.delayLoadState || 0 === this.delayLoadState
```

#### 212. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7344-L7345` → after: `L3769-L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3769-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3769-L3772) · [Before (L7344-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7344-L7345)

```diff
-       getDeviceSources(ee) {
-         return this._devices[ee] ? this._devices[ee].filter((ee => !!ee)) : []
+       get doNotSerialize() {
+         for (let rr = 0; rr < this._meshes.length; rr++)
+           if (!this._meshes[rr].doNotSerialize) return !1;
+         return !0
```

#### 213. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7347-L7354` → after: `L3774-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3774-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3774-L3779) · [Before (L7347-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7347-L7354)

```diff
-       constructor(ee) {
-         const Me = Object.keys(be).length / 2;
-         this._devices = new Array(Me), this._firstDevice = new Array(Me), this._engine = ee, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Ce(ee)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Ne.d((ee => {
-           for (const Me of this._devices)
-             if (Me)
-               for (const Pe of Me) Pe && this.onDeviceConnectedObservable.notifyObserver(ee, Pe)
-         })), this.onDeviceDisconnectedObservable = new Ne.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ee.zW.add((() => {
-           this.dispose()
+       _rebuild() {
+         this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
+         const rr = new Set;
+         for (const Lr in this._vertexBuffers) rr.add(this._vertexBuffers[Lr].getWrapperBuffer());
+         rr.forEach((rr => {
+           rr._rebuild()
```

#### 214. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7357-L7365` → after: `L3782-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3782-L3783) · [Before (L7357-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7357-L7365)

```diff
-       dispose() {
-         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
-       }
-       _addDevice(ee) {
-         this._devices[ee.deviceType] || (this._devices[ee.deviceType] = []), this._devices[ee.deviceType][ee.deviceSlot] || (this._devices[ee.deviceType][ee.deviceSlot] = ee, this._updateFirstDevices(ee.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ee)
-       }
-       _removeDevice(ee, Me) {
-         const Pe = this._devices[ee]?.[Me];
-         this.onDeviceDisconnectedObservable.notifyObservers(Pe), this._devices[ee]?.[Me] && delete this._devices[ee][Me], this._updateFirstDevices(ee)
+       setAllVerticesData(rr, Lr) {
+         rr.applyToGeometry(this, Lr), this._notifyUpdate()
```

#### 215. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7367-L7389` → after: `L3785-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3785-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3785-L3813) · [Before (L7367-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7367-L7389)

```diff
-       _onInputChanged(ee, Me, Pe) {
-         this._devices[ee]?.[Me]?.onInputChangedObservable.notifyObservers(Pe)
-       }
-       _updateFirstDevices(ee) {
-         switch (ee) {
-           case be.Keyboard:
-           case be.Mouse:
-             this._firstDevice[ee] = 0;
-             break;
-           case be.Touch:
-           case be.DualSense:
-           case be.DualShock:
-           case be.Xbox:
-           case be.Switch:
-           case be.Generic: {
-             delete this._firstDevice[ee];
- ... (7 more removed lines; see GitHub link above)
+       setVerticesData(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = arguments.length > 3 ? arguments[3] : void 0;
+         tr && Array.isArray(Lr) && (Lr = new Float32Array(Lr));
+         const sr = new Cr.m(this._engine, Lr, rr, {
+           updatable: tr,
+           postponeInternalCreation: 0 === this._meshes.length,
+           stride: pr,
+           label: "Geometry_" + this.id + "_" + rr
+         });
+         this.setVerticesBuffer(sr)
+       }
+       removeVerticesData(rr) {
+         this._vertexBuffers[rr] && (this._vertexBuffers[rr].dispose(), delete this._vertexBuffers[rr]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
+       }
+       setVerticesBuffer(rr) {
+ ... (13 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7393-L7409` → after: `L3818-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3818-L3821) · [Before (L7393-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7393-L7409)

```diff
-     }
-     var Ye = Pe(43192);
-     class Te {
-       constructor() {
-         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
-       }
-       get singleClick() {
-         return this._singleClick
-       }
-       get RQ() {
-         return this._doubleClick
-       }
-       get hasSwiped() {
-         return this._hasSwiped
-       }
-       get ignore() {
- ... (1 more removed lines; see GitHub link above)
+       updateVerticesDataDirectly(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const sr = this.getVertexBuffer(rr);
+         sr && (sr.updateDirectly(Lr, tr, pr), this._notifyUpdate(rr))
```

#### 217. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7411-L7412` → after: `L3823-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3823-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3823-L3826) · [Before (L7411-L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7411-L7412)

```diff
-       set singleClick(ee) {
-         this._singleClick = ee
+       updateVerticesData(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const pr = this.getVertexBuffer(rr);
+         pr && (pr.update(Lr), rr === Cr.m.PositionKind && this._updateBoundingInfo(tr, Lr), this._notifyUpdate(rr))
```

#### 218. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7414-L7415` → after: `L3828-L3836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3828-L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3828-L3836) · [Before (L7414-L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7414-L7415)

```diff
-       set RQ(ee) {
-         this._doubleClick = ee
+       _updateBoundingInfo(rr, Lr) {
+         if (rr && this._updateExtend(Lr), this._resetPointsArrayCache(), rr) {
+           const rr = this._meshes;
+           for (const Lr of rr) {
+             Lr.hasBoundingInfo ? Lr.YG().reConstruct(this._extend.minimum, this._extend.maximum) : Lr.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
+             const rr = Lr.hY;
+             for (const Lr of rr) Lr.refreshBoundingInfo()
+           }
+         }
```

#### 219. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7417-L7418` → after: `L3838-L3846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3838-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3838-L3846) · [Before (L7417-L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7417-L7418)

```diff
-       set hasSwiped(ee) {
-         this._hasSwiped = ee
+       _bind(rr, Lr, tr, pr) {
+         if (!rr) return;
+         void 0 === Lr && (Lr = this._indexBuffer);
+         const sr = this.getVertexBuffers();
+         if (!sr) return;
+         if (Lr != this._indexBuffer || !this._vertexArrayObjects && !pr) return void this._engine.bindBuffers(sr, Lr, rr, tr);
+         const Kr = pr || this._vertexArrayObjects,
+           Cr = this._engine;
+         Kr[rr.key] || (Kr[rr.key] = Cr.recordVertexArrayObject(sr, Lr, rr, tr)), Cr.bindVertexArrayObject(Kr[rr.key], Lr)
```

#### 220. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7420-L7421` → after: `L3848-L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3848-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3848-L3849) · [Before (L7420-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7420-L7421)

```diff
-       set ignore(ee) {
-         this._ignore = ee
+       getTotalVertices() {
+         return this.isReady() ? this._totalVertices : 0
```

#### 221. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7423-L7426` → after: `L3851-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3851-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3851-L3853) · [Before (L7423-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7423-L7426)

```diff
-     }
-     class xe {
-       constructor(ee) {
-         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+       getVerticesData(rr, Lr, tr) {
+         const pr = this.getVertexBuffer(rr);
+         return pr ? pr.getFloatData(this._totalVertices, tr || Lr && 1 !== this._meshes.length) : null
```

#### 222. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7428-L7429` → after: `L3855-L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3855-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3855-L3860) · [Before (L7428-L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7428-L7429)

```diff
-       get meshUnderPointer() {
-         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
+       copyVerticesData(rr, Lr) {
+         const tr = this.getVertexBuffer(rr);
+         if (!tr) return;
+         Lr[rr] || (Lr[rr] = new Float32Array(this._totalVertices * tr.getSize()));
+         const pr = tr.getData();
+         pr && (0, er.g)(pr, tr.getSize(), tr.type, tr.byteOffset, tr.byteStride, tr.normalized, this._totalVertices, Lr[rr])
```

#### 223. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7431-L7432` → after: `L3862-L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3862-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3862-L3864) · [Before (L7431-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7431-L7432)

```diff
-       getMeshUnderPointerByPointerId(ee) {
-         return this._meshUnderPointerId[ee] || null
+       isVertexBufferUpdatable(rr) {
+         const Lr = this._vertexBuffers[rr];
+         return !!Lr && Lr.isUpdatable()
```

#### 224. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7434-L7435` → after: `L3866-L3867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3866-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3866-L3867) · [Before (L7434-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7434-L7435)

```diff
-       get unTranslatedPointer() {
-         return new Ue.s(this._unTranslatedPointerX, this._unTranslatedPointerY)
+       getVertexBuffer(rr) {
+         return this.isReady() ? this._vertexBuffers[rr] : null
```

#### 225. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7437-L7438` → after: `L3869-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3869-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3869-L3870) · [Before (L7437-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7437-L7438)

```diff
-       get pointerX() {
-         return this._pointerX
+       getVertexBuffers() {
+         return this.isReady() ? this._vertexBuffers : null
```

#### 226. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7440-L7441` → after: `L3872-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3872-L3873) · [Before (L7440-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7440-L7441)

```diff
-       set pointerX(ee) {
-         this._pointerX = ee
+       isVerticesDataPresent(rr) {
+         return this._vertexBuffers ? void 0 !== this._vertexBuffers[rr] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(rr)
```

#### 227. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7443-L7444` → after: `L3875-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3875-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3875-L3882) · [Before (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7443-L7444)

```diff
-       get pointerY() {
-         return this._pointerY
+       getVerticesDataKinds() {
+         const rr = [];
+         let Lr;
+         if (!this._vertexBuffers && this._delayInfo)
+           for (Lr in this._delayInfo) rr.push(Lr);
+         else
+           for (Lr in this._vertexBuffers) rr.push(Lr);
+         return rr
```

#### 228. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7446-L7447` → after: `L3884-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3884-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3884-L3897) · [Before (L7446-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7446-L7447)

```diff
-       set pointerY(ee) {
-         this._pointerY = ee
+       updateIndices(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this._indexBuffer)
+           if (this._indexBufferIsUpdatable) {
+             const pr = rr.length !== this._indices.length;
+             if (tr || (this._indices = rr.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, rr, Lr), pr)
+               for (const rr of this._meshes) rr._createGlobalSubMesh(!0)
+           } else this.setIndices(rr, null, !0)
+       }
+       setIndexBuffer(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = rr, this._totalVertices = Lr, this._totalIndices = tr, rr.is32Bits = null === pr ? Lr > 65535 : pr;
+         for (const sr of this._meshes) sr._createGlobalSubMesh(!0), sr.synchronizeInstances();
+         this._notifyUpdate()
```

#### 229. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7449-L7451` → after: `L3899-L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3899-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3899-L3905) · [Before (L7449-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7449-L7451)

```diff
-       _updatePointerPosition(ee) {
-         const Me = this._scene.xd().getInputElementClientRect();
-         Me && (this._pointerX = ee.clientX - Me.left, this._pointerY = ee.clientY - Me.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
+       setIndices(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = rr, this._indexBufferIsUpdatable = tr, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, tr, "Geometry_" + this.id + "_Index … [truncated]
+         for (const sr of this._meshes) sr._createGlobalSubMesh(!pr), sr.synchronizeInstances();
+         this._notifyUpdate()
```

#### 230. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7453-L7465` → after: `L3907-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3907-L3908) · [Before (L7453-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7453-L7465)

```diff
-       _processPointerMove(ee, Me) {
-         const Pe = this._scene,
-           Be = Pe.xd(),
-           fe = Be.getInputElement();
-         fe && (fe.tabIndex = Be.canvasTabIndex, Pe.doNotHandleCursors || (fe.style.cursor = Pe.defaultCursor)), this._setCursorAndPointerOverMesh(ee, Me, Pe);
-         for (const Qe of Pe._pointerMoveStage) {
-           ee = ee || this._pickMove(Me);
-           const Pe = !!ee?.pickedMesh;
-           ee = Qe.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ee, Pe, fe)
-         }
-         const Ee = Me.inputIndex >= ve.MouseWheelX && Me.inputIndex <= ve.MouseWheelZ ? Ie.c.POINTERWHEEL : Ie.c.POINTERMOVE;
-         let Ne;
-         Pe.onPointerMove && (ee = ee || this._pickMove(Me), Pe.onPointerMove(Me, ee, Ee)), ee ? (Ne = new Ie.e(Ee, Me, ee), this._setRayOnPointerInfo(ee, Me)) : (Ne = new Ie.e(Ee, Me, null, this), this._movePointerInfo = Ne), Pe.onPointerObservable.hasObservers() && Pe.onPointerO … [truncated]
+       getTotalIndices() {
+         return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
```

#### 231. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7467-L7469` → after: `L3910-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3910-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3910-L3913) · [Before (L7467-L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7467-L7469)

```diff
-       _setRayOnPointerInfo(ee, Me) {
-         const Pe = this._scene;
-         ee && Ye.c._IsPickingAvailable && (ee.ray || (ee.ray = Pe.createPickingRay(Me.offsetX, Me.offsetY, Ue.e.Identity(), Pe.activeCamera)))
+       zKr(rr, Lr) {
+         if (!this.isReady()) return null;
+         const tr = this._indices;
+         return Lr || rr && 1 !== this._meshes.length ? tr.slice() : tr
```

#### 232. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7471-L7472` → after: `L3915-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3915-L3916) · [Before (L7471-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7471-L7472)

```diff
-       _addCameraPointerObserver(ee, Me) {
-         return this._cameraObserverCount++, this._scene.onPointerObservable.add(ee, Me)
+       getIndexBuffer() {
+         return this.isReady() ? this._indexBuffer : null
```

#### 233. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7474-L7475` → after: `L3918-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3918-L3920) · [Before (L7474-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7474-L7475)

```diff
-       _removeCameraPointerObserver(ee) {
-         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ee)
+       _releaseVertexArrayObject() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         rr && this._vertexArrayObjects && this._vertexArrayObjects[rr.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[rr.key]), delete this._vertexArrayObjects[rr.key])
```

#### 234. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7477-L7478` → after: `L3922-L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3922-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3922-L3924) · [Before (L7477-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7477-L7478)

```diff
-       _checkForPicking() {
-         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+       releaseForMesh(rr, Lr) {
+         const tr = this._meshes,
+           pr = tr.indexOf(rr); - 1 !== pr && (tr.splice(pr, 1), this._vertexArrayObjects && rr._invalidateInstanceVertexArrayObject(), rr._geometry = null, 0 === tr.length && Lr && this.dispose())
```

#### 235. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7480-L7483` → after: `L3926-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3926-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3926-L3931) · [Before (L7480-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7480-L7483)

```diff
-       _checkPrePointerObservable(ee, Me, Pe) {
-         const Be = this._scene,
-           fe = new Ie.d(Pe, Me, this._unTranslatedPointerX, this._unTranslatedPointerY);
-         return ee && (fe.originalPickingInfo = ee, fe.ray = ee.ray, "xr-near" === Me.pointerType && ee.originMesh && (fe.nearInteractionPickingInfo = ee)), Be.onPrePointerObservable.notifyObservers(fe, Pe), !!fe.skipOnPointerObservable
+       applyToMesh(rr) {
+         if (rr._geometry === this) return;
+         const Lr = rr._geometry;
+         Lr && Lr.releaseForMesh(rr), this._vertexArrayObjects && rr._invalidateInstanceVertexArrayObject();
+         const tr = this._meshes;
+         rr._geometry = this, rr._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), tr.push(rr), this.isReady() ? this._applyToMesh(rr) : this._boundingInfo && rr.setBoundingInfo(this._boundingInfo)
```

#### 236. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7485-L7547` → after: `L3933-L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3933-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3933-L3942) · [Before (L7485-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7485-L7547)

```diff
-       _pickMove(ee) {
-         const Me = this._scene,
-           Pe = Me.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, Me.pointerMovePredicate, Me.pointerMoveFastCheck, Me.cameraToUseForPointers, Me.pointerMoveTrianglePredicate);
-         return this._setCursorAndPointerOverMesh(Pe, ee, Me), Pe
-       }
-       _updateMeshUnderPointer() {
-         const ee = this._scene;
-         if (!ee.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ee.skipPointerMovePicking || !ee.cameraToUseForPointers && !ee.activeCamera) return;
-         this._ensurePointerMovePredicate();
-         const Me = this._pointerX,
-           Pe = this._pointerY,
-           Be = this._unTranslatedPointerX,
-           fe = this._unTranslatedPointerY;
-         for (const Ee of this._latestPointerMoveEvents.values()) this._pointerX = Ee.pointerX, this._pointerY = Ee.pointerY, this._unTranslatedPointerX = Ee.unTranslatedPointerX, this._unTranslatedPointerY = Ee.unTranslatedPointerY, this._pickMove(Ee.event);
-         this._pointerX = Me, this._pointerY = Pe, this._unTranslatedPointerX = Be, this._unTranslatedPointerY = fe
-       }
- ... (47 more removed lines; see GitHub link above)
+       _updateExtend() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
+           minimum: this._boundingInfo.minimum.clone(),
+           maximum: this._boundingInfo.maximum.clone()
+         };
+         else {
+           if (!rr && (rr = this.getVerticesData(Cr.m.PositionKind), !rr)) return;
+           this._extend = (0, qr.c)(rr, 0, this._totalVertices, this.boundingBias, 3)
+         }
```

#### 237. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7549-L7550` → after: `L3944-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3944-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3944-L3948) · [Before (L7549-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7549-L7550)

```diff
-       _isPointerSwiping() {
-         return this._isSwiping
+       _applyToMesh(rr) {
+         for (const Lr in this._vertexBuffers) {
+           const tr = this._vertexBuffers[Lr];
+           tr._buffer.getBuffer() || tr.create(), Lr === Cr.m.PositionKind && (this._extend || this._updateExtend(), rr.buildBoundingInfo(this._extend.minimum, this._extend.maximum), rr._createGlobalSubMesh(rr.isUnIndexed), rr._updateBoundingInfo())
+         }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), rr._syncGeometryWithMorphTargetManager(), rr.synchronizeInstances()
```

#### 238. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7552-L7587` → after: `L3950-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3950-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3950-L3952) · [Before (L7552-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7552-L7587)

```diff
-       simulatePointerUp(ee, Me, Pe) {
-         const Be = new PointerEvent("pointerup", Me);
-         Be.inputIndex = ve.Move;
-         const fe = new Te;
-         Pe ? fe.RQ = !0 : fe.singleClick = !0, this._checkPrePointerObservable(ee, Be, Ie.c.POINTERUP) || this._processPointerUp(ee, Be, fe)
-       }
-       _processPointerUp(ee, Me, Pe) {
-         const Be = this._scene;
-         if (ee?.pickedMesh) {
-           if (this._pickedUpMesh = ee.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Be.onPointerPick && Be.onPointerPick(Me, ee), Pe.singleClick && !Pe.ignore && Be.onPointerObservable.observers.length > this._cameraObserverCount)) {
-             const Pe = Ie.c.POINTERPICK,
-               fe = new Ie.e(Pe, Me, ee);
-             this._setRayOnPointerInfo(ee, Me), Be.onPointerObservable.notifyObservers(fe, Pe)
-           }
-           const fe = ee.pickedMesh._getActionManagerForTrigger();
-           if (fe && !Pe.ignore) {
- ... (20 more removed lines; see GitHub link above)
+       _notifyUpdate(rr) {
+         this.onGeometryUpdated && this.onGeometryUpdated(this, rr), this._vertexArrayObjects && this._disposeVertexArrayObjects();
+         for (const Lr of this._meshes) Lr._markSubMeshesAsAttributesDirty()
```

#### 239. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7589-L7591` → after: `L3954-L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3954-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3954-L3955) · [Before (L7589-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7589-L7591)

```diff
-       isPointerCaptured() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._pointerCaptures[ee]
+       load(rr, Lr) {
+         2 !== this.delayLoadState && (this.isReady() ? Lr && Lr() : (this.delayLoadState = 2, this._queueLoad(rr, Lr)))
```

#### 240. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7593-L7603` → after: `L3957-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3957-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3957-L3968) · [Before (L7593-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7593-L7603)

```diff
-       attachControl() {
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const fe = this._scene,
-           Ee = fe.xd();
-         Be || (Be = Ee.getInputElement()), this._alreadyAttached && this.detachControl(), Be && (this._alreadyAttachedTo = Be), this._deviceSourceManager = new We(Ee), this._initActionManager = ee => {
-           if (!this._meshPickProceed) {
-             const Me = fe.skipPointerUpPicking || 0 === fe._registeredActions && !this._checkForPicking() && !fe.onPointerUp ? null : fe.ki(this._unTranslatedPointerX, this._unTranslatedPointerY, fe.pointerUpPredicate, fe.pointerUpFastCheck, fe.cameraToUseForPointers, fe.pointerU … [truncated]
-             this._currentPickResult = Me, Me && (ee = Me.hit && Me.pickedMesh ? Me.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
+       _queueLoad(rr, Lr) {
+         this.delayLoadingFile && (rr.addPendingData(this), (async () => {
+           try {
+             const tr = await rr._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
+             if (!this._delayLoadingFunction) return void rr.removePendingData(this);
+             this._delayLoadingFunction(JSON.parse(tr), this), this.delayLoadState = 1, this._delayInfo = [], rr.removePendingData(this);
+             const pr = this._meshes,
+               sr = pr.length;
+             for (let rr = 0; rr < sr; rr++) this._applyToMesh(pr[rr]);
+             Lr && Lr()
+           } catch (tr) {
+             rr.removePendingData(this), rr.fn || Nr.b.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${tr}`)
```

#### 241. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7605-L7635` → after: `L3970-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3970-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3970-L3977) · [Before (L7605-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7605-L7635)

```diff
-           return ee
-         }, this._delayedSimpleClick = (ee, Me, Pe) => {
-           if ((Date.now() - this._previousStartingPointerTime > xe.DoubleClickDelay && !this._doubleClickOccured || ee !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Me.singleClick = !0, Me.ignore = !1, this._delayedClicks[ee])) {
-             const Me = this._delayedClicks[ee].evt,
-               Pe = Ie.c.POINTERTAP,
-               Be = new Ie.e(Pe, Me, this._currentPickResult);
-             fe.onPointerObservable.hasObservers() && fe.onPointerObservable.hasSpecificMask(Pe) && fe.onPointerObservable.notifyObservers(Be, Pe), this._delayedClicks[ee] = null
-           }
-         }, this._initClickEvent = (ee, Me, Pe, Be) => {
-           const fe = new Te;
-           this._currentPickResult = null;
-           let Ee = null,
-             Ne = ee.hasSpecificMask(Ie.c.POINTERPICK) || Me.hasSpecificMask(Ie.c.POINTERPICK) || ee.hasSpecificMask(Ie.c.POINTERTAP) || Me.hasSpecificMask(Ie.c.POINTERTAP) || ee.hasSpecificMask(Ie.c.POINTERDOUBLETAP) || Me.hasSpecificMask(Ie.c.POINTERDOUBLETAP);
-           !Ne && De && (Ee = this._initActionManager(Ee, fe), Ee && (Ne = Ee.hasPickTriggers));
-           let Qe = !1;
-           if (Ne = Ne && !this._isMultiTouchGesture, Ne) {
- ... (15 more removed lines; see GitHub link above)
+         })())
+       }
+       toLeftHanded() {
+         const rr = this.zKr(!1);
+         if (null != rr && rr.length > 0) {
+           for (let Lr = 0; Lr < rr.length; Lr += 3) {
+             const tr = rr[Lr + 0];
+             rr[Lr + 0] = rr[Lr + 2], rr[Lr + 2] = tr
```

#### 242. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7637-L7706` → after: `L3979-L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3979-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3979-L3990) · [Before (L7637-L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7637-L7706)

```diff
-           Qe || Be(fe, this._currentPickResult)
-         }, this._onPointerMove = ee => {
-           if (this._updatePointerPosition(ee), this._latestPointerMoveEvents.set(ee.pointerId, {
-               event: ee,
-               pointerX: this._pointerX,
-               pointerY: this._pointerY,
-               unTranslatedPointerX: this._unTranslatedPointerX,
-               unTranslatedPointerY: this._unTranslatedPointerY
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > xe.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > xe.DragMovementThreshold), Ee.isPointerLo … [truncated]
-           if (!fe.cameraToUseForPointers && !fe.activeCamera) return;
-           if (fe.skipPointerMovePicking) return void this._processPointerMove(new ie.e, ee);
-           this._ensurePointerMovePredicate();
-           const Me = fe._registeredActions > 0 || fe.constantlyUpdateMeshUnderPointer ? this._pickMove(ee) : null;
-           this._processPointerMove(Me, ee)
-         }, this._onPointerDown = ee => {
-           const Me = this._activePointerIds.indexOf(-1);
- ... (54 more removed lines; see GitHub link above)
+           this.setIndices(rr)
+         }
+         const Lr = this.getVerticesData(Cr.m.PositionKind, !1);
+         if (null != Lr && Lr.length > 0) {
+           for (let rr = 0; rr < Lr.length; rr += 3) Lr[rr + 2] = -Lr[rr + 2];
+           this.setVerticesData(Cr.m.PositionKind, Lr, !1)
+         }
+         const tr = this.getVerticesData(Cr.m.NormalKind, !1);
+         if (null != tr && tr.length > 0) {
+           for (let rr = 0; rr < tr.length; rr += 3) tr[rr + 2] = -tr[rr + 2];
+           this.setVerticesData(Cr.m.NormalKind, tr, !1)
+         }
```

#### 243. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7708-L7709` → after: `L3992-L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3992-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3992-L3993) · [Before (L7708-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7708-L7709)

```diff
-       detachControl() {
-         this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAtta … [truncated]
+       _resetPointsArrayCache() {
+         this._positions = null
```

#### 244. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7711-L7726` → after: `L3995-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L3995-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L3995-L4001) · [Before (L7711-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7711-L7726)

```diff
-       setPointerOverMesh(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Pe = arguments.length > 2 ? arguments[2] : void 0,
-           Be = arguments.length > 3 ? arguments[3] : void 0;
-         if (this._meshUnderPointerId[Me] === ee && (!ee || !ee._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
-         const fe = this._meshUnderPointerId[Me];
-         let Ee;
-         fe && (Ee = fe._getActionManagerForTrigger(10), Ee && Ee.processTrigger(10, new de(fe, this._pointerX, this._pointerY, ee, Be, {
-           pointerId: Me
-         }))), ee ? (this._meshUnderPointerId[Me] = ee, this._pointerOverMesh = ee, Ee = ee._getActionManagerForTrigger(9), Ee && Ee.processTrigger(9, new de(ee, this._pointerX, this._pointerY, ee, Be, {
-           pointerId: Me,
-           pickResult: Pe
-         }))) : (delete this._meshUnderPointerId[Me], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
-           mesh: ee,
-           pointerId: Me
-         })
+       _generatePointsArray() {
+         if (this._positions) return !0;
+         const rr = this.getVerticesData(Cr.m.PositionKind);
+         if (!rr || 0 === rr.length) return !1;
+         for (let Lr = 3 * this._positionsCache.length, tr = this._positionsCache.length; Lr < rr.length; Lr += 3, ++tr) this._positionsCache[tr] = pr.r.FromArray(rr, Lr);
+         for (let Lr = 0, tr = 0; Lr < rr.length; Lr += 3, ++tr) this._positionsCache[tr].set(rr[0 + Lr], rr[1 + Lr], rr[2 + Lr]);
+         return this._positionsCache.length = rr.length / 3, this._positions = this._positionsCache, !0
```

#### 245. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7728-L7729` → after: `L4003-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4003-L4004) · [Before (L7728-L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7728-L7729)

```diff
-       getPointerOverMesh() {
-         return this.meshUnderPointer
+       fn() {
+         return this._isDisposed
```

#### 246. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7731-L7733` → after: `L4006-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4006-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4006-L4013) · [Before (L7731-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7731-L7733)

```diff
-       _invalidateMesh(ee) {
-         this._pointerOverMesh === ee && (this._pointerOverMesh = null), this._pickedDownMesh === ee && (this._pickedDownMesh = null), this._pickedUpMesh === ee && (this._pickedUpMesh = null);
-         for (const Me in this._meshUnderPointerId) this._meshUnderPointerId[Me] === ee && delete this._meshUnderPointerId[Me]
+       _disposeVertexArrayObjects() {
+         if (this._vertexArrayObjects) {
+           for (const tr in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[tr]);
+           this._vertexArrayObjects = {};
+           const rr = this._meshes,
+             Lr = rr.length;
+           for (let tr = 0; tr < Lr; tr++) rr[tr]._invalidateInstanceVertexArrayObject()
+         }
```

#### 247. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7735-L7743` → after: `L4015-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4015-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4015-L4066) · [Before (L7735-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7735-L7743)

```diff
-     }
-     xe.DragMovementThreshold = 10, xe.LongPressDelay = 500, xe.DoubleClickDelay = 300, xe.ExclusiveDoubleClickMode = !1;
-     var He = Pe(42955),
-       qe = Pe(39674),
-       ze = Pe(40247);
-     class pe {
-       static get UniqueId() {
-         const ee = this._UniqueIdCounter;
-         return this._UniqueIdCounter++, ee
+       dispose() {
+         const rr = this._meshes,
+           Lr = rr.length;
+         let tr;
+         for (tr = 0; tr < Lr; tr++) this.releaseForMesh(rr[tr]);
+         this._meshes.length = 0, this._disposeVertexArrayObjects();
+         for (const pr in this._vertexBuffers) this._vertexBuffers[pr].dispose();
+         if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayI … [truncated]
+           const rr = this._parentContainer.geometries.indexOf(this);
+           rr > -1 && this._parentContainer.geometries.splice(rr, 1), this._parentContainer = null
+         }
+         this._isDisposed = !0
+       }
+       copy(rr) {
+         const Lr = new Zr(rr, this._scene),
+           tr = this.zKr(void 0, !0);
+ ... (36 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7745-L7752` → after: `L4068-L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4068-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4068-L4070) · [Before (L7745-L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7745-L7752)

```diff
-     }
-     pe._UniqueIdCounter = 1;
-     var ce = Pe(43056),
-       je = Pe(43197),
-       se = Pe(39564);
-     class he {
-       constructor() {
-         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
+       serialize() {
+         const rr = {};
+         return rr.id = this.id, rr.uniqueId = this.uniqueId, rr.updatable = this._updatable, yr.e && yr.e.HasTags(this) && (rr.tags = yr.e.GetTags(this)), rr
```

#### 249. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7754-L7765` → after: `L4072-L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4072-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4072-L4073) · [Before (L7754-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7754-L7765)

```diff
-     }
-     var te, eM, MM, PM, BM, fM, EM, NM, QM, FM, gM, UM, KM, kM, iM, dM, mM, OM, RM, uM, ZM, SM, rM, IM, DM, bM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, WM, YM, TM, xM, HM, qM, zM, pM, cM, jM, sM, hM, tM, eP = Pe(41287),
-       MP = Pe(39593);
-     const PP = new Ue.x,
-       BP = new Ue.x;
-     var fP;
-     ! function(ee) {
-       ee[ee.BackwardCompatible = 0] = "BackwardCompatible", ee[ee.Intermediate = 1] = "Intermediate", ee[ee.Aggressive = 2] = "Aggressive"
-     }(fP || (fP = {}));
-     class EP {
-       static DefaultMaterialFactory(ee) {
-         throw (0, re.j)("StandardMaterial")
+       _toNumberArray(rr) {
+         return Array.isArray(rr) ? rr : Array.prototype.slice.call(rr)
```

#### 250. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7767-L7768` → after: `L4075-L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4075-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4075-L4077) · [Before (L7767-L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7767-L7768)

```diff
-       static CollisionCoordinatorFactory() {
-         throw (0, re.j)("DefaultCollisionCoordinator")
+       clearCachedData() {
+         this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
+         for (const rr in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, rr) && (this._vertexBuffers[rr]._buffer._data = null)
```

#### 251. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7770-L7771` → after: `L4079-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4079-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4079-L4081) · [Before (L7770-L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7770-L7771)

```diff
-       get clearColor() {
-         return this._clearColor
+       serializeVerticeData() {
+         const rr = this.serialize();
+         return this.isVerticesDataPresent(Cr.m.PositionKind) && (rr.positions = this._toNumberArray(this.getVerticesData(Cr.m.PositionKind)), this.isVertexBufferUpdatable(Cr.m.PositionKind) && (rr.positionsUpdatable = !0)), this.isVerticesDataPresent(Cr.m.NormalKind) && (rr.norma … [truncated]
```

#### 252. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7773-L7774` → after: `L4083-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4083-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4083-L4085) · [Before (L7773-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7773-L7774)

```diff
-       set clearColor(ee) {
-         ee !== this._clearColor && (this._clearColor = ee, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       static ExtractFromMesh(rr, Lr) {
+         const tr = rr._geometry;
+         return tr ? tr.copy(Lr) : null
```

#### 253. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7776-L7777` → after: `L4087-L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4087-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4087-L4088) · [Before (L7776-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7776-L7777)

```diff
-       get imageProcessingConfiguration() {
-         return this._imageProcessingConfiguration
+       static RandomId() {
+         return Rr.j.RandomId()
```

#### 254. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7779-L7780` → after: `L4090-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4090-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4090-L4093) · [Before (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7779-L7780)

```diff
-       get performancePriority() {
-         return this._performancePriority
+       static _GetGeometryByLoadedUniqueId(rr, Lr) {
+         for (let tr = 0; tr < Lr.geometries.length; tr++)
+           if (Lr.geometries[tr]._loadedUniqueId === rr) return Lr.geometries[tr];
+         return null
```

#### 255. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7782-L7792` → after: `L4095-L4192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4095-L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4095-L4192) · [Before (L7782-L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7782-L7792)

```diff
-       set performancePriority(ee) {
-         if (ee !== this._performancePriority) {
-           switch (this._performancePriority = ee, ee) {
-             case 0:
-               this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
-               break;
-             case 1:
-               this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
-               break;
-             case 2:
-               this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
+       static _ImportGeometry(rr, Lr) {
+         const tr = Lr.rM(),
+           pr = rr.geometryUniqueId,
+           Kr = rr.geometryId;
+         if (pr || Kr) {
+           const rr = pr ? this._GetGeometryByLoadedUniqueId(pr, tr) : tr.getGeometryById(Kr);
+           rr && rr.applyToMesh(Lr)
+         } else if (rr instanceof ArrayBuffer) {
+           const tr = Lr._binaryInfo;
+           if (tr.positionsAttrDesc && tr.positionsAttrDesc.count > 0) {
+             const pr = new Float32Array(rr, tr.positionsAttrDesc.offset, tr.positionsAttrDesc.count);
+             Lr.setVerticesData(Cr.m.PositionKind, pr, !1)
+           }
+           if (tr.normalsAttrDesc && tr.normalsAttrDesc.count > 0) {
+             const pr = new Float32Array(rr, tr.normalsAttrDesc.offset, tr.normalsAttrDesc.count);
+             Lr.setVerticesData(Cr.m.NormalKind, pr, !1)
+ ... (82 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7794` → after: `L4194-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4194-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4194-L4213) · [Before (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7794)

```diff
-           this.onScenePerformancePriorityChangedObservable.notifyObservers(ee)
+         } else if (rr.positions && rr.normals && rr.indices) {
+           if (Lr.setVerticesData(Cr.m.PositionKind, rr.positions, rr.positions._updatable || rr.positionsUpdatable), Lr.setVerticesData(Cr.m.NormalKind, rr.normals, rr.normals._updatable || rr.normalsUpdatable), rr.tangents && Lr.setVerticesData(Cr.m.TangentKind, rr.tangents, rr. … [truncated]
+             if (rr.matricesIndices._isExpanded || rr.matricesIndicesExpanded) delete rr.matricesIndices._isExpanded, delete rr.matricesIndicesExpanded, Lr.setVerticesData(Cr.m.MatricesIndicesKind, rr.matricesIndices, rr.matricesIndices._updatable || rr.matricesIndicesUpdatable);
+             else {
+               const tr = [];
+               for (let Lr = 0; Lr < rr.matricesIndices.length; Lr++) {
+                 const pr = rr.matricesIndices[Lr];
+                 tr.push(255 & pr), tr.push((65280 & pr) >> 8), tr.push((16711680 & pr) >> 16), tr.push(pr >> 24 & 255)
+               }
+               Lr.setVerticesData(Cr.m.MatricesIndicesKind, tr, rr.matricesIndices._updatable || rr.matricesIndicesUpdatable)
+             } if (rr.matricesIndicesExtra)
+             if (rr.matricesIndicesExtraExpanded || rr.matricesIndicesExtra._isExpanded) delete rr.matricesIndices._isExpanded, delete rr.matricesIndicesExtraExpanded, Lr.setVerticesData(Cr.m.MatricesIndicesExtraKind, rr.matricesIndicesExtra, rr.matricesIndicesExtra._updatable ||  … [truncated]
+             else {
+               const tr = [];
+               for (let Lr = 0; Lr < rr.matricesIndicesExtra.length; Lr++) {
+                 const pr = rr.matricesIndicesExtra[Lr];
+ ... (4 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7797-L7801` → after: `L4224-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4224-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4224-L4259) · [Before (L7797-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7797-L7801)

```diff
-       set forceWireframe(ee) {
-         this._forceWireframe !== ee && (this._forceWireframe = ee, this.markAllMaterialsAsDirty(16))
-       }
-       get forceWireframe() {
-         return this._forceWireframe
+       static _CleanMatricesWeights(rr, Lr) {
+         const tr = .001;
+         if (!kr.b.CleanBoneMatrixWeights) return;
+         let pr;
+         if (!(rr.skeletonId > -1)) return;
+         {
+           const tr = Lr.rM().getLastSkeletonById(rr.skeletonId);
+           if (!tr) return;
+           pr = tr.bones.length
+         }
+         const sr = Lr.getVerticesData(Cr.m.MatricesIndicesKind),
+           Kr = Lr.getVerticesData(Cr.m.MatricesIndicesExtraKind),
+           br = rr.matricesWeights,
+           Sr = rr.matricesWeightsExtra,
+           Rr = rr.numBoneInfluencer,
+           Nr = br.length;
+ ... (20 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7803-L7804` → after: `L4261-L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4261-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4261-L4263) · [Before (L7803-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7803-L7804)

```diff
-       set skipFrustumClipping(ee) {
-         this._skipFrustumClipping !== ee && (this._skipFrustumClipping = ee)
+       static Parse(rr, Lr, tr) {
+         const sr = new Zr(rr.id, Lr, void 0, rr.updatable);
+         return sr._loadedUniqueId = rr.uniqueId, yr.e && yr.e.AddTagsTo(sr, rr.tags), rr.delayLoadingFile ? (sr.delayLoadState = 4, sr.delayLoadingFile = tr + rr.delayLoadingFile, sr._boundingInfo = new Sr.b(pr.r.FromArray(rr.boundingBoxMinimum), pr.r.FromArray(rr.boundingBoxMaxi … [truncated]
```

#### 259. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7806-L7807` → after: `L4265-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4265-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4265-L4289) · [Before (L7806-L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7806-L7807)

```diff
-       get skipFrustumClipping() {
-         return this._skipFrustumClipping
+     }
+   },
+   43242: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => Nr,
+       g: () => Br
+     });
+     var pr = tr(39282),
+       sr = tr(41029),
+       Kr = tr(43219),
+       Cr = tr(43186),
+       br = tr(41024),
+       kr = tr(43223),
+       Sr = tr(42911),
+       Rr = tr(39332);
+     class Nr extends Kr.b {
+ ... (9 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7809-L7810` → after: `L4291-L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4291-L4292) · [Before (L7809-L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7809-L7810)

```diff
-       set forcePointsCloud(ee) {
-         this._forcePointsCloud !== ee && (this._forcePointsCloud = ee, this.markAllMaterialsAsDirty(16))
+       getClassName() {
+         return "InstancedMesh"
```

#### 261. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7812-L7813` → after: `L4294-L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4294-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4294-L4295) · [Before (L7812-L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7812-L7813)

```diff
-       get forcePointsCloud() {
-         return this._forcePointsCloud
+       get lightSources() {
+         return this._sourceMesh._lightSources
```

#### 262. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7815-L7816` → after: `L4297-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4297-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4297-L4301) · [Before (L7815-L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7815-L7816)

```diff
-       get environmentTexture() {
-         return this._environmentTexture
+       _resyncLightSources() {}
+       _resyncLightSource() {}
+       _removeLightSource() {}
+       get receiveShadows() {
+         return this._sourceMesh.receiveShadows
```

#### 263. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7818-L7819` → after: `L4303-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4303-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4303-L4304) · [Before (L7818-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7818-L7819)

```diff
-       set environmentTexture(ee) {
-         this._environmentTexture !== ee && (this._environmentTexture = ee, this.onEnvironmentTextureChangedObservable.notifyObservers(ee), this.markAllMaterialsAsDirty(1))
+       set receiveShadows(rr) {
+         this._sourceMesh?.receiveShadows !== rr && sr.b.Warn("Setting receiveShadows on an instanced mesh has no effect")
```

#### 264. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7821-L7825` → after: `L4306-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4306-L4307) · [Before (L7821-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7821-L7825)

```diff
-       getNodes() {
-         let ee = [];
-         ee = ee.concat(this.meshes), ee = ee.concat(this.lights), ee = ee.concat(this.cameras), ee = ee.concat(this.transformNodes);
-         for (const Me of this.skeletons) ee = ee.concat(Me.bones);
-         return ee
+       get material() {
+         return this._sourceMesh.material
```

#### 265. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7827-L7828` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4309-L4310) · [Before (L7827-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7827-L7828)

```diff
-       get animationPropertiesOverride() {
-         return this._animationPropertiesOverride
+       set material(rr) {
+         this._sourceMesh?.material !== rr && sr.b.Warn("Setting material on an instanced mesh has no effect")
```

#### 266. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7830-L7831` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4312-L4313) · [Before (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7830-L7831)

```diff
-       set animationPropertiesOverride(ee) {
-         this._animationPropertiesOverride = ee
+       get visibility() {
+         return this._sourceMesh.visibility
```

#### 267. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7833-L7834` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4315-L4316) · [Before (L7833-L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7833-L7834)

```diff
-       set onDispose(ee) {
-         this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
+       set visibility(rr) {
+         this._sourceMesh?.visibility !== rr && sr.b.Warn("Setting visibility on an instanced mesh has no effect")
```

#### 268. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7836-L7837` → after: `L4318-L4319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4318-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4318-L4319) · [Before (L7836-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7836-L7837)

```diff
-       set beforeRender(ee) {
-         this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), ee && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ee))
+       get skeleton() {
+         return this._sourceMesh.skeleton
```

#### 269. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7839-L7840` → after: `L4321-L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4321-L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4321-L4322) · [Before (L7839-L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7839-L7840)

```diff
-       set afterRender(ee) {
-         this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), ee && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(ee))
+       set skeleton(rr) {
+         this._sourceMesh?.skeleton !== rr && sr.b.Warn("Setting skeleton on an instanced mesh has no effect")
```

#### 270. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7842-L7843` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4324-L4325) · [Before (L7842-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7842-L7843)

```diff
-       set beforeCameraRender(ee) {
-         this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(ee)
+       get renderingGroupId() {
+         return this._sourceMesh.renderingGroupId
```

#### 271. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7845-L7846` → after: `L4327-L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4327-L4328) · [Before (L7845-L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7845-L7846)

```diff
-       set afterCameraRender(ee) {
-         this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(ee)
+       set renderingGroupId(rr) {
+         this._sourceMesh && rr !== this._sourceMesh.renderingGroupId && sr.b.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
```

#### 272. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7848-L7849` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4330-L4331) · [Before (L7848-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7848-L7849)

```diff
-       get pointerDownPredicate() {
-         return this._pointerPickingConfiguration.pointerDownPredicate
+       get meshBlendingTag() {
+         return this._sourceMesh.meshBlendingTag
```

#### 273. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7851-L7852` → after: `L4333-L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4333-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4333-L4334) · [Before (L7851-L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7851-L7852)

```diff
-       set pointerDownPredicate(ee) {
-         this._pointerPickingConfiguration.pointerDownPredicate = ee
+       set meshBlendingTag(rr) {
+         this._sourceMesh && rr !== this._sourceMesh.meshBlendingTag && sr.b.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
```

#### 274. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7854-L7855` → after: `L4336-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4336-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4336-L4337) · [Before (L7854-L7855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7854-L7855)

```diff
-       get pointerUpPredicate() {
-         return this._pointerPickingConfiguration.pointerUpPredicate
+       getTotalVertices() {
+         return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
```

#### 275. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7857-L7858` → after: `L4339-L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4339-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4339-L4340) · [Before (L7857-L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7857-L7858)

```diff
-       set pointerUpPredicate(ee) {
-         this._pointerPickingConfiguration.pointerUpPredicate = ee
+       getTotalIndices() {
+         return this._sourceMesh.getTotalIndices()
```

#### 276. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7860-L7861` → after: `L4342-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4342-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4342-L4343) · [Before (L7860-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7860-L7861)

```diff
-       get pointerMovePredicate() {
-         return this._pointerPickingConfiguration.pointerMovePredicate
+       get fSr() {
+         return this._sourceMesh
```

#### 277. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7863-L7864` → after: `L4345-L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4345-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4345-L4346) · [Before (L7863-L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7863-L7864)

```diff
-       set pointerMovePredicate(ee) {
-         this._pointerPickingConfiguration.pointerMovePredicate = ee
+       get geometry() {
+         return this._sourceMesh._geometry
```

#### 278. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7866-L7867` → after: `L4348-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4348-L4349) · [Before (L7866-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7866-L7867)

```diff
-       get pointerDownFastCheck() {
-         return this._pointerPickingConfiguration.pointerDownFastCheck
+       createInstance(rr) {
+         return this._sourceMesh.createInstance(rr)
```

#### 279. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7869-L7870` → after: `L4351-L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4351-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4351-L4353) · [Before (L7869-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7869-L7870)

```diff
-       set pointerDownFastCheck(ee) {
-         this._pointerPickingConfiguration.pointerDownFastCheck = ee
+       isReady() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         return this._sourceMesh.isReady(rr, !0)
```

#### 280. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7872-L7873` → after: `L4355-L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4355-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4355-L4356) · [Before (L7872-L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7872-L7873)

```diff
-       get pointerUpFastCheck() {
-         return this._pointerPickingConfiguration.pointerUpFastCheck
+       getVerticesData(rr, Lr, tr) {
+         return this._sourceMesh.getVerticesData(rr, Lr, tr)
```

#### 281. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7875-L7876` → after: `L4358-L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4358-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4358-L4359) · [Before (L7875-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7875-L7876)

```diff
-       set pointerUpFastCheck(ee) {
-         this._pointerPickingConfiguration.pointerUpFastCheck = ee
+       copyVerticesData(rr, Lr) {
+         this._sourceMesh.copyVerticesData(rr, Lr)
```

#### 282. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7878-L7879` → after: `L4361-L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4361-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4361-L4362) · [Before (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7878-L7879)

```diff
-       get pointerMoveFastCheck() {
-         return this._pointerPickingConfiguration.pointerMoveFastCheck
+       getVertexBuffer(rr, Lr) {
+         return this._sourceMesh.getVertexBuffer(rr, Lr)
```

#### 283. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7881-L7882` → after: `L4364-L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4364-L4365) · [Before (L7881-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7881-L7882)

```diff
-       set pointerMoveFastCheck(ee) {
-         this._pointerPickingConfiguration.pointerMoveFastCheck = ee
+       setVerticesData(rr, Lr, tr, pr) {
+         return this.fSr && this.fSr.setVerticesData(rr, Lr, tr, pr), this.fSr
```

#### 284. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7884-L7885` → after: `L4367-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4367-L4368) · [Before (L7884-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7884-L7885)

```diff
-       get skipPointerMovePicking() {
-         return this._pointerPickingConfiguration.skipPointerMovePicking
+       updateVerticesData(rr, Lr, tr, pr) {
+         return this.fSr && this.fSr.updateVerticesData(rr, Lr, tr, pr), this.fSr
```

#### 285. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7887-L7888` → after: `L4370-L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4370-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4370-L4372) · [Before (L7887-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7887-L7888)

```diff
-       set skipPointerMovePicking(ee) {
-         this._pointerPickingConfiguration.skipPointerMovePicking = ee
+       setIndices(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         return this.fSr && this.fSr.setIndices(rr, Lr), this.fSr
```

#### 286. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7890-L7891` → after: `L4374-L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4374-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4374-L4375) · [Before (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7890-L7891)

```diff
-       get skipPointerDownPicking() {
-         return this._pointerPickingConfiguration.skipPointerDownPicking
+       isVerticesDataPresent(rr) {
+         return this._sourceMesh.isVerticesDataPresent(rr)
```

#### 287. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7893-L7894` → after: `L4377-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4377-L4378) · [Before (L7893-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7893-L7894)

```diff
-       set skipPointerDownPicking(ee) {
-         this._pointerPickingConfiguration.skipPointerDownPicking = ee
+       zKr() {
+         return this._sourceMesh.zKr()
```

#### 288. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7896-L7897` → after: `L4380-L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4380-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4380-L4381) · [Before (L7896-L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7896-L7897)

```diff
-       get skipPointerUpPicking() {
-         return this._pointerPickingConfiguration.skipPointerUpPicking
+       get _positions() {
+         return this._sourceMesh._positions
```

#### 289. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7899-L7900` → after: `L4383-L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4383-L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4383-L4392) · [Before (L7899-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7899-L7900)

```diff
-       set skipPointerUpPicking(ee) {
-         this._pointerPickingConfiguration.skipPointerUpPicking = ee
+       refreshBoundingInfo() {
+         let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.hasBoundingInfo && this.YG().isLocked) return this;
+         rr = "object" === typeof Lr ? Lr : {
+           applySkeleton: Lr,
+           applyMorph: tr
+         };
+         const pr = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
+         return this._refreshBoundingInfo(this._sourceMesh._getData(rr, null, Sr.m.PositionKind), pr), this
```

#### 290. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7902-L7903` → after: `L4394-L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4394-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4394-L4395) · [Before (L7902-L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7902-L7903)

```diff
-       get unTranslatedPointer() {
-         return this._inputManager.unTranslatedPointer
+       _preActivate() {
+         return this._currentLOD && this._currentLOD._preActivate(), this
```

#### 291. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7905-L7906` → after: `L4397-L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4397-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4397-L4404) · [Before (L7905-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7905-L7906)

```diff
-       static get DragMovementThreshold() {
-         return xe.DragMovementThreshold
+       _activate(rr, Lr) {
+         if (super._activate(rr, Lr), this._sourceMesh.hY || sr.b.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+           if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
+           if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, rr), Lr) {
+             if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
+           } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
+         }
+         return !1
```

#### 292. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7908-L7909` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4406-L4407) · [Before (L7908-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7908-L7909)

```diff
-       static set DragMovementThreshold(ee) {
-         xe.DragMovementThreshold = ee
+       _postActivate() {
+         this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceM … [truncated]
```

#### 293. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7911-L7912` → after: `L4409-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4409-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4409-L4415) · [Before (L7911-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7911-L7912)

```diff
-       static get LongPressDelay() {
-         return xe.LongPressDelay
+       getWorldMatrix() {
+         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== kr.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
+           this._billboardWorldMatrix || (this._billboardWorldMatrix = new pr.c);
+           const rr = this._currentLOD._masterMesh;
+           return this._currentLOD._masterMesh = this, pr.k.ra[7].gJ(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.gJ(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.gJ(pr.k.ra[7]), this._currentLOD._masterMesh = … [truncated]
+         }
+         return super.getWorldMatrix()
```

#### 294. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7914-L7915` → after: `L4417-L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4417-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4417-L4418) · [Before (L7914-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7914-L7915)

```diff
-       static set LongPressDelay(ee) {
-         xe.LongPressDelay = ee
+       get bM() {
+         return !0
```

#### 295. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7917-L7918` → after: `L4420-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4420-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4420-L4427) · [Before (L7917-L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7917-L7918)

```diff
-       static get DoubleClickDelay() {
-         return xe.DoubleClickDelay
+       getLOD(rr) {
+         if (!rr) return this;
+         const Lr = this.fSr.getLODLevels();
+         if (Lr && 0 !== Lr.length) {
+           const Lr = this.YG();
+           this._currentLOD = this.fSr.getLOD(rr, Lr.sSr)
+         } else this._currentLOD = this.fSr;
+         return this._currentLOD
```

#### 296. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7920-L7921` → after: `L4429-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4429-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4429-L4430) · [Before (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7920-L7921)

```diff
-       static set DoubleClickDelay(ee) {
-         xe.DoubleClickDelay = ee
+       _preActivateForIntermediateRendering(rr) {
+         return this.fSr._preActivateForIntermediateRendering(rr)
```

#### 297. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7923-L7924` → after: `L4432-L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4432-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4432-L4435) · [Before (L7923-L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7923-L7924)

```diff
-       static get ExclusiveDoubleClickMode() {
-         return xe.ExclusiveDoubleClickMode
+       _syncSubMeshes() {
+         if (this.releaseSubMeshes(), this._sourceMesh.hY)
+           for (let rr = 0; rr < this._sourceMesh.hY.length; rr++) this._sourceMesh.hY[rr].clone(this, this._sourceMesh);
+         return this
```

#### 298. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7926-L7927` → after: `L4437-L4438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4437-L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4437-L4438) · [Before (L7926-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7926-L7927)

```diff
-       static set ExclusiveDoubleClickMode(ee) {
-         xe.ExclusiveDoubleClickMode = ee
+       _generatePointsArray() {
+         return this._sourceMesh._generatePointsArray()
```

#### 299. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7929-L7930` → after: `L4440-L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4440-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4440-L4441) · [Before (L7929-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7929-L7930)

```diff
-       get _eyePosition() {
-         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Ue.v.ZeroReadOnly
+       _updateBoundingInfo() {
+         return this.hasBoundingInfo ? this.YG().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 300. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7932-L7940` → after: `L4443-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4443-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4443-L4452) · [Before (L7932-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7932-L7940)

```diff
-       bindEyePosition(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
-           Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Be = this._eyePosition,
-           fe = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
-           Ee = this.floatingOriginOffset,
-           Ne = PP.set(Be.x, Be.y, Be.z, fe ? -1 : 1),
-           Qe = Ne.subtractFromFloatsToRef(Ee.x, Ee.y, Ee.z, 0, BP);
-         return ee && (Pe ? ee.setFloat3(Me, Qe.x, Qe.y, Qe.z) : ee.setVector4(Me, Qe)), Ne
+       clone(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         const pr = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(rr);
+         if (br.e.DeepCopy(this, pr, ["name", "hY", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "fSr", "bM", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "lSr", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
+           for (let sr = 0; sr < this.rM().meshes.length; sr++) {
+             const rr = this.rM().meshes[sr];
+             rr.parent === this && rr.clone(rr.name, pr)
+           }
+         return pr.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(pr), pr
```

#### 301. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7942-L7946` → after: `L4454-L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4454-L4456) · [Before (L7942-L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7942-L7946)

```diff
-       finalizeSceneUbo() {
-         const ee = this.getSceneUniformBuffer(),
-           Me = this.bindEyePosition(null),
-           Pe = this.floatingOriginOffset;
-         return ee.updateFloat4("vEyePosition", Me.x - Pe.x, Me.y - Pe.y, Me.z - Pe.z, Me.w), ee.update(), ee
+       dispose(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._sourceMesh.Ktr(this), super.dispose(rr, Lr)
```

#### 302. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7948-L7949` → after: `L4458-L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4458-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4458-L4459) · [Before (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7948-L7949)

```diff
-       set useRightHandedSystem(ee) {
-         this._useRightHandedSystem !== ee && (this._useRightHandedSystem = ee, this.markAllMaterialsAsDirty(16))
+       _serializeAsParent(rr) {
+         super._serializeAsParent(rr), rr.parentId = this._sourceMesh.uniqueId, rr.parentInstanceIndex = this._indexInSourceMeshInstanceArray
```

#### 303. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7951-L7952` → after: `L4461-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4461-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4461-L4468) · [Before (L7951-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7951-L7952)

```diff
-       get useRightHandedSystem() {
-         return this._useRightHandedSystem
+       instantiateHierarchy() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Lr = arguments.length > 1 ? arguments[1] : void 0,
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         const pr = this.clone("Clone of " + (this.name || this.id), rr || this.parent, !0, Lr && Lr.newSourcedMesh);
+         pr && tr && tr(this, pr);
+         for (const sr of this.getChildTransformNodes(!0)) sr.instantiateHierarchy(pr, Lr, tr);
+         return pr
```

#### 304. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7954-L7955` → after: `L4470-L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4470-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4470-L4477) · [Before (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7954-L7955)

```diff
-       setStepId(ee) {
-         this._currentStepId = ee
+     }
+     let yr = !1;
+ 
+     function qr(rr, Lr, tr, pr, sr) {
+       for (let Kr = 0; Kr < Lr.length; Kr++) {
+         const Cr = rr[Lr[Kr]] ?? 0,
+           br = sr + tr[Kr];
+         Cr.toArray ? Cr.toArray(pr, br) : Cr.copyToArray ? Cr.copyToArray(pr, br) : pr[br] = Cr
```

#### 305. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7957-L7958` → after: `L4479-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4479-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4479-L4594) · [Before (L7957-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7957-L7958)

```diff
-       getStepId() {
-         return this._currentStepId
+     }
+ 
+     function Br() {
+       yr || (yr = !0, Cr.c._instancedMeshFactory = (rr, Lr) => {
+         const tr = new Nr(rr, Lr);
+         if (Lr.xG) {
+           tr.xG = {};
+           for (const rr in Lr.xG) tr.xG[rr] = Lr.xG[rr]
+         }
+         return tr
+       }, Cr.c.prototype.vG = function(rr, Lr) {
+         if (!this.xG) {
+           this.xG = {};
+           for (const rr of this.instances) rr.xG = {}
+         }
+         this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+ ... (100 more added lines; see GitHub link above)
```

#### 306. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7960-L7961` → after: `L4596-L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4596-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4596-L4600) · [Before (L7960-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7960-L7961)

```diff
-       getInternalStep() {
-         return this._currentInternalStep
+     }
+     class Ir {}
+     class Xr {
+       constructor() {
+         this.batchCache = new hr(this), this.batchCacheReplacementModeInFrozenMode = new hr(this), this.instancesBufferSize = 2048
```

#### 307. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7963-L7964` → after: `L4602-L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4602-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4602-L4605) · [Before (L7963-L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7963-L7964)

```diff
-       set fogEnabled(ee) {
-         this._fogEnabled !== ee && (this._fogEnabled = ee, this.markAllMaterialsAsDirty(16))
+     }
+     class Mr {
+       constructor() {
+         this.renderPasses = {}
```

#### 308. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7966-L7967` → after: `L4607-L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4607-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4607-L4610) · [Before (L7966-L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7966-L7967)

```diff
-       get fogEnabled() {
-         return this._fogEnabled
+     }
+     class hr {
+       constructor(rr) {
+         this.parent = rr, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
```

#### 309. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7969-L7970` → after: `L4612-L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4612-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4612-L4615) · [Before (L7969-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7969-L7970)

```diff
-       set fogMode(ee) {
-         this._fogMode !== ee && (this._fogMode = ee, this.markAllMaterialsAsDirty(16))
+     }
+     class mr {
+       constructor() {
+         this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
```

#### 310. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7972-L7973` → after: `L4617-L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4617-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4617-L4620) · [Before (L7972-L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7972-L7973)

```diff
-       get fogMode() {
-         return this._fogMode
+     }
+     class Gr {
+       constructor() {
+         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
```

#### 311. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7975-L7976` → after: `L4622-L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4622-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4622-L4632) · [Before (L7975-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7975-L7976)

```diff
-       get prePass() {
-         return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
+     }
+     const Qr = {
+       source: null,
+       parent: null,
+       doNotCloneChildren: !1,
+       clonePhysicsImpostor: !0,
+       cloneThinInstances: !1
+     };
+     class Vr extends Fr.b {
+       static _GetDefaultSideOrientation(rr) {
+         return rr || Vr.FRONTSIDE
```

#### 312. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7978-L7979` → after: `L4634-L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4634-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4634-L4635) · [Before (L7978-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7978-L7979)

```diff
-       set shadowsEnabled(ee) {
-         this._shadowsEnabled !== ee && (this._shadowsEnabled = ee, this.markAllMaterialsAsDirty(2))
+       get useLODScreenCoverage() {
+         return this._internalMeshDataInfo._useLODScreenCoverage
```

#### 313. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7981-L7982` → after: `L4637-L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4637-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4637-L4638) · [Before (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7981-L7982)

```diff
-       get shadowsEnabled() {
-         return this._shadowsEnabled
+       set useLODScreenCoverage(rr) {
+         this._internalMeshDataInfo._useLODScreenCoverage = rr, this._sortLODLevels()
```

#### 314. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7984-L7985` → after: `L4640-L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4640-L4641) · [Before (L7984-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7984-L7985)

```diff
-       set lightsEnabled(ee) {
-         this._lightsEnabled !== ee && (this._lightsEnabled = ee, this.markAllMaterialsAsDirty(2))
+       get computeBonesUsingShaders() {
+         return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
```

#### 315. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7987-L7988` → after: `L4643-L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4643-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4643-L4644) · [Before (L7987-L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7987-L7988)

```diff
-       get lightsEnabled() {
-         return this._lightsEnabled
+       set computeBonesUsingShaders(rr) {
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== rr && (rr && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Hr.m.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 316. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7990-L7991` → after: `L4646-L4647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4646-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4646-L4647) · [Before (L7990-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7990-L7991)

```diff
-       get activeCameras() {
-         return this._activeCameras
+       get onBeforeRenderObservable() {
+         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Zr.c), this._internalMeshDataInfo._onBeforeRenderObservable
```

#### 317. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7993-L7996` → after: `L4649-L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4649-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4649-L4650) · [Before (L7993-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7993-L7996)

```diff
-       set activeCameras(ee) {
-         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ee && (this._unObserveActiveCameras = (0, se.f)(ee, (() => {
-           this.onActiveCamerasChanged.notifyObservers(this)
-         }))), this._activeCameras = ee
+       get onBeforeBindObservable() {
+         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Zr.c), this._internalMeshDataInfo._onBeforeBindObservable
```

#### 318. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7998-L7999` → after: `L4652-L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4652-L4653) · [Before (L7998-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L7998-L7999)

```diff
-       get activeCamera() {
-         return this._activeCamera
+       get onAfterRenderObservable() {
+         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Zr.c), this._internalMeshDataInfo._onAfterRenderObservable
```

#### 319. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8001-L8002` → after: `L4655-L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4655-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4655-L4656) · [Before (L8001-L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8001-L8002)

```diff
-       set activeCamera(ee) {
-         ee !== this._activeCamera && (this._activeCamera = ee, this.onActiveCameraChanged.notifyObservers(this))
+       get onBetweenPassObservable() {
+         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Zr.c), this._internalMeshDataInfo._onBetweenPassObservable
```

#### 320. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8004-L8005` → after: `L4658-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4658-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4658-L4659) · [Before (L8004-L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8004-L8005)

```diff
-       get _hasDefaultMaterial() {
-         return EP.DefaultMaterialFactory !== EP._OriginalDefaultMaterialFactory
+       get onBeforeDrawObservable() {
+         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Zr.c), this._internalMeshDataInfo._onBeforeDrawObservable
```

#### 321. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8007-L8008` → after: `L4661-L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4661-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4661-L4662) · [Before (L8007-L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8007-L8008)

```diff
-       get defaultMaterial() {
-         return this._defaultMaterial || (this._defaultMaterial = EP.DefaultMaterialFactory(this)), this._defaultMaterial
+       set onBeforeDraw(rr) {
+         this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(rr)
```

#### 322. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8010-L8011` → after: `L4664-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4664-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4664-L4665) · [Before (L8010-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8010-L8011)

```diff
-       set defaultMaterial(ee) {
-         this._defaultMaterial = ee
+       get lSr() {
+         return this.instances.length > 0
```

#### 323. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8013-L8014` → after: `L4667-L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4667-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4667-L4668) · [Before (L8013-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8013-L8014)

```diff
-       set texturesEnabled(ee) {
-         this._texturesEnabled !== ee && (this._texturesEnabled = ee, this.markAllMaterialsAsDirty(1))
+       get hasThinInstances() {
+         return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
```

#### 324. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8016-L8017` → after: `L4670-L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4670-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4670-L4671) · [Before (L8016-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8016-L8017)

```diff
-       get texturesEnabled() {
-         return this._texturesEnabled
+       get forcedInstanceCount() {
+         return this._internalMeshDataInfo._forcedInstanceCount
```

#### 325. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8019-L8020` → after: `L4673-L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4673-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4673-L4674) · [Before (L8019-L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8019-L8020)

```diff
-       get frameGraph() {
-         return this._frameGraph
+       set forcedInstanceCount(rr) {
+         this._internalMeshDataInfo._forcedInstanceCount = rr
```

#### 326. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8022-L8024` → after: `L4676-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4676-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4676-L4677) · [Before (L8022-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8022-L8024)

```diff
-       set frameGraph(ee) {
-         if (this._frameGraph) return this._frameGraph = ee, void(ee || (this.customRenderFunction = this._currentCustomRenderFunction));
-         this._frameGraph = ee, ee && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
+       get sideOrientation() {
+         return this._internalMeshDataInfo._sideOrientation
```

#### 327. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8026-L8027` → after: `L4679-L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4679-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4679-L4680) · [Before (L8026-L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8026-L8027)

```diff
-       set skeletonsEnabled(ee) {
-         this._skeletonsEnabled !== ee && (this._skeletonsEnabled = ee, this.markAllMaterialsAsDirty(8))
+       set sideOrientation(rr) {
+         this._internalMeshDataInfo._sideOrientation = rr, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === rr || !this._scene.useRightHandedSystem && 0 === rr
```

#### 328. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8029-L8030` → after: `L4682-L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4682-L4683) · [Before (L8029-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8029-L8030)

```diff
-       get skeletonsEnabled() {
-         return this._skeletonsEnabled
+       get _effectiveSideOrientation() {
+         return this._internalMeshDataInfo._effectiveSideOrientation
```

#### 329. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8032-L8033` → after: `L4685-L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4685-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4685-L4686) · [Before (L8032-L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8032-L8033)

```diff
-       get collisionCoordinator() {
-         return this._collisionCoordinator || (this._collisionCoordinator = EP.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
+       get overrideMaterialSideOrientation() {
+         return this.sideOrientation
```

#### 330. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8035-L8036` → after: `L4688-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4688-L4689) · [Before (L8035-L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8035-L8036)

```diff
-       get renderingManager() {
-         return this._renderingManager
+       set overrideMaterialSideOrientation(rr) {
+         this.sideOrientation = rr, this.material && (this.material.sideOrientation = null)
```

#### 331. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8038-L8039` → after: `L4691-L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4691-L4692) · [Before (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8038-L8039)

```diff
-       get frustumPlanes() {
-         return this._frustumPlanes
+       get overrideRenderingFillMode() {
+         return this._internalMeshDataInfo._overrideRenderingFillMode
```

#### 332. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8041-L8045` → after: `L4694-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4694-L4695) · [Before (L8041-L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8041-L8045)

```diff
-       _registerTransientComponents() {
-         if (this._transientComponents.length > 0) {
-           for (const ee of this._transientComponents) ee.register();
-           this._transientComponents.length = 0
-         }
+       set overrideRenderingFillMode(rr) {
+         this._internalMeshDataInfo._overrideRenderingFillMode = rr
```

#### 333. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8047-L8050` → after: `L4697-L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4697-L4698) · [Before (L8047-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8047-L8050)

```diff
-       kEe(ee) {
-         this._components.push(ee), this._transientComponents.push(ee);
-         const Me = ee;
-         Me.addFromContainer && Me.serialize && this._serializableComponents.push(Me)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 334. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8052-L8055` → after: `L4700-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4700-L4701) · [Before (L8052-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8052-L8055)

```diff
-       _getComponent(ee) {
-         for (const Me of this._components)
-           if (Me.name === ee) return Me;
-         return null
+       set material(rr) {
+         rr && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (rr.sideOrientation = null), this._setMaterial(rr)
```

#### 335. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8057-L8058` → after: `L4703-L4704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4703-L4704) · [Before (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8057-L8058)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       get source() {
+         return this._internalMeshDataInfo._source
```

#### 336. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8060-L8077` → after: `L4706-L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4706-L4707) · [Before (L8060-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8060-L8077)

```diff
-       constructor(ee, Me) {
-         this._inputManager = new xe(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new qe.c(.2, .2, .3, 1), this.onClearColorChangedObservable = new Ne.d, … [truncated]
-           data: [],
-           length: 0
-         }, this._defaultSubMeshCandidates = {
-           data: [],
-           length: 0
-         }, this.onReadyTimeoutObservable = new Ne.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
-         const Pe = {
-           useGeometryUniqueIdsMap: !0,
-           useMaterialMeshMap: !0,
-           useClonedMeshMap: !0,
-           virtual: !1,
-           defaultCameraLayerMask: 268435455,
-           defaultRenderableLayerMask: 268435455,
-           ...Me
- ... (2 more removed lines; see GitHub link above)
+       get cloneMeshMap() {
+         return this._internalMeshDataInfo.meshMap
```

#### 337. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8079-L8080` → after: `L4709-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4709-L4710) · [Before (L8079-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8079-L8080)

```diff
-       getClassName() {
-         return "Scene"
+       get isUnIndexed() {
+         return this._unIndexed
```

#### 338. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8082-L8083` → after: `L4712-L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4712-L4713) · [Before (L8082-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8082-L8083)

```diff
-       _getDefaultMeshCandidates() {
-         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
+       set isUnIndexed(rr) {
+         this._unIndexed !== rr && (this._unIndexed = rr, this._markSubMeshesAsAttributesDirty())
```

#### 339. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8085-L8086` → after: `L4715-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4715-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4715-L4717) · [Before (L8085-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8085-L8086)

```diff
-       _getDefaultSubMeshCandidates(ee) {
-         return this._defaultSubMeshCandidates.data = ee.aJ, this._defaultSubMeshCandidates.length = ee.aJ.length, this._defaultSubMeshCandidates
+       get worldMatrixInstancedBuffer() {
+         const rr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
+         return rr ? rr.instancesData : void 0
```

#### 340. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8088-L8089` → after: `L4719-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4719-L4721) · [Before (L8088-L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8088-L8089)

```diff
-       setDefaultCandidateProviders() {
-         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ee => this._getDefaultSubMeshCandidates(ee), this.getIntersectingSubMeshCandidates = (ee, Me) => this._getDefaultSubMeshCandidates(ee), this.getCollidingSubMeshCandida … [truncated]
+       get previousWorldMatrixInstancedBuffer() {
+         const rr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
+         return rr ? rr.instancesPreviousData : void 0
```

#### 341. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8091-L8092` → after: `L4723-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4723-L4724) · [Before (L8091-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8091-L8092)

```diff
-       get meshUnderPointer() {
-         return this._inputManager.meshUnderPointer
+       get manualUpdateOfWorldMatrixInstancedBuffer() {
+         return this._instanceDataStorage.manualUpdate
```

#### 342. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8094-L8095` → after: `L4726-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4726-L4727) · [Before (L8094-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8094-L8095)

```diff
-       get pointerX() {
-         return this._inputManager.pointerX
+       set manualUpdateOfWorldMatrixInstancedBuffer(rr) {
+         this._instanceDataStorage.manualUpdate = rr
```

#### 343. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8097-L8098` → after: `L4729-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4729-L4730) · [Before (L8097-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8097-L8098)

```diff
-       set pointerX(ee) {
-         this._inputManager.pointerX = ee
+       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
+         return this._instanceDataStorage.previousManualUpdate
```

#### 344. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8100-L8101` → after: `L4732-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4732-L4733) · [Before (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8100-L8101)

```diff
-       get pointerY() {
-         return this._inputManager.pointerY
+       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(rr) {
+         this._instanceDataStorage.previousManualUpdate = rr
```

#### 345. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8103-L8104` → after: `L4735-L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4735-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4735-L4736) · [Before (L8103-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8103-L8104)

```diff
-       set pointerY(ee) {
-         this._inputManager.pointerY = ee
+       get forceWorldMatrixInstancedBufferUpdate() {
+         return this._instanceDataStorage.forceMatrixUpdates
```

#### 346. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8106-L8107` → after: `L4738-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4738-L4739) · [Before (L8106-L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8106-L8107)

```diff
-       getCachedMaterial() {
-         return this._cachedMaterial
+       set forceWorldMatrixInstancedBufferUpdate(rr) {
+         this._instanceDataStorage.forceMatrixUpdates = rr
```

#### 347. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8109-L8110` → after: `L4741-L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4741-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4741-L4772) · [Before (L8109-L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8109-L8110)

```diff
-       getCachedEffect() {
-         return this._cachedEffect
+       _copySource(rr, Lr) {
+         let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const sr = this.rM();
+         if (rr._geometry && rr._geometry.applyToMesh(this), xr.e.DeepCopy(rr, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "lSr", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+           const Lr = rr._ranges;
+           for (const rr in Lr) Object.prototype.hasOwnProperty.call(Lr, rr) && Lr[rr] && this.createAnimationRange(rr, Lr[rr].from, Lr[rr].to)
+         }
+         if (rr.metadata && rr.metadata.clone ? this.metadata = rr.metadata.clone() : this.metadata = rr.metadata, this._internalMetadata = rr._internalMetadata, this.meshBlendingTag = rr.meshBlendingTag, jr.e && jr.e.HasTags(rr) && jr.e.AddTagsTo(this, jr.e.GetTags(rr, !0)), this … [truncated]
+           const sr = rr.getDescendants(!0);
+           for (let rr = 0; rr < sr.length; rr++) {
+             const Kr = sr[rr];
+             Kr._isMesh ? (Qr.parent = this, Qr.doNotCloneChildren = Lr, Qr.clonePhysicsImpostor = tr, Qr.cloneThinInstances = pr, Kr.clone(this.name + "." + Kr.name, Qr)) : Kr.clone && Kr.clone(this.name + "." + Kr.name, this)
+           }
+         }
+         if (rr.morphTargetManager && (this.morphTargetManager = rr.morphTargetManager), (0, Or.b)(sr.getPhysicsEngine)) {
+ ... (16 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8112-L8113` → after: `L4774-L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4774-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4774-L4792) · [Before (L8112-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8112-L8113)

```diff
-       getCachedVisibility() {
-         return this._cachedVisibility
+       constructor(rr) {
+         let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Kr = arguments.length > 4 ? arguments[4] : void 0,
+           Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         super(rr, tr), this._internalMeshDataInfo = new Gr, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new mr, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+           rr && tr && (this._uniformBuffer ? this.transferToEffect(Lr) : tr.bindOnlyWorldMatrix(Lr))
+         };
+         let br = !1;
+         if (pr && void 0 === pr._addToSceneRootNodes) {
+           const rr = pr;
+           Lr = rr.parent ?? null, sr = rr.source ?? null, Kr = rr.doNotCloneChildren ?? !1, Cr = rr.clonePhysicsImpostor ?? !0, br = rr.cloneThinInstances ?? !1
+         } else Lr = pr;
+         sr && this._copySource(sr, Kr, Cr, br), null !== Lr && (this.parent = Lr), this._instanceDataStorage.hardwareInstancedRendering = this.zB().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = rr => {
+           rr.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8115-L8117` → after: `L4794-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4794-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4794-L4804) · [Before (L8115-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8115-L8117)

```diff
-       isCachedMaterialInvalid(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         return this._cachedEffect !== Me || this._cachedMaterial !== ee || this._cachedVisibility !== Pe
+       instantiateHierarchy() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Lr = arguments.length > 1 ? arguments[1] : void 0,
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         const pr = 0 === this.getTotalVertices() || Lr && Lr.doNotInstantiate && (!0 === Lr.doNotInstantiate || Lr.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), rr || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
+         pr.parent = rr || this.parent, pr.position = this.position.clone(), pr.JN = this.JN.clone(), this.rotationQuaternion ? pr.rotationQuaternion = this.rotationQuaternion.clone() : pr.rotation = this.rotation.clone(), tr && tr(this, pr);
+         for (const sr of this.getChildTransformNodes(!0)) "InstancedMesh" === sr.getClassName() && "Mesh" === pr.getClassName() && sr.fSr === this ? sr.instantiateHierarchy(pr, {
+           doNotInstantiate: Lr && Lr.doNotInstantiate || !1,
+           newSourcedMesh: pr
+         }, tr) : sr.instantiateHierarchy(pr, Lr, tr);
+         return pr
```

#### 350. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8119-L8120` → after: `L4806-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4806-L4807) · [Before (L8119-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8119-L8120)

```diff
-       xd() {
-         return this._engine
+       getClassName() {
+         return "Mesh"
```

#### 351. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8122-L8123` → after: `L4809-L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4809-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4809-L4810) · [Before (L8122-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8122-L8123)

```diff
-       getTotalVertices() {
-         return this._totalVertices.current
+       get _isMesh() {
+         return !0
```

#### 352. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8125-L8126` → after: `L4812-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4812-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4812-L4822) · [Before (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8125-L8126)

```diff
-       get totalVerticesPerfCounter() {
-         return this._totalVertices
+       toString(rr) {
+         let Lr = super.toString(rr);
+         if (Lr += ", n vertices: " + this.getTotalVertices(), Lr += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
+           for (let tr = 0; tr < this.animations.length; tr++) Lr += ", animation[0]: " + this.animations[tr].toString(rr);
+         if (rr)
+           if (this._geometry) {
+             const rr = this.zKr(),
+               tr = this.getVerticesData(Hr.m.PositionKind);
+             tr && rr && (Lr += ", flat shading: " + (tr.length / 3 === rr.length ? "YES" : "NO"))
+           } else Lr += ", flat shading: UNKNOWN";
+         return Lr
```

#### 353. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8128-L8129` → after: `L4824-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4824-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4824-L4826) · [Before (L8128-L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8128-L8129)

```diff
-       getActiveIndices() {
-         return this._activeIndices.current
+       _unBindEffect() {
+         super._unBindEffect();
+         for (const rr of this.instances) rr._unBindEffect()
```

#### 354. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8131-L8132` → after: `L4828-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4828-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4828-L4829) · [Before (L8131-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8131-L8132)

```diff
-       get totalActiveIndicesPerfCounter() {
-         return this._activeIndices
+       get hasLODLevels() {
+         return this._internalMeshDataInfo._LODLevels.length > 0
```

#### 355. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8134-L8135` → after: `L4831-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4831-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4831-L4832) · [Before (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8134-L8135)

```diff
-       getActiveParticles() {
-         return this._activeParticles.current
+       getLODLevels() {
+         return this._internalMeshDataInfo._LODLevels
```

#### 356. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8137-L8138` → after: `L4834-L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4834-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4834-L4836) · [Before (L8137-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8137-L8138)

```diff
-       get activeParticlesPerfCounter() {
-         return this._activeParticles
+       _sortLODLevels() {
+         const rr = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
+         this._internalMeshDataInfo._LODLevels.sort(((Lr, tr) => Lr.distanceOrScreenCoverage < tr.distanceOrScreenCoverage ? rr : Lr.distanceOrScreenCoverage > tr.distanceOrScreenCoverage ? -rr : 0))
```

#### 357. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8140-L8141` → after: `L4838-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4838-L4841) · [Before (L8140-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8140-L8141)

```diff
-       getActiveBones() {
-         return this._activeBones.current
+       addLODLevel(rr, Lr) {
+         if (Lr && Lr._masterMesh) return Pr.b.Warn("You cannot use a mesh as LOD level twice"), this;
+         const tr = new dr(rr, Lr);
+         return this._internalMeshDataInfo._LODLevels.push(tr), Lr && (Lr._masterMesh = this), this._sortLODLevels(), this
```

#### 358. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8143-L8144` → after: `L4843-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4843-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4843-L4849) · [Before (L8143-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8143-L8144)

```diff
-       get activeBonesPerfCounter() {
-         return this._activeBones
+       getLODLevelAtDistance(rr) {
+         const Lr = this._internalMeshDataInfo;
+         for (let tr = 0; tr < Lr._LODLevels.length; tr++) {
+           const pr = Lr._LODLevels[tr];
+           if (pr.distanceOrScreenCoverage === rr) return pr.mesh
+         }
+         return null
```

#### 359. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8146-L8147` → after: `L4851-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4851-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4851-L4880) · [Before (L8146-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8146-L8147)

```diff
-       getActiveMeshes() {
-         return this._activeMeshes
+       removeLODLevel(rr) {
+         const Lr = this._internalMeshDataInfo;
+         for (let tr = 0; tr < Lr._LODLevels.length; tr++) Lr._LODLevels[tr].mesh === rr && (Lr._LODLevels.splice(tr, 1), rr && (rr._masterMesh = null));
+         return this._sortLODLevels(), this
+       }
+       getLOD(rr, Lr) {
+         const tr = this._internalMeshDataInfo;
+         if (!tr._LODLevels || 0 === tr._LODLevels.length) return this;
+         const pr = Lr || this.YG().sSr,
+           sr = rr.mode === cr.d.ORTHOGRAPHIC_CAMERA ? rr.minZ : pr.centerWorld.subtract(rr.globalPosition).length();
+         let Kr = sr,
+           Cr = 1;
+         if (tr._useLODScreenCoverage) {
+           const Lr = rr.screenArea;
+           let tr = pr.radiusWorld * rr.minZ / sr;
+           tr = tr * tr * Math.PI, Kr = tr / Lr, Cr = -1
+ ... (14 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8149-L8150` → after: `L4882-L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4882-L4883) · [Before (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8149-L8150)

```diff
-       getAnimationRatio() {
-         return void 0 !== this._animationRatio ? this._animationRatio : 1
+       get geometry() {
+         return this._geometry
```

#### 361. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8152-L8153` → after: `L4885-L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4885-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4885-L4886) · [Before (L8152-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8152-L8153)

```diff
-       getRenderId() {
-         return this._renderId
+       getTotalVertices() {
+         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
```

#### 362. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8155-L8156` → after: `L4888-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4888-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4888-L4891) · [Before (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8155-L8156)

```diff
-       getFrameId() {
-         return this._frameId
+       getVerticesData(rr, Lr, tr, pr) {
+         if (!this._geometry) return null;
+         let sr = pr ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[rr]?.getFloatData(this.instances.length + 1, tr || Lr && 1 !== this._geometry.meshes.length);
+         return sr || (sr = this._geometry.getVerticesData(rr, Lr, tr)), sr
```

#### 363. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8158-L8159` → after: `L4893-L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4893-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4893-L4894) · [Before (L8158-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8158-L8159)

```diff
-       incrementRenderId() {
-         this._renderId++
+       copyVerticesData(rr, Lr) {
+         this._geometry && this._geometry.copyVerticesData(rr, Lr)
```

#### 364. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8161-L8162` → after: `L4896-L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4896-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4896-L4897) · [Before (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8161-L8162)

```diff
-       _createUbo() {
-         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
+       getVertexBuffer(rr, Lr) {
+         return this._geometry ? (Lr ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[rr]) ?? this._geometry.getVertexBuffer(rr) : null
```

#### 365. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8164-L8165` → after: `L4899-L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4899-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4899-L4900) · [Before (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8164-L8165)

```diff
-       simulatePointerMove(ee, Me) {
-         return this._inputManager.simulatePointerMove(ee, Me), this
+       isVerticesDataPresent(rr, Lr) {
+         return this._geometry ? !Lr && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[rr] || this._geometry.isVerticesDataPresent(rr) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(rr)
```

#### 366. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8167-L8168` → after: `L4902-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4902-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4902-L4908) · [Before (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8167-L8168)

```diff
-       simulatePointerDown(ee, Me) {
-         return this._inputManager.simulatePointerDown(ee, Me), this
+       isVertexBufferUpdatable(rr, Lr) {
+         if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(rr);
+         if (!Lr) {
+           const Lr = this._userInstancedBuffersStorage?.vertexBuffers[rr];
+           if (Lr) return Lr.isUpdatable()
+         }
+         return this._geometry.isVertexBufferUpdatable(rr)
```

#### 367. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8170-L8171` → after: `L4910-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4910-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4910-L4920) · [Before (L8170-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8170-L8171)

```diff
-       simulatePointerUp(ee, Me, Pe) {
-         return this._inputManager.simulatePointerUp(ee, Me, Pe), this
+       getVerticesDataKinds(rr) {
+         if (!this._geometry) {
+           const rr = [];
+           if (this._delayInfo)
+             for (const Lr of this._delayInfo) rr.push(Lr);
+           return rr
+         }
+         const Lr = this._geometry.getVerticesDataKinds();
+         if (!rr && this._userInstancedBuffersStorage)
+           for (const tr in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Lr.indexOf(tr) && Lr.push(tr);
+         return Lr
```

#### 368. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8173-L8175` → after: `L4922-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4922-L4923) · [Before (L8173-L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8173-L8175)

```diff
-       isPointerCaptured() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._inputManager.isPointerCaptured(ee)
+       getTotalIndices() {
+         return this._geometry ? this._geometry.getTotalIndices() : 0
```

#### 369. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8177-L8181` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4925-L4926) · [Before (L8177-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8177-L8181)

```diff
-       attachControl() {
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._inputManager.attachControl(ee, Me, Pe)
+       zKr(rr, Lr) {
+         return this._geometry ? this._geometry.zKr(rr, Lr) : []
```

#### 370. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8183-L8184` → after: `L4928-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4928-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4928-L4929) · [Before (L8183-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8183-L8184)

```diff
-       detachControl() {
-         this._inputManager.detachControl()
+       get isBlocked() {
+         return null !== this._masterMesh && void 0 !== this._masterMesh
```

#### 371. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8187-L8203` → after: `L4932-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4932-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4932-L4954) · [Before (L8187-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8187-L8203)

```diff
-         let ee, Me = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         if (this._isDisposed) return !1;
-         const Pe = this.xd(),
-           Be = Pe.currentRenderPassId;
-         Pe.currentRenderPassId = this.activeCamera?.renderPassId ?? Be;
-         let fe = !0;
-         for (this._pendingData.length > 0 && (fe = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && fe && (fe = this.depthPeelingRenderer.isReady()), Me && (this._processedMaterials.reset(), this._materialsRenderTargets.res … [truncated]
-           const Be = this.meshes[ee];
-           if (!Be.aJ || 0 === Be.aJ.length) continue;
-           if (!Be.isReady(!0)) {
-             fe = !1;
-             continue
-           }
-           const Ee = Be.hasThinInstances || "InstancedMesh" === Be.getClassName() || "InstancedLinesMesh" === Be.getClassName() || Pe.getCaps().instancedArrays && Be.instances.length > 0;
-           for (let ee = 0, Me = this._isReadyForMeshStage; ee < Me.length; ee++) {
-             Me[ee].action(Be, Ee) || (fe = !1)
- ... (1 more removed lines; see GitHub link above)
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (2 === this.delayLoadState) return !1;
+         if (!super.isReady(rr)) return !1;
+         if (!this.hY || 0 === this.hY.length) return !0;
+         if (!rr) return !0;
+         const tr = this.zB(),
+           pr = this.rM(),
+           sr = Lr || tr.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
+         this.computeWorldMatrix();
+         const Kr = this.material || pr.defaultMaterial;
+         if (Kr)
+           if (Kr._storeEffectOnSubMeshes)
+             for (const br of this.hY) {
+               const rr = br.Ka();
+               if (rr)
+ ... (7 more added lines; see GitHub link above)
```

#### 372. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8205-L8218` → after: `L4956-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4956-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4956-L4967) · [Before (L8205-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8205-L8218)

```diff
-           const Ne = Be.material || this.defaultMaterial;
-           if (Ne)
-             if (Ne._storeEffectOnSubMeshes)
-               for (const ee of Be.aJ) {
-                 const Me = ee.jd();
-                 Me && Me.hasRenderTargetTextures && null != Me.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Me) && (this._processedMaterials.push(Me), this._materialsRenderTargets.concatWithNoDuplicate(Me.getRenderTargetTextures()))
-               } else Ne.hasRenderTargetTextures && null != Ne.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ne) && (this._processedMaterials.push(Ne), this._materialsRenderTargets.concatWithNoDuplicate(Ne.getRenderTargetTextures()))
-         }
-         if (Me) {
-           for (ee = 0; ee < this._materialsRenderTargets.length; ++ee) {
-             this._materialsRenderTargets.data[ee].isReadyForRendering() || (fe = !1)
-           }
-           for (ee = 0; ee < this.customRenderTargets.length; ++ee) {
-             this.customRenderTargets[ee].isReadyForRendering() || (fe = !1)
+           const Lr = rr.values();
+           for (let pr = Lr.next(); !0 !== pr.done; pr = Lr.next()) {
+             const rr = pr.value;
+             if (rr && (!rr.getShadowMap()?.renderList || rr.getShadowMap()?.renderList && -1 !== rr.getShadowMap()?.renderList?.indexOf(this))) {
+               const Lr = rr.getShadowMap().renderPassIds ?? [tr.currentRenderPassId];
+               for (let pr = 0; pr < Lr.length; ++pr) {
+                 tr.currentRenderPassId = Lr[pr];
+                 for (const Lr of this.hY)
+                   if (!rr.isReady(Lr, sr, Lr.Ka()?.needAlphaBlendingForMesh(this) ?? !1)) return tr.currentRenderPassId = Cr, !1
+               }
+               tr.currentRenderPassId = Cr
+             }
```

#### 373. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8221-L8244` → after: `L4970-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4970-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4970-L4972) · [Before (L8221-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8221-L8244)

```diff
-         for (ee = 0; ee < this.geometries.length; ee++) {
-           2 === this.geometries[ee].delayLoadState && (fe = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const Ee of this.activeCameras) Ee.isReady(!0) || (fe = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (fe = !1));
-         for (const Ee of this.GJ) Ee.isReady() || (fe = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const Ee of this.proceduralTextures) Ee.isReady() || (fe = !1);
-         if (this.layers)
-           for (const Ee of this.layers) Ee.isReady() || (fe = !1);
-         if (this.effectLayers)
-           for (const Ee of this.effectLayers) Ee.isLayerReady() || (fe = !1);
-         for (const Ee of this._isReadyChecks) Ee.isReady() || (fe = !1);
-         return Pe.areAllEffectsReady() || (fe = !1), Pe.currentRenderPassId = Be, fe
-       }
- ... (8 more removed lines; see GitHub link above)
+         for (const br of this._internalMeshDataInfo._LODLevels)
+           if (br.mesh && !br.mesh.isReady(sr)) return !1;
+         return !0
```

#### 374. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8246-L8247` → after: `L4974-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4974-L4975) · [Before (L8246-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8246-L8247)

```diff
-       registerAfterRender(ee) {
-         this.onAfterRenderObservable.add(ee)
+       get areNormalsFrozen() {
+         return this._internalMeshDataInfo._areNormalsFrozen
```

#### 375. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8249-L8250` → after: `L4977-L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4977-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4977-L4978) · [Before (L8249-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8249-L8250)

```diff
-       unregisterAfterRender(ee) {
-         this.onAfterRenderObservable.removeCallback(ee)
+       Ca() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
```

#### 376. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8252-L8258` → after: `L4980-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4980-L4981) · [Before (L8252-L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8252-L8258)

```diff
-       _executeOnceBeforeRender(ee) {
-         const Me = () => {
-           ee(), setTimeout((() => {
-             this.unregisterBeforeRender(Me)
-           }))
-         };
-         this.registerBeforeRender(Me)
+       unfreezeNormals() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
```

#### 377. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8260-L8263` → after: `L4983-L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4983-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4983-L4984) · [Before (L8260-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8260-L8263)

```diff
-       executeOnceBeforeRender(ee, Me) {
-         void 0 !== Me ? setTimeout((() => {
-           this._executeOnceBeforeRender(ee)
-         }), Me) : this._executeOnceBeforeRender(ee)
+       set overridenInstanceCount(rr) {
+         this._instanceDataStorage.overridenInstanceCount = rr
```

#### 378. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8265-L8266` → after: `L4986-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4986-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4986-L4990) · [Before (L8265-L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8265-L8266)

```diff
-       addPendingData(ee) {
-         this._pendingData.push(ee)
+       _getInstanceDataStorage() {
+         if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
+         const rr = this._instanceDataStorage.engine.currentRenderPassId;
+         let Lr = this._instanceDataStorage.renderPasses[rr];
+         return Lr || (Lr = new Xr, this._instanceDataStorage.renderPasses[rr] = Lr), Lr
```

#### 379. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8268-L8270` → after: `L4992-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4992-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4992-L4995) · [Before (L8268-L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8268-L8270)

```diff
-       removePendingData(ee) {
-         const Me = this.isLoading,
-           Pe = this._pendingData.indexOf(ee); - 1 !== Pe && this._pendingData.splice(Pe, 1), Me && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       _preActivate() {
+         const rr = this._internalMeshDataInfo,
+           Lr = this.rM().getRenderId();
+         return rr._preActivateId === Lr || (rr._preActivateId = Lr, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
```

#### 380. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8272-L8273` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L4997-L4999) · [Before (L8272-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8272-L8273)

```diff
-       getWaitingItemsCount() {
-         return this._pendingData.length
+       _preActivateForIntermediateRendering(rr) {
+         const Lr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return Lr.visibleInstances && (Lr.visibleInstances.intermediateDefaultRenderId = rr), this
```

#### 381. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8275-L8276` → after: `L5001-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5001-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5001-L5007) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8275-L8276)

```diff
-       get isLoading() {
-         return this._pendingData.length > 0
+       _registerInstanceForRenderId(rr, Lr) {
+         const tr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return tr.visibleInstances || (tr.visibleInstances = {
+           defaultRenderId: Lr,
+           selfDefaultRenderId: this._renderId,
+           intermediateDefaultRenderId: -1
+         }), tr.visibleInstances[Lr] || (void 0 === tr.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete tr.visibleInstances[tr.previousRenderId], tr.previousRenderId = Lr, tr.visibleInstances[Lr] = new Arra … [truncated]
```

#### 382. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8278-L8279` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5009-L5010) · [Before (L8278-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8278-L8279)

```diff
-       addIsReadyCheck(ee) {
-         -1 === this._isReadyChecks.indexOf(ee) && this._isReadyChecks.push(ee)
+       _afterComputeWorldMatrix() {
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.sa || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 383. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8281-L8282` → after: `L5012-L5013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5012-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5012-L5013) · [Before (L8281-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8281-L8282)

```diff
-       removeIsReadyCheck(ee) {
-         const Me = this._isReadyChecks.indexOf(ee); - 1 !== Me && this._isReadyChecks.splice(Me, 1)
+       _postActivate() {
+         this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
```

#### 384. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8284-L8286` → after: `L5015-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5015-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5015-L5048) · [Before (L8284-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8284-L8286)

```diff
-       executeWhenReady(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.onReadyObservable.addOnce(ee), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Me)
+       refreshBoundingInfo() {
+         let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.hasBoundingInfo && this.YG().isLocked) return this;
+         rr = "object" === typeof Lr ? Lr : {
+           applySkeleton: Lr,
+           applyMorph: tr
+         };
+         const pr = this.geometry ? this.geometry.boundingBias : null;
+         return this._refreshBoundingInfo(this._getData(rr, null, Hr.m.PositionKind), pr), this
+       }
+       _createGlobalSubMesh(rr) {
+         const Lr = this.getTotalVertices();
+         if (!Lr || !this.zKr()) return null;
+         if (this.hY && this.hY.length > 0) {
+           const tr = this.zKr();
+ ... (18 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8288-L8294` → after: `L5050-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5050-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5050-L5058) · [Before (L8288-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8288-L8294)

```diff
-       async whenReadyAsync() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         return await new Promise((Me => {
-           this.executeWhenReady((() => {
-             Me()
-           }), ee)
-         }))
+       subdivide(rr) {
+         if (rr < 1) return;
+         const Lr = this.getTotalIndices();
+         let tr = Lr / rr | 0,
+           pr = 0;
+         for (; tr % 3 !== 0;) tr++;
+         this.releaseSubMeshes();
+         for (let sr = 0; sr < rr && !(pr >= Lr); sr++) ir.e.CreateFromIndices(0, pr, pr + tr >= Lr ? Lr - pr : tr, this, void 0, !1), pr += tr;
+         this.refreshBoundingInfo(), this.synchronizeInstances()
```

#### 386. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8296-L8297` → after: `L5060-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5060-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5060-L5070) · [Before (L8296-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8296-L8297)

```diff
-       _clearReadynessChecksData() {
-         this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
+       setVerticesData(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = arguments.length > 3 ? arguments[3] : void 0;
+         if (this._geometry) this._geometry.setVerticesData(rr, Lr, tr, pr);
+         else {
+           const pr = new Er.b;
+           pr.set(Lr, rr);
+           const sr = this.rM();
+           new Yr.b(Yr.b.RandomId(), sr, pr, tr, this)
+         }
+         return this
```

#### 387. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8299-L8306` → after: `L5072-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5072-L5073) · [Before (L8299-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8299-L8306)

```diff
-       _checkIsReady() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Ee.d.Now;
-         else if (this.onReadyTimeoutDuration > 0 && Ee.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
-         if (this.isReady(ee)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
-         this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
-           this.incrementRenderId(), this._checkIsReady(ee)
-         }), 100)
+       removeVerticesData(rr) {
+         this._geometry && this._geometry.removeVerticesData(rr)
```

#### 388. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8308-L8309` → after: `L5075-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5075-L5078) · [Before (L8308-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8308-L8309)

```diff
-       get animatables() {
-         return this._activeAnimatables
+       markVerticesDataAsUpdatable(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const tr = this.getVertexBuffer(rr);
+         tr && tr.isUpdatable() !== Lr && this.setVerticesData(rr, this.getVerticesData(rr), Lr)
```

#### 389. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8311-L8312` → after: `L5080-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5080-L5083) · [Before (L8311-L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8311-L8312)

```diff
-       resetLastAnimationTimeFrame() {
-         this._animationTimeLast = Ee.d.Now
+       setVerticesBuffer(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         return this._geometry || (this._geometry = Yr.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(rr, tr, Lr), this
```

#### 390. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8314-L8315` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5085-L5086) · [Before (L8314-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8314-L8315)

```diff
-       getViewMatrix() {
-         return this._viewMatrix
+       updateVerticesData(rr, Lr, tr, pr) {
+         return this._geometry ? (pr ? (this.makeGeometryUnique(), this.updateVerticesData(rr, Lr, tr, !1)) : this._geometry.updateVerticesData(rr, Lr, tr), this) : this
```

#### 391. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8317-L8318` → after: `L5088-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5088-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5088-L5110) · [Before (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8317-L8318)

```diff
-       getProjectionMatrix() {
-         return this._projectionMatrix
+       updateMeshPositions(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const tr = this.getVerticesData(Hr.m.PositionKind);
+         if (!tr) return this;
+         if (rr(tr), this.updateVerticesData(Hr.m.PositionKind, tr, !1, !1), Lr) {
+           const rr = this.zKr(),
+             Lr = this.getVerticesData(Hr.m.NormalKind);
+           if (!Lr) return this;
+           Er.b.ComputeNormals(tr, rr, Lr), this.updateVerticesData(Hr.m.NormalKind, Lr, !1, !1)
+         }
+         return this
+       }
+       makeGeometryUnique() {
+         if (!this._geometry) return this;
+         if (1 === this._geometry.meshes.length) return this;
+         const rr = this._geometry,
+ ... (7 more added lines; see GitHub link above)
```

#### 392. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8320-L8321` → after: `L5112-L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5112-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5112-L5123) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8320-L8321)

```diff
-       getInverseProjectionMatrix() {
-         return this._inverseProjectionMatrix
+       setIndices(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._geometry) this._geometry.setIndices(rr, Lr, tr, pr);
+         else {
+           const pr = new Er.b;
+           pr.indices = rr;
+           const sr = this.rM();
+           new Yr.b(Yr.b.RandomId(), sr, pr, tr, this, Lr)
+         }
+         return this
```

#### 393. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8323-L8324` → after: `L5125-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5125-L5127) · [Before (L8323-L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8323-L8324)

```diff
-       getTransformMatrix() {
-         return this._transformMatrix
+       updateIndices(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         return this._geometry ? (this._geometry.updateIndices(rr, Lr, tr), this) : this
```

#### 394. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8326-L8327` → after: `L5129-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5129-L5130) · [Before (L8326-L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8326-L8327)

```diff
-       setTransformMatrix(ee, Me, Pe, Be) {
-         this._multiviewSceneUboIsActive = !!(Pe && Be && this._multiviewSceneUbo), this._viewUpdateFlag === ee.updateFlag && this._projectionUpdateFlag === Me.updateFlag || (this._viewUpdateFlag = ee.updateFlag, this._projectionUpdateFlag = Me.updateFlag, this._viewMatrix = ee, t … [truncated]
+       toLeftHanded() {
+         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
```

#### 395. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8329-L8330` → after: `L5132-L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5132-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5132-L5151) · [Before (L8329-L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8329-L8330)

```diff
-       getSceneUniformBuffer() {
-         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
+       _bind(rr, Lr, tr) {
+         let pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         if (!this._geometry) return this;
+         const sr = this.rM().zB();
+         let Kr;
+         if (this._unIndexed)
+           if (this._getRenderingFillMode(tr) === nr.c.WireFrameFillMode) Kr = rr._getLinesIndexBuffer(this.zKr(), sr);
+           else Kr = null;
+         else switch (this._getRenderingFillMode(tr)) {
+           case nr.c.PointFillMode:
+             Kr = null;
+             break;
+           case nr.c.WireFrameFillMode:
+             Kr = rr._getLinesIndexBuffer(this.zKr(), sr);
+             break;
+           default:
+ ... (4 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8332-L8335` → after: `L5153-L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5153-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5153-L5171) · [Before (L8332-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8332-L8335)

```diff
-       createSceneUniformBuffer(ee, Me) {
-         const Pe = "boolean" === typeof Me ? Me : Me?.trackUBOsInFrame,
-           Be = new ke.c(this._engine, void 0, !1, ee ?? "PO", void 0, Pe);
-         return Be.addUniform("viewProjection", 16), Be.addUniform("view", 16), Be.addUniform("projection", 16), Be.addUniform("vEyePosition", 4), Be.addUniform("inverseProjection", 16), Be
+       _bindDirect(rr, Lr) {
+         let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (!this._geometry) return this;
+         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(rr), tr && this._userInstancedBuffersStorage && !this.hasThinInstances) {
+           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
+             const rr = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
+             for (const Lr in rr) this._userInstancedBuffersStorage.vertexBuffers[Lr] = rr[Lr]
+           }
+           this._geometry._bind(rr, Lr, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
+         } else this._geometry._bind(rr, Lr);
+         return this
+       }
+       _draw(rr, Lr, tr) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
+         const pr = this.rM().zB(),
+ ... (3 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8337-L8338` → after: `L5173-L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5173-L5174) · [Before (L8337-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8337-L8338)

```diff
-       setSceneUniformBuffer(ee) {
-         this._sceneUbo = ee, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
+       registerBeforeRender(rr) {
+         return this.onBeforeRenderObservable.add(rr), this
```

#### 398. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8340-L8341` → after: `L5176-L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5176-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5176-L5177) · [Before (L8340-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8340-L8341)

```diff
-       get floatingOriginMode() {
-         return void 0 !== this._floatingOriginScene
+       unregisterBeforeRender(rr) {
+         return this.onBeforeRenderObservable.removeCallback(rr), this
```

#### 399. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8343-L8344` → after: `L5179-L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5179-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5179-L5180) · [Before (L8343-L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8343-L8344)

```diff
-       get floatingOriginOffset() {
-         return this.floatingOriginMode ? this._eyePosition : Ue.v.ZeroReadOnly
+       registerAfterRender(rr) {
+         return this.onAfterRenderObservable.add(rr), this
```

#### 400. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8346-L8347` → after: `L5182-L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5182-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5182-L5183) · [Before (L8346-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8346-L8347)

```diff
-       getUniqueId() {
-         return pe.UniqueId
+       unregisterAfterRender(rr) {
+         return this.onAfterRenderObservable.removeCallback(rr), this
```

#### 401. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8349` → after: `L5185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5185) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8349)

```diff
-       JEe(ee) {
+       _getInstancesRenderList(rr) {
```

#### 402. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8351-L8355` → after: `L5187-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5187-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5187-L5240) · [Before (L8351-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8351-L8355)

```diff
-         if (!this._blockEntityCollection && (this.meshes.push(ee), ee._resyncLightSources(), ee.parent || ee._addToSceneRootNodes(), fe.e.SetImmediate((() => {
-             this.onNewMeshAddedObservable.notifyObservers(ee)
-           })), Me)) {
-           const Me = ee.getChildMeshes();
-           for (const ee of Me) this.JEe(ee)
+         const tr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         if (this._instanceDataStorage.isFrozen) {
+           if (Lr) return tr.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[rr] = !1, tr.batchCacheReplacementModeInFrozenMode.renderSelf[rr] = !0, tr.batchCacheReplacementModeInFrozenMode;
+           if (tr.previousBatch) return tr.previousBatch
+         }
+         const pr = this.rM(),
+           sr = pr._isInIntermediateRendering(),
+           Kr = sr ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
+           Cr = tr.batchCache;
+         if (Cr.mustReturn = !1, Cr.renderSelf[rr] = Lr || !Kr && this.isEnabled() && this.isVisible, Cr.visibleInstances[rr] = null, tr.visibleInstances && !Lr) {
+           const Lr = tr.visibleInstances,
+             Kr = pr.getRenderId(),
+             br = sr ? Lr.intermediateDefaultRenderId : Lr.defaultRenderId;
+           Cr.visibleInstances[rr] = Lr[Kr], !Cr.visibleInstances[rr] && br && (Cr.visibleInstances[rr] = Lr[br])
+         }
+         return Cr.hardwareInstancedRendering[rr] = !Lr && this._instanceDataStorage.hardwareInstancedRendering && null !== Cr.visibleInstances[rr] && void 0 !== Cr.visibleInstances[rr], tr.previousBatch = Cr, Cr
+ ... (38 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8357-L8363` → after: `L5242-L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5242-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5242-L5292) · [Before (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8357-L8363)

```diff
-       }
-       FY(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Pe = this.meshes.indexOf(ee);
-         if (-1 !== Pe && (this.meshes.splice(Pe, 1), ee.parent || ee._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ee), this.onMeshRemovedObservable.notifyObservers(ee), Me) {
-           const Me = ee.getChildMeshes();
-           for (const ee of Me) this.FY(ee)
+         if (er) {
+           let rr;
+           if (Rr && Rr.dispose(), Nr && Nr.dispose(), Rr = new Hr.e(pr, kr.instancesData, !0, 16, !1, !0), kr.instancesBuffer = Rr, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+               data: {},
+               vertexBuffers: {},
+               strides: {},
+               sizes: {},
+               vertexArrayObjects: this.zB().getCaps().vertexArrayObject ? {} : void 0
+             }), this._instanceDataStorage.useMonoDataStorageRenderPass) rr = this._userInstancedBuffersStorage.vertexBuffers;
+           else {
+             this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
+             const Lr = this._instanceDataStorage.engine.currentRenderPassId;
+             rr = this._userInstancedBuffersStorage.renderPasses[Lr], rr || (this._userInstancedBuffersStorage.renderPasses[Lr] = rr = {})
+           }
+           rr.world0 = Rr.createVertexBuffer("world0", 0, 4), rr.world1 = Rr.createVertexBuffer("world1", 4, 4), rr.world2 = Rr.createVertexBuffer("world2", 8, 4), rr.world3 = Rr.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Nr = new Hr.e(pr, kr.i … [truncated]
+         } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Rr.updateDirectly(kr.instancesData, 0, qr), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate  … [truncated]
+ ... (35 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8365` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5294) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8365)

```diff
-         return Pe
+         return this
```

#### 405. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8367-L8368` → after: `L5296-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5296-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5296-L5298) · [Before (L8367-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8367-L8368)

```diff
-       addTransformNode(ee) {
-         this._blockEntityCollection || ee.oW() === this && -1 !== ee._indexInSceneTransformNodesArray || (ee._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ee), ee.parent || ee._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       _disposeInstanceDataStorageRenderPass(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         rr?.instancesBuffer && (Lr && rr.instancesBuffer.dispose(), rr.instancesBuffer = null), rr?.instancesPreviousBuffer && (Lr && rr.instancesPreviousBuffer.dispose(), rr.instancesPreviousBuffer = null)
```

#### 406. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8370-L8375` → after: `L5300-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5300-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5300-L5309) · [Before (L8370-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8370-L8375)

```diff
-       removeTransformNode(ee) {
-         const Me = ee._indexInSceneTransformNodesArray;
-         if (-1 !== Me) {
-           if (Me !== this.transformNodes.length - 1) {
-             const ee = this.transformNodes[this.transformNodes.length - 1];
-             this.transformNodes[Me] = ee, ee._indexInSceneTransformNodesArray = Me
+       _rebuild() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Lr in this._instanceDataStorage.renderPasses) {
+           const tr = this._instanceDataStorage.renderPasses[Lr];
+           this._disposeInstanceDataStorageRenderPass(tr, rr)
+         }
+         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, rr), this._userInstancedBuffersStorage) {
+           for (const Lr in this._userInstancedBuffersStorage.vertexBuffers) {
+             const tr = this._userInstancedBuffersStorage.vertexBuffers[Lr];
+             tr && (rr && tr.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Lr] = null)
```

#### 407. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8377` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5311) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8377)

```diff
-           ee._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ee.parent || ee._removeFromSceneRootNodes()
+           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
```

#### 408. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8379-L8387` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5313) · [Before (L8379-L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8379-L8387)

```diff
-         return this.onTransformNodeRemovedObservable.notifyObservers(ee), Me
-       }
-       removeSkeleton(ee) {
-         const Me = this.skeletons.indexOf(ee);
-         return -1 !== Me && (this.skeletons.splice(Me, 1), this.onSkeletonRemovedObservable.notifyObservers(ee), this._executeActiveContainerCleanup(this._activeSkeletons)), Me
-       }
-       removeMorphTargetManager(ee) {
-         const Me = this.morphTargetManagers.indexOf(ee);
-         return -1 !== Me && this.morphTargetManagers.splice(Me, 1), Me
+         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(rr)
```

#### 409. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8389-L8393` → after: `L5315-L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5315-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5315-L5321) · [Before (L8389-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8389-L8393)

```diff
-       removeLight(ee) {
-         const Me = this.lights.indexOf(ee);
-         if (-1 !== Me) {
-           for (const Me of this.meshes) Me._removeLightSource(ee, !1);
-           this.lights.splice(Me, 1), this.sortLightsByPriority(), ee.parent || ee._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ee)
+       _releaseRenderPassId(rr) {
+         const Lr = this._instanceDataStorage.renderPasses[rr];
+         if (Lr && (this._disposeInstanceDataStorageRenderPass(Lr, !0), delete this._instanceDataStorage.renderPasses[rr]), this._userInstancedBuffersStorage?.renderPasses) {
+           const Lr = this._userInstancedBuffersStorage.renderPasses[rr];
+           if (Lr)
+             for (const rr in Lr) Lr[rr]?.dispose();
+           delete this._userInstancedBuffersStorage.renderPasses[rr]
```

#### 410. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8395` → after: `L5323-L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5323-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5323-L5324) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8395)

```diff
-         return Me
+         const tr = this._userInstancedBuffersStorage?.interleavedBuffers;
+         tr?.[rr] && (tr[rr].buffer.dispose(), delete tr[rr])
```

#### 411. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8397-L8400` → after: `L5326-L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5326-L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5326-L5329) · [Before (L8397-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8397-L8400)

```diff
-       removeCamera(ee) {
-         const Me = this.cameras.indexOf(ee);
-         if (-1 !== Me && (this.cameras.splice(Me, 1), ee.parent || ee._removeFromSceneRootNodes()), this.activeCameras) {
-           const Me = this.activeCameras.indexOf(ee); - 1 !== Me && this.activeCameras.splice(Me, 1)
+       _freeze() {
+         if (this.hY) {
+           for (let rr = 0; rr < this.hY.length; rr++) this._getInstancesRenderList(rr);
+           this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
```

#### 412. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8412-L8415` → after: `L5332-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5332-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5332-L5337) · [Before (L8412-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8412-L8415)

```diff
-       stopAnimation(ee, Me, Pe) {}
-       removeAnimationGroup(ee) {
-         const Me = this.animationGroups.indexOf(ee);
-         return -1 !== Me && this.animationGroups.splice(Me, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ee), Me
+       _unFreeze() {
+         this._instanceDataStorage.isFrozen = !1;
+         for (const rr in this._instanceDataStorage.renderPasses) {
+           this._instanceDataStorage.renderPasses[rr].previousBatch = null
+         }
+         this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
```

#### 413. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8417-L8419` → after: `L5339-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5339-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5339-L5421) · [Before (L8417-L8419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8417-L8419)

```diff
-       removeMultiMaterial(ee) {
-         const Me = this.multiMaterials.indexOf(ee);
-         return -1 !== Me && this.multiMaterials.splice(Me, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ee), Me
+       renderWithRenderPassId(rr, Lr, tr, pr) {
+         let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         const Kr = this._scene.zB(),
+           Cr = Kr.currentRenderPassId;
+         if (void 0 !== rr && (Kr.currentRenderPassId = rr), pr)(!sr || sr && pr.isInFrustum(this._scene._frustumPlanes)) && this.render(pr, !!Lr, tr);
+         else
+           for (let br = 0; br < this.hY.length; br++) {
+             const rr = this.hY[br];
+             (!sr || sr && rr.isInFrustum(this._scene._frustumPlanes)) && this.render(rr, !!Lr, tr)
+           }
+         return void 0 !== rr && (Kr.currentRenderPassId = Cr), this
+       }
+       directRender() {
+         if (!this.hY) return this;
+         for (const rr of this.hY) this.render(rr, !1);
+         return this
+ ... (67 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8421-L8426` → after: `L5423-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5423-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5423-L5475) · [Before (L8421-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8421-L8426)

```diff
-       removeMaterial(ee) {
-         const Me = ee._indexInSceneMaterialArray;
-         if (-1 !== Me && Me < this.materials.length) {
-           if (Me !== this.materials.length - 1) {
-             const ee = this.materials[this.materials.length - 1];
-             this.materials[Me] = ee, ee._indexInSceneMaterialArray = Me
+       _renderRunFollower(rr, Lr) {
+         const tr = this._scene,
+           pr = tr._engine;
+         if (pr.isWebGPU || rr._mesh !== this || 0 !== this.instances.length || this.render !== Vr.prototype.render) return !1;
+         const sr = rr.Ka();
+         if (!sr || sr !== tr._cachedMaterial || void 0 === sr._canBindRunFollower) return !1;
+         const Kr = rr._drawWrapper,
+           Cr = Kr?.effect;
+         if (!Cr || Cr !== tr._cachedEffect || this.visibility !== tr._cachedVisibility || Kr._forceRebindOnNextCall) return !1;
+         const br = this.hasThinInstances;
+         if (!br && this._userInstancedBuffersStorage) return !1;
+         if (!Kr._wasPreviouslyReady || Kr._wasPreviouslyUsingInstances !== br) return !1;
+         const kr = this._internalMeshDataInfo;
+         if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || tr._isInIntermediateRendering() || 0 !== tr._beforeRenderingMeshStage.length || 0 !== tr._afterRenderingMeshStage.length || kr._onBeforeRenderObservable?.hasObservers() || kr._on … [truncated]
+         const Sr = this.occlusionType;
+         if (void 0 !== Sr && Sr !== Fr.b.OCCLUSION_TYPE_NONE || !sr._canBindRunFollower(tr, pr, this, rr, Cr)) return !1;
+ ... (37 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8430-L8438` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5478) · [Before (L8430-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8430-L8438)

```diff
-         return this.onMaterialRemovedObservable.notifyObservers(ee), Me
-       }
-       removeActionManager(ee) {
-         const Me = this.actionManagers.indexOf(ee);
-         return -1 !== Me && this.actionManagers.splice(Me, 1), Me
-       }
-       removeTexture(ee) {
-         const Me = this.textures.indexOf(ee);
-         return -1 !== Me && this.textures.splice(Me, 1), this.onTextureRemovedObservable.notifyObservers(ee), Me
+         this.setVerticesData(Hr.m.MatricesWeightsKind, rr)
```

#### 416. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8440-L8462` → after: `L5480-L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5480-L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5480-L5490) · [Before (L8440-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8440-L8462)

```diff
-       removeFrameGraph(ee) {
-         const Me = this.frameGraphs.indexOf(ee);
-         return -1 !== Me && this.frameGraphs.splice(Me, 1), this.onFrameGraphRemovedObservable.notifyObservers(ee), Me
-       }
-       removeObjectRenderer(ee) {
-         const Me = this.objectRenderers.indexOf(ee);
-         return -1 !== Me && this.objectRenderers.splice(Me, 1), this.onObjectRendererRemovedObservable.notifyObservers(ee), Me
-       }
-       removePostProcess(ee) {
-         const Me = this.postProcesses.indexOf(ee);
-         return -1 !== Me && this.postProcesses.splice(Me, 1), this.onPostProcessRemovedObservable.notifyObservers(ee), Me
-       }
-       removeEffectLayer(ee) {
-         const Me = this.effectLayers.indexOf(ee);
-         return -1 !== Me && this.effectLayers.splice(Me, 1), this.onEffectLayerRemovedObservable.notifyObservers(ee), Me
-       }
- ... (7 more removed lines; see GitHub link above)
+       _normalizeSkinWeightsAndExtra() {
+         const rr = this.getVerticesData(Hr.m.MatricesWeightsExtraKind),
+           Lr = this.getVerticesData(Hr.m.MatricesWeightsKind),
+           tr = Lr.length;
+         for (let pr = 0; pr < tr; pr += 4) {
+           let tr = Lr[pr] + Lr[pr + 1] + Lr[pr + 2] + Lr[pr + 3];
+           if (tr += rr[pr] + rr[pr + 1] + rr[pr + 2] + rr[pr + 3], 0 === tr) Lr[pr] = 1;
+           else {
+             const sr = 1 / tr;
+             Lr[pr] *= sr, Lr[pr + 1] *= sr, Lr[pr + 2] *= sr, Lr[pr + 3] *= sr, rr[pr] *= sr, rr[pr + 1] *= sr, rr[pr + 2] *= sr, rr[pr + 3] *= sr
+           }
```

#### 417. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8465-L8511` → after: `L5494-L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5494-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5494-L5539) · [Before (L8465-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8465-L8511)

```diff
-       sortLightsByPriority() {
-         this.requireLightSorting && this.lights.sort(je.e.CompareLightsPriority)
-       }
-       addCamera(ee) {
-         this._blockEntityCollection || (this.cameras.push(ee), fe.e.SetImmediate((() => {
-           this.onNewCameraAddedObservable.notifyObservers(ee)
-         })), ee.parent || ee._addToSceneRootNodes())
-       }
-       addSkeleton(ee) {
-         this._blockEntityCollection || (this.skeletons.push(ee), fe.e.SetImmediate((() => {
-           this.onNewSkeletonAddedObservable.notifyObservers(ee)
-         })))
-       }
-       addParticleSystem(ee) {
-         this._blockEntityCollection || (this.GJ.push(ee), fe.e.SetImmediate((() => {
-           this.onNewParticleSystemAddedObservable.notifyObservers(ee)
- ... (31 more removed lines; see GitHub link above)
+       validateSkinning() {
+         const rr = this.getVerticesData(Hr.m.MatricesWeightsExtraKind),
+           Lr = this.getVerticesData(Hr.m.MatricesWeightsKind);
+         if (null === Lr || null == this.skeleton) return {
+           skinned: !1,
+           valid: !0,
+           jN: "not skinned"
+         };
+         const tr = Lr.length;
+         let pr = 0,
+           sr = 0,
+           Kr = 0,
+           Cr = 0;
+         const br = null === rr ? 4 : 8,
+           kr = [];
+         for (let qr = 0; qr <= br; qr++) kr[qr] = 0;
+ ... (30 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8513-L8516` → after: `L5541-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5541-L5543) · [Before (L8513-L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8513-L8516)

```diff
-       addFrameGraph(ee) {
-         this.frameGraphs.push(ee), fe.e.SetImmediate((() => {
-           this.onNewFrameGraphAddedObservable.notifyObservers(ee)
-         }))
+       _checkDelayState() {
+         const rr = this.rM();
+         return this._geometry ? this._geometry.load(rr) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(rr)), this
```

#### 419. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8518-L8521` → after: `L5545-L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5545-L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5545-L5557) · [Before (L8518-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8518-L8521)

```diff
-       addObjectRenderer(ee) {
-         this.objectRenderers.push(ee), fe.e.SetImmediate((() => {
-           this.onNewObjectRendererAddedObservable.notifyObservers(ee)
-         }))
+       _queueLoad(rr) {
+         rr.addPendingData(this);
+         const Lr = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
+         return (async () => {
+           try {
+             const tr = await rr._loadDelayedFileAsync(this.delayLoadingFile, Lr, !0);
+             tr instanceof ArrayBuffer ? this._delayLoadingFunction(tr, this) : this._delayLoadingFunction(JSON.parse(tr), this);
+             for (const rr of this.instances) rr.refreshBoundingInfo(), rr._syncSubMeshes();
+             this.delayLoadState = 1, rr.removePendingData(this)
+           } catch (tr) {
+             rr.removePendingData(this), rr.fn || Pr.b.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${tr}`)
+           }
+         })(), this
```

#### 420. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8523-L8526` → after: `L5559-L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5559-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5559-L5560) · [Before (L8523-L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8523-L8526)

```diff
-       addPostProcess(ee) {
-         this._blockEntityCollection || (this.postProcesses.push(ee), fe.e.SetImmediate((() => {
-           this.onNewPostProcessAddedObservable.notifyObservers(ee)
-         })))
+       isInFrustum(rr) {
+         return 2 !== this.delayLoadState && (!!super.isInFrustum(rr) && (this._checkDelayState(), !0))
```

#### 421. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8528-L8531` → after: `L5562-L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5562-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5562-L5592) · [Before (L8528-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8528-L8531)

```diff
-       addEffectLayer(ee) {
-         this._blockEntityCollection || (this.effectLayers.push(ee), fe.e.SetImmediate((() => {
-           this.onNewEffectLayerAddedObservable.notifyObservers(ee)
-         })))
+       setMaterialById(rr) {
+         const Lr = this.rM().materials;
+         let tr;
+         for (tr = Lr.length - 1; tr > -1; tr--)
+           if (Lr[tr].id === rr) return this.material = Lr[tr], this;
+         const pr = this.rM().multiMaterials;
+         for (tr = pr.length - 1; tr > -1; tr--)
+           if (pr[tr].id === rr) return this.material = pr[tr], this;
+         return this
+       }
+       getAnimatables() {
+         const rr = [];
+         return this.material && rr.push(this.material), this.skeleton && rr.push(this.skeleton), rr
+       }
+       bakeTransformIntoVertices(rr) {
+         if (!this.isVerticesDataPresent(Hr.m.PositionKind)) return this;
+ ... (15 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8533-L8535` → after: `L5594-L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5594-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5594-L5596) · [Before (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8533-L8535)

```diff
-       switchActiveCamera(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ee, Me && ee.attachControl())
+       bakeCurrentTransformIntoVertices() {
+         let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(rr), this
```

#### 423. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8537-L8539` → after: `L5598-L5599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5598-L5599) · [Before (L8537-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8537-L8539)

```diff
-       setActiveCameraById(ee) {
-         const Me = this.getCameraById(ee);
-         return Me ? (this.activeCamera = Me, Me) : null
+       get _positions() {
+         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
```

#### 424. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8541-L8543` → after: `L5601-L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5601-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5601-L5602) · [Before (L8541-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8541-L8543)

```diff
-       setActiveCameraByName(ee) {
-         const Me = this.getCameraByName(ee);
-         return Me ? (this.activeCamera = Me, Me) : null
+       _resetPointsArrayCache() {
+         return this._geometry && this._geometry._resetPointsArrayCache(), this
```

#### 425. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8545-L8548` → after: `L5604-L5605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5604-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5604-L5605) · [Before (L8545-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8545-L8548)

```diff
-       getAnimationGroupByName(ee) {
-         for (let Me = 0; Me < this.animationGroups.length; Me++)
-           if (this.animationGroups[Me].name === ee) return this.animationGroups[Me];
-         return null
+       _generatePointsArray() {
+         return !!this._geometry && this._geometry._generatePointsArray()
```

#### 426. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8550-L8553` → after: `L5607-L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5607-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5607-L5614) · [Before (L8550-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8550-L8553)

```diff
-       _getMaterial(ee, Me) {
-         for (let Pe = 0; Pe < this.materials.length; Pe++) {
-           const ee = this.materials[Pe];
-           if (Me(ee)) return ee
+       clone() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tr = arguments.length > 2 ? arguments[2] : void 0,
+           pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         if (Lr && void 0 === Lr._addToSceneRootNodes) {
+           const tr = Lr;
+           return Qr.source = this, Qr.doNotCloneChildren = tr.doNotCloneChildren, Qr.clonePhysicsImpostor = tr.clonePhysicsImpostor, Qr.cloneThinInstances = tr.cloneThinInstances, new Vr(rr, this.rM(), Qr)
```

#### 427. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8555-L8572` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5616) · [Before (L8555-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8555-L8572)

```diff
-         if (ee)
-           for (let Pe = 0; Pe < this.multiMaterials.length; Pe++) {
-             const ee = this.multiMaterials[Pe];
-             if (Me(ee)) return ee
-           }
-         return null
-       }
-       getMaterialByUniqueID(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.getMaterialByUniqueId(ee, Me)
-       }
-       getMaterialByUniqueId(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this._getMaterial(Me, (Me => Me.uniqueId === ee))
-       }
-       getMaterialById(ee) {
- ... (2 more removed lines; see GitHub link above)
+         return new Vr(rr, this.rM(), Lr, this, tr, pr)
```

#### 428. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8574` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5618) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8574)

```diff
-       getMaterialByName(ee) {
+       dispose(rr) {
```

#### 429. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8576-L8595` → after: `L5620-L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5620-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5620-L5686) · [Before (L8576-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8576-L8595)

```diff
-         return this._getMaterial(Me, (Me => Me.name === ee))
-       }
-       getLastMaterialById(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         for (let Pe = this.materials.length - 1; Pe >= 0; Pe--)
-           if (this.materials[Pe].id === ee) return this.materials[Pe];
-         if (Me)
-           for (let Pe = this.multiMaterials.length - 1; Pe >= 0; Pe--)
-             if (this.multiMaterials[Pe].id === ee) return this.multiMaterials[Pe];
-         return null
-       }
-       getTextureByUniqueId(ee) {
-         for (let Me = 0; Me < this.textures.length; Me++)
-           if (this.textures[Me].uniqueId === ee) return this.textures[Me];
-         return null
-       }
- ... (4 more removed lines; see GitHub link above)
+         this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
+         const tr = this._internalMeshDataInfo;
+         if (tr._onBeforeDrawObservable && tr._onBeforeDrawObservable.clear(), tr._onBeforeBindObservable && tr._onBeforeBindObservable.clear(), tr._onBeforeRenderObservable && tr._onBeforeRenderObservable.clear(), tr._onAfterRenderObservable && tr._onAfterRenderObservable.clear() … [truncated]
+           if (tr.meshMap)
+             for (const rr in tr.meshMap) {
+               const Lr = tr.meshMap[rr];
+               Lr && (Lr._internalMeshDataInfo._source = null, tr.meshMap[rr] = void 0)
+             }
+           tr._source && tr._source._internalMeshDataInfo.meshMap && (tr._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
+         } else {
+           const rr = this.rM().meshes;
+           for (const Lr of rr) {
+             const rr = Lr;
+             rr._internalMeshDataInfo && rr._internalMeshDataInfo._source && rr._internalMeshDataInfo._source === this && (rr._internalMeshDataInfo._source = null)
+           }
+         }
+ ... (51 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8597-L8600` → after: `L5688-L5733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5688-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5688-L5733) · [Before (L8597-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8597-L8600)

```diff
-       getCameraById(ee) {
-         for (let Me = 0; Me < this.cameras.length; Me++)
-           if (this.cameras[Me].id === ee) return this.cameras[Me];
-         return null
+       _convertToUnIndexedMesh() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Lr = this.getVerticesDataKinds().filter((rr => !this.getVertexBuffer(rr)?.getIsInstanced())),
+           tr = this.zKr(!1, !0),
+           pr = {},
+           sr = (rr, Lr) => {
+             const pr = new Float32Array(tr.length * Lr);
+             let sr = 0;
+             for (let Kr = 0; Kr < tr.length; Kr++)
+               for (let Cr = 0; Cr < Lr; Cr++) pr[sr++] = rr[tr[Kr] * Lr + Cr];
+             return pr
+           },
+           Kr = this.YG(),
+           Cr = this.geometry ? this.hY.slice(0) : [];
+         for (const br of Lr) pr[br] = this.getVerticesData(br);
+         for (const br of Lr) {
+ ... (30 more added lines; see GitHub link above)
```

#### 431. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8602-L8605` → after: `L5735-L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5735-L5736) · [Before (L8602-L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8602-L8605)

```diff
-       getCameraByUniqueId(ee) {
-         for (let Me = 0; Me < this.cameras.length; Me++)
-           if (this.cameras[Me].uniqueId === ee) return this.cameras[Me];
-         return null
+       convertToFlatShadedMesh() {
+         return this._convertToUnIndexedMesh(!0)
```

#### 432. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8607-L8610` → after: `L5738-L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5738-L5739) · [Before (L8607-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8607-L8610)

```diff
-       getCameraByName(ee) {
-         for (let Me = 0; Me < this.cameras.length; Me++)
-           if (this.cameras[Me].name === ee) return this.cameras[Me];
-         return null
+       convertToUnIndexedMesh() {
+         return this._convertToUnIndexedMesh()
```

#### 433. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8612-L8616` → after: `L5741-L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5741-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5741-L5747) · [Before (L8612-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8612-L8616)

```diff
-       getBoneById(ee) {
-         for (let Me = 0; Me < this.skeletons.length; Me++) {
-           const Pe = this.skeletons[Me];
-           for (let Me = 0; Me < Pe.bones.length; Me++)
-             if (Pe.bones[Me].id === ee) return Pe.bones[Me]
+       flipFaces() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Lr = Er.b.ExtractFromMesh(this);
+         let tr;
+         if (rr && this.isVerticesDataPresent(Hr.m.NormalKind) && Lr.normals) {
+           for (tr = 0; tr < Lr.normals.length; tr++) Lr.normals[tr] *= -1;
+           this.setVerticesData(Hr.m.NormalKind, Lr.normals, this.isVertexBufferUpdatable(Hr.m.NormalKind))
```

#### 434. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8618` → after: `L5749-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5749-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5749-L5754) · [Before (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8618)

```diff
-         return null
+         if (Lr.indices) {
+           let rr;
+           for (tr = 0; tr < Lr.indices.length; tr += 3) rr = Lr.indices[tr + 1], Lr.indices[tr + 1] = Lr.indices[tr + 2], Lr.indices[tr + 2] = rr;
+           this.setIndices(Lr.indices, null, this.isVertexBufferUpdatable(Hr.m.PositionKind), !0)
+         }
+         return this
```

#### 435. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8620-L8624` → after: `L5756-L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5756-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5756-L5851) · [Before (L8620-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8620-L8624)

```diff
-       getBoneByName(ee) {
-         for (let Me = 0; Me < this.skeletons.length; Me++) {
-           const Pe = this.skeletons[Me];
-           for (let Me = 0; Me < Pe.bones.length; Me++)
-             if (Pe.bones[Me].name === ee) return Pe.bones[Me]
+       increaseVertices() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         const Lr = Er.b.ExtractFromMesh(this),
+           tr = Lr.indices && !Array.isArray(Lr.indices) && Array.from ? Array.from(Lr.indices) : Lr.indices,
+           pr = Lr.positions && !Array.isArray(Lr.positions) && Array.from ? Array.from(Lr.positions) : Lr.positions,
+           sr = Lr.uvs && !Array.isArray(Lr.uvs) && Array.from ? Array.from(Lr.uvs) : Lr.uvs,
+           Kr = Lr.normals && !Array.isArray(Lr.normals) && Array.from ? Array.from(Lr.normals) : Lr.normals;
+         if (tr && pr) {
+           Lr.indices = tr, Lr.positions = pr, sr && (Lr.uvs = sr), Kr && (Lr.normals = Kr);
+           const Cr = rr + 1,
+             br = [];
+           for (let rr = 0; rr < Cr + 1; rr++) br[rr] = [];
+           let kr, Sr;
+           const Rr = new lr.r(0, 0, 0),
+             Nr = new lr.r(0, 0, 0),
+             yr = new lr.n(0, 0),
+ ... (80 more added lines; see GitHub link above)
```

#### 436. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8628-L8631` → after: `L5854-L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5854-L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5854-L5855) · [Before (L8628-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8628-L8631)

```diff
-       getLightByName(ee) {
-         for (let Me = 0; Me < this.lights.length; Me++)
-           if (this.lights[Me].name === ee) return this.lights[Me];
-         return null
+       static _instancedMeshFactory(rr, Lr) {
+         throw (0, Or.k)("InstancedMesh")
```

#### 437. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8633-L8636` → after: `L5857-L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5857-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5857-L5858) · [Before (L8633-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8633-L8636)

```diff
-       getLightById(ee) {
-         for (let Me = 0; Me < this.lights.length; Me++)
-           if (this.lights[Me].id === ee) return this.lights[Me];
-         return null
+       static _PhysicsImpostorParser(rr, Lr, tr) {
+         throw (0, Or.k)("PhysicsImpostor")
```

#### 438. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8638-L8641` → after: `L5860-L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5860-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5860-L5862) · [Before (L8638-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8638-L8641)

```diff
-       getLightByUniqueId(ee) {
-         for (let Me = 0; Me < this.lights.length; Me++)
-           if (this.lights[Me].uniqueId === ee) return this.lights[Me];
-         return null
+       createInstance(rr) {
+         const Lr = Vr._instancedMeshFactory(rr, this);
+         return Lr.parent = this.parent, Lr
```

#### 439. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8643-L8646` → after: `L5864-L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5864-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5864-L5868) · [Before (L8643-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8643-L8646)

```diff
-       getParticleSystemById(ee) {
-         for (let Me = 0; Me < this.GJ.length; Me++)
-           if (this.GJ[Me].id === ee) return this.GJ[Me];
-         return null
+       synchronizeInstances() {
+         for (let rr = 0; rr < this.instances.length; rr++) {
+           this.instances[rr]._syncSubMeshes()
+         }
+         return this
```

#### 440. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8648-L8651` → after: `L5870-L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5870-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5870-L5891) · [Before (L8648-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8648-L8651)

```diff
-       getGeometryById(ee) {
-         for (let Me = 0; Me < this.geometries.length; Me++)
-           if (this.geometries[Me].id === ee) return this.geometries[Me];
-         return null
+       optimizeIndices(rr) {
+         const Lr = this.zKr(),
+           tr = this.getVerticesData(Hr.m.PositionKind);
+         if (!tr || !Lr) return this;
+         const pr = [];
+         for (let Kr = 0; Kr < tr.length; Kr += 3) pr.push(lr.r.FromArray(tr, Kr));
+         const sr = [];
+         return vr.d.SyncAsyncForLoop(pr.length, 40, (rr => {
+           const Lr = pr.length - 1 - rr,
+             tr = pr[Lr];
+           for (let Kr = 0; Kr < Lr; ++Kr) {
+             const rr = pr[Kr];
+             if (tr.equals(rr)) {
+               sr[Lr] = Kr;
+               break
+             }
+ ... (6 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8653-L8660` → after: `L5893-L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5893-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5893-L5976) · [Before (L8653-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8653-L8660)

```diff
-       _getGeometryByUniqueId(ee) {
-         if (this._geometriesByUniqueId) {
-           const Me = this._geometriesByUniqueId[ee];
-           if (void 0 !== Me) return this.geometries[Me]
-         } else
-           for (let Me = 0; Me < this.geometries.length; Me++)
-             if (this.geometries[Me].uniqueId === ee) return this.geometries[Me];
-         return null
+       serialize() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         rr.name = this.name, rr.id = this.id, rr.uniqueId = this.uniqueId, rr.type = this.getClassName(), jr.e && jr.e.HasTags(this) && (rr.tags = jr.e.GetTags(this)), rr.position = this.position.VKr(), this.rotationQuaternion ? rr.rotationQuaternion = this.rotationQuaternion.VKr … [truncated]
+         const Lr = this._geometry;
+         if (Lr && this.hY) {
+           rr.geometryUniqueId = Lr.uniqueId, rr.geometryId = Lr.id, rr.hY = [];
+           for (let Lr = 0; Lr < this.hY.length; Lr++) {
+             const tr = this.hY[Lr];
+             rr.hY.push({
+               materialIndex: tr.materialIndex,
+               verticesStart: tr.verticesStart,
+               verticesCount: tr.verticesCount,
+               indexStart: tr.indexStart,
+               indexCount: tr.indexCount
+             })
+           }
+ ... (68 more added lines; see GitHub link above)
```

#### 442. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8662-L8665` → after: `L5978-L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5978-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L5978-L6012) · [Before (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8662-L8665)

```diff
-       getFrameGraphByName(ee) {
-         for (let Me = 0; Me < this.frameGraphs.length; Me++)
-           if (this.frameGraphs[Me].name === ee) return this.frameGraphs[Me];
-         return null
+       static Parse(rr, Lr, tr) {
+         let pr, sr = !1;
+         if (rr.type && "LinesMesh" === rr.type ? pr = Vr._LinesMeshParser(rr, Lr) : rr.type && "GroundMesh" === rr.type ? pr = Vr._GroundMeshParser(rr, Lr) : rr.type && "GoldbergMesh" === rr.type ? pr = Vr._GoldbergMeshParser(rr, Lr) : rr.type && "GreasedLineMesh" === rr.type ? p … [truncated]
+           for (let Lr = 0; Lr < rr.animations.length; Lr++) {
+             const tr = rr.animations[Lr],
+               sr = (0, or.d)("BABYLON.Animation");
+             sr && pr.animations.push(sr.Parse(tr))
+           }
+           ur.d.ParseAnimationRanges(pr, rr, Lr)
+         }
+         if (rr.autoAnimate && Lr.beginAnimation(pr, rr.autoAnimateFrom, rr.autoAnimateTo, rr.autoAnimateLoop, rr.autoAnimateSpeed || 1), rr.layerMask && !isNaN(rr.layerMask) ? pr.layerMask = Math.abs(parseInt(rr.layerMask)) : pr.layerMask = 268435455, rr.physicsImpostor && (pr.ph … [truncated]
+             ids: rr.lodMeshIds,
+             distances: rr.lodDistances ? rr.lodDistances : null,
+             coverages: rr.lodCoverages ? rr.lodCoverages : null
+           }), rr.instances)
+           for (let Kr = 0; Kr < rr.instances.length; Kr++) {
+ ... (19 more added lines; see GitHub link above)
```

#### 443. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8667-L8670` → after: `L6014-L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6014-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6014-L6071) · [Before (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8667-L8670)

```diff
-       pushGeometry(ee, Me) {
-         return !(!Me && this._getGeometryByUniqueId(ee.uniqueId)) && (this.addGeometry(ee), fe.e.SetImmediate((() => {
-           this.onNewGeometryAddedObservable.notifyObservers(ee)
-         })), !0)
+       setPositionsForCPUSkinning() {
+         const rr = this._internalMeshDataInfo;
+         if (!rr._sourcePositions) {
+           const Lr = this.getVerticesData(Hr.m.PositionKind);
+           if (!Lr) return rr._sourcePositions;
+           rr._sourcePositions = new Float32Array(Lr), this.isVertexBufferUpdatable(Hr.m.PositionKind) || this.setVerticesData(Hr.m.PositionKind, Lr, !0)
+         }
+         return rr._sourcePositions
+       }
+       setNormalsForCPUSkinning() {
+         const rr = this._internalMeshDataInfo;
+         if (!rr._sourceNormals) {
+           const Lr = this.getVerticesData(Hr.m.NormalKind);
+           if (!Lr) return rr._sourceNormals;
+           rr._sourceNormals = new Float32Array(Lr), this.isVertexBufferUpdatable(Hr.m.NormalKind) || this.setVerticesData(Hr.m.NormalKind, Lr, !0)
+         }
+ ... (42 more added lines; see GitHub link above)
```

#### 444. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8672-L8679` → after: `L6073-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6073-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6073-L6085) · [Before (L8672-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8672-L8679)

```diff
-       removeGeometry(ee) {
-         let Me;
-         if (this._geometriesByUniqueId) {
-           if (Me = this._geometriesByUniqueId[ee.uniqueId], void 0 === Me) return !1
-         } else if (Me = this.geometries.indexOf(ee), Me < 0) return !1;
-         if (Me !== this.geometries.length - 1) {
-           const ee = this.geometries[this.geometries.length - 1];
-           ee && (this.geometries[Me] = ee, this._geometriesByUniqueId && (this._geometriesByUniqueId[ee.uniqueId] = Me))
+       static MinMax(rr) {
+         let Lr = null,
+           tr = null;
+         for (const pr of rr) {
+           const rr = pr.YG().boundingBox;
+           Lr && tr ? (Lr.minimizeInPlace(rr.minimumWorld), tr.maximizeInPlace(rr.maximumWorld)) : (Lr = rr.minimumWorld.clone(), tr = rr.maximumWorld.clone())
+         }
+         return Lr && tr ? {
+           min: Lr,
+           max: tr
+         } : {
+           min: lr.r.Zero(),
+           max: lr.r.Zero()
```

#### 445. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8683-L8684` → after: `L6088-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6088-L6090) · [Before (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8683-L8684)

```diff
-       getGeometries() {
-         return this.geometries
+       static Center(rr) {
+         const Lr = rr instanceof Array ? Vr.MinMax(rr) : rr;
+         return lr.r.Center(Lr.min, Lr.max)
```

#### 446. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8686-L8689` → after: `L6092-L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6092-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6092-L6098) · [Before (L8686-L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8686-L8689)

```diff
-       getMeshById(ee) {
-         for (let Me = 0; Me < this.meshes.length; Me++)
-           if (this.meshes[Me].id === ee) return this.meshes[Me];
-         return null
+       static MergeMeshes(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 ? arguments[2] : void 0,
+           pr = arguments.length > 3 ? arguments[3] : void 0,
+           sr = arguments.length > 4 ? arguments[4] : void 0,
+           Kr = arguments.length > 5 ? arguments[5] : void 0;
+         return (0, gr.k)(Vr._MergeMeshesCoroutine(rr, Lr, tr, pr, sr, Kr, !1))
```

#### 447. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8691-L8694` → after: `L6100-L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6100-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6100-L6106) · [Before (L8691-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8691-L8694)

```diff
-       getMeshesById(ee) {
-         return this.meshes.filter((function(Me) {
-           return Me.id === ee
-         }))
+       static async MergeMeshesAsync(rr) {
+         let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           tr = arguments.length > 2 ? arguments[2] : void 0,
+           pr = arguments.length > 3 ? arguments[3] : void 0,
+           sr = arguments.length > 4 ? arguments[4] : void 0,
+           Kr = arguments.length > 5 ? arguments[5] : void 0;
+         return await (0, gr.g)(Vr._MergeMeshesCoroutine(rr, Lr, tr, pr, sr, Kr, !0), (0, gr.e)())
```

#### 448. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8696-L8699` → after: `L6108-L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6108-L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6108-L6204) · [Before (L8696-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8696-L8699)

```diff
-       getTransformNodeById(ee) {
-         for (let Me = 0; Me < this.transformNodes.length; Me++)
-           if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
-         return null
+       static * _MergeMeshesCoroutine(rr) {
+         let Lr, tr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           pr = arguments.length > 2 ? arguments[2] : void 0,
+           sr = arguments.length > 3 ? arguments[3] : void 0,
+           Kr = arguments.length > 4 ? arguments[4] : void 0,
+           Cr = arguments.length > 5 ? arguments[5] : void 0,
+           br = arguments.length > 6 ? arguments[6] : void 0;
+         if (0 === (rr = rr.filter(Boolean)).length) return null;
+         if (!pr) {
+           let tr = 0;
+           for (Lr = 0; Lr < rr.length; Lr++)
+             if (tr += rr[Lr].getTotalVertices(), tr >= 65536) return Pr.b.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+         }
+         const kr = rr[0];
+         Cr && (Kr = !1, rr.sort(((rr, Lr) => (rr.material?.uniqueId ?? -1) - (Lr.material?.uniqueId ?? -1))));
+         const Sr = new Array,
+ ... (81 more added lines; see GitHub link above)
```

#### 449. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8701-L8704` → after: `L6206-L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6206-L6207) · [Before (L8701-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8701-L8704)

```diff
-       getTransformNodeByUniqueId(ee) {
-         for (let Me = 0; Me < this.transformNodes.length; Me++)
-           if (this.transformNodes[Me].uniqueId === ee) return this.transformNodes[Me];
-         return null
+       Ltr(rr) {
+         rr._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(rr)
```

#### 450. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8706-L8709` → after: `L6209-L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6209-L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6209-L6217) · [Before (L8706-L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8706-L8709)

```diff
-       getTransformNodesById(ee) {
-         return this.transformNodes.filter((function(Me) {
-           return Me.id === ee
-         }))
+       Ktr(rr) {
+         const Lr = rr._indexInSourceMeshInstanceArray;
+         if (-1 != Lr) {
+           if (Lr !== this.instances.length - 1) {
+             const rr = this.instances[this.instances.length - 1];
+             this.instances[Lr] = rr, rr._indexInSourceMeshInstanceArray = Lr
+           }
+           rr._indexInSourceMeshInstanceArray = -1, this.instances.pop()
+         }
```

#### 451. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8711-L8714` → after: `L6219-L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6219-L6220) · [Before (L8711-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8711-L8714)

```diff
-       getMeshByUniqueId(ee) {
-         for (let Me = 0; Me < this.meshes.length; Me++)
-           if (this.meshes[Me].uniqueId === ee) return this.meshes[Me];
-         return null
+       _shouldConvertRHS() {
+         return this._scene.useRightHandedSystem && this.sideOrientation === nr.c.CounterClockWiseSideOrientation
```

#### 452. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8716-L8719` → after: `L6222-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6222-L6224) · [Before (L8716-L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8716-L8719)

```diff
-       getLastMeshById(ee) {
-         for (let Me = this.meshes.length - 1; Me >= 0; Me--)
-           if (this.meshes[Me].id === ee) return this.meshes[Me];
-         return null
+       _getRenderingFillMode(rr) {
+         const Lr = this.rM();
+         return Lr.forcePointsCloud ? nr.c.PointFillMode : Lr.forceWireframe ? nr.c.WireFrameFillMode : this.overrideRenderingFillMode ?? rr
```

#### 453. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8721-L8724` → after: `L6226-L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6226-L6227) · [Before (L8721-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8721-L8724)

```diff
-       getLastTransformNodeById(ee) {
-         for (let Me = this.transformNodes.length - 1; Me >= 0; Me--)
-           if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
-         return null
+       setMaterialByID(rr) {
+         return this.setMaterialById(rr)
```

#### 454. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8726-L8741` → after: `L6229-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6229-L6230) · [Before (L8726-L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8726-L8741)

```diff
-       getLastEntryById(ee) {
-         let Me;
-         for (Me = this.meshes.length - 1; Me >= 0; Me--)
-           if (this.meshes[Me].id === ee) return this.meshes[Me];
-         for (Me = this.transformNodes.length - 1; Me >= 0; Me--)
-           if (this.transformNodes[Me].id === ee) return this.transformNodes[Me];
-         for (Me = this.cameras.length - 1; Me >= 0; Me--)
-           if (this.cameras[Me].id === ee) return this.cameras[Me];
-         for (Me = this.lights.length - 1; Me >= 0; Me--)
-           if (this.lights[Me].id === ee) return this.lights[Me];
-         for (Me = this.skeletons.length - 1; Me >= 0; Me--) {
-           const Pe = this.skeletons[Me];
-           for (let Me = Pe.bones.length - 1; Me >= 0; Me--)
-             if (Pe.bones[Me].id === ee) return Pe.bones[Me]
-         }
-         return null
+       static CreateRibbon(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 455. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8743-L8770` → after: `L6232-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6232-L6233) · [Before (L8743-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8743-L8770)

```diff
-       getNodeById(ee) {
-         const Me = this.getMeshById(ee);
-         if (Me) return Me;
-         const Pe = this.getTransformNodeById(ee);
-         if (Pe) return Pe;
-         const Be = this.getLightById(ee);
-         if (Be) return Be;
-         const fe = this.getCameraById(ee);
-         if (fe) return fe;
-         const Ee = this.getBoneById(ee);
-         return Ee || null
-       }
-       getNodeByName(ee) {
-         const Me = this.getMeshByName(ee);
-         if (Me) return Me;
-         const Pe = this.getTransformNodeByName(ee);
- ... (12 more removed lines; see GitHub link above)
+       static CreateDisc(rr, Lr, tr, pr, sr, Kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 456. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8772-L8775` → after: `L6235-L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6235-L6236) · [Before (L8772-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8772-L8775)

```diff
-       getTransformNodeByName(ee) {
-         for (let Me = 0; Me < this.transformNodes.length; Me++)
-           if (this.transformNodes[Me].name === ee) return this.transformNodes[Me];
-         return null
+       static CreateBox(rr, Lr, tr, pr, sr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 457. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8777-L8780` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6238-L6239) · [Before (L8777-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8777-L8780)

```diff
-       getLastSkeletonById(ee) {
-         for (let Me = this.skeletons.length - 1; Me >= 0; Me--)
-           if (this.skeletons[Me].id === ee) return this.skeletons[Me];
-         return null
+       static CreateSphere(rr, Lr, tr, pr, sr, Kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 458. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8782-L8785` → after: `L6241-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6241-L6242) · [Before (L8782-L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8782-L8785)

```diff
-       getSkeletonByUniqueId(ee) {
-         for (let Me = 0; Me < this.skeletons.length; Me++)
-           if (this.skeletons[Me].uniqueId === ee) return this.skeletons[Me];
-         return null
+       static CreateHemisphere(rr, Lr, tr, pr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 459. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8787-L8790` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6244-L6245) · [Before (L8787-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8787-L8790)

```diff
-       getSkeletonById(ee) {
-         for (let Me = 0; Me < this.skeletons.length; Me++)
-           if (this.skeletons[Me].id === ee) return this.skeletons[Me];
-         return null
+       static CreateCylinder(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 460. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8792-L8795` → after: `L6247-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6247-L6248) · [Before (L8792-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8792-L8795)

```diff
-       getSkeletonByName(ee) {
-         for (let Me = 0; Me < this.skeletons.length; Me++)
-           if (this.skeletons[Me].name === ee) return this.skeletons[Me];
-         return null
+       static CreateTorus(rr, Lr, tr, pr, sr, Kr, Cr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 461. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8797-L8800` → after: `L6250-L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6250-L6251) · [Before (L8797-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8797-L8800)

```diff
-       getMorphTargetManagerById(ee) {
-         for (let Me = 0; Me < this.morphTargetManagers.length; Me++)
-           if (this.morphTargetManagers[Me].uniqueId === ee) return this.morphTargetManagers[Me];
-         return null
+       static CreateTorusKnot(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 462. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8802-L8810` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6253-L6254) · [Before (L8802-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8802-L8810)

```diff
-       getMorphTargetById(ee) {
-         for (let Me = 0; Me < this.morphTargetManagers.length; ++Me) {
-           const Pe = this.morphTargetManagers[Me];
-           for (let Me = 0; Me < Pe.numTargets; ++Me) {
-             const Be = Pe.getTarget(Me);
-             if (Be.id === ee) return Be
-           }
-         }
-         return null
+       static CreateLines(rr, Lr, tr, pr, sr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 463. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8812-L8820` → after: `L6256-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6256-L6257) · [Before (L8812-L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8812-L8820)

```diff
-       getMorphTargetByName(ee) {
-         for (let Me = 0; Me < this.morphTargetManagers.length; ++Me) {
-           const Pe = this.morphTargetManagers[Me];
-           for (let Me = 0; Me < Pe.numTargets; ++Me) {
-             const Be = Pe.getTarget(Me);
-             if (Be.name === ee) return Be
-           }
-         }
-         return null
+       static CreateDashedLines(rr, Lr, tr, pr, sr, Kr, Cr, br) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 464. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8822-L8827` → after: `L6259-L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6259-L6260) · [Before (L8822-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8822-L8827)

```diff
-       getPostProcessByName(ee) {
-         for (let Me = 0; Me < this.postProcesses.length; ++Me) {
-           const Pe = this.postProcesses[Me];
-           if (Pe.name === ee) return Pe
-         }
-         return null
+       static CreatePolygon(rr, Lr, tr, pr, sr, Kr, Cr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 465. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8829-L8830` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6262-L6263) · [Before (L8829-L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8829-L8830)

```diff
-       isActiveMesh(ee) {
-         return -1 !== this._activeMeshes.indexOf(ee)
+       static ExtrudePolygon(rr, Lr, tr, pr, sr, Kr, Cr, br) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 466. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8832-L8833` → after: `L6265-L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6265-L6266) · [Before (L8832-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8832-L8833)

```diff
-       get uid() {
-         return this._uid || (this._uid = Be.f.RandomId()), this._uid
+       static ExtrudeShape(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 467. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8835-L8836` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6268-L6269) · [Before (L8835-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8835-L8836)

```diff
-       addExternalData(ee, Me) {
-         return this._externalData || (this._externalData = new Fe), this._externalData.add(ee, Me)
+       static ExtrudeShapeCustom(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 468. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8838-L8839` → after: `L6271-L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6271-L6272) · [Before (L8838-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8838-L8839)

```diff
-       getExternalData(ee) {
-         return this._externalData ? this._externalData.get(ee) : null
+       static CreateLathe(rr, Lr, tr, pr, sr, Kr, Cr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 469. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8841-L8842` → after: `L6274-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6274-L6275) · [Before (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8841-L8842)

```diff
-       getOrAddExternalDataWithFactory(ee, Me) {
-         return this._externalData || (this._externalData = new Fe), this._externalData.getOrAddWithFactory(ee, Me)
+       static CreatePlane(rr, Lr, tr, pr, sr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 470. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8844-L8845` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6277-L6278) · [Before (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8844-L8845)

```diff
-       removeExternalData(ee) {
-         return this._externalData.remove(ee)
+       static CreateGround(rr, Lr, tr, pr, sr, Kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 471. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8847-L8854` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6280-L6281) · [Before (L8847-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8847-L8854)

```diff
-       _evaluateSubMesh(ee, Me, Pe, Be) {
-         if (Be || ee.isInFrustum(this._frustumPlanes)) {
-           for (let Be = 0, fe = this._evaluateSubMeshStage; Be < fe.length; Be++) {
-             fe[Be].action(Me, ee)
-           }
-           const Pe = ee.jd();
-           null !== Pe && void 0 !== Pe && (Pe.hasRenderTargetTextures && null != Pe.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Pe) && (this._processedMaterials.push(Pe), this._materialsRenderTargets.concatWithNoDuplicate(Pe.getRenderTargetTextures())), thi … [truncated]
-         }
+       static CreateTiledGround(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 472. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8856-L8857` → after: `L6283-L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6283-L6284) · [Before (L8856-L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8856-L8857)

```diff
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
+       static CreateGroundFromHeightMap(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 473. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8859-L8860` → after: `L6286-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6286-L6287) · [Before (L8859-L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8859-L8860)

```diff
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
+       static CreateTube(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 474. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8862-L8863` → after: `L6289-L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6289-L6290) · [Before (L8862-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8862-L8863)

```diff
-       set blockfreeActiveMeshesAndRenderingGroups(ee) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== ee && (ee && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ee)
+       static CreatePolyhedron(rr, Lr, tr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 475. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8865-L8870` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6292-L6293) · [Before (L8865-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8865-L8870)

```diff
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let ee = 0; ee < this.activeCameras.length; ee++) {
-             const Me = this.activeCameras[ee];
-             Me && Me._activeMeshes && Me._activeMeshes.dispose()
-           }
+       static CreateIcoSphere(rr, Lr, tr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 476. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8872-L8877` → after: `L6295-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6295-L6296) · [Before (L8872-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8872-L8877)

```diff
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let ee = 0; ee < this.textures.length; ee++) {
-             const Me = this.textures[ee];
-             Me && Me.renderList && Me.freeRenderingGroups()
-           }
+       static CreateDecal(rr, Lr, tr, pr, sr, Kr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 477. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8879-L8880` → after: `L6298-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6298-L6299) · [Before (L8879-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8879-L8880)

```diff
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
+       static CreateCapsule(rr, Lr, tr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 478. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8882-L8883` → after: `L6301-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6301-L6302) · [Before (L8882-L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8882-L8883)

```diff
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
+       static ExtendToGoldberg(rr) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 479. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8885-L8910` → after: `L6304-L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6304-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6304-L6465) · [Before (L8885-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8885-L8910)

```diff
-       freezeActiveMeshes() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Me = arguments.length > 1 ? arguments[1] : void 0,
-           Pe = arguments.length > 2 ? arguments[2] : void 0,
-           Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const Ne = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const ee of Ne) ee.objectRenderer._freezeActiveMeshes(Be);
-           return this._freezeActiveMeshesCancel = (0, fe.i)((() => {
-             let ee = !0,
-               Me = !0;
-             for (const Pe of Ne) ee && (ee = Pe.objectRenderer._isFrozen), Me && (Me = null !== Pe.objectRenderer._freezeActiveMeshesCancel);
-             if (ee) return !0;
-             if (!Me) throw new Error("Freezing active meshes was cancelled");
- ... (10 more removed lines; see GitHub link above)
+     }
+     Vr.FRONTSIDE = Er.b.FRONTSIDE, Vr.BACKSIDE = Er.b.BACKSIDE, Vr.DOUBLESIDE = Er.b.DOUBLESIDE, Vr.DEFAULTSIDE = Er.b.DEFAULTSIDE, Vr.NO_CAP = 0, Vr.CAP_START = 1, Vr.CAP_END = 2, Vr.CAP_ALL = 3, Vr.NO_FLIP = 0, Vr.FLIP_TILE = 1, Vr.ROTATE_TILE = 2, Vr.FLIP_ROW = 3, Vr.ROTATE_RO … [truncated]
+       throw (0, Or.k)("GroundMesh")
+     }, Vr._GoldbergMeshParser = (rr, Lr) => {
+       throw (0, Or.k)("GoldbergMesh")
+     }, Vr._LinesMeshParser = (rr, Lr) => {
+       throw (0, Or.k)("LinesMesh")
+     }, Vr._GreasedLineMeshParser = (rr, Lr) => {
+       throw (0, Or.k)("GreasedLineMesh")
+     }, Vr._GreasedLineRibbonMeshParser = (rr, Lr) => {
+       throw (0, Or.k)("GreasedLineRibbonMesh")
+     }, Vr._TrailMeshParser = (rr, Lr) => {
+       throw (0, Or.k)("TrailMesh")
+     }, Vr._GaussianSplattingMeshParser = (rr, Lr) => {
+       throw (0, Or.k)("GaussianSplattingMesh")
+     }, Vr._GaussianSplattingPartProxyMeshParser = (rr, Lr) => {
+ ... (146 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8912` → after: `L6467-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6467-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6467-L6470) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8912)

```diff
-           })), this
+             const sr = new qr;
+             sr.indexStart = 0, sr.indexCount = pr.indices ? pr.indices.length : 0, sr.materialIndex = tr.materialIndex, sr.verticesStart = 0, sr.verticesCount = (pr.positions ? pr.positions.length : 0) / 3, pr.materialInfos = [sr], Lr.push(pr)
+           }
+           return Lr
```

#### 481. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8914-L8943` → after: `L6472-L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6472-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6472-L6541) · [Before (L8914-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8914-L8943)

```diff
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ee, this._skipEvaluateActiveMeshesCompletely = ee, Be)
-               for (let ee = 0; ee < this._activeMeshes.length; ee++) this._activeMeshes.data[ee]._freeze();
-             Me && Me()
-           } else Pe && Pe("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let ee = 0; ee < this.meshes.length; ee++) {
-           const Me = this.meshes[ee];
-           Me._internalAbstractMeshDataInfo && (Me._internalAbstractMeshDataInfo._isActive = !1)
-         }
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const ee = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const Me of ee) Me.objectRenderer._unfreezeActiveMeshes()
- ... (14 more removed lines; see GitHub link above)
+         merge(rr) {
+           let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+             pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           const Kr = Array.isArray(rr) ? rr.map((rr => ({
+             vertexData: rr
+           }))) : [{
+             vertexData: rr
+           }];
+           return (0, Rr.k)(this._mergeCoroutine(void 0, Kr, Lr, !1, tr, pr, sr))
+         }* _mergeCoroutine(Lr, tr) {
+           let pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+             sr = arguments.length > 3 ? arguments[3] : void 0,
+             Cr = arguments.length > 4 ? arguments[4] : void 0,
+             br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+ ... (54 more added lines; see GitHub link above)
```

#### 482. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8946-L8948` → after: `L6554-L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6554-L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6554-L6577) · [Before (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8946-L8948)

```diff
-           if (this._activeParticleSystems) {
-             const ee = this._activeParticleSystems.length;
-             for (let Me = 0; Me < ee; Me++) this._activeParticleSystems.data[Me].animate()
+           return this.indices = yr, this.positions = rr._MergeElement(Kr.m.PositionKind, Rr.positions, Lr, tr.map((rr => [rr.vertexData.positions, rr.transform]))), sr && (yield), Rr.normals && (this.normals = rr._MergeElement(Kr.m.NormalKind, Rr.normals, Lr, tr.map((rr => [rr.ve … [truncated]
+         }
+         static _MergeElement(Lr, tr, pr, sr) {
+           const Cr = sr.filter((rr => null !== rr[0] && void 0 !== rr[0]));
+           if (!tr && 0 == Cr.length) return tr;
+           if (!tr) return this._MergeElement(Lr, Cr[0][0], Cr[0][1], Cr.slice(1));
+           const br = Cr.reduce(((rr, Lr) => rr + Lr[0].length), tr.length),
+             kr = Lr === Kr.m.PositionKind ? rr._TransformVector3Coordinates : Lr === Kr.m.NormalKind ? rr._TransformVector3Normals : Lr === Kr.m.TangentKind ? rr._TransformVector4Normals : () => {};
+           if (tr instanceof Float32Array) {
+             const rr = new Float32Array(br);
+             rr.set(tr), pr && kr(rr, pr, 0, tr.length);
+             let Lr = tr.length;
+             for (const [tr, pr] of Cr) rr.set(tr, Lr), pr && kr(rr, pr, Lr, tr.length), Lr += tr.length;
+             return rr
+           } {
+             const rr = new Array(br);
+ ... (8 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8952-L8955` → after: `L6580-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6580-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6580-L6592) · [Before (L8952-L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8952-L8955)

```diff
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let fe = 0, Ee = this._beforeEvaluateActiveMeshStage; fe < Ee.length; fe++) {
-           Ee[fe].action()
+         _validate() {
+           if (!this.positions) throw new Nr.k("Positions are required", Nr.i.MeshInvalidPositionsError);
+           const rr = (rr, Lr) => {
+               const tr = (0, Kr.k)(rr);
+               if (Lr.length % tr !== 0) throw new Error("The " + rr + "s array count must be a multiple of " + tr);
+               return Lr.length / tr
+             },
+             Lr = rr(Kr.m.PositionKind, this.positions),
+             tr = (tr, pr) => {
+               const sr = rr(tr, pr);
+               if (sr !== Lr) throw new Error("The " + tr + "s element count (" + sr + ") does not match the positions count (" + Lr + ")")
+             };
+           this.normals && tr(Kr.m.NormalKind, this.normals), this.tangents && tr(Kr.m.TangentKind, this.tangents), this.uvs && tr(Kr.m.UVKind, this.uvs), this.uvs2 && tr(Kr.m.UV2Kind, this.uvs2), this.uvs3 && tr(Kr.m.UV3Kind, this.uvs3), this.uvs4 && tr(Kr.m.UV4Kind, this.uvs4),  … [truncated]
```

#### 484. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8957-L8973` → after: `L6594-L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6594-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6594-L6610) · [Before (L8957-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8957-L8973)

```diff
-         const ee = this.getActiveMeshCandidates(),
-           Me = ee.length,
-           Pe = He.b.Enabled,
-           Be = this.customLODSelector;
-         for (let fe = 0; fe < Me; fe++) {
-           const Me = ee.data[fe],
-             Ee = !Be && !Me.pW && !Me._internalMeshDataInfo?._LODLevels.length;
-           let Ne, Qe;
-           if ((Ee || (Ne = Me._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Ne ? Ne[1] = -1 : (Ne = [Me, -1], Me._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Ne))), !Me.isBlocked) && (Pe && this._totalVertices.addCount(Me.getTotalVertices() … [truncated]
-             if (Me.computeWorldMatrix(), Me.actionManager && Me.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Me), Ee) Qe = Me;
-             else if (Qe = Be ? Be(Me, this.activeCamera) : Me.getLOD(this.activeCamera), Ne[0] = Qe, Ne[1] = this._frameId, void 0 === Qe || null === Qe) continue;
-             if (Qe !== Me && 0 !== Qe.billboardMode && Qe.computeWorldMatrix(), Me._preActivate(), Me.isVisible && Me.visibility > 0 && 0 !== (Me.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Me.Hd || Me.isInFrustum(this._frustumPlanes))) {
-               this._activeMeshes.push(Me), this.activeCamera._activeMeshes.push(Me), Qe !== Me && Qe._activate(this._renderId, !1);
-               for (let ee = 0, Pe = this._preActiveMeshStage; ee < Pe.length; ee++) {
-                 Pe[ee].action(Me)
-               }
- ... (1 more removed lines; see GitHub link above)
+         clone() {
+           const Lr = this.serialize();
+           return rr.Parse(Lr)
+         }
+         serialize() {
+           const rr = {};
+           if (this.positions && (rr.positions = Array.from(this.positions)), this.normals && (rr.normals = Array.from(this.normals)), this.tangents && (rr.tangents = Array.from(this.tangents)), this.uvs && (rr.uvs = Array.from(this.uvs)), this.uvs2 && (rr.uvs2 = Array.from(this.u … [truncated]
+             rr.materialInfos = [];
+             for (const Lr of this.materialInfos) {
+               const tr = {
+                 indexStart: Lr.indexStart,
+                 indexCount: Lr.indexCount,
+                 materialIndex: Lr.materialIndex,
+                 verticesStart: Lr.verticesStart,
+                 verticesCount: Lr.verticesCount
+               };
+ ... (1 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8977-L8985` → after: `L6615-L6616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6615-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6615-L6616) · [Before (L8977-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8977-L8985)

```diff
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let ee = 0; ee < this.GJ.length; ee++) {
-             const Me = this.GJ[ee];
-             if (!Me.isStarted() || !Me.emitter) continue;
-             const Pe = Me.emitter;
-             Pe.position && !Pe.isEnabled() || (this._activeParticleSystems.push(Me), Me.animate(), this._renderingManager.dispatchParticles(Me))
-           }
-           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         static ExtractFromMesh(Lr, tr, pr) {
+           return rr._ExtractFrom(Lr, tr, pr)
```

#### 486. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8987-L9000` → after: `L6618-L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6618-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6618-L6634) · [Before (L8987-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L8987-L9000)

```diff
-       }
-       _prepareSkeleton(ee) {
-         this._skeletonsEnabled && ee.skeleton && (this._activeSkeletons.pushNoDuplicate(ee.skeleton) && (ee.skeleton.prepare(), this._activeBones.addCount(ee.skeleton.bones.length, !1)), ee.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ee) && this.frameG … [truncated]
-       }
-       _activeMesh(ee, Me) {
-         this._prepareSkeleton(Me);
-         let Pe = ee.Pge || ee.pW || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Me.Hd;
-         if (Me && Me.aJ && Me.aJ.length > 0) {
-           const Be = this.getActiveSubMeshCandidates(Me),
-             fe = Be.length;
-           Pe = Pe || 1 === fe;
-           for (let Ee = 0; Ee < fe; Ee++) {
-             const fe = Be.data[Ee];
-             this._evaluateSubMesh(fe, Me, ee, Pe)
+         static ExtractFromGeometry(Lr, tr, pr) {
+           return rr._ExtractFrom(Lr, tr, pr)
+         }
+         static _ExtractFrom(Lr, tr, pr) {
+           const sr = new rr;
+           if (Lr.isVerticesDataPresent(Kr.m.PositionKind) && (sr.positions = Lr.getVerticesData(Kr.m.PositionKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.NormalKind) && (sr.normals = Lr.getVerticesData(Kr.m.NormalKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.TangentKind) && (sr. … [truncated]
+             const rr = Lr.geometry || Lr,
+               Cr = rr.getVertexBuffer(Kr.m.ColorKind),
+               br = rr.getVerticesData(Kr.m.ColorKind, tr, pr);
+             if (3 === Cr.getSize()) {
+               const rr = new Float32Array(4 * br.length / 3);
+               for (let Lr = 0, tr = 0; Lr < br.length; Lr += 3, tr += 4) rr[tr] = br[Lr], rr[tr + 1] = br[Lr + 1], rr[tr + 2] = br[Lr + 2], rr[tr + 3] = 1;
+               sr.colors = rr
+             } else {
+               if (4 !== Cr.getSize()) throw new Error(`Unexpected number of color components: ${Cr.getSize()}`);
+               sr.colors = br
+ ... (1 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9003-L9040` → after: `L6638-L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6638-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6638-L6639) · [Before (L9003-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9003-L9040)

```diff
-       }
-       updateTransformMatrix(ee) {
-         const Me = this.activeCamera;
-         if (Me)
-           if (Me._renderingMultiview) {
-             const Pe = Me._rigCameras[0],
-               Be = Me._rigCameras[1];
-             this.setTransformMatrix(Pe.getViewMatrix(), Pe.getProjectionMatrix(ee), Be.getViewMatrix(), Be.getProjectionMatrix(ee))
-           } else this.setTransformMatrix(Me.getViewMatrix(), Me.getProjectionMatrix(ee))
-       }
-       _bindFrameBuffer(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (ee && ee._multiviewTexture ? ee._multiviewTexture._bindFrameBuffer() : ee && ee.outputRenderTarget ? ee.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(ee) {
-         if (ee && ee._multiviewTexture);
- ... (22 more removed lines; see GitHub link above)
+         static CreateRibbon(rr) {
+           throw (0, Cr.k)("ribbonBuilder")
```

#### 488. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9042-L9053` → after: `L6641-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6641-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6641-L6749) · [Before (L9042-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9042-L9053)

```diff
-         let Ee = !1;
-         if (this.renderTargetsEnabled) {
-           let ee;
-           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
-             Be.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
-             const Me = this.getBoundingBoxRenderer?.();
-             for (let Pe = 0; Pe < this._renderTargets.length; Pe++) {
-               const Be = this._renderTargets.data[Pe];
-               if (Be._shouldRender()) {
-                 this._renderId++;
-                 const Pe = Be.activeCamera && Be.activeCamera !== this.activeCamera;
-                 Me && !ee && (ee = Me.renderList.length > 0 ? Me.renderList.data.slice() : [], ee.length = Me.renderList.length), Be.render(Pe, this.dumpNextRenderTargets), Ee = !0
+         static CreateBox(rr) {
+           throw (0, Cr.k)("boxBuilder")
+         }
+         static CreateTiledBox(rr) {
+           throw (0, Cr.k)("tiledBoxBuilder")
+         }
+         static CreateTiledPlane(rr) {
+           throw (0, Cr.k)("tiledPlaneBuilder")
+         }
+         static CreateSphere(rr) {
+           throw (0, Cr.k)("sphereBuilder")
+         }
+         static CreateCylinder(rr) {
+           throw (0, Cr.k)("cylinderBuilder")
+         }
+         static CreateTorus(rr) {
+ ... (93 more added lines; see GitHub link above)
```

#### 489. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9058-L9062` → after: `L6766-L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6766-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6766-L6800) · [Before (L9058-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9058-L9062)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const Me = this.getBoundingBoxRenderer?.();
-             Me && !ee && (ee = Me.renderList.length > 0 ? Me.renderList.data.slice() : [], ee.length = Me.renderList.length);
-             for (let ee = 0, Pe = this._cameraDrawRenderTargetStage; ee < Pe.length; ee++) {
-               Ee = Pe[ee].action(this.activeCamera) || Ee
+         }
+         static Parse(Lr) {
+           const tr = new rr,
+             pr = Lr.positions;
+           pr && tr.set(pr, Kr.m.PositionKind);
+           const sr = Lr.normals;
+           sr && tr.set(sr, Kr.m.NormalKind);
+           const Cr = Lr.tangents;
+           Cr && tr.set(Cr, Kr.m.TangentKind);
+           const kr = Lr.uvs;
+           kr && tr.set(kr, Kr.m.UVKind);
+           const Sr = Lr.uvs2;
+           Sr && tr.set(Sr, Kr.m.UV2Kind);
+           const Rr = Lr.uvs3;
+           Rr && tr.set(Rr, Kr.m.UV3Kind);
+           const Nr = Lr.uvs4;
+ ... (19 more added lines; see GitHub link above)
```

#### 490. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9066` → after: `L6803-L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6803-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L6803-L7107) · [Before (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9066)

```diff
-           this._intermediateRendering = !1
+           return tr
+         }
+         static ImportVertexData(Lr, tr) {
+           const pr = rr.Parse(Lr);
+           tr.setAllVerticesData(pr, Lr.updatable)
+         }
+       }, (() => {
+         const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lr = [Sr.j.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], tr = [Sr.j.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], Br = [Sr.j.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], ar = [Sr.j.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+ ... (289 more added lines; see GitHub link above)
```

#### 491. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9068-L9070` → after: `L7109-L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7109-L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7109-L7110) · [Before (L9068-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9068-L9070)

```diff
-         Ee && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ee._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let Be = 0, Qe = this._beforeCameraDrawStage; Be < Qe.length; Be++) {
-           Qe[Be].action(this.activeCamera)
+         set billboardMode(Lr) {
+           this._billboardMode !== Lr && (this._billboardMode = Lr, this._cache.useBillboardPosition = 0 !== (this._billboardMode & rr.BILLBOARDMODE_USE_POSITION))
```

#### 492. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9072-L9076` → after: `L7112-L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7112-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7112-L7113) · [Before (L9072-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9072-L9076)

```diff
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const Ne = fe.snapshotRendering && 1 === fe.snapshotRenderingMode;
-         Ne && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Ne), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let Be = 0, Qe = this._afterCameraDrawStage; Be < Qe.length; Be++) {
-           Qe[Be].action(this.activeCamera)
+         get infiniteDistance() {
+           return this._infiniteDistance
```

#### 493. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9078-L9080` → after: `L7115-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7115-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7115-L7116) · [Before (L9078-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9078-L9080)

```diff
-         if (this.postProcessManager && !ee._multiviewTexture) {
-           const Me = ee.outputRenderTarget ? ee.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(ee.isIntermediate, Me)
+         set infiniteDistance(rr) {
+           this._infiniteDistance !== rr && (this._infiniteDistance = rr)
```

#### 494. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9082-L9083` → after: `L7118-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7118-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7118-L7120) · [Before (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9082-L9083)

```diff
-         for (let Be = 0, Qe = this._afterCameraPostProcessStage; Be < Qe.length; Be++) {
-           Qe[Be].action(this.activeCamera)
+         constructor(Lr) {
+           let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           super(Lr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Nr.r(0, 0, 1), this._up = new Nr.r(0, 1, 0), this._right = new Nr.r(1, 0, 0), this._position = (0, br.j)(this, Zr, Nr.r.Zero()), this._rotation = ((0, br.j)(this, v … [truncated]
```

#### 495. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9085-L9113` → after: `L7122-L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7122-L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7122-L7123) · [Before (L9085-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9085-L9113)

```diff
-         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
-       }
-       _processSubCameras(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (0 === ee.cameraRigMode || ee._renderingMultiview) return ee._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ee, void 0, Me), void this.onAfterRenderCameraObservable.notifyObservers(ee);
-         if (ee._useMultiviewToSingleView) this._renderMultiviewToSingleView(ee);
-         else {
-           this.onBeforeCameraRenderObservable.notifyObservers(ee);
-           for (let Me = 0; Me < ee._rigCameras.length; Me++) this._renderForCamera(ee._rigCameras[Me], ee)
-         }
-         this._activeCamera = ee, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ee)
-       }
-       _checkIntersections() {
-         for (let ee = 0; ee < this._meshesForIntersections.length; ee++) {
-           const Me = this._meshesForIntersections.data[ee];
-           if (Me.actionManager)
- ... (13 more removed lines; see GitHub link above)
+         getClassName() {
+           return "TransformNode"
```

#### 496. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9115-L9130` → after: `L7125-L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7125-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7125-L7126) · [Before (L9115-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9115-L9130)

```diff
-       }
-       _advancePhysicsEngineStep(ee) {}
-       _animate(ee) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let ee = Math.max(EP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), EP.MaxDeltaTime)) + this._timeAccumulator;
-           const Me = this._engine.getTimeStep(),
-             Pe = 1e3 / Me / 1e3;
-           let Be = 0;
-           const fe = this._engine.getLockstepMaxSteps();
-           let Ee = Math.floor(ee / Me);
-           for (Ee = Math.min(Ee, fe); ee > 0 && Be < Ee;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Me * Pe, this._animate(Me), this.onAfterAnimationsObservable.notifyObservers(this), this.Mq && this._advancePhysicsEngineStep(Me), this.onAfterStepO … [truncated]
-           this._timeAccumulator = ee < 0 ? 0 : ee
-         } else {
-           const ee = this.useConstantAnimationDeltaTime ? 16 : Math.max(EP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), EP.MaxDeltaTime));
-           this._animationRatio = .06 * ee, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Mq && this._advancePhysicsEngineStep(ee)
+         get position() {
+           return this._position
```

#### 497. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9132-L9158` → after: `L7128-L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7128-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7128-L7129) · [Before (L9132-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9132-L9158)

```diff
-       }
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
-       }
-       _checkCameraRenderTarget(ee) {
-         if (ee?.outputRenderTarget && !ee?.isRigCamera && (ee.outputRenderTarget._cleared = !1), ee?.rigCameras?.length)
-           for (let Me = 0; Me < ee.rigCameras.length; ++Me) {
-             const Pe = ee.rigCameras[Me].outputRenderTarget;
-             Pe && (Pe._cleared = !1)
-           }
-       }
-       resetDrawCache(ee) {
-         if (this.meshes)
-           for (const Me of this.meshes) Me.resetDrawCache(ee)
-       }
-       _renderWithFrameGraph() {
- ... (11 more removed lines; see GitHub link above)
+         set position(rr) {
+           this._position = rr, this._markAsDirtyInternal()
```

#### 498. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9160-L9171` → after: `L7131-L7150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7131-L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7131-L7150) · [Before (L9160-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9160-L9171)

```diff
-       }
-       _renderWithFrameGraphAfterBeforeRender(ee) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const Me = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Be.f.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let ee = 0; ee < this._renderTargets.length; ee++) {
-             const Pe = this._renderTargets.data[ee],
-               Be = Pe.activeCamera || Me;
-             this._renderRenderTarget(Pe, Be, !0, this.dumpNextRenderTargets)
-           }
-           Be.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         isUsingPivotMatrix() {
+           return this._usePivotMatrix
+         }
+         isUsingPostMultiplyPivotMatrix() {
+           return this._postMultiplyPivotMatrix
+         }
+         get rotation() {
+           return this._rotation
+         }
+         set rotation(rr) {
+           this._rotation = rr, this._rotationQuaternion = null, this._markAsDirtyInternal()
+         }
+         get JN() {
+           return this._scaling
+         }
+         set JN(rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9173-L9175` → after: `L7152-L7208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7152-L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7152-L7208) · [Before (L9173-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9173-L9175)

```diff
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let Pe = 0, Be = this._beforeClearStage; Pe < Be.length; Pe++) {
-           Be[Pe].action()
+         set rotationQuaternion(rr) {
+           this._rotationQuaternion = rr, rr && this._rotation.ILr(0), this._markAsDirtyInternal()
+         }
+         _markAsDirtyInternal() {
+           this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
+         }
+         get forward() {
+           return Nr.r.TransformNormalFromFloatsToRef(0, 0, this.rM().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+         }
+         get up() {
+           return Nr.r.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
+         }
+         get right() {
+           return Nr.r.TransformNormalFromFloatsToRef(this.rM().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
+         }
+         updatePoseMatrix(rr) {
+ ... (41 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9177-L9189` → after: `L7210-L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7210-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7210-L7356) · [Before (L9177-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9177-L9189)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const Me = this.getActiveMeshCandidates(),
-             Pe = Me.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let ee = 0; ee < Pe; ee++) {
-                 const Pe = Me.data[ee];
-                 Pe._internalAbstractMeshDataInfo._wasActiveLastFrame && Pe.computeWorldMatrix()
-               }
-             if (this.particlesEnabled) {
-               const ee = this._activeParticleSystems.length;
-               for (let Me = 0; Me < ee; Me++) this._activeParticleSystems.data[Me].animate()
+         qm() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return rr ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.ILr(0), this._rotationQuaternion = this._rotationQuaternion || Nr.e.Identity(), rr.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(! … [truncated]
+         }
+         unfreezeWorldMatrix() {
+           return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
+         }
+         get DSr() {
+           return this._isWorldMatrixFrozen
+         }
+         getAbsolutePosition() {
+           return this.computeWorldMatrix(), this._absolutePosition
+         }
+         setAbsolutePosition(rr) {
+           if (!rr) return this;
+           let Lr, tr, pr;
+ ... (131 more added lines; see GitHub link above)
```

#### 501. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L9191-L9195` → after: `L7358-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7358-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/300.js#L7358-L7413) · [Before (L9191-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/300.js#L9191-L9195)

```diff
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let Be = 0; Be < Pe; Be++) {
-               const Pe = Me.data[Be];
-               Pe._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Pe.isBlocked || (this._totalVertices.addCount(Pe.getTotalVertices(), !1), Pe.isReady() && Pe.isEnabled() && !Pe.uK.hasAZeroComponent && (Pe.computeWorldMatrix(ee), Pe.actionManager && Pe.actionManager.hasSpe … [truncated]
+             sr = Nr.e.RotationAxisToRef(Lr, tr, rr._RotationAxisCache), sr.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
+           } else sr = Nr.e.RotationAxisToRef(Lr, tr, rr._RotationAxisCache), this.rotationQuaternion.multiplyToRef(sr, this.rotationQuaternion);
+           return this
+         }
+         rotateAround(rr, Lr, tr) {
+           Lr.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Nr.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.ILr(0));
+           const pr = Nr.k.ra[0],
+             sr = Nr.k.ra[1],
+             Kr = Nr.k.ra[2],
+             Cr = Nr.k.Quaternion[0],
+             br = Nr.k.Matrix[0],
+             kr = Nr.k.Matrix[1],
+             Sr = Nr.k.Matrix[2],
+             Rr = Nr.k.Matrix[3];
+           return rr.subtractToRef(this.position, pr), Nr.c.TranslationToRef(pr.x, pr.y, pr.z, br), Nr.c.TranslationToRef(-pr.x, -pr.y, -pr.z, kr), Nr.c.RotationAxisToRef(Lr, tr, Sr), kr.multiplyToRef(Sr, Rr), Rr.multiplyToRef(br, Rr), Rr.decompose(sr, Cr, Kr), this.position.addIn … [truncated]
+         }
+ ... (40 more added lines; see GitHub link above)
```
