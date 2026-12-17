# Changed — Bundle Modifications Report (Part 038 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `38 / 102` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (307 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 236. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27958-L27967` → after: `L3471-L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3471-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3471-L3472) · [Before (L27958-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27958-L27967)

```diff
-           if (this.isDeviceAvailable(dw.Touch)) {
-             const ww = this._inputs[dw.Touch];
-             for (let Pw = 0; Pw < this._activeTouchIds.length; Pw++) {
-               const Uw = this._activeTouchIds[Pw];
-               if (this._elementToAttachTo.hasPointerCapture?.(Uw) && this._elementToAttachTo.releasePointerCapture(Uw), -1 !== Uw && 1 === ww[Pw]?.[Hw.LeftClick]) {
-                 ww[Pw][Hw.LeftClick] = 0;
-                 const Fw = Sw.CreateDeviceEvent(dw.Touch, Pw, Hw.LeftClick, 0, this, this._elementToAttachTo, Uw);
-                 this._onInputChanged(dw.Touch, Pw, Fw), this._activeTouchIds[Pw] = -1, this._onDeviceDisconnected(dw.Touch, Pw)
-               }
-             }
+           get panningInertia() {
+             return this._panningInertia
```

#### 237. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27969-L27976` → after: `L3474-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3474-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3474-L3475) · [Before (L27969-L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27969-L27976)

```diff
-         }, this._pointerWheelEvent = ww => {
-           const Pw = dw.Mouse;
-           this._inputs[Pw] || (this._inputs[Pw] = []), this._inputs[Pw][0] || (this._pointerActive = !0, this._registerDevice(Pw, 0, kw));
-           const Uw = this._inputs[Pw][0];
-           if (Uw) {
-             Uw[Hw.MouseWheelX] = ww.deltaX || 0, Uw[Hw.MouseWheelY] = ww.deltaY || ww.wheelDelta || 0, Uw[Hw.MouseWheelZ] = ww.deltaZ || 0;
-             const Fw = ww;
-             void 0 === ww.pointerId && (ww.pointerId = this._mouseId), 0 !== Uw[Hw.MouseWheelX] && (Fw.inputIndex = Hw.MouseWheelX, this._onInputChanged(Pw, 0, Fw)), 0 !== Uw[Hw.MouseWheelY] && (Fw.inputIndex = Hw.MouseWheelY, this._onInputChanged(Pw, 0, Fw)), 0 !== Uw[Hw.MouseWh … [truncated]
+           set panningInertia(OO) {
+             this._panningInertia = OO, this.movement && (this.movement.panInertia = OO)
```

#### 238. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27978-L27985` → after: `L3477-L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3477-L3478) · [Before (L27978-L27985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27978-L27985)

```diff
-         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ww => {
-           ww.buttons > 1 && this._pointerCancelEvent(ww)
-         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
-           passive: !1
-         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
-           if (this.isDeviceAvailable(dw.Mouse)) {
-             const ww = this._inputs[dw.Mouse][0];
-             ww[Hw.MouseWheelX] = 0, ww[Hw.MouseWheelY] = 0, ww[Hw.MouseWheelZ] = 0
+           get inertia() {
+             return this._inertia
```

#### 239. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27987-L27996` → after: `L3480-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3480-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3480-L3481) · [Before (L27987-L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27987-L27996)

```diff
-         }))
-       }
-       _handleGamepadActions() {
-         this._gamepadConnectedEvent = ww => {
-           this._addGamePad(ww.gamepad)
-         }, this._gamepadDisconnectedEvent = ww => {
-           if (this._gamepads) {
-             const Pw = this._getGamepadDeviceType(ww.gamepad.id),
-               Uw = ww.gamepad.index;
-             this._unregisterDevice(Pw, Uw), delete this._gamepads[Uw]
+           set inertia(OO) {
+             this._inertia = OO, this.movement && (this.movement.rotationInertia = OO, this.movement.zoomInertia = OO)
```

#### 240. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27998-L28032` → after: `L3483-L3485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3483-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3483-L3485) · [Before (L27998-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L27998-L28032)

```diff
-         }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
-       }
-       _updateDevice(ww, Pw, Uw) {
-         const Fw = navigator.getGamepads()[Pw];
-         if (Fw && ww === this._gamepads[Pw]) {
-           const Dw = this._inputs[ww][Pw];
-           Uw >= Fw.buttons.length ? Dw[Uw] = Fw.axes[Uw - Fw.buttons.length].valueOf() : Dw[Uw] = Fw.buttons[Uw].value
-         }
-       }
-       _getGamepadDeviceType(ww) {
-         return -1 !== ww.indexOf("054c") ? -1 !== ww.indexOf("0ce6") ? dw.DualSense : dw.DualShock : -1 !== ww.indexOf("Xbox One") || -1 !== ww.search("Xbox 360") || -1 !== ww.search("xinput") || -1 !== ww.indexOf("045e") && -1 === ww.indexOf("Surface Dock") ? dw.Xbox : -1 !== ww … [truncated]
-       }
-       _getPointerType(ww) {
-         let Pw = dw.Mouse;
-         return ("touch" === ww.pointerType || "pen" === ww.pointerType || ww.touches) && (Pw = dw.Touch), Pw
-       }
- ... (19 more removed lines; see GitHub link above)
+           get angularSensibilityX() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.angularSensibilityX : 0
```

#### 241. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28034-L28115` → after: `L3487-L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3487-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3487-L3489) · [Before (L28034-L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28034-L28115)

```diff
-           this._registeredManagers.push(ww)
-         }, this.unregisterManager = ww => {
-           const Pw = this._registeredManagers.indexOf(ww);
-           Pw > -1 && this._registeredManagers.splice(Pw, 1)
-         };
-         const Pw = Object.keys(dw).length / 2;
-         this._devices = new Array(Pw);
-         const Uw = (ww, Pw) => {
-             this._devices[ww] || (this._devices[ww] = new Array), this._devices[ww][Pw] || (this._devices[ww][Pw] = Pw);
-             for (const Uw of this._registeredManagers) {
-               const Fw = new Gw(this._deviceInputSystem, ww, Pw);
-               Uw._addDevice(Fw)
-             }
-           },
-           Fw = (ww, Pw) => {
-             this._devices[ww]?.[Pw] && delete this._devices[ww][Pw];
- ... (66 more removed lines; see GitHub link above)
+           set angularSensibilityX(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.angularSensibilityX = OO)
```

#### 242. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28117-L28236` → after: `L3491-L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3491-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3491-L3493) · [Before (L28117-L28236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28117-L28236)

```diff
-         }
-       }
-     }
-     var yw = Uw(43300);
-     class Rw {
-       constructor() {
-         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
-       }
-       get singleClick() {
-         return this._singleClick
-       }
-       get NK() {
-         return this._doubleClick
-       }
-       get hasSwiped() {
-         return this._hasSwiped
- ... (104 more removed lines; see GitHub link above)
+           get angularSensibilityY() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.angularSensibilityY : 0
```

#### 243. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28238-L28267` → after: `L3495-L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3495-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3495-L3497) · [Before (L28238-L28267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28238-L28267)

```diff
-         } else this.setPointerOverMesh(null, Pw.pointerId, ww, Pw)
-       }
-       simulatePointerMove(ww, Pw) {
-         const Uw = new PointerEvent("pointermove", Pw);
-         Uw.inputIndex = Hw.Move, this._checkPrePointerObservable(ww, Uw, Aw.d.POINTERMOVE) || this._processPointerMove(ww, Uw)
-       }
-       simulatePointerDown(ww, Pw) {
-         const Uw = new PointerEvent("pointerdown", Pw);
-         Uw.inputIndex = Uw.button + 2, this._checkPrePointerObservable(ww, Uw, Aw.d.POINTERDOWN) || this._processPointerDown(ww, Uw)
-       }
-       _processPointerDown(ww, Pw) {
-         const Uw = this._scene;
-         if (ww?.pickedMesh) {
-           this._pickedDownMesh = ww.pickedMesh;
-           const Fw = ww.pickedMesh._getActionManagerForTrigger();
-           if (Fw) {
- ... (14 more removed lines; see GitHub link above)
+           set angularSensibilityY(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.angularSensibilityY = OO)
```

#### 244. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28269-L28290` → after: `L3499-L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3499-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3499-L3501) · [Before (L28269-L28290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28269-L28290)

```diff
-         } else
-           for (const uw of Uw._pointerDownStage) ww = uw.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ww, Pw, !1);
-         let Fw;
-         const Dw = Aw.d.POINTERDOWN;
-         ww ? (Uw.onPointerDown && Uw.onPointerDown(Pw, ww, Dw), Fw = new Aw.g(Dw, Pw, ww), this._setRayOnPointerInfo(ww, Pw)) : Fw = new Aw.g(Dw, Pw, null, this), Uw.onPointerObservable.hasObservers() && Uw.onPointerObservable.notifyObservers(Fw, Dw)
-       }
-       _isPointerSwiping() {
-         return this._isSwiping
-       }
-       simulatePointerUp(ww, Pw, Uw) {
-         const Fw = new PointerEvent("pointerup", Pw);
-         Fw.inputIndex = Hw.Move;
-         const Dw = new Rw;
-         Uw ? Dw.NK = !0 : Dw.singleClick = !0, this._checkPrePointerObservable(ww, Fw, Aw.d.POINTERUP) || this._processPointerUp(ww, Fw, Dw)
-       }
-       _processPointerUp(ww, Pw, Uw) {
- ... (6 more removed lines; see GitHub link above)
+           get pinchPrecision() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.pinchPrecision : 0
```

#### 245. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28292-L28296` → after: `L3503-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3503-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3503-L3505) · [Before (L28292-L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28292-L28296)

```diff
-           const Dw = ww.pickedMesh._getActionManagerForTrigger();
-           if (Dw && !Uw.ignore) {
-             Dw.processTrigger(7, hw.CreateNew(ww.pickedMesh, Pw, ww)), !Uw.hasSwiped && Uw.singleClick && Dw.processTrigger(1, hw.CreateNew(ww.pickedMesh, Pw, ww));
-             const Fw = ww.pickedMesh._getActionManagerForTrigger(6);
-             Uw.NK && Fw && Fw.processTrigger(6, hw.CreateNew(ww.pickedMesh, Pw, ww))
+           set pinchPrecision(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.pinchPrecision = OO)
```

#### 246. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28298-L28311` → after: `L3507-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3507-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3507-L3509) · [Before (L28298-L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28298-L28311)

```diff
-         } else if (!Uw.ignore)
-           for (const Dw of Fw._pointerUpStage) ww = Dw.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ww, Pw, Uw.NK);
-         if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
-           const ww = this._pickedDownMesh._getActionManagerForTrigger(16);
-           ww && ww.processTrigger(16, hw.CreateNew(this._pickedDownMesh, Pw))
-         }
-         if (!Uw.ignore) {
-           const Dw = new Aw.g(Aw.d.POINTERUP, Pw, ww);
-           if (this._setRayOnPointerInfo(ww, Pw), Fw.onPointerObservable.notifyObservers(Dw, Aw.d.POINTERUP), Fw.onPointerUp && Fw.onPointerUp(Pw, ww, Aw.d.POINTERUP), !Uw.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
-             let Dw = 0;
-             if (Uw.singleClick ? Dw = Aw.d.POINTERTAP : Uw.NK && (Dw = Aw.d.POINTERDOUBLETAP), Dw) {
-               const Uw = new Aw.g(Dw, Pw, ww);
-               Fw.onPointerObservable.hasObservers() && Fw.onPointerObservable.hasSpecificMask(Dw) && Fw.onPointerObservable.notifyObservers(Uw, Dw)
-             }
+           get pinchDeltaPercentage() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.pinchDeltaPercentage : 0
```

#### 247. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28313-L28329` → after: `L3511-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3511-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3511-L3513) · [Before (L28313-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28313-L28329)

```diff
-         }
-       }
-       isPointerCaptured() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._pointerCaptures[ww]
-       }
-       attachControl() {
-         let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const Dw = this._scene,
-           uw = Dw.jW();
-         Fw || (Fw = uw.getInputElement()), this._alreadyAttached && this.detachControl(), Fw && (this._alreadyAttachedTo = Fw), this._deviceSourceManager = new Cw(uw), this._initActionManager = ww => {
-           if (!this._meshPickProceed) {
-             const Pw = Dw.skipPointerUpPicking || 0 === Dw._registeredActions && !this._checkForPicking() && !Dw.onPointerUp ? null : Dw.LQ(this._unTranslatedPointerX, this._unTranslatedPointerY, Dw.pointerUpPredicate, Dw.pointerUpFastCheck, Dw.cameraToUseForPointers, Dw.pointerU … [truncated]
- ... (1 more removed lines; see GitHub link above)
+           set pinchDeltaPercentage(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.pinchDeltaPercentage = OO)
```

#### 248. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28331-L28337` → after: `L3515-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3515-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3515-L3517) · [Before (L28331-L28337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28331-L28337)

```diff
-           return ww
-         }, this._delayedSimpleClick = (ww, Pw, Uw) => {
-           if ((Date.now() - this._previousStartingPointerTime > Ow.DoubleClickDelay && !this._doubleClickOccured || ww !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Pw.singleClick = !0, Pw.ignore = !1, this._delayedClicks[ww])) {
-             const Pw = this._delayedClicks[ww].evt,
-               Uw = Aw.d.POINTERTAP,
-               Fw = new Aw.g(Uw, Pw, this._currentPickResult);
-             Dw.onPointerObservable.hasObservers() && Dw.onPointerObservable.hasSpecificMask(Uw) && Dw.onPointerObservable.notifyObservers(Fw, Uw), this._delayedClicks[ww] = null
+           get useNaturalPinchZoom() {
+             const OO = this.inputs.attached.pointers;
+             return !!OO && OO.useNaturalPinchZoom
```

#### 249. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28339-L28361` → after: `L3519-L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3519-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3519-L3521) · [Before (L28339-L28361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28339-L28361)

```diff
-         }, this._initClickEvent = (ww, Pw, Uw, Fw) => {
-           const Dw = new Rw;
-           this._currentPickResult = null;
-           let uw = null,
-             jw = ww.hasSpecificMask(Aw.d.POINTERPICK) || Pw.hasSpecificMask(Aw.d.POINTERPICK) || ww.hasSpecificMask(Aw.d.POINTERTAP) || Pw.hasSpecificMask(Aw.d.POINTERTAP) || ww.hasSpecificMask(Aw.d.POINTERDOUBLETAP) || Pw.hasSpecificMask(Aw.d.POINTERDOUBLETAP);
-           !jw && lw && (uw = this._initActionManager(uw, Dw), uw && (jw = uw.hasPickTriggers));
-           let pw = !1;
-           if (jw = jw && !this._isMultiTouchGesture, jw) {
-             const jw = Uw.button;
-             if (Dw.hasSwiped = this._isPointerSwiping(), !Dw.hasSwiped) {
-               let ow = !Ow.ExclusiveDoubleClickMode;
-               if (ow || (ow = !ww.hasSpecificMask(Aw.d.POINTERDOUBLETAP) && !Pw.hasSpecificMask(Aw.d.POINTERDOUBLETAP), ow && !lw.HasSpecificTrigger(6) && (uw = this._initActionManager(uw, Dw), uw && (ow = !uw.hasSpecificTrigger(6)))), ow)(Date.now() - this._previousStartingPoint … [truncated]
-               else {
-                 const ww = {
-                   evt: Uw,
-                   clickInfo: Dw,
- ... (7 more removed lines; see GitHub link above)
+           set useNaturalPinchZoom(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.useNaturalPinchZoom = OO)
```

#### 250. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28363-L28406` → after: `L3523-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3523-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3523-L3525) · [Before (L28363-L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28363-L28406)

```diff
-           pw || Fw(Dw, this._currentPickResult)
-         }, this._onPointerMove = ww => {
-           if (this._updatePointerPosition(ww), this._latestPointerMoveEvents.set(ww.pointerId, {
-               event: ww,
-               pointerX: this._pointerX,
-               pointerY: this._pointerY,
-               unTranslatedPointerX: this._unTranslatedPointerX,
-               unTranslatedPointerY: this._unTranslatedPointerY
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Ow.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Ow.DragMovementThreshold), uw.isPointerLo … [truncated]
-           if (!Dw.cameraToUseForPointers && !Dw.activeCamera) return;
-           if (Dw.skipPointerMovePicking) return void this._processPointerMove(new Qw.e, ww);
-           this._ensurePointerMovePredicate();
-           const Pw = Dw._registeredActions > 0 || Dw.constantlyUpdateMeshUnderPointer ? this._pickMove(ww) : null;
-           this._processPointerMove(Pw, ww)
-         }, this._onPointerDown = ww => {
-           const Pw = this._activePointerIds.indexOf(-1);
- ... (28 more removed lines; see GitHub link above)
+           get panningSensibility() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.panningSensibility : 0
```

#### 251. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28408-L28410` → after: `L3527-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3527-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3527-L3529) · [Before (L28408-L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28408-L28410)

```diff
-           if (Dw.onKeyboardObservable.hasObservers()) {
-             const Uw = new zw.j(Pw, ww);
-             Dw.onKeyboardObservable.notifyObservers(Uw, Pw)
+           set panningSensibility(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.panningSensibility = OO)
```

#### 252. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28412-L28417` → after: `L3531-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3531-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3531-L3533) · [Before (L28412-L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28412-L28417)

```diff
-           Dw.actionManager && Dw.actionManager.processTrigger(14, hw.CreateNewFromScene(Dw, ww))
-         }, this._onKeyUp = ww => {
-           const Pw = zw.e.KEYUP;
-           if (Dw.onPreKeyboardObservable.hasObservers()) {
-             const Uw = new zw.i(Pw, ww);
-             if (Dw.onPreKeyboardObservable.notifyObservers(Uw, Pw), Uw.skipOnKeyboardObservable) return
+           get keysUp() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysUp : []
```

#### 253. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28419-L28421` → after: `L3535-L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3535-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3535-L3537) · [Before (L28419-L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28419-L28421)

```diff
-           if (Dw.onKeyboardObservable.hasObservers()) {
-             const Uw = new zw.j(Pw, ww);
-             Dw.onKeyboardObservable.notifyObservers(Uw, Pw)
+           set keysUp(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysUp = OO)
```

#### 254. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28423-L28518` → after: `L3539-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3539-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3539-L3541) · [Before (L28423-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28423-L28518)

```diff
-           Dw.actionManager && Dw.actionManager.processTrigger(15, hw.CreateNewFromScene(Dw, ww))
-         }, this._deviceSourceManager.onDeviceConnectedObservable.add((Fw => {
-           Fw.deviceType === dw.Mouse ? Fw.onInputChangedObservable.add((Dw => {
-             this._originMouseEvent = Dw, Dw.inputIndex === Hw.LeftClick || Dw.inputIndex === Hw.MiddleClick || Dw.inputIndex === Hw.RightClick || Dw.inputIndex === Hw.BrowserBack || Dw.inputIndex === Hw.BrowserForward ? Pw && 1 === Fw.getInput(Dw.inputIndex) ? this._onPointerDown … [truncated]
-           })) : Fw.deviceType === dw.Touch ? Fw.onInputChangedObservable.add((Dw => {
-             Dw.inputIndex === Hw.LeftClick && (Pw && 1 === Fw.getInput(Dw.inputIndex) ? (this._onPointerDown(Dw), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ww && 0 === Fw.getInput(Dw.inputIndex) && (this._onPointerUp(Dw), 0 === this._activePointerIdsC … [truncated]
-           })) : Fw.deviceType === dw.Keyboard && Fw.onInputChangedObservable.add((ww => {
-             "keydown" === ww.type ? this._onKeyDown(ww) : "keyup" === ww.type && this._onKeyUp(ww)
-           }))
-         })), this._alreadyAttached = !0
-       }
-       detachControl() {
-         this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAtta … [truncated]
-       }
-       setPointerOverMesh(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
- ... (80 more removed lines; see GitHub link above)
+           get keysDown() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysDown : []
```

#### 255. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28520-L28924` → after: `L3543-L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3543-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3543-L3545) · [Before (L28520-L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28520-L28924)

```diff
-           this.onScenePerformancePriorityChangedObservable.notifyObservers(ww)
-         }
-       }
-       set forceWireframe(ww) {
-         this._forceWireframe !== ww && (this._forceWireframe = ww, this.markAllMaterialsAsDirty(16))
-       }
-       get forceWireframe() {
-         return this._forceWireframe
-       }
-       set skipFrustumClipping(ww) {
-         this._skipFrustumClipping !== ww && (this._skipFrustumClipping = ww)
-       }
-       get skipFrustumClipping() {
-         return this._skipFrustumClipping
-       }
-       set forcePointsCloud(ww) {
- ... (389 more removed lines; see GitHub link above)
+           set keysDown(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysDown = OO)
```

#### 256. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28926-L28928` → after: `L3547-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3547-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3547-L3549) · [Before (L28926-L28928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28926-L28928)

```diff
-           const uw = Fw.hasThinInstances || "InstancedMesh" === Fw.getClassName() || "InstancedLinesMesh" === Fw.getClassName() || Uw.getCaps().instancedArrays && Fw.instances.length > 0;
-           for (let ww = 0, Pw = this._isReadyForMeshStage; ww < Pw.length; ww++) {
-             Pw[ww].action(Fw, uw) || (Dw = !1)
+           get keysLeft() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysLeft : []
```

#### 257. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28930-L28941` → after: `L3551-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3551-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3551-L3553) · [Before (L28930-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28930-L28941)

```diff
-           if (!Pw) continue;
-           const jw = Fw.material || this.defaultMaterial;
-           if (jw)
-             if (jw._storeEffectOnSubMeshes)
-               for (const ww of Fw.ZY) {
-                 const Pw = ww.OUw();
-                 Pw && Pw.hasRenderTargetTextures && null != Pw.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Pw) && (this._processedMaterials.push(Pw), this._materialsRenderTargets.concatWithNoDuplicate(Pw.getRenderTargetTextures()))
-               } else jw.hasRenderTargetTextures && null != jw.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(jw) && (this._processedMaterials.push(jw), this._materialsRenderTargets.concatWithNoDuplicate(jw.getRenderTargetTextures()))
-         }
-         if (Pw) {
-           for (ww = 0; ww < this._materialsRenderTargets.length; ++ww) {
-             this._materialsRenderTargets.data[ww].isReadyForRendering() || (Dw = !1)
+           set keysLeft(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysLeft = OO)
```

#### 258. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28943-L28944` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3555-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3555-L3557) · [Before (L28943-L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28943-L28944)

```diff
-           for (ww = 0; ww < this.customRenderTargets.length; ++ww) {
-             this.customRenderTargets[ww].isReadyForRendering() || (Dw = !1)
+           get keysRight() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysRight : []
```

#### 259. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28946-L29101` → after: `L3559-L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3559-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3559-L3561) · [Before (L28946-L29101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L28946-L29101)

```diff
-         }
-         for (ww = 0; ww < this.geometries.length; ww++) {
-           2 === this.geometries[ww].delayLoadState && (Dw = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const uw of this.activeCameras) uw.isReady(!0) || (Dw = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (Dw = !1));
-         for (const uw of this.aY) uw.isReady() || (Dw = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const uw of this.proceduralTextures) uw.isReady() || (Dw = !1);
-         if (this.layers)
-           for (const uw of this.layers) uw.isReady() || (Dw = !1);
-         if (this.effectLayers)
-           for (const uw of this.effectLayers) uw.isLayerReady() || (Dw = !1);
-         for (const uw of this._isReadyChecks) uw.isReady() || (Dw = !1);
-         return Uw.areAllEffectsReady() || (Dw = !1), Uw.currentRenderPassId = Fw, Dw
- ... (140 more removed lines; see GitHub link above)
+           set keysRight(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysRight = OO)
```

#### 260. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29103-L29152` → after: `L3563-L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3563-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3563-L3565) · [Before (L29103-L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29103-L29152)

```diff
-           ww._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ww.parent || ww._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(ww), Pw
-       }
-       removeSkeleton(ww) {
-         const Pw = this.skeletons.indexOf(ww);
-         return -1 !== Pw && (this.skeletons.splice(Pw, 1), this.onSkeletonRemovedObservable.notifyObservers(ww), this._executeActiveContainerCleanup(this._activeSkeletons)), Pw
-       }
-       removeMorphTargetManager(ww) {
-         const Pw = this.morphTargetManagers.indexOf(ww);
-         return -1 !== Pw && this.morphTargetManagers.splice(Pw, 1), Pw
-       }
-       removeLight(ww) {
-         const Pw = this.lights.indexOf(ww);
-         if (-1 !== Pw) {
-           for (const Pw of this.meshes) Pw._removeLightSource(ww, !1);
- ... (34 more removed lines; see GitHub link above)
+           get wheelPrecision() {
+             const OO = this.inputs.attached.mousewheel;
+             return OO ? OO.wheelPrecision : 0
```

#### 261. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29154-L29284` → after: `L3567-L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3567-L3569) · [Before (L29154-L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29154-L29284)

```diff
-           ww._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(ww), Pw
-       }
-       removeActionManager(ww) {
-         const Pw = this.actionManagers.indexOf(ww);
-         return -1 !== Pw && this.actionManagers.splice(Pw, 1), Pw
-       }
-       removeTexture(ww) {
-         const Pw = this.textures.indexOf(ww);
-         return -1 !== Pw && this.textures.splice(Pw, 1), this.onTextureRemovedObservable.notifyObservers(ww), Pw
-       }
-       removeFrameGraph(ww) {
-         const Pw = this.frameGraphs.indexOf(ww);
-         return -1 !== Pw && this.frameGraphs.splice(Pw, 1), this.onFrameGraphRemovedObservable.notifyObservers(ww), Pw
-       }
- ... (115 more removed lines; see GitHub link above)
+           set wheelPrecision(OO) {
+             const DO = this.inputs.attached.mousewheel;
+             DO && (DO.wheelPrecision = OO)
```

#### 262. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29286-L29533` → after: `L3571-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3571-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3571-L3573) · [Before (L29286-L29533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29286-L29533)

```diff
-         return null
-       }
-       getMaterialByUniqueID(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.getMaterialByUniqueId(ww, Pw)
-       }
-       getMaterialByUniqueId(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this._getMaterial(Pw, (Pw => Pw.uniqueId === ww))
-       }
-       getMaterialById(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this._getMaterial(Pw, (Pw => Pw.id === ww))
-       }
-       getMaterialByName(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (232 more removed lines; see GitHub link above)
+           get zoomToMouseLocation() {
+             const OO = this.inputs.attached.mousewheel;
+             return !!OO && OO.zoomToMouseLocation
```

#### 263. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29535-L29543` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3575-L3577) · [Before (L29535-L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29535-L29543)

```diff
-         }
-         return null
-       }
-       getMorphTargetByName(ww) {
-         for (let Pw = 0; Pw < this.morphTargetManagers.length; ++Pw) {
-           const Uw = this.morphTargetManagers[Pw];
-           for (let Pw = 0; Pw < Uw.numTargets; ++Pw) {
-             const Fw = Uw.getTarget(Pw);
-             if (Fw.name === ww) return Fw
+           set zoomToMouseLocation(OO) {
+             const DO = this.inputs.attached.mousewheel;
+             DO && (DO.zoomToMouseLocation = OO)
```

#### 264. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29545-L29576` → after: `L3579-L3581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3579-L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3579-L3581) · [Before (L29545-L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29545-L29576)

```diff
-         }
-         return null
-       }
-       getPostProcessByName(ww) {
-         for (let Pw = 0; Pw < this.postProcesses.length; ++Pw) {
-           const Uw = this.postProcesses[Pw];
-           if (Uw.name === ww) return Uw
-         }
-         return null
-       }
-       isActiveMesh(ww) {
-         return -1 !== this._activeMeshes.indexOf(ww)
-       }
-       get uid() {
-         return this._uid || (this._uid = Fw.f.RandomId()), this._uid
-       }
- ... (16 more removed lines; see GitHub link above)
+           get wheelDeltaPercentage() {
+             const OO = this.inputs.attached.mousewheel;
+             return OO ? OO.wheelDeltaPercentage : 0
```

#### 265. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29578-L29595` → after: `L3583-L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3583-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3583-L3585) · [Before (L29578-L29595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29578-L29595)

```diff
-           const Uw = ww.OUw();
-           null !== Uw && void 0 !== Uw && (Uw.hasRenderTargetTextures && null != Uw.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Uw) && (this._processedMaterials.push(Uw), this._materialsRenderTargets.concatWithNoDuplicate(Uw.getRenderTargetTextures())), thi … [truncated]
-         }
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(ww) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== ww && (ww && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ww)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let ww = 0; ww < this.activeCameras.length; ww++) {
- ... (2 more removed lines; see GitHub link above)
+           set wheelDeltaPercentage(OO) {
+             const DO = this.inputs.attached.mousewheel;
+             DO && (DO.wheelDeltaPercentage = OO)
```

#### 266. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29597-L29602` → after: `L3587-L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3587-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3587-L3588) · [Before (L29597-L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29597-L29602)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let ww = 0; ww < this.textures.length; ww++) {
-             const Pw = this.textures[ww];
-             Pw && Pw.renderList && Pw.freeRenderingGroups()
+           get _useCtrlForPanning() {
+             return this._useCtrlForPanningInternal
```

#### 267. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29604-L29633` → after: `L3590-L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3590-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3590-L3828) · [Before (L29604-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29604-L29633)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Pw = arguments.length > 1 ? arguments[1] : void 0,
-           Uw = arguments.length > 2 ? arguments[2] : void 0,
-           Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const jw = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (14 more removed lines; see GitHub link above)
+           set _useCtrlForPanning(OO) {
+             this._useCtrlForPanningInternal = OO;
+             const DO = this.movement.input,
+               MO = DO.getEntry("keyboard", "pan", {
+                 modifiers: {
+                   ctrl: !0
+                 }
+               });
+             !OO && MO ? DO.inputMap.splice(DO.inputMap.indexOf(MO), 1) : OO && !MO && DO.addEntry({
+               source: "keyboard",
+               modifiers: {
+                 ctrl: !0
+               },
+               interaction: "pan"
+             });
+             const TO = DO.getEntry("pointer", "pan", {
+ ... (223 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29635-L29636` → after: `L3830-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3830-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3830-L3832) · [Before (L29635-L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29635-L29636)

```diff
-               const Pw = "Scene: An unexpected error occurred while trying to freeze active meshes.";
-               Uw ? Uw(Pw) : (PU.b.Error(Pw), ww && (PU.b.Error(ww), ww.stack && PU.b.Error(ww.stack)))
+               this._position.lF(this._newPosition);
+               let OO = this.upVector;
+               this.allowUpsideDown && TO < 0 && (OO = OO.Tz()), this._computeViewMatrix(this._position, SO, OO), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
```

#### 269. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29638-L29669` → after: `L3834-L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3834-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3834-L3858) · [Before (L29638-L29669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29638-L29669)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = uw, this._skipEvaluateActiveMeshesCompletely = ww, Fw)
-               for (let ww = 0; ww < this._activeMeshes.length; ww++) this._activeMeshes.data[ww]._freeze();
-             Pw && Pw()
-           } else Uw && Uw("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let ww = 0; ww < this.meshes.length; ww++) {
-           const Pw = this.meshes[ww];
-           Pw._internalAbstractMeshDataInfo && (Pw._internalAbstractMeshDataInfo._isActive = !1)
-         }
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
- ... (16 more removed lines; see GitHub link above)
+             return this._currentTarget.lF(SO), this._viewMatrix
+           }
+           zoomOn(OO) {
+             let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             OO = OO || this.iG().meshes;
+             const MO = QO.d.MinMax(OO);
+             let TO = this._calculateLowerRadiusFromModelBoundingSphere(MO.min, MO.max);
+             if (TO = Math.max(Math.min(TO, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = TO * this.zoomOnFactor, this.mode === wO.b.ORTHOGRAPHIC_CAMERA) {
+               const OO = this.iG().Dp().getAspectRatio(this),
+                 DO = TO * this.zoomOnFactor / 2;
+               this.orthoLeft = -DO * OO, this.orthoRight = DO * OO, this.orthoBottom = -DO, this.orthoTop = DO
+             }
+             this.focusOn({
+               min: MO.min,
+               max: MO.max,
+               distance: TO
+ ... (9 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29672-L29674` → after: `L3862-L3892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3862-L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3862-L3892) · [Before (L29672-L29674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29672-L29674)

```diff
-           if (this._activeParticleSystems) {
-             const ww = this._activeParticleSystems.length;
-             for (let Pw = 0; Pw < ww; Pw++) this._activeParticleSystems.data[Pw].animate()
+           createRigCamera(DO, MO) {
+             let TO = 0;
+             switch (this.cameraRigMode) {
+               case wO.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case wO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case wO.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case wO.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case wO.b.RIG_MODE_VR:
+                 TO = this._cameraRigParams.stereoHalfAngle * (0 === MO ? 1 : -1);
+                 break;
+               case wO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 TO = this._cameraRigParams.stereoHalfAngle * (0 === MO ? -1 : 1)
+             }
+             const SO = new OO(DO, this.alpha + TO, this.beta, this.radius, this.NL, this.iG());
+             return SO._cameraRigParams = {}, SO.isRigCamera = !0, SO.rigParent = this, SO.upVector = this.upVector, SO.mode = this.mode, SO.orthoLeft = this.orthoLeft, SO.orthoRight = this.orthoRight, SO.orthoBottom = this.orthoBottom, SO.orthoTop = this.orthoTop, SO
+           }
+ ... (15 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29676-L29697` → after: `L3894-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3894-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L3894-L3998) · [Before (L29676-L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29676-L29697)

```diff
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let Dw = 0, uw = this._beforeEvaluateActiveMeshStage; Dw < uw.length; Dw++) {
-           uw[Dw].action()
-         }
-         const ww = this.getActiveMeshCandidates(),
-           Pw = ww.length,
-           Uw = Tw.c.Enabled,
-           Fw = this.customLODSelector;
-         for (let Dw = 0; Dw < Pw; Dw++) {
-           const Pw = ww.data[Dw],
-             uw = !Fw && !Pw.qUw && !Pw._internalMeshDataInfo?._LODLevels.length;
-           let jw, pw;
-           if ((uw || (jw = Pw._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), jw ? jw[1] = -1 : (jw = [Pw, -1], Pw._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, jw))), !Pw.isBlocked) && (Uw && this._totalVertices.addCount(Pw.getTotalVertices() … [truncated]
- ... (6 more removed lines; see GitHub link above)
+           _calculateLowerRadiusFromModelBoundingSphere(OO, DO) {
+             let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             const TO = uO.p.Distance(OO, DO),
+               SO = this.iG().Dp().getAspectRatio(this),
+               HO = Math.tan(this.fov / 2),
+               IO = HO * SO,
+               kO = .5 * TO * MO,
+               aO = kO * Math.sqrt(1 + 1 / (IO * IO)),
+               QO = kO * Math.sqrt(1 + 1 / (HO * HO));
+             return Math.max(aO, QO)
+           }
+           dispose() {
+             this.inputs.clear(), super.dispose()
+           }
+           getClassName() {
+             return "ArcRotateCamera"
+ ... (89 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29699-L29779` → after: `L4000-L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4000-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4000-L4011) · [Before (L29699-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29699-L29779)

```diff
-               Pw._activate(this._renderId, !1) && (Pw.qUw ? Pw._internalAbstractMeshDataInfo._actAsRegularMesh && (pw = Pw) : pw._internalAbstractMeshDataInfo._onlyForInstances = !1, pw._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Pw, pw)), Pw._postActivate()
-             }
-           }
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let ww = 0; ww < this.aY.length; ww++) {
-             const Pw = this.aY[ww];
-             if (!Pw.isStarted() || !Pw.emitter) continue;
-             const Uw = Pw.emitter;
-             Uw.position && !Uw.isEnabled() || (this._activeParticleSystems.push(Pw), Pw.animate(), this._renderingManager.dispatchParticles(Pw))
-           }
-           this.onAfterParticlesRenderingObservable.notifyObservers(this)
-         }
-       }
-       _prepareSkeleton(ww) {
- ... (65 more removed lines; see GitHub link above)
+             },
+             metadata: IO
+           }, nO, OD), (0, SO.j)(null, null, aO, {
+             kind: "field",
+             name: "overrideCloneAlphaBetaRadius",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "overrideCloneAlphaBetaRadius" in OO,
+               get: OO => OO.overrideCloneAlphaBetaRadius,
+               set: (OO, DO) => {
+                 OO.overrideCloneAlphaBetaRadius = DO
```

#### 273. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29781-L29837` → after: `L4013-L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4013-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4013-L4024) · [Before (L29781-L29837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29781-L29837)

```diff
-             }
-             Pw && ww && (Pw.renderList.data = ww, Pw.renderList.length = ww.length), Fw.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
-           }
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const Pw = this.getBoundingBoxRenderer?.();
-             Pw && !ww && (ww = Pw.renderList.length > 0 ? Pw.renderList.data.slice() : [], ww.length = Pw.renderList.length);
-             for (let ww = 0, Uw = this._cameraDrawRenderTargetStage; ww < Uw.length; ww++) {
-               uw = Uw[ww].action(this.activeCamera) || uw
-             }
-             Pw && ww && (Pw.renderList.data = ww, Pw.renderList.length = ww.length)
-           }
-           this._intermediateRendering = !1
-         }
-         uw && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ww._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let Fw = 0, pw = this._beforeCameraDrawStage; Fw < pw.length; Fw++) {
-           pw[Fw].action(this.activeCamera)
- ... (41 more removed lines; see GitHub link above)
+             },
+             metadata: IO
+           }, DD, MD), (0, SO.j)(null, null, LO, {
+             kind: "field",
+             name: "NL",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "NL" in OO,
+               get: OO => OO.NL,
+               set: (OO, DO) => {
+                 OO.NL = DO
```

#### 274. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29839-L29911` → after: `L4026-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4026-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4026-L4037) · [Before (L29839-L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29839-L29911)

```diff
-             }
-         }
-       }
-       _advancePhysicsEngineStep(ww) {}
-       _animate(ww) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let ww = Math.max(jU.MinDeltaTime, Math.min(this._engine.getDeltaTime(), jU.MaxDeltaTime)) + this._timeAccumulator;
-           const Pw = this._engine.getTimeStep(),
-             Uw = 1e3 / Pw / 1e3;
-           let Fw = 0;
-           const Dw = this._engine.getLockstepMaxSteps();
-           let uw = Math.floor(ww / Pw);
-           for (uw = Math.min(uw, Dw); ww > 0 && Fw < uw;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Pw * Uw, this._animate(Pw), this.onAfterAnimationsObservable.notifyObservers(this), this.oDw && this._advancePhysicsEngineStep(Pw), this.onAfterStep … [truncated]
-           this._timeAccumulator = ww < 0 ? 0 : ww
-         } else {
- ... (57 more removed lines; see GitHub link above)
+             },
+             metadata: IO
+           }, TD, SD), (0, SO.j)(null, null, gO, {
+             kind: "field",
+             name: "_targetHost",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "_targetHost" in OO,
+               get: OO => OO._targetHost,
+               set: (OO, DO) => {
+                 OO._targetHost = DO
```

#### 275. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29913-L29928` → after: `L4039-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4039-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4039-L4258) · [Before (L29913-L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29913-L29928)

```diff
-             if (this.particlesEnabled) {
-               const ww = this._activeParticleSystems.length;
-               for (let Pw = 0; Pw < ww; Pw++) this._activeParticleSystems.data[Pw].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let Fw = 0; Fw < Uw; Fw++) {
-               const Uw = Pw.data[Fw];
-               Uw._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Uw.isBlocked || (this._totalVertices.addCount(Uw.getTotalVertices(), !1), Uw.isReady() && Uw.isEnabled() && !Uw.xt.hasAZeroComponent && (Uw.computeWorldMatrix(ww), Uw.actionManager && Uw.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let ww = 0; ww < this.aY.length; ww++) {
-                 const Pw = this.aY[ww];
-                 if (!Pw.isStarted() || !Pw.emitter) continue;
-                 const Uw = Pw.emitter;
-                 Uw.position && !Uw.isEnabled() || (this._activeParticleSystems.push(Pw), Pw.animate())
+             },
+             metadata: IO
+           }, HD, ID), (0, SO.j)(null, null, UO, {
+             kind: "field",
+             name: "lowerAlphaLimit",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "lowerAlphaLimit" in OO,
+               get: OO => OO.lowerAlphaLimit,
+               set: (OO, DO) => {
+                 OO.lowerAlphaLimit = DO
+               }
+             },
+             metadata: IO
+           }, uD, kD), (0, SO.j)(null, null, sO, {
+ ... (204 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29931-L29980` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4324-L4325) · [Before (L29931-L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29931-L29980)

```diff
-         }
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, ww._shouldRender()) {
-           if (this._renderId++, this.activeCamera = Pw, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ww.render(Uw, Fw)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.xI) return;
- ... (34 more removed lines; see GitHub link above)
+           get rotationY() {
+             return this._rotationY
```

#### 277. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29982-L29984` → after: `L4327-L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4327-L4328) · [Before (L29982-L29984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29982-L29984)

```diff
-           this._engine.currentRenderPassId = ww?.renderPassId ?? 0, this.activeCamera = ww, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let Pw = 0, Uw = this._beforeClearStage; Pw < Uw.length; Pw++) {
-             Uw[Pw].action()
+           get noMipmap() {
+             return this._noMipmap
```

#### 278. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29986-L29988` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4330-L4331) · [Before (L29986-L29988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29986-L29988)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let Pw = 0, Uw = this._gatherRenderTargetsStage; Pw < Uw.length; Pw++) {
-             Uw[Pw].action(this._renderTargets)
+           get forcedExtension() {
+             return this._forcedExtension
```

#### 279. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29990-L29994` → after: `L4333-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4333-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4333-L4420) · [Before (L29990-L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29990-L29994)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Pw = 0; Pw < this.activeCameras.length; Pw++) this._processSubCameras(this.activeCameras[Pw], Pw > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           constructor(OO, DO) {
+             let MO, SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               HO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               aO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               LO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               wO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
+               CO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               ZO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+               KO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+               UO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
+               sO = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
+               AO = arguments.length > 13 ? arguments[13] : void 0,
+               JO = arguments.length > 14 ? arguments[14] : void 0;
+             super(DO), this._delayedOnLoad = (0, TO.m)(this, RO), this.onLoadObservable = new QO.b, this.url = (0, TO.m)(this, jO, void 0), this.boundingBoxPosition = ((0, TO.m)(this, eO), (0, TO.m)(this, yO, IO.p.Zero())), this._boundingBoxSize = (0, TO.m)(this, iO), this._rotat … [truncated]
+               let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+ ... (72 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L29996-L30004` → after: `L4422-L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4422-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4422-L4479) · [Before (L29996-L30004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L29996-L30004)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let Uw = 0, Fw = this._afterRenderStage; Uw < Fw.length; Uw++) {
-           Fw[Uw].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let ww = 0; ww < this._toBeDisposed.length; ww++) {
-             const Pw = this._toBeDisposed[ww];
-             Pw && Pw.dispose()
+           getClassName() {
+             return "CubeTexture"
+           }
+           updateURL(OO) {
+             let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+               uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               kO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
+             this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, DO && (this._forcedExtension = DO);
+             const aO = OO.lastIndexOf("."),
+               QO = DO || (aO > -1 ? OO.substring(aO).toLowerCase() : ""),
+               LO = 0 === QO.indexOf(".dds"),
+ ... (42 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30006-L30048` → after: `L4481-L4488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4481-L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4481-L4488) · [Before (L30006-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30006-L30048)

```diff
-           this._toBeDisposed.length = 0
-         }
-         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
-       }
-       freezeMaterials() {
-         for (let ww = 0; ww < this.materials.length; ww++) this.materials[ww].freeze()
-       }
-       unfreezeMaterials() {
-         for (let ww = 0; ww < this.materials.length; ww++) this.materials[ww].unfreeze()
-       }
-       dispose() {
-         if (this.xI) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const ww of this._activeAnimatables) ww.onAnimationEndObservable.clear(), ww.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
- ... (27 more removed lines; see GitHub link above)
+           clone() {
+             let DO = 0;
+             const MO = this.irradianceTexture,
+               TO = LO.d.Clone((() => {
+                 const MO = new OO(this.url, this.iG() || this._getEngine(), this._extensions, this._noMipmap, this._files);
+                 return DO = MO.uniqueId, MO
+               }), this);
+             return TO.uniqueId = DO, MO && !this.irradianceTexture && (this.irradianceTexture = MO), TO
```

#### 282. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30051-L30090` → after: `L4641-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4641-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4641-L4685) · [Before (L30051-L30090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30051-L30090)

```diff
-         Fw = this._engine._virtualScenes.indexOf(this), Fw > -1 && this._engine._virtualScenes.splice(Fw, 1), this._engine.wipeCaches(!0), this.u6.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
-       }
-       _disposeList(ww, Pw) {
-         const Uw = ww.slice(0);
-         Pw = Pw ?? (ww => ww.dispose());
-         for (const Fw of Uw) Pw(Fw);
-         ww.length = 0
-       }
-       get xI() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let ww = 0; ww < this.meshes.length; ww++) {
-           const Pw = this.meshes[ww].geometry;
-           Pw && Pw.clearCachedData()
-         }
- ... (24 more removed lines; see GitHub link above)
+       return TO
+     }
+     CO || (CO = !0, wO.CreateFromImages = ZO, wO.CreateFromPrefilteredData = KO, wO.Parse = UO, kO.g._CubeTextureParser = UO, (0, aO.d)("BABYLON.CubeTexture", wO))
+   },
+   45717: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => aO
+     });
+     var TO = MO(43048),
+       SO = MO(45678),
+       HO = MO(43122),
+       IO = MO(43037),
+       uO = MO(43022);
+     let kO = !1;
+     class aO extends SO.g {
+       constructor(OO, DO, MO) {
+ ... (29 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30093-L30111` → after: `L4690-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4690-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4690-L4691) · [Before (L30093-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30093-L30111)

```diff
-       createPickingRay(ww, Pw, Uw, Fw) {
-         throw (0, aw.k)("Ray")
-       }
-       createPickingRayToRef(ww, Pw, Uw, Fw, Dw) {
-         throw (0, aw.k)("Ray")
-       }
-       createPickingRayInCameraSpace(ww, Pw, Uw) {
-         throw (0, aw.k)("Ray")
-       }
-       createPickingRayInCameraSpaceToRef(ww, Pw, Uw, Fw) {
-         throw (0, aw.k)("Ray")
-       }
-       LQ(ww, Pw, Uw, Fw, Dw, uw) {
-         const jw = (0, aw.k)("Ray", !0);
-         return jw && PU.b.Warn(jw), new Qw.e
-       }
- ... (3 more removed lines; see GitHub link above)
+       getClassName() {
+         return "DynamicTexture"
```

#### 284. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30113-L30114` → after: `L4693-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4693-L4694) · [Before (L30113-L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30113-L30114)

```diff
-       pickWithRay(ww, Pw, Uw, Fw) {
-         throw (0, aw.k)("Ray")
+       get canRescale() {
+         return !0
```

#### 285. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30116-L30117` → after: `L4696-L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4696-L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4696-L4697) · [Before (L30116-L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30116-L30117)

```diff
-       multiPick(ww, Pw, Uw, Fw, Dw) {
-         throw (0, aw.k)("Ray")
+       _recreate(OO) {
+         this._canvas.width = OO.width, this._canvas.height = OO.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(OO.width, OO.height, this._generateMipMaps, this.samplingMode)
```

#### 286. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30119-L30120` → after: `L4699-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4699-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4699-L4701) · [Before (L30119-L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30119-L30120)

```diff
-       multiPickWithRay(ww, Pw, Uw) {
-         throw (0, aw.k)("Ray")
+       scale(OO) {
+         const DO = this.getSize();
+         DO.width *= OO, DO.height *= OO, this._recreate(DO)
```

#### 287. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30122-L30123` → after: `L4703-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4703-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4703-L4705) · [Before (L30122-L30123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30122-L30123)

```diff
-       setPointerOverMesh(ww, Pw, Uw) {
-         this._inputManager.setPointerOverMesh(ww, Pw, Uw)
+       scaleTo(OO, DO) {
+         const MO = this.getSize();
+         MO.width = OO, MO.height = DO, this._recreate(MO)
```

#### 288. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30125-L30126` → after: `L4707-L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4707-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4707-L4708) · [Before (L30125-L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30125-L30126)

```diff
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
+       getContext() {
+         return this._context
```

#### 289. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30128-L30135` → after: `L4710-L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4710-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4710-L4712) · [Before (L30128-L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30128-L30135)

```diff
-       _rebuildGeometries() {
-         for (const ww of this.geometries) ww._rebuild();
-         for (const ww of this.meshes) ww._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const ww of this._components) ww.rebuild();
-         for (const ww of this.aY) ww.rebuild();
-         if (this.spriteManagers)
-           for (const ww of this.spriteManagers) ww.rebuild()
+       clear(OO) {
+         const DO = this.getSize();
+         OO && (this._context.fillStyle = OO), this._context.clearRect(0, 0, DO.width, DO.height)
```

#### 290. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30137-L30139` → after: `L4714-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4714-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4714-L4717) · [Before (L30137-L30139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30137-L30139)

```diff
-       _rebuildTextures() {
-         for (const ww of this.textures) ww._rebuild(!0);
-         this.markAllMaterialsAsDirty(1)
+       update(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === OO || OO, DO, this._format || void 0, void 0, MO)
```

#### 291. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30141-L30146` → after: `L4719-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4719-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4719-L4724) · [Before (L30141-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30141-L30146)

```diff
-       _getByTags(ww, Pw, Uw) {
-         if (void 0 === Pw) return ww;
-         const Fw = [];
-         for (const Dw in ww) {
-           const uw = ww[Dw];
-           Lw.d && Lw.d.MatchesQuery(uw, Pw) && (!Uw || Uw(uw)) && Fw.push(uw)
+       drawText(OO, DO, MO, TO, SO, HO, IO) {
+         let uO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const kO = this.getSize();
+         if (HO && (this._context.fillStyle = HO, this._context.fillRect(0, 0, kO.width, kO.height)), this._context.font = TO, null === DO || void 0 === DO) {
+           const MO = this._context.measureText(OO);
+           DO = (kO.width - MO.width) / 2
```

#### 292. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30148-L30219` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4726-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4726-L4728) · [Before (L30148-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30148-L30219)

```diff
-         return Fw
-       }
-       getMeshesByTags(ww, Pw) {
-         return this._getByTags(this.meshes, ww, Pw)
-       }
-       getCamerasByTags(ww, Pw) {
-         return this._getByTags(this.cameras, ww, Pw)
-       }
-       getLightsByTags(ww, Pw) {
-         return this._getByTags(this.lights, ww, Pw)
-       }
-       getMaterialByTags(ww, Pw) {
-         return this._getByTags(this.materials, ww, Pw).concat(this._getByTags(this.multiMaterials, ww, Pw))
-       }
-       getTransformNodesByTags(ww, Pw) {
-         return this._getByTags(this.transformNodes, ww, Pw)
- ... (56 more removed lines; see GitHub link above)
+         if (null === MO || void 0 === MO) {
+           const OO = parseInt(TO.replace(/\D/g, ""));
+           MO = kO.height / 2 + OO / 3.65
```

#### 293. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30221-L30242` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4730) · [Before (L30221-L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30221-L30242)

```diff
-         return await Dw
-       }
-       _requestFile(ww, Pw, Uw, Fw, Dw, uw, jw) {
-         const pw = (0, Iw.v)(ww, Pw, Uw, Fw ? this.offlineProvider : void 0, Dw, uw, jw);
-         return this._activeRequests.push(pw), pw.onCompleteObservable.add((ww => {
-           this._activeRequests.splice(this._activeRequests.indexOf(ww), 1)
-         })), pw
-       }
-       async _requestFileAsync(ww, Pw, Uw, Fw, Dw) {
-         return await new Promise(((uw, jw) => {
-           this._requestFile(ww, (ww => {
-             uw(ww)
-           }), Pw, Uw, Fw, (ww => {
-             jw(ww)
-           }), Dw)
-         }))
- ... (6 more removed lines; see GitHub link above)
+         this._context.fillStyle = SO || "", this._context.fillText(OO, DO, MO), uO && this.update(IO)
```

#### 294. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30244-L30305` → after: `L4732-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4732-L4733) · [Before (L30244-L30305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30244-L30305)

```diff
-       async _readFileAsync(ww, Pw, Uw) {
-         return await new Promise(((Fw, Dw) => {
-           this._readFile(ww, (ww => {
-             Fw(ww)
-           }), Pw, Uw, (ww => {
-             Dw(ww)
-           }))
-         }))
-       }
-       getPerfCollector() {
-         throw (0, aw.k)("performanceViewerSceneExtension")
-       }
-       setActiveCameraByID(ww) {
-         return this.setActiveCameraById(ww)
-       }
-       getMaterialByID(ww) {
- ... (46 more removed lines; see GitHub link above)
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 295. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30307-L30308` → after: `L4735-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4735-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4735-L4740) · [Before (L30307-L30308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30307-L30308)

```diff
-       getTransformNodesByID(ww) {
-         return this.getTransformNodesById(ww)
+       clone() {
+         const OO = this.iG();
+         if (!OO) return this;
+         const DO = this.getSize(),
+           MO = new aO(this.name, DO, OO, this._generateMipMaps);
+         return MO.hasAlpha = this.hasAlpha, MO.level = this.level, MO.wrapU = this.wrapU, MO.wrapV = this.wrapV, MO
```

#### 296. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30310-L30311` → after: `L4742-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4742-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4742-L4746) · [Before (L30310-L30311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30310-L30311)

```diff
-       getNodeByID(ww) {
-         return this.getNodeById(ww)
+       serialize() {
+         const OO = this.iG();
+         OO && !OO.isReady() && TO.e.Warn("The scene must be ready before serializing the dynamic texture");
+         const DO = super.serialize();
+         return aO._IsCanvasElement(this._canvas) && (DO.base64String = this._canvas.toDataURL()), DO.invertY = this._invertY, DO.samplingMode = this.samplingMode, DO
```

#### 297. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30313-L30314` → after: `L4748-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4748-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4748-L4749) · [Before (L30313-L30314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30313-L30314)

```diff
-       getLastEntryByID(ww) {
-         return this.getLastEntryById(ww)
+       static _IsCanvasElement(OO) {
+         return void 0 !== OO.toDataURL
```

#### 298. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30316-L30317` → after: `L4751-L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4751-L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4751-L4752) · [Before (L30316-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30316-L30317)

```diff
-       getLastSkeletonByID(ww) {
-         return this.getLastSkeletonById(ww)
+       _rebuild() {
+         this.update()
```

#### 299. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30327` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4756) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30327)

```diff
-   43282: (ww, Pw, Uw) => {
+   45694: (OO, DO, MO) => {
```

#### 300. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30329-L30330` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4758) · [Before (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30329-L30330)

```diff
-       c: () => Fw,
-       f: () => Dw
+       d: () => SO
```

#### 301. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30332-L30336` → after: `L4760-L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4760-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4760-L4772) · [Before (L30332-L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30332-L30336)

```diff
-     class Fw {}
-     Fw.NAME_EFFECTLAYER = "EffectLayer", Fw.NAME_LAYER = "Layer", Fw.NAME_LENSFLARESYSTEM = "LensFlareSystem", Fw.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Fw.NAME_PARTICLESYSTEM = "ParticleSystem", Fw.NAME_GAMEPAD = "Gamepad", Fw.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class Dw extends Array {
-       constructor(ww) {
-         super(...ww)
+     var TO = MO(45678);
+     class SO extends TO.g {
+       get depth() {
+         return this._depth
+       }
+       constructor(OO, DO, MO, SO, HO, IO) {
+         let uO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           kO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           aO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : TO.g.TRILINEAR_SAMPLINGMODE,
+           QO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           LO = arguments.length > 10 ? arguments[10] : void 0,
+           gO = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, IO, !uO, kO), this.format = HO, this._texture = IO.Dp().createRawTexture2DArray(OO, DO, MO, SO, HO, uO, kO, aO, null, QO, LO ?? 0, gO), this._depth = SO, this.is2DArray = !0
```

#### 302. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30338-L30339` → after: `L4774-L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4774-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4774-L4775) · [Before (L30338-L30339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30338-L30339)

```diff
-       static Create() {
-         return Object.create(Dw.prototype)
+       update(OO) {
+         this.updateMipLevel(OO, 0)
```

#### 303. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30341-L30350` → after: `L4777-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4777-L4778) · [Before (L30341-L30350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30341-L30350)

```diff
-       registerStep(ww, Pw, Uw) {
-         let Fw, Dw = 0;
-         for (; Dw < this.length; Dw++) {
-           if (Fw = this[Dw].index, ww < Fw) break
-         }
-         this.splice(Dw, 0, {
-           index: ww,
-           component: Pw,
-           action: Uw.bind(Pw)
-         })
+       updateMipLevel(OO, DO) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, OO, this._texture.format, this._texture.invertY, null, this._texture.type, DO)
```

#### 304. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30352-L30353` → after: `L4780-L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4780-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4780-L4781) · [Before (L30352-L30353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30352-L30353)

```diff
-       clear() {
-         this.length = 0
+       static CreateRGBATexture(OO, DO, MO, TO, HO) {
+         return new SO(OO, DO, MO, TO, 5, HO, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
```

#### 305. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30357` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4785) · [Before (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30357)

```diff
-   43112: (ww, Pw, Uw) => {
+   45680: (OO, DO, MO) => {
```

#### 306. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30359-L30362` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4787) · [Before (L30359-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30359-L30362)

```diff
-       b: () => uw,
-       d: () => jw,
-       g: () => Fw,
-       h: () => Dw
+       e: () => TO.g
```

#### 307. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L30364-L30410` → after: `L4789-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4789-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/340.js#L4789-L4814) · [Before (L30364-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/340.js#L30364-L30410)

```diff
- 
-     function Fw(ww, Pw, Uw, Fw, Dw, uw) {
-       function jw(ww) {
-         if (void 0 !== ww && "function" !== typeof ww) throw new TypeError("Function expected");
-         return ww
-       }
-       for (var pw, ow = Fw.kind, Lw = "getter" === ow ? "get" : "setter" === ow ? "set" : "value", Kw = !Pw && ww ? Fw.static ? ww : ww.prototype : null, tw = Pw || (Kw ? Object.getOwnPropertyDescriptor(Kw, Fw.name) : {}), ew = !1, Qw = Uw.length - 1; Qw >= 0; Qw--) {
-         var hw = {};
-         for (var Ew in Fw) hw[Ew] = "access" === Ew ? {} : Fw[Ew];
-         for (var Ew in Fw.access) hw.access[Ew] = Fw.access[Ew];
-         hw.addInitializer = function(ww) {
-           if (ew) throw new TypeError("Cannot add initializers after decoration has completed");
-           uw.push(jw(ww || null))
-         };
-         var Zw = (0, Uw[Qw])("accessor" === ow ? {
-           get: tw.get,
- ... (31 more removed lines; see GitHub link above)
+     var TO = MO(45678);
+     (0, TO.c)()
+   },
+   45689: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => TO.c
+     });
+     var TO = MO(43605);
+     (0, TO.g)()
+   },
+   45655: (OO, DO, MO) => {
+     (0, MO(43688).e)()
+   },
+   45706: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO.d
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (217 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L4-L453) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L4)

```diff
-   43328: (ww, Pw, Uw) => {
+   43360: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => uO,
+       g: () => PO,
+       i: () => aO,
+       l: () => kO
+     });
+     var TO = MO(43115),
+       SO = MO(43048),
+       HO = MO(43288),
+       IO = MO(43158);
+     class uO {
+       get mF() {
+         return this._isDisposed
+       }
+       constructor(OO, DO, MO) {
+ ... (434 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L8-L14` → after: `L457-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L457-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L457-L482) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L8-L14)

```diff
-     var Fw = Uw(43112),
-       Dw = Uw(43117),
-       uw = Uw(43082),
-       jw = Uw(43331),
-       pw = Uw(43379),
-       ow = Uw(43293),
-       Lw = Uw(43206);
+     class TO {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = TO._Counter++
+       }
+     }
+     TO._Counter = 0
+   },
+   43461: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => PO
+     });
+     var TO = MO(43223),
+       SO = MO(43227),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L17` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L485-L489) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L17)

```diff
-       let Pw, Uw, jw, pw, Kw, tw, ew, Qw, hw, Ew, Zw, gw = [],
+       let DO, MO, PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO, iO, YO = kO.d,
+         WO = [],
+         fO = [],
+         NO = [],
+         lO = [],
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L39-L55` → after: `L511-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L511-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L511-L758) · [Before (L39-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L39-L55)

```diff
-       return ww = class {
-         constructor() {
-           this.keysUp = (0, Fw.h)(this, gw, [38]), this.keysUpward = ((0, Fw.h)(this, Ww), (0, Fw.h)(this, nw, [33])), this.keysDown = ((0, Fw.h)(this, sw), (0, Fw.h)(this, aw, [40])), this.keysDownward = ((0, Fw.h)(this, Aw), (0, Fw.h)(this, lw, [34])), this.keysLeft = ((0, Fw.h … [truncated]
-         }
-         attachControl(ww) {
-           ww = Lw.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.K4(), this._engine = this._scene.jW(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Pw => {
-             const Uw = Pw.event;
-             if (!Uw.metaKey)
-               if (Pw.type === ow.e.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(Uw.keyCode) || -1 !== this.keysDown.indexOf(Uw.keyCode) || -1 !== this.keysLeft.indexOf(Uw.keyCode) || -1 !== this.keysRight.indexOf(Uw.keyCode) || -1 !== this.keysUpward.indexOf(Uw.keyCode) || -1 !== this.keysDownward.indexOf(Uw.key … [truncated]
-                   -1 === this._keys.indexOf(Uw.keyCode) && this._keys.push(Uw.keyCode), ww || Uw.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(Uw.keyCode) || -1 !== this.keysDown.indexOf(Uw.keyCode) || -1 !== this.keysLeft.indexOf(Uw.keyCode) || -1 !== this.keysRight.indexOf(Uw.keyCode) || -1 !== this.keysUpward.indexOf(Uw.keyCode) || -1 !== this.keysDownward.indexOf(U … [truncated]
-               const Pw = this._keys.indexOf(Uw.keyCode);
- ... (1 more removed lines; see GitHub link above)
+       return OO = class extends YO {
+         get position() {
+           return this._position
+         }
+         set position(OO) {
+           this._position = OO
+         }
+         set upVector(OO) {
+           this._upVector = OO
+         }
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let DO, MO;
+           if (this.mode === OO.PERSPECTIVE_CAMERA) this.fovMode === OO.FOVMODE_VERTICAL_FIXED ? (MO = 2 * this.minZ * Math.tan(this.fov / 2), DO = this.Dp().getAspectRatio(this) * MO) : (DO = 2 * this.minZ * Math.tan(this.fov / 2), MO = DO / this.Dp().getAspectRatio(this));
+ ... (232 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L57` → after: `L760-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L760-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L760-L772) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L57)

```diff
-           })))
+           }
+           let TO = this.customRenderTargets.length;
+           for (; --TO >= 0;) this.customRenderTargets[TO].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.iG().Dp().releaseRenderPassId(this.renderPassId), super.dispose(DO, MO)
+         }
+         get isLeftCamera() {
+           return this._isLeftCamera
+         }
+         get isRightCamera() {
+           return this._isRightCamera
+         }
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L59-L60` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L774-L775) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L62-L71` → after: `L777-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L777-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L777-L787) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L62-L71)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const ww = this.camera,
-               Pw = ww.movement.input,
-               Uw = Pw.getEntry("keyboard", "translate"),
-               Fw = Pw.getEntry("keyboard", "rotate"),
-               Dw = Fw?.sensitivity ?? 1,
-               jw = ww._localDirection.dUw(0, 0, 0);
-             for (let uw = 0; uw < this._keys.length; uw++) {
-               const Pw = this._keys[uw]; - 1 !== this.keysLeft.indexOf(Pw) ? jw.x -= 1 : -1 !== this.keysUp.indexOf(Pw) ? jw.z += 1 : -1 !== this.keysRight.indexOf(Pw) ? jw.x += 1 : -1 !== this.keysDown.indexOf(Pw) ? jw.z -= 1 : -1 !== this.keysUpward.indexOf(Pw) ? jw.y += 1 : -1 … [truncated]
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
+         }
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
+         }
+         setCameraRigMode(DO, MO) {
+           if (this.cameraRigMode !== DO) {
+             for (; this._rigCameras.length > 0;) {
+               const OO = this._rigCameras.pop();
+               OO && OO.dispose()
```

#### 8. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L73-L75` → after: `L789-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L789-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L789-L793) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L73-L75)

```diff
-             if (Uw && (0 !== jw.x || 0 !== jw.y || 0 !== jw.z)) {
-               const Pw = ww._computeLocalCameraSpeed() * (Uw.sensitivity ?? 1);
-               jw.normalize().scaleInPlace(Pw), ww.K4().useRightHandedSystem && (jw.z *= -1), ww.getViewMatrix().invertToRef(ww._cameraTransformMatrix), uw.o.TransformNormalToRef(jw, ww._cameraTransformMatrix, ww._transformedDirection), ww.cameraDirection.addInPlace(ww._transforme … [truncated]
+             if (this.cameraRigMode = DO, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = MO.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== OO.RI … [truncated]
+               const OO = this.createRigCamera(this.name + "_L", 0);
+               OO && (OO._isLeftCamera = !0);
+               const DO = this.createRigCamera(this.name + "_R", 1);
+               DO && (DO._isRightCamera = !0), OO && DO && (this._rigCameras.push(OO), this._rigCameras.push(DO))
```

#### 9. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L79-L80` → after: `L798-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L798-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L798-L803) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
+         _setRigMode(OO) {}
+         _getVRProjectionMatrix() {
+           return uO.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Dp().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+         }
+         setCameraRigParameter(OO, DO) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[OO] = DO, "interaxialDistance" === OO && (this._cameraRigParams.stereoHalfAngle = DO / .0637 * (Math.PI / 180))
```

#### 10. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L82-L83` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L805-L806) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         createRigCamera(OO, DO) {
+           return null
```

#### 11. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L85-L86` → after: `L808-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L808-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L808-L810) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         _updateRigCameras() {
+           for (let OO = 0; OO < this._rigCameras.length; OO++) this._rigCameras[OO].minZ = this.minZ, this._rigCameras[OO].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[OO].fov = this.fov, this._rigCameras[OO].upVector.lF(this.upVector);
+           this.cameraRigMode === OO.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 12. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L88-L90` → after: `L812-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L812-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L812-L846) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const ww = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ww
+         _setupInputs() {}
+         serialize() {
+           const OO = EO.d.Serialize(this);
+           return OO.uniqueId = this.uniqueId, OO.type = this.getClassName(), this.parent && this.parent._serializeAsParent(OO), this.inputs && this.inputs.serialize(OO), EO.d.AppendSerializedAnimations(this, OO), OO.nL = this.serializeAnimationRanges(), OO.isEnabled = this.isEnab … [truncated]
+         }
+         clone(DO) {
+           let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const TO = EO.d.Clone(OO.GetConstructorFromName(this.getClassName(), DO, this.iG(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return TO.name = DO, TO.parent = MO, this.onClonedObservable.notifyObservers(TO), TO
+         }
+         fTO(OO) {
+           const DO = uO.p.Zero();
+           return this.getDirectionToRef(OO, DO), DO
+         }
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L93-L96` → after: `L849-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L849-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L849-L852) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L93-L96)

```diff
-         const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], jw = [(0, Dw.D)()], pw = [(0, Dw.D)()], Kw = [(0, Dw.D)()], tw = [(0, Dw.D)()], ew = [(0, Dw.D)()], Qw = [(0, Dw.D)()], hw = [(0, Dw.D)()], Ew = [(0, Dw.D)()], Zw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
-           kind: "field",
-           name: "keysUp",
+         const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(YO[Symbol.metadata] ?? null) : void 0;
+         DO = [(0, SO.I)("position")], MO = [(0, SO.I)("upVector")], PO = [(0, SO.J)()], xO = [(0, SO.J)()], XO = [(0, SO.J)()], pO = [(0, SO.J)()], wO = [(0, SO.J)()], CO = [(0, SO.J)()], ZO = [(0, SO.J)()], KO = [(0, SO.J)()], UO = [(0, SO.J)()], sO = [(0, SO.J)()], AO = [(0, SO … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
```

#### 14. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L100-L104` → after: `L856-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L856-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L856-L897) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L100-L104)

```diff
-             has: ww => "keysUp" in ww,
-             get: ww => ww.keysUp,
-             set: (ww, Pw) => {
-               ww.keysUp = Pw
-             }
+             has: OO => "orthoLeft" in OO,
+             get: OO => OO.orthoLeft
+           },
+           metadata: HO
+         }, null, WO), (0, TO.j)(OO, null, xO, {
+           kind: "getter",
+           name: "orthoRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "orthoRight" in OO,
+             get: OO => OO.orthoRight
+           },
+           metadata: HO
+         }, null, WO), (0, TO.j)(OO, null, XO, {
+           kind: "getter",
+ ... (26 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L107` → after: `L900-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L900-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L900-L910) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L107)

```diff
-         }, gw, Ww), (0, Fw.g)(null, null, Uw, {
+         }, null, WO), (0, TO.j)(OO, null, sO, {
+           kind: "getter",
+           name: "mode",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "mode" in OO,
+             get: OO => OO.mode
+           },
+           metadata: HO
+         }, null, WO), (0, TO.j)(null, null, DO, {
```

#### 16. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L109` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L912) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L109)

```diff
-           name: "keysUpward",
+           name: "_position",
```

#### 17. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L113-L114` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L916-L917) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L113-L114)

```diff
-             has: ww => "keysUpward" in ww,
-             get: ww => ww.keysUpward,
+             has: OO => "_position" in OO,
+             get: OO => OO._position,
```

#### 18. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L116` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L919) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L116)

```diff
-               ww.keysUpward = Pw
+               OO._position = DO
```

#### 19. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L120` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L923) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L120)

```diff
-         }, nw, sw), (0, Fw.g)(null, null, jw, {
+         }, fO, NO), (0, TO.j)(null, null, MO, {
```

#### 20. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L122` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L925) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L122)

```diff
-           name: "keysDown",
+           name: "_upVector",
```

#### 21. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L126-L127` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L929-L930) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L126-L127)

```diff
-             has: ww => "keysDown" in ww,
-             get: ww => ww.keysDown,
+             has: OO => "_upVector" in OO,
+             get: OO => OO._upVector,
```

#### 22. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L129` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L932) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L129)

```diff
-               ww.keysDown = Pw
+               OO._upVector = DO
```

#### 23. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L133` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L936) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L133)

```diff
-         }, aw, Aw), (0, Fw.g)(null, null, pw, {
+         }, lO, dO), (0, TO.j)(null, null, wO, {
```

#### 24. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L135` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L938) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L135)

```diff
-           name: "keysDownward",
+           name: "fov",
```

#### 25. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L139-L140` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L942-L943) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L139-L140)

```diff
-             has: ww => "keysDownward" in ww,
-             get: ww => ww.keysDownward,
+             has: OO => "fov" in OO,
+             get: OO => OO.fov,
```

#### 26. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L142` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L945) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L142)

```diff
-               ww.keysDownward = Pw
+               OO.fov = DO
```

#### 27. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L146` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L949) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L146)

```diff
-         }, lw, dw), (0, Fw.g)(null, null, Kw, {
+         }, qO, hO), (0, TO.j)(null, null, CO, {
```

#### 28. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L148` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L951) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L148)

```diff
-           name: "keysLeft",
+           name: "projectionPlaneTilt",
```

#### 29. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L152-L153` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L955-L956) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L152-L153)

```diff
-             has: ww => "keysLeft" in ww,
-             get: ww => ww.keysLeft,
+             has: OO => "projectionPlaneTilt" in OO,
+             get: OO => OO.projectionPlaneTilt,
```

#### 30. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L155` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L958) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L155)

```diff
-               ww.keysLeft = Pw
+               OO.projectionPlaneTilt = DO
```

#### 31. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L159` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L962) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L159)

```diff
-         }, Hw, qw), (0, Fw.g)(null, null, tw, {
+         }, rO, cO), (0, TO.j)(null, null, ZO, {
```

#### 32. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L161` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L964) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L161)

```diff
-           name: "keysRight",
+           name: "minZ",
```

#### 33. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L165-L166` → after: `L968-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L968-L969) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L165-L166)

```diff
-             has: ww => "keysRight" in ww,
-             get: ww => ww.keysRight,
+             has: OO => "minZ" in OO,
+             get: OO => OO.minZ,
```

#### 34. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L168` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L971) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L168)

```diff
-               ww.keysRight = Pw
+               OO.minZ = DO
```

#### 35. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L172` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L975) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L172)

```diff
-         }, Mw, mw), (0, Fw.g)(null, null, ew, {
+         }, JO, BO), (0, TO.j)(null, null, KO, {
```

#### 36. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L174` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L977) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L174)

```diff
-           name: "rotationSpeed",
+           name: "maxZ",
```

#### 37. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L178-L179` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L981-L982) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L178-L179)

```diff
-             has: ww => "rotationSpeed" in ww,
-             get: ww => ww.rotationSpeed,
+             has: OO => "maxZ" in OO,
+             get: OO => OO.maxZ,
```

#### 38. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L181` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L984) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L181)

```diff
-               ww.rotationSpeed = Pw
+               OO.maxZ = DO
```

#### 39. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L185` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L988) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L185)

```diff
-         }, fw, Bw), (0, Fw.g)(null, null, Qw, {
+         }, mO, FO), (0, TO.j)(null, null, AO, {
```

#### 40. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L187` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L990) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L187)

```diff
-           name: "keysRotateLeft",
+           name: "layerMask",
```

#### 41. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L191-L192` → after: `L994-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L994-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L994-L995) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L191-L192)

```diff
-             has: ww => "keysRotateLeft" in ww,
-             get: ww => ww.keysRotateLeft,
+             has: OO => "layerMask" in OO,
+             get: OO => OO.layerMask,
```

#### 42. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L194` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L997) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L194)

```diff
-               ww.keysRotateLeft = Pw
+               OO.layerMask = DO
```

#### 43. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L198` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1001) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L198)

```diff
-         }, zw, Yw), (0, Fw.g)(null, null, hw, {
+         }, tO, oO), (0, TO.j)(null, null, RO, {
```

#### 44. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L200` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1003) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L200)

```diff
-           name: "keysRotateRight",
+           name: "fovMode",
```

#### 45. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L204-L205` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1007-L1008) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L204-L205)

```diff
-             has: ww => "keysRotateRight" in ww,
-             get: ww => ww.keysRotateRight,
+             has: OO => "fovMode" in OO,
+             get: OO => OO.fovMode,
```

#### 46. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L207` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1010) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L207)

```diff
-               ww.keysRotateRight = Pw
+               OO.fovMode = DO
```

#### 47. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L211` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1014) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L211)

```diff
-         }, Sw, iw), (0, Fw.g)(null, null, Ew, {
+         }, vO, VO), (0, TO.j)(null, null, jO, {
```

#### 48. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L213` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1016) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L213)

```diff
-           name: "keysRotateUp",
+           name: "cameraRigMode",
```

#### 49. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L217-L218` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1020-L1021) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L217-L218)

```diff
-             has: ww => "keysRotateUp" in ww,
-             get: ww => ww.keysRotateUp,
+             has: OO => "cameraRigMode" in OO,
+             get: OO => OO.cameraRigMode,
```

#### 50. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L220` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1023) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L220)

```diff
-               ww.keysRotateUp = Pw
+               OO.cameraRigMode = DO
```

#### 51. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L224` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1027) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L224)

```diff
-         }, kw, xw), (0, Fw.g)(null, null, Zw, {
+         }, bO, GO), (0, TO.j)(null, null, eO, {
```

#### 52. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L226` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1029) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L226)

```diff
-           name: "keysRotateDown",
+           name: "interaxialDistance",
```

#### 53. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L230-L231` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1033-L1034) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L230-L231)

```diff
-             has: ww => "keysRotateDown" in ww,
-             get: ww => ww.keysRotateDown,
+             has: OO => "interaxialDistance" in OO,
+             get: OO => OO.interaxialDistance,
```

#### 54. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L233` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1036) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L233)

```diff
-               ww.keysRotateDown = Pw
+               OO.interaxialDistance = DO
```

#### 55. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L237-L333` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1040) · [Before (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L237-L333)

```diff
-         }, Gw, vw), uw && Object.defineProperty(ww, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: uw
-         })
-       })(), ww
-     })();
-     pw.c.FreeCameraKeyboardMoveInput = Kw;
-     var tw = Uw(42913),
-       ew = Uw(43288);
-     let Qw = (() => {
-       var ww;
-       let Pw, Uw, uw = [],
-         jw = [],
-         pw = [],
- ... (81 more removed lines; see GitHub link above)
+         }, nO, OD), (0, TO.j)(null, null, yO, {
```

#### 56. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L335` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1042) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L335)

```diff
-           name: "buttons",
+           name: "isStereoscopicSideBySide",
```

#### 57. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L339-L340` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1046-L1047) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L339-L340)

```diff
-             has: ww => "buttons" in ww,
-             get: ww => ww.buttons,
+             has: OO => "isStereoscopicSideBySide" in OO,
+             get: OO => OO.isStereoscopicSideBySide,
```

#### 58. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L342` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1049) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L342)

```diff
-               ww.buttons = Pw
+               OO.isStereoscopicSideBySide = DO
```

#### 59. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L346` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1053) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L346)

```diff
-         }, uw, jw), (0, Fw.g)(null, null, Uw, {
+         }, DD, MD), (0, TO.j)(null, null, iO, {
```

#### 60. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L348` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1055) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L348)

```diff
-           name: "angularSensibility",
+           name: "ignoreCameraMaxZ",
```

#### 61. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L352-L353` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1059-L1060) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L352-L353)

```diff
-             has: ww => "angularSensibility" in ww,
-             get: ww => ww.angularSensibility,
+             has: OO => "ignoreCameraMaxZ" in OO,
+             get: OO => OO.ignoreCameraMaxZ,
```

#### 62. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L355` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1062) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L355)

```diff
-               ww.angularSensibility = Pw
+               OO.ignoreCameraMaxZ = DO
```

#### 63. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L365-L397` → after: `L1072-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1072-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1072-L1097) · [Before (L365-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L365-L397)

```diff
-       })(), ww
-     })();
-     pw.c.FreeCameraMouseInput = Qw;
-     var hw = Uw(43297);
-     let Ew = (() => {
-       var ww;
-       let Pw, Uw, uw, jw = [],
-         pw = [],
-         ow = [],
-         Kw = [],
-         Qw = [],
-         Ew = [];
-       return ww = class {
-         constructor() {
-           this.wheelPrecisionX = (0, Fw.h)(this, jw, 3), this.wheelPrecisionY = ((0, Fw.h)(this, pw), (0, Fw.h)(this, ow, 3)), this.wheelPrecisionZ = ((0, Fw.h)(this, Kw), (0, Fw.h)(this, Qw, 3)), this.onChangedObservable = ((0, Fw.h)(this, Ew), new tw.c), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (17 more removed lines; see GitHub link above)
+       })(), OO._CreateDefaultParsedCamera = (OO, DO) => {
+         throw (0, QO.j)("UniversalCamera")
+       }, OO.PERSPECTIVE_CAMERA = 0, OO.ORTHOGRAPHIC_CAMERA = 1, OO.FOVMODE_VERTICAL_FIXED = 0, OO.FOVMODE_HORIZONTAL_FIXED = 1, OO.RIG_MODE_NONE = 0, OO.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, OO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, OO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
+     })()
+   },
+   43493: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO,
+       e: () => uO
+     });
+     var TO = MO(43048),
+       SO = MO(43247),
+       HO = MO(43461),
+       IO = {};
+     class uO {
+       constructor(OO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L399-L400` → after: `L1099-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1099-L1103) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L399-L400)

```diff
-         getClassName() {
-           return "BaseCameraMouseWheelInput"
+       }
+       removeByType(OO) {
+         for (const DO in this.attached) {
+           const MO = this.attached[DO];
+           MO.getClassName() === OO && (MO.detachControl(), MO.camera = null, delete this.attached[DO], this.rebuildInputCheck())
```

#### 65. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L402-L403` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1105-L1109) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L402-L403)

```diff
-         getSimpleName() {
-           return "mousewheel"
+       }
+       _addCheckInputs(OO) {
+         const DO = this.checkInputs;
+         return () => {
+           DO(), OO()
```

#### 66. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L405-L416` → after: `L1111-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1111-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1111-L1155) · [Before (L405-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L405-L416)

```diff
-       }, (() => {
-         const Lw = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], uw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
-           kind: "field",
-           name: "wheelPrecisionX",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "wheelPrecisionX" in ww,
-             get: ww => ww.wheelPrecisionX,
-             set: (ww, Pw) => {
-               ww.wheelPrecisionX = Pw
+       }
+       attachInput(OO) {
+         this.attachedToElement && OO.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           OO = !HO.b.ForceAttachControlToAlwaysPreventDefault && OO, this.attachedToElement = !0, this.noPreventDefault = OO;
+           for (const DO in this.attached) this.attached[DO].attachControl(OO)
+         }
+       }
+       detachElement() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const DO in this.attached) this.attached[DO].detachControl(), OO && (this.attached[DO].camera = null);
+         this.attachedToElement = !1
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L418-L429` → after: `L1157-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1157-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1157-L1163) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L418-L429)

```diff
-           },
-           metadata: Lw
-         }, jw, pw), (0, Fw.g)(null, null, Uw, {
-           kind: "field",
-           name: "wheelPrecisionY",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "wheelPrecisionY" in ww,
-             get: ww => ww.wheelPrecisionY,
-             set: (ww, Pw) => {
-               ww.wheelPrecisionY = Pw
+           }
+         } else
+           for (const MO in this.attached) {
+             const DO = IO[this.attached[MO].getClassName()];
+             if (DO) {
+               const TO = SO.d.Parse((() => new DO), OO, null);
+               this.remove(this.attached[MO]), this.add(TO)
```

#### 68. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L431-L442` → after: `L1165-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1165-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1165-L1321) · [Before (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L431-L442)

```diff
-           },
-           metadata: Lw
-         }, ow, Kw), (0, Fw.g)(null, null, uw, {
-           kind: "field",
-           name: "wheelPrecisionZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "wheelPrecisionZ" in ww,
-             get: ww => ww.wheelPrecisionZ,
-             set: (ww, Pw) => {
-               ww.wheelPrecisionZ = Pw
+           }
+       }
+     }
+   },
+   43486: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+     });
+     var TO = MO(43183);
+     class SO {
+       constructor(OO, DO, MO) {
+         this._cameraPosition = DO, this._behavior = MO, this.activeInput = !1, this.speed = 1, this.NTO = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const OO = this._scene.Dp().getDeltaTime(),
+           DO = this._getEffectiveDeltaMs(OO);
+ ... (141 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L445-L457` → after: `L1357-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1357-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1357-L1382) · [Before (L445-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L445-L457)

```diff
-           metadata: Lw
-         }, Qw, Ew), Lw && Object.defineProperty(ww, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Lw
-         })
-       })(), ww
-     })();
-     var Zw;
-     ! function(ww) {
-       ww[ww.MoveRelative = 0] = "MoveRelative", ww[ww.RotateRelative = 1] = "RotateRelative", ww[ww.MoveScene = 2] = "MoveScene"
-     }(Zw || (Zw = {}));
+           rotate: (OO, DO) => {
+             this.rotationAccumulatedPixels.x += OO, this.rotationAccumulatedPixels.y += DO
+           }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+ ... (10 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L460` → after: `L1385-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1385-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1385-L1392) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L460)

```diff
-       let Pw, Uw, jw, pw, ow, Lw, Kw, tw, ew, Qw = Ew,
+       let DO, MO, aO, QO, EO = HO.b,
+         PO = [],
+         xO = [],
+         XO = [],
+         pO = [],
+         wO = [],
+         CO = [],
+         ZO = [],
```

#### 71. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L463-L464` → after: `L1395-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1395-L1396) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L463-L464)

```diff
-         constructor() {
-           super(...arguments), this.camera = (0, Fw.h)(this, hw), this._moveRelative = uw.o.Zero(), this._rotateRelative = uw.o.Zero(), this._moveScene = uw.o.Zero(), this._wheelXAction = Zw.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Zw.MoveRelative, thi … [truncated]
+         get inertia() {
+           return this._targetInertia
```

#### 72. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L466-L467` → after: `L1398-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1398-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1398-L1399) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L466-L467)

```diff
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
+         set inertia(OO) {
+           this._targetInertia = OO, this.movement && (this.movement.panInertia = OO, this.movement.rotationInertia = OO)
```

#### 73. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L469-L470` → after: `L1401-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1401-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1401-L1402) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L469-L470)

```diff
-         set wheelXMoveRelative(ww) {
-           null === ww && this._wheelXAction !== Zw.MoveRelative || (this._wheelXAction = Zw.MoveRelative, this._wheelXActionCoordinate = ww)
+         constructor(OO, DO, MO) {
+           super(OO, DO, MO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new IO.p(0, 0, 0), this.cameraRotation = new IO.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, TO.m)(this, PO, !1), this.rotation = (( … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L472-L473` → after: `L1404-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1404-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1404-L1408) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L472-L473)

```diff
-         get wheelXMoveRelative() {
-           return this._wheelXAction !== Zw.MoveRelative ? null : this._wheelXActionCoordinate
+         getFrontPosition(OO) {
+           this.getWorldMatrix();
+           const DO = IO.i.rK[0],
+             MO = IO.i.rK[1];
+           return MO.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(MO, DO), DO.scaleInPlace(OO), this.globalPosition.add(DO)
```

#### 75. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L475-L476` → after: `L1410-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1410-L1416) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L475-L476)

```diff
-         set wheelYMoveRelative(ww) {
-           null === ww && this._wheelYAction !== Zw.MoveRelative || (this._wheelYAction = Zw.MoveRelative, this._wheelYActionCoordinate = ww)
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const OO = this.lockedTarget;
+             OO.computeWorldMatrix().getTranslationToRef(OO.absolutePosition)
+           }
+           return this.lockedTarget.absolutePosition || this.lockedTarget
```

#### 76. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L478-L479` → after: `L1418-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1418-L1419) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L478-L479)

```diff
-         get wheelYMoveRelative() {
-           return this._wheelYAction !== Zw.MoveRelative ? null : this._wheelYActionCoordinate
+         storeState() {
+           return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
```

#### 77. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L481-L482` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1421-L1422) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L481-L482)

```diff
-         set wheelZMoveRelative(ww) {
-           null === ww && this._wheelZAction !== Zw.MoveRelative || (this._wheelZAction = Zw.MoveRelative, this._wheelZActionCoordinate = ww)
+         _restoreStateValues() {
+           return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cam … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L484-L485` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1424-L1425) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L484-L485)

```diff
-         get wheelZMoveRelative() {
-           return this._wheelZAction !== Zw.MoveRelative ? null : this._wheelZActionCoordinate
+         _initCache() {
+           super._initCache(), this._cache.lockedTarget = new IO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new IO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new IO.g(Number.MAX_VALUE, Number.MAX_V … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L487-L488` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1427-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1427-L1430) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L487-L488)

```diff
-         set wheelXRotateRelative(ww) {
-           null === ww && this._wheelXAction !== Zw.RotateRelative || (this._wheelXAction = Zw.RotateRelative, this._wheelXActionCoordinate = ww)
+         _updateCache(OO) {
+           OO || super._updateCache();
+           const DO = this._getLockedTargetPosition();
+           DO ? this._cache.lockedTarget ? this._cache.lockedTarget.lF(DO) : this._cache.lockedTarget = DO.clone() : this._cache.lockedTarget = null, this._cache.rotation.lF(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.lF(this.rotationQuaternion)
```

#### 80. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L490-L491` → after: `L1432-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1432-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1432-L1435) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L490-L491)

```diff
-         get wheelXRotateRelative() {
-           return this._wheelXAction !== Zw.RotateRelative ? null : this._wheelXActionCoordinate
+         _isSynchronizedViewMatrix() {
+           if (!super._isSynchronizedViewMatrix()) return !1;
+           const OO = this._getLockedTargetPosition();
+           return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(OO) : !OO) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
```

#### 81. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L493-L494` → after: `L1437-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1437-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1437-L1439) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L493-L494)

```diff
-         set wheelYRotateRelative(ww) {
-           null === ww && this._wheelYAction !== Zw.RotateRelative || (this._wheelYAction = Zw.RotateRelative, this._wheelYActionCoordinate = ww)
+         _computeLocalCameraSpeed() {
+           const OO = this.Dp();
+           return this.speed * Math.sqrt(OO.getDeltaTime() / (100 * OO.getFps()))
```

#### 82. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L496-L497` → after: `L1441-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1441-L1444) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L496-L497)

```diff
-         get wheelYRotateRelative() {
-           return this._wheelYAction !== Zw.RotateRelative ? null : this._wheelYActionCoordinate
+         setTarget(OO) {
+           this.upVector.normalize(), this._initialFocalDistance = OO.subtract(this.position).length(), this.position.z === OO.z && (this.position.z += uO.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.iG().useRightHandedSystem ? IO.d.LookAtRHT … [truncated]
+           const DO = this.rotationQuaternion || zO;
+           IO.g.FromRotationMatrixToRef(gO, DO), DO.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 83. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L499-L500` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1446-L1447) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L499-L500)

```diff
-         set wheelZRotateRelative(ww) {
-           null === ww && this._wheelZAction !== Zw.RotateRelative || (this._wheelZAction = Zw.RotateRelative, this._wheelZActionCoordinate = ww)
+         get target() {
+           return this.getTarget()
```

#### 84. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L502-L503` → after: `L1449-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1449-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1449-L1450) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L502-L503)

```diff
-         get wheelZRotateRelative() {
-           return this._wheelZAction !== Zw.RotateRelative ? null : this._wheelZActionCoordinate
+         set target(OO) {
+           this.setTarget(OO)
```

#### 85. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L505-L506` → after: `L1452-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1452-L1453) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L505-L506)

```diff
-         set wheelXMoveScene(ww) {
-           null === ww && this._wheelXAction !== Zw.MoveScene || (this._wheelXAction = Zw.MoveScene, this._wheelXActionCoordinate = ww)
+         getTarget() {
+           return this._currentTarget
```

#### 86. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L508-L509` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1455-L1456) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L508-L509)

```diff
-         get wheelXMoveScene() {
-           return this._wheelXAction !== Zw.MoveScene ? null : this._wheelXActionCoordinate
+         _decideIfNeedsToMove() {
+           return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
```

#### 87. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L511-L512` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1458-L1460) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L511-L512)

```diff
-         set wheelYMoveScene(ww) {
-           null === ww && this._wheelYAction !== Zw.MoveScene || (this._wheelYAction = Zw.MoveScene, this._wheelYActionCoordinate = ww)
+         _updatePosition() {
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(IO.i.Matrix[0]), IO.p.TransformNormalToRef(this.cameraDirection, IO.i.Matrix[0], IO.i.rK[0]), this._deferredPositionUpdate.addInPlace(IO.i.rK[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.lF(this._deferredPositionUpdate)
```

#### 88. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L514-L515` → after: `L1462-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1462-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1462-L1480) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== Zw.MoveScene ? null : this._wheelYActionCoordinate
+         _checkInputs() {
+           const OO = this.movement,
+             DO = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
+           OO.panAccumulatedPixels.addInPlace(this.cameraDirection), OO.rotationAccumulatedPixels.x += this.cameraRotation.x, OO.rotationAccumulatedPixels.y += this.cameraRotation.y, OO.computeCurrentFrameDeltas(), this.cameraDirection.lF(OO.panDeltaCurrentFrame), this.cameraRotat … [truncated]
+           const MO = this.speed * this._panningEpsilon;
+           !DO && Math.abs(this.cameraDirection.x) < MO && Math.abs(this.cameraDirection.y) < MO && Math.abs(this.cameraDirection.z) < MO && (this.cameraDirection.Qv(0), OO.resetPanVelocity());
+           const TO = this.invertRotation ? -this.inverseRotationSpeed : 1,
+             SO = this._decideIfNeedsToMove(),
+             HO = !(!this.cameraRotation.x && !this.cameraRotation.y);
+           if (this._deferredUpdated = !1, this._deferredRotationUpdate.lF(this.rotation), this._deferredPositionUpdate.lF(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.lF(this.rotationQuaternion), SO && this._updatePosition(), HO) {
+             if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * TO, this._deferredRotationUpdate.y += this.cameraRotation.y * TO, !this.noRotationConstraint) {
+               const OO = 1.570796;
+               this._deferredRotationUpdate.x > OO && (this._deferredRotationUpdate.x = OO), this._deferredRotationUpdate.x < -OO && (this._deferredRotationUpdate.x = -OO)
+             }
+             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.lF(this._deferredRotationUpdate), this.rotationQuaternion) {
+               this._deferredRotationUpdate.lengthSquared() && (IO.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L517-L518` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1482-L1483) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L517-L518)

```diff
-         set wheelZMoveScene(ww) {
-           null === ww && this._wheelZAction !== Zw.MoveScene || (this._wheelZAction = Zw.MoveScene, this._wheelZActionCoordinate = ww)
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : IO.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 90. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L520-L521` → after: `L1485-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1485-L1486) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== Zw.MoveScene ? null : this._wheelZActionCoordinate
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return IO.p.TransformNormalToRef(IO.p.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 91. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L523-L529` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1488-L1489) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.BX(0), this._rotateRelative.BX(0), this._moveScene.BX(0), this._updateCamera(), this.camera.K4().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const ww = uw.d.Zero();
-           this.camera.getViewMatrix().invertToRef(ww);
-           const Pw = uw.o.Zero();
-           uw.o.TransformNormalToRef(this._moveRelative, ww, Pw), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Pw), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 92. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L531-L532` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1491-L1495) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         _computeViewMatrix(OO, DO, MO) {
+           if (this.iG().useRightHandedSystem ? IO.d.LookAtRHToRef(OO, DO, MO, this._viewMatrix) : IO.d.LookAtLHToRef(OO, DO, MO, this._viewMatrix), this.parent) {
+             const OO = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(OO, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 93. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L534-L546` → after: `L1497-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1497-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1497-L1500) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L534-L546)

```diff
-         _updateCameraProperty(ww, Pw, Uw) {
-           if (0 === ww) return;
-           if (null === Pw || null === Uw) return;
-           let Fw = null;
-           switch (Pw) {
-             case Zw.MoveRelative:
-               Fw = this._moveRelative;
-               break;
-             case Zw.RotateRelative:
-               Fw = this._rotateRelative;
-               break;
-             case Zw.MoveScene:
-               Fw = this._moveScene
+         createRigCamera(DO, MO) {
+           if (this.cameraRigMode !== HO.b.RIG_MODE_NONE) {
+             const MO = new OO(DO, this.position.clone(), this.iG());
+             return MO.isRigCamera = !0, MO.rigParent = this, this.cameraRigMode === HO.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new IO.g), MO._cameraRigParams = {}, MO.rotationQuaternion = new IO.g), MO.mode = this.mode, MO.orthoLeft = this.orthoLef … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L548-L556` → after: `L1502-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1502-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1502-L1519) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L548-L556)

```diff
-           switch (Uw) {
-             case 0:
-               Fw.set(ww, 0, 0);
-               break;
-             case 1:
-               Fw.set(0, ww, 0);
-               break;
-             case 2:
-               Fw.set(0, 0, ww)
+           return null
+         }
+         _updateRigCameras() {
+           const OO = this._rigCameras[0],
+             DO = this._rigCameras[1];
+           switch (this.computeWorldMatrix(), this.cameraRigMode) {
+             case HO.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case HO.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case HO.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const MO = this.cameraRigMode === HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 TO = this.cameraRigMode === HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * MO, OO), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * TO, DO);
+               break
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L561-L647` → after: `L1533-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1533-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1533-L1535) · [Before (L561-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L561-L647)

```diff
-         Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], jw = [(0, Dw.D)()], pw = [(0, Dw.D)()], ow = [(0, Dw.D)()], Lw = [(0, Dw.D)()], Kw = [(0, Dw.D)()], tw = [(0, Dw.D)()], ew = [(0, Dw.D)()], (0, Fw.g)(ww, null, Pw, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: ww => "wheelXMoveRelative" in ww,
-             set: (ww, Pw) => {
-               ww.wheelXMoveRelative = Pw
-             }
-           },
-           metadata: uw
-         }, null, hw), (0, Fw.g)(ww, null, Uw, {
-           kind: "setter",
-           name: "wheelYMoveRelative",
-           static: !1,
- ... (71 more removed lines; see GitHub link above)
+         DO = [(0, SO.J)()], MO = [(0, SO.I)()], aO = [(0, SO.J)()], QO = [(0, SO.v)("lockedTargetId")], (0, TO.j)(null, null, DO, {
+           kind: "field",
+           name: "updateUpVectorFromRotation",
```

#### 96. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L651` → after: `L1539-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1539-L1540) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L651)

```diff
-             has: ww => "wheelYMoveScene" in ww,
+             has: OO => "updateUpVectorFromRotation" in OO,
+             get: OO => OO.updateUpVectorFromRotation,
```

#### 97. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L653` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1542) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L653)

```diff
-               ww.wheelYMoveScene = Pw
+               OO.updateUpVectorFromRotation = DO
```

#### 98. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L657-L659` → after: `L1546-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1546-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1546-L1548) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L657-L659)

```diff
-         }, null, hw), (0, Fw.g)(ww, null, ew, {
-           kind: "setter",
-           name: "wheelZMoveScene",
+         }, PO, xO), (0, TO.j)(null, null, MO, {
+           kind: "field",
+           name: "rotation",
```

#### 99. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L663` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1552-L1553) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L663)

```diff
-             has: ww => "wheelZMoveScene" in ww,
+             has: OO => "rotation" in OO,
+             get: OO => OO.rotation,
```

#### 100. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L665` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1555) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L665)

```diff
-               ww.wheelZMoveScene = Pw
+               OO.rotation = DO
```

#### 101. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L669-L757` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1559) · [Before (L669-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L669-L757)

```diff
-         }, null, hw), uw && Object.defineProperty(ww, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: uw
-         })
-       })(), ww
-     })();
-     pw.c.FreeCameraMouseWheelInput = gw;
-     let Ww = (() => {
-       var ww;
-       let Pw, Uw, jw = [],
-         pw = [],
-         ow = [],
-         Kw = [];
-       return ww = class {
- ... (73 more removed lines; see GitHub link above)
+         }, XO, pO), (0, TO.j)(null, null, aO, {
```

#### 102. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L759` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1561) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L759)

```diff
-           name: "touchAngularSensibility",
+           name: "speed",
```

#### 103. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L763-L764` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1565-L1566) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L763-L764)

```diff
-             has: ww => "touchAngularSensibility" in ww,
-             get: ww => ww.touchAngularSensibility,
+             has: OO => "speed" in OO,
+             get: OO => OO.speed,
```

#### 104. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L766` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1568) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L766)

```diff
-               ww.touchAngularSensibility = Pw
+               OO.speed = DO
```

#### 105. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L770` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1572) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L770)

```diff
-         }, jw, pw), (0, Fw.g)(null, null, Uw, {
+         }, wO, CO), (0, TO.j)(null, null, QO, {
```

#### 106. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L772` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1574) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L772)

```diff
-           name: "touchMoveSensibility",
+           name: "lockedTarget",
```

#### 107. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L776-L777` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1578-L1579) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L776-L777)

```diff
-             has: ww => "touchMoveSensibility" in ww,
-             get: ww => ww.touchMoveSensibility,
+             has: OO => "lockedTarget" in OO,
+             get: OO => OO.lockedTarget,
```

#### 108. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L779` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1581) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L779)

```diff
-               ww.touchMoveSensibility = Pw
+               OO.lockedTarget = DO
```

#### 109. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L789-L795` → after: `L1591-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1591-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1591-L1600) · [Before (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L789-L795)

```diff
-       })(), ww
-     })();
-     pw.c.FreeCameraTouchInput = Ww;
-     var nw, sw, aw, Aw = Uw(42965);
-     class lw extends pw.g {
-       constructor(ww) {
-         super(ww), this._mouseInput = null, this._mouseWheelInput = null
+       })(), OO._RigCamTransformMatrix = new IO.d, OO._TargetTransformMatrix = new IO.d, OO._TargetFocalPoint = new IO.p, OO
+     })()
+   },
+   43547: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO
+     });
+     class TO {
+       constructor(OO, DO, MO) {
+         this.bu = OO, this.bv = DO, this.distance = MO, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
```

#### 110. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L797-L798` → after: `L1602-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1602-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1602-L1612) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new Kw), this
+     }
+   },
+   43351: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => HO
+     });
+     var TO = MO(43183),
+       SO = MO(43360);
+     class HO {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L800-L802` → after: `L1614-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1614-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1614-L1654) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L800-L802)

```diff
-       addMouse() {
-         let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new Qw(ww), this.add(this._mouseInput)), this
+       getNormal() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!this.pickedMesh || DO && !this.pickedMesh.isVerticesDataPresent(SO.l.NormalKind)) return null;
+         let MO, HO = this.pickedMesh.lTO();
+         0 === HO?.length && (HO = null);
+         const IO = TO.i.rK[0],
+           uO = TO.i.rK[1],
+           kO = TO.i.rK[2];
+         if (DO) {
+           const OO = this.pickedMesh.getVerticesData(SO.l.NormalKind);
+           let DO = HO ? TO.p.FromArrayToRef(OO, 3 * HO[3 * this.faceId], IO) : IO.EMO(OO[3 * this.faceId * 3], OO[3 * this.faceId * 3 + 1], OO[3 * this.faceId * 3 + 2]),
+             aO = HO ? TO.p.FromArrayToRef(OO, 3 * HO[3 * this.faceId + 1], uO) : uO.EMO(OO[3 * (3 * this.faceId + 1)], OO[3 * (3 * this.faceId + 1) + 1], OO[3 * (3 * this.faceId + 1) + 2]),
+             QO = HO ? TO.p.FromArrayToRef(OO, 3 * HO[3 * this.faceId + 2], kO) : kO.EMO(OO[3 * (3 * this.faceId + 2)], OO[3 * (3 * this.faceId + 2) + 1], OO[3 * (3 * this.faceId + 2) + 2]);
+           DO = DO.scale(this.bu), aO = aO.scale(this.bv), QO = QO.scale(1 - this.bu - this.bv), MO = new TO.p(DO.x + aO.x + QO.x, DO.y + aO.y + QO.y, DO.z + aO.z + QO.z)
+         } else {
+ ... (25 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L804-L805` → after: `L1656-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1656-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1656-L1666) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       getTextureCoordinates() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO.l.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(OO)) return null;
+         const DO = this.pickedMesh.lTO();
+         if (!DO) return null;
+         const MO = this.pickedMesh.getVerticesData(OO);
+         if (!MO) return null;
+         let HO = TO.m.FromArray(MO, 2 * DO[3 * this.faceId]),
+           IO = TO.m.FromArray(MO, 2 * DO[3 * this.faceId + 1]),
+           uO = TO.m.FromArray(MO, 2 * DO[3 * this.faceId + 2]);
+         return HO = HO.scale(this.bu), IO = IO.scale(this.bv), uO = uO.scale(1 - this.bu - this.bv), new TO.m(HO.x + IO.x + uO.x, HO.y + IO.y + uO.y)
```

#### 113. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L807-L808` → after: `L1668-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1668-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1668-L1685) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new gw, this.add(this._mouseWheelInput)), this
+     }
+   },
+   43667: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     let TO = !1
+   },
+   43556: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43198),
+       SO = MO(43183),
+       HO = MO(43192);
+     class IO {
+ ... (2 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L810-L811` → after: `L1687-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1687-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1687-L1695) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       reConstruct(OO, DO, MO) {
+         const TO = OO.x,
+           HO = OO.y,
+           IO = OO.z,
+           uO = DO.x,
+           kO = DO.y,
+           aO = DO.z,
+           QO = this.vectors;
+         this.minimum.EMO(TO, HO, IO), this.maximum.EMO(uO, kO, aO), QO[0].EMO(TO, HO, IO), QO[1].EMO(uO, kO, aO), QO[2].EMO(uO, HO, IO), QO[3].EMO(TO, kO, IO), QO[4].EMO(TO, HO, aO), QO[5].EMO(uO, kO, IO), QO[6].EMO(TO, kO, aO), QO[7].EMO(uO, HO, aO), DO.addToRef(OO, this.center) … [truncated]
```

#### 115. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L813-L814` → after: `L1697-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1697-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1697-L1706) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new Ww), this
+       scale(OO) {
+         const DO = IO._TmpVector3,
+           MO = this.maximum.subtractToRef(this.minimum, DO[0]),
+           TO = MO.length();
+         MO.normalizeFromLength(TO);
+         const SO = TO * OO,
+           HO = MO.scaleInPlace(.5 * SO),
+           uO = this.center.subtractToRef(HO, DO[1]),
+           kO = this.center.addToRef(HO, DO[2]);
+         return this.reConstruct(uO, kO, this._worldMatrix), this
```

#### 116. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L816-L817` → after: `L1708-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1708-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1708-L1709) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       getWorldMatrix() {
+         return this._worldMatrix
```

#### 117. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L819-L844` → after: `L1711-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1711-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1711-L1725) · [Before (L819-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L819-L844)

```diff
-     }(nw = lw.prototype).addDeviceOrientation ?? (nw.addDeviceOrientation = (0, Aw.g)("FreeCameraInputsManager", "addDeviceOrientation")), (sw = lw.prototype).addVirtualJoystick ?? (sw.addVirtualJoystick = (0, Aw.g)("FreeCameraInputsManager", "addVirtualJoystick")), (aw = lw.prot … [truncated]
-     var dw = Uw(42981),
-       Hw = Uw(43099);
-     let qw = (() => {
-         var ww;
-         let Pw, Uw, pw, ow, Kw = jw.b,
-           tw = [],
-           ew = [],
-           Qw = [],
-           hw = [],
-           Ew = [],
-           Zw = [],
-           gw = [],
-           Ww = [];
-         return ww = class extends Kw {
-           get angularSensibility() {
- ... (10 more removed lines; see GitHub link above)
+       _update(OO) {
+         const DO = this.minimumWorld,
+           MO = this.maximumWorld,
+           TO = this.directions,
+           HO = this.vectorsWorld,
+           IO = this.vectors;
+         if (OO.isIdentity()) {
+           DO.lF(this.minimum), MO.lF(this.maximum);
+           for (let OO = 0; OO < 8; ++OO) HO[OO].lF(IO[OO]);
+           this.extendSizeWorld.lF(this.extendSize), this.centerWorld.lF(this.center)
+         } else {
+           DO.Qv(Number.MAX_VALUE), MO.Qv(-Number.MAX_VALUE);
+           for (let TO = 0; TO < 8; ++TO) {
+             const uO = HO[TO];
+             SO.p.TransformCoordinatesToRef(IO[TO], OO, uO), DO.minimizeInPlace(uO), MO.maximizeInPlace(uO)
```

#### 118. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L846-L860` → after: `L1727-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1727-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1727-L1982) · [Before (L846-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L846-L860)

```diff
-           set keysUp(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysUp = ww)
-           }
-           get keysUpward() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysUpward : []
-           }
-           set keysUpward(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysUpward = ww)
-           }
-           get keysDown() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysDown : []
+           MO.subtractToRef(DO, this.extendSizeWorld).scaleInPlace(.5), MO.addToRef(DO, this.centerWorld).scaleInPlace(.5)
+         }
+         SO.p.FromArrayToRef(OO.m, 0, TO[0]), SO.p.FromArrayToRef(OO.m, 4, TO[1]), SO.p.FromArrayToRef(OO.m, 8, TO[2]), this._worldMatrix = OO
+       }
+       isInFrustum(OO) {
+         return IO.IsInFrustum(this.vectorsWorld, OO)
+       }
+       isCompletelyInFrustum(OO) {
+         return IO.IsCompletelyInFrustum(this.vectorsWorld, OO)
+       }
+       intersectsPoint(OO) {
+         const DO = this.minimumWorld,
+           MO = this.maximumWorld,
+           TO = DO.x,
+           SO = DO.y,
+           IO = DO.z,
+ ... (240 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L862-L864` → after: `L1984-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1984-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L1984-L2003) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L862-L864)

```diff
-           set keysDown(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysDown = ww)
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(OO)
+       })
+     }
+   },
+   43155: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => HO
+     });
+     var TO = MO(43037);
+     let SO = !1;
+ 
+     function HO() {
+       SO || (SO = !0, TO.ThinEngine.prototype.setAlphaMode = function(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L866-L868` → after: `L2005-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2005-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2005-L2202) · [Before (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L866-L868)

```diff
-           get keysDownward() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysDownward : []
+           return
+         }
+         const TO = 0 === OO;
+         this._alphaState.setAlphaBlend(!TO, MO), this._alphaState.setAlphaMode(OO, MO), DO || (this.depthCullingState.depthMask = TO), this._alphaMode[MO] = OO
+       })
+     }
+   },
+   43158: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(43037);
+     let SO = !1;
+ 
+     function HO() {
+       SO || (SO = !0, TO.ThinEngine.prototype.updateDynamicIndexBuffer = function(OO, DO) {
+ ... (182 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L870-L872` → after: `L2204-L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2204-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2204-L2213) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L870-L872)

```diff
-           set keysDownward(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysDownward = ww)
+         } else {
+           const DO = {};
+           if (DO.generateDepthBuffer = this._generateDepthBuffer, DO.generateMipMaps = this.texture?.generateMipMaps ?? !1, DO.generateStencilBuffer = this._generateStencilBuffer, DO.samplingMode = this.texture?.samplingMode, DO.type = this.texture?.type, DO.format = this.texture … [truncated]
+           else {
+             const MO = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             OO = this._engine.createRenderTargetTexture(MO, DO)
```

#### 122. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L874-L876` → after: `L2215-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2215-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2215-L2231) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L874-L876)

```diff
-           get keysLeft() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysLeft : []
+           OO.texture && (OO.texture.isReady = !0)
+         }
+         return OO
+       }
+       _swapRenderTargetWrapper(OO) {
+         if (this._textures && OO._textures)
+           for (let DO = 0; DO < this._textures.length; ++DO) this._textures[DO]._swapAndDie(OO._textures[DO], !1), OO._textures[DO].isReady = !0;
+         this._depthStencilTexture && OO._depthStencilTexture && (this._depthStencilTexture._swapAndDie(OO._depthStencilTexture), OO._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const OO = this._cloneRenderTargetWrapper();
+         if (OO) {
+           if (this._depthStencilTexture) {
+             const DO = this._depthStencilTexture.samplingMode,
+               MO = this._depthStencilTexture.format,
+               TO = 2 === DO || 3 === DO || 11 === DO;
+ ... (1 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L878-L880` → after: `L2233-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2233-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2233-L2458) · [Before (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L878-L880)

```diff
-           set keysLeft(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysLeft = ww)
+           this.samples > 1 && OO.setSamples(this.samples), OO._swapRenderTargetWrapper(this), OO.dispose()
+         }
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let OO = 0; OO < this._textures.length; ++OO) this._textures[OO].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       }
+     }
+     class kO extends uO {
+       setDepthStencilTexture(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(OO, DO), !OO) return;
+ ... (210 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L882-L884` → after: `L2460-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2460-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2460-L2482) · [Before (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L882-L884)

```diff
-           get keysRight() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysRight : []
+           TO += MO + "\n"
+         }
+         for (const SO of this.children) TO += SO.process(OO, DO, MO);
+         return this.additionalDefineKey && (OO[this.additionalDefineKey] = this.additionalDefineValue || "true", MO[this.additionalDefineKey] = OO[this.additionalDefineKey]), TO
+       }
+     }
+     class SO {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L886-L888` → after: `L2484-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2484-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2484-L2488) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L886-L888)

```diff
-           set keysRight(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysRight = ww)
+           const OO = DO.trim();
+           if (!OO) continue;
+           if (OO.startsWith("//")) {
+             this._lines.push(DO);
+             continue
```

#### 126. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L890-L892` → after: `L2490-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2490-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2490-L2498) · [Before (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L890-L892)

```diff
-           get keysRotateLeft() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysRotateLeft : []
+           const MO = OO.indexOf(";");
+           if (-1 === MO) this._lines.push(OO);
+           else if (MO === OO.length - 1) OO.length > 1 && this._lines.push(OO);
+           else {
+             const OO = DO.split(";");
+             for (let DO = 0; DO < OO.length; DO++) {
+               let MO = OO[DO];
+               MO && (MO = MO.trim(), MO && this._lines.push(MO + (DO !== OO.length - 1 ? ";" : "")))
+             }
```

#### 127. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L894-L896` → after: `L2500-L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2500-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2500-L2764) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L894-L896)

```diff
-           set keysRotateLeft(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysRotateLeft = ww)
+         }
+       }
+     }
+     class HO extends TO {
+       process(OO, DO, MO) {
+         for (let TO = 0; TO < this.children.length; TO++) {
+           const SO = this.children[TO];
+           if (SO.isValid(OO)) return SO.process(OO, DO, MO)
+         }
+         return ""
+       }
+     }
+     class IO extends TO {
+       isValid(OO) {
+         return this.testExpression.isTrue(OO)
+       }
+ ... (249 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L898-L900` → after: `L2766-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2766-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2766-L2812) · [Before (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L898-L900)

```diff
-           get keysRotateRight() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysRotateRight : []
+         }
+         const IO = new TO;
+         if (IO.line = SO, DO.children.push(IO), "#" === SO[0] && "d" === SO[1]) {
+           const OO = SO.replace(";", "").split(" ");
+           IO.additionalDefineKey = OO[1], 3 === OO.length && (IO.additionalDefineValue = OO[2])
+         }
+       }
+       return !1
+     }
+ 
+     function yO(OO, DO, MO, HO) {
+       const IO = new TO,
+         uO = new SO;
+       return uO.lineIndex = -1, uO.lines = OO.split("\n"), eO(uO, IO, HO), IO.process(DO, MO, HO)
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L902-L904` → after: `L2814-L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2814-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2814-L2823) · [Before (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L902-L904)

```diff
-           set keysRotateRight(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysRotateRight = ww)
+           if (uO[4]) {
+             const OO = uO[5];
+             if (-1 !== OO.indexOf("..")) {
+               const TO = OO.split(".."),
+                 SO = parseInt(TO[0]);
+               let HO = parseInt(TO[1]),
+                 IO = MO.slice(0);
+               MO = "", isNaN(HO) && (HO = DO.indexParameters[TO[1]]);
+               for (let OO = SO; OO < HO; OO++) DO.supportsUniformBuffers || (IO = IO.replace(pO, ((OO, DO) => DO + "{X}"))), MO += IO.replace(wO, OO.toString()) + "\n"
+             } else DO.supportsUniformBuffers || (MO = MO.replace(pO, ((OO, DO) => DO + "{X}"))), MO = MO.replace(wO, OO)
```

#### 130. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L906-L908` → after: `L2825-L2829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2825-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2825-L2829) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L906-L908)

```diff
-           get keysRotateUp() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysRotateUp : []
+           const TO = [];
+           for (const OO of SO) {
+             const DO = OO.split(uO[0]);
+             for (let OO = 0; OO < DO.length - 1; OO++) TO.push(DO[OO]), TO.push(MO);
+             TO.push(DO[DO.length - 1])
```

#### 131. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L910-L912` → after: `L2831-L27844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L2831-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L2831-L27844) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L910-L912)

```diff
-           set keysRotateUp(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysRotateUp = ww)
+           SO = TO, HO = HO || MO.indexOf("#include<") >= 0 || MO.indexOf("#include <") >= 0
+         }
+       }
+       CO.length = 0;
+       const IO = SO.join("");
+       HO ? YO(IO.toString(), DO, MO) : MO(IO)
+     }
+     const WO = {
+       loadFile: (OO, DO, MO, TO, SO, HO) => {
+         throw (0, gO.j)("FileTools")
+       }
+     }
+   },
+   43128: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
+ ... (24998 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L914-L916` → after: `L27846-L27854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27846-L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27846-L27854) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L914-L916)

```diff
-           get keysRotateDown() {
-             const ww = this.inputs.attached.keyboard;
-             return ww ? ww.keysRotateDown : []
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const OO = this._inputs[sO.Keyboard][0];
+             for (let DO = 0; DO < OO.length; DO++)
+               if (0 !== OO[DO]) {
+                 OO[DO] = 0;
+                 const MO = fO.CreateDeviceEvent(sO.Keyboard, 0, DO, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(sO.Keyboard, 0, MO)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
```

#### 133. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L918-L920` → after: `L27856-L27868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27856-L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27856-L27868) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L918-L920)

```diff
-           set keysRotateDown(ww) {
-             const Pw = this.inputs.attached.keyboard;
-             Pw && (Pw.keysRotateDown = ww)
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, wO.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         for (let TO = 0; TO < this._maxTouchPoints; TO++) this._activeTouchIds[TO] = -1;
+         this._pointerMoveEvent = OO => {
+           const DO = this._getPointerType(OO);
+           let MO = DO === sO.Mouse ? 0 : this._activeTouchIds.indexOf(OO.pointerId);
+           if (DO === sO.Touch && -1 === MO) {
+             if (0 === OO.buttons) return;
+             const SO = this._activeTouchIds.indexOf(-1);
+             if (!(SO >= 0)) return void TO.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             MO = SO, this._activeTouchIds[SO] = OO.pointerId, this._onDeviceConnected(DO, MO)
```

#### 134. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L922-L927` → after: `L27870-L27874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27870-L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27870-L27874) · [Before (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L922-L927)

```diff
-           constructor(ww, Pw, Uw) {
-             var Dw;
-             super(ww, Pw, Uw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Dw = this, this.ellipsoid = (0, Fw.h)(this, tw, new uw.o(.5, 1, .5)), this.ellipsoidOffset = ((0, Fw.h)(this, ew), (0, Fw.h)(this, Qw, new uw.o(0, 0, 0))), this.checkCollisions = (( … [truncated]
-               let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               Dw._newPosition.cV(Pw), Dw._newPosition.subtractToRef(Dw._oldPosition, Dw._diffPosition), Dw._diffPosition.length() > dw.c.CollisionsEpsilon && (Dw.position.addToRef(Dw._diffPosition, Dw._deferredPositionUpdate), Dw._deferOnly ? Dw._deferredUpdated = !0 : Dw.positio … [truncated]
-             }, this.inputs = new lw(this), this.inputs.addKeyboard().addMouse()
+           this._inputs[DO] || (this._inputs[DO] = {}), this._inputs[DO][MO] || this._addPointerDevice(DO, MO, OO.clientX, OO.clientY);
+           const SO = this._inputs[DO][MO];
+           if (SO) {
+             const TO = OO;
+             TO.inputIndex = AO.Move, SO[AO.Horizontal] = OO.clientX, SO[AO.Vertical] = OO.clientY, DO === sO.Touch && 0 === SO[AO.LeftClick] && (SO[AO.LeftClick] = 1), void 0 === OO.pointerId && (OO.pointerId = this._mouseId), this._onInputChanged(DO, MO, TO), this._usingSafari | … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L929-L930` → after: `L27876-L27882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27876-L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27876-L27882) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L929-L930)

```diff
-           attachControl(ww, Pw) {
-             Pw = Lw.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Pw)
+         }, this._pointerDownEvent = OO => {
+           const DO = this._getPointerType(OO);
+           let MO = DO === sO.Mouse ? 0 : OO.pointerId;
+           if (DO === sO.Touch) {
+             let DO = this._activeTouchIds.indexOf(OO.pointerId);
+             if (-1 === DO && (DO = this._activeTouchIds.indexOf(-1)), !(DO >= 0)) return void TO.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             MO = DO, this._activeTouchIds[DO] = OO.pointerId
```

#### 136. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L932-L933` → after: `L27884-L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27884-L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27884-L27898) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L932-L933)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this.cameraDirection = new uw.o(0, 0, 0), this.cameraRotation = new uw.n(0, 0)
+           this._inputs[DO] || (this._inputs[DO] = {}), this._inputs[DO][MO] ? DO === sO.Touch && this._onDeviceConnected(DO, MO) : this._addPointerDevice(DO, MO, OO.clientX, OO.clientY);
+           const SO = this._inputs[DO][MO];
+           if (SO) {
+             const TO = SO[AO.Horizontal],
+               IO = SO[AO.Vertical];
+             if (DO === sO.Mouse) {
+               if (void 0 === OO.pointerId && (OO.pointerId = this._mouseId), !document.pointerLockElement) try {
+                 this._elementToAttachTo.setPointerCapture(this._mouseId)
+               } catch (HO) {}
+             } else if (OO.pointerId && !document.pointerLockElement) try {
+               this._elementToAttachTo.setPointerCapture(OO.pointerId)
+             } catch (HO) {}
+             SO[AO.Horizontal] = OO.clientX, SO[AO.Vertical] = OO.clientY, SO[OO.button + 2] = 1;
+             const uO = OO;
+             uO.inputIndex = OO.button + 2, this._onInputChanged(DO, MO, uO), TO === OO.clientX && IO === OO.clientY || (uO.inputIndex = AO.Move, this._onInputChanged(DO, MO, uO))
```

#### 137. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L935-L936` → after: `L27900-L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27900-L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27900-L27905) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L935-L936)

```diff
-           get collisionMask() {
-             return this._collisionMask
+         }, this._pointerUpEvent = OO => {
+           const DO = this._getPointerType(OO),
+             MO = DO === sO.Mouse ? 0 : this._activeTouchIds.indexOf(OO.pointerId);
+           if (DO === sO.Touch) {
+             if (-1 === MO) return;
+             this._activeTouchIds[MO] = -1
```

#### 138. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L938-L939` → after: `L27907-L27915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27907-L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27907-L27915) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L938-L939)

```diff
-           set collisionMask(ww) {
-             this._collisionMask = isNaN(ww) ? -1 : ww
+           const TO = this._inputs[DO]?.[MO];
+           let SO = OO.button,
+             HO = TO && 0 !== TO[SO + 2];
+           if (!HO && this._isUsingFirefox && this._usingMacOs && TO && (SO = 2 === SO ? 0 : 2, HO = 0 !== TO[SO + 2]), HO) {
+             const HO = TO[AO.Horizontal],
+               IO = TO[AO.Vertical];
+             TO[AO.Horizontal] = OO.clientX, TO[AO.Vertical] = OO.clientY, TO[SO + 2] = 0;
+             const uO = OO;
+             void 0 === OO.pointerId && (OO.pointerId = this._mouseId), HO === OO.clientX && IO === OO.clientY || (uO.inputIndex = AO.Move, this._onInputChanged(DO, MO, uO)), uO.inputIndex = SO + 2, DO === sO.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L941-L947` → after: `L27917-L28518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R27917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L27917-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L27917-L28518) · [Before (L941-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L941-L947)

```diff
-           _collideWithWorld(ww) {
-             let Pw;
-             Pw = this.parent ? uw.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Pw.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const Uw = this.K4().collisionCoordinator;
-             this._collider || (this._collider = Uw.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
-             let Fw = ww;
-             this.applyGravity && (Fw = ww.add(this.K4().gravity)), Uw.getNewPosition(this._oldPosition, Fw, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+         }, this._pointerCancelTouch = OO => {
+           const DO = this._activeTouchIds.indexOf(OO);
+           if (-1 === DO) return;
+           this._elementToAttachTo.hasPointerCapture?.(OO) && this._elementToAttachTo.releasePointerCapture(OO), this._inputs[sO.Touch][DO][AO.LeftClick] = 0;
+           const MO = fO.CreateDeviceEvent(sO.Touch, DO, AO.LeftClick, 0, this, this._elementToAttachTo, OO);
+           this._onInputChanged(sO.Touch, DO, MO), this._activeTouchIds[DO] = -1, this._onDeviceDisconnected(sO.Touch, DO)
+         }, this._pointerCancelEvent = OO => {
+           if ("mouse" === OO.pointerType) {
+             const OO = this._inputs[sO.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let DO = AO.LeftClick; DO <= AO.BrowserForward; DO++)
+               if (1 === OO[DO]) {
+                 OO[DO] = 0;
+                 const MO = fO.CreateDeviceEvent(sO.Mouse, 0, DO, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(sO.Mouse, 0, MO)
+               }
+ ... (586 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L949-L950` → after: `L28520-L28924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28520-L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L28520-L28924) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L949-L950)

```diff
-           _checkInputs() {
-             this._localDirection || (this._localDirection = uw.o.Zero(), this._transformedDirection = uw.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           this.onScenePerformancePriorityChangedObservable.notifyObservers(OO)
+         }
+       }
+       set forceWireframe(OO) {
+         this._forceWireframe !== OO && (this._forceWireframe = OO, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(OO) {
+         this._skipFrustumClipping !== OO && (this._skipFrustumClipping = OO)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(OO) {
+ ... (389 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L952-L953` → after: `L28926-L28928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28926-L28928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L28926-L28928) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L952-L953)

```diff
-           set needMoveForGravity(ww) {
-             this._needMoveForGravity = ww
+           const HO = TO.hasThinInstances || "InstancedMesh" === TO.getClassName() || "InstancedLinesMesh" === TO.getClassName() || MO.getCaps().instancedArrays && TO.instances.length > 0;
+           for (let OO = 0, DO = this._isReadyForMeshStage; OO < DO.length; OO++) {
+             DO[OO].action(TO, HO) || (SO = !1)
```

#### 142. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L955-L956` → after: `L28930-L28941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28930-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L28930-L28941) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L955-L956)

```diff
-           get needMoveForGravity() {
-             return this._needMoveForGravity
+           if (!DO) continue;
+           const IO = TO.material || this.defaultMaterial;
+           if (IO)
+             if (IO._storeEffectOnSubMeshes)
+               for (const OO of TO.IU) {
+                 const DO = OO.WMO();
+                 DO && DO.hasRenderTargetTextures && null != DO.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(DO) && (this._processedMaterials.push(DO), this._materialsRenderTargets.concatWithNoDuplicate(DO.getRenderTargetTextures()))
+               } else IO.hasRenderTargetTextures && null != IO.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(IO) && (this._processedMaterials.push(IO), this._materialsRenderTargets.concatWithNoDuplicate(IO.getRenderTargetTextures()))
+         }
+         if (DO) {
+           for (OO = 0; OO < this._materialsRenderTargets.length; ++OO) {
+             this._materialsRenderTargets.data[OO].isReadyForRendering() || (SO = !1)
```

#### 143. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L958-L959` → after: `L28943-L28944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28943-L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L28943-L28944) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L958-L959)

```diff
-           _decideIfNeedsToMove() {
-             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
+           for (OO = 0; OO < this.customRenderTargets.length; ++OO) {
+             this.customRenderTargets[OO].isReadyForRendering() || (SO = !1)
```

#### 144. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L961-L962` → after: `L28946-L29101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28946-L29101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L28946-L29101) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L961-L962)

```diff
-           _updatePosition() {
-             this.checkCollisions && this.K4().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+         }
+         for (OO = 0; OO < this.geometries.length; OO++) {
+           2 === this.geometries[OO].delayLoadState && (SO = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const HO of this.activeCameras) HO.isReady(!0) || (SO = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (SO = !1));
+         for (const HO of this.kU) HO.isReady() || (SO = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const HO of this.proceduralTextures) HO.isReady() || (SO = !1);
+         if (this.layers)
+           for (const HO of this.layers) HO.isReady() || (SO = !1);
+         if (this.effectLayers)
+           for (const HO of this.effectLayers) HO.isLayerReady() || (SO = !1);
+         for (const HO of this._isReadyChecks) HO.isReady() || (SO = !1);
+         return MO.areAllEffectsReady() || (SO = !1), MO.currentRenderPassId = TO, SO
+ ... (140 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L964-L965` → after: `L29103-L29152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29103-L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29103-L29152) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L964-L965)

```diff
-           dispose() {
-             this.inputs.clear(), super.dispose()
+           OO._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), OO.parent || OO._removeFromSceneRootNodes()
+         }
+         return this.onTransformNodeRemovedObservable.notifyObservers(OO), DO
+       }
+       removeSkeleton(OO) {
+         const DO = this.skeletons.indexOf(OO);
+         return -1 !== DO && (this.skeletons.splice(DO, 1), this.onSkeletonRemovedObservable.notifyObservers(OO), this._executeActiveContainerCleanup(this._activeSkeletons)), DO
+       }
+       removeMorphTargetManager(OO) {
+         const DO = this.morphTargetManagers.indexOf(OO);
+         return -1 !== DO && this.morphTargetManagers.splice(DO, 1), DO
+       }
+       removeLight(OO) {
+         const DO = this.lights.indexOf(OO);
+         if (-1 !== DO) {
+           for (const DO of this.meshes) DO._removeLightSource(OO, !1);
+ ... (34 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L967-L968` → after: `L29154-L29284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29154-L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29154-L29284) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L967-L968)

```diff
-           getClassName() {
-             return "FreeCamera"
+           OO._indexInSceneMaterialArray = -1, this.materials.pop()
+         }
+         return this.onMaterialRemovedObservable.notifyObservers(OO), DO
+       }
+       removeActionManager(OO) {
+         const DO = this.actionManagers.indexOf(OO);
+         return -1 !== DO && this.actionManagers.splice(DO, 1), DO
+       }
+       removeTexture(OO) {
+         const DO = this.textures.indexOf(OO);
+         return -1 !== DO && this.textures.splice(DO, 1), this.onTextureRemovedObservable.notifyObservers(OO), DO
+       }
+       removeFrameGraph(OO) {
+         const DO = this.frameGraphs.indexOf(OO);
+         return -1 !== DO && this.frameGraphs.splice(DO, 1), this.onFrameGraphRemovedObservable.notifyObservers(OO), DO
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L970-L1072` → after: `L29286-L29350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29286-L29350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29286-L29350) · [Before (L970-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L970-L1072)

```diff
-         }, (() => {
-           const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kw[Symbol.metadata] ?? null) : void 0;
-           Pw = [(0, Dw.A)()], Uw = [(0, Dw.A)()], pw = [(0, Dw.D)()], ow = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: ww => "ellipsoid" in ww,
-               get: ww => ww.ellipsoid,
-               set: (ww, Pw) => {
-                 ww.ellipsoid = Pw
-               }
-             },
-             metadata: uw
-           }, tw, ew), (0, Fw.g)(null, null, Uw, {
- ... (87 more removed lines; see GitHub link above)
+         return null
+       }
+       getMaterialByUniqueID(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(OO, DO)
+       }
+       getMaterialByUniqueId(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(DO, (DO => DO.uniqueId === OO))
+       }
+       getMaterialById(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(DO, (DO => DO.id === OO))
+       }
+       getMaterialByName(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (49 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1075-L1076` → after: `L29354-L29357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29354-L29357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29354-L29357) · [Before (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1075-L1076)

```diff
-       get shaderPath() {
-         return this._shaderPath
+       getLightByName(OO) {
+         for (let DO = 0; DO < this.lights.length; DO++)
+           if (this.lights[DO].name === OO) return this.lights[DO];
+         return null
```

#### 149. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1078-L1079` → after: `L29359-L29362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29359-L29362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29359-L29362) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1078-L1079)

```diff
-       set shaderPath(ww) {
-         this._shaderPath = ww
+       getLightById(OO) {
+         for (let DO = 0; DO < this.lights.length; DO++)
+           if (this.lights[DO].id === OO) return this.lights[DO];
+         return null
```

#### 150. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1081-L1082` → after: `L29364-L29367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29364-L29367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29364-L29367) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1081-L1082)

```diff
-       get options() {
-         return this._options
+       getLightByUniqueId(OO) {
+         for (let DO = 0; DO < this.lights.length; DO++)
+           if (this.lights[DO].uniqueId === OO) return this.lights[DO];
+         return null
```

#### 151. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1084-L1085` → after: `L29369-L29372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29369-L29372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29369-L29372) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1084-L1085)

```diff
-       get isMultiview() {
-         return this._multiview
+       getParticleSystemById(OO) {
+         for (let DO = 0; DO < this.kU.length; DO++)
+           if (this.kU[DO].id === OO) return this.kU[DO];
+         return null
```

#### 152. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1087-L1088` → after: `L29374-L29377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29374-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29374-L29377) · [Before (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1087-L1088)

```diff
-       getClassName() {
-         return "ShaderMaterial"
+       getGeometryById(OO) {
+         for (let DO = 0; DO < this.geometries.length; DO++)
+           if (this.geometries[DO].id === OO) return this.geometries[DO];
+         return null
```

#### 153. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1090-L1091` → after: `L29379-L29386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29379-L29386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29379-L29386) · [Before (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1090-L1091)

```diff
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
+       _getGeometryByUniqueId(OO) {
+         if (this._geometriesByUniqueId) {
+           const DO = this._geometriesByUniqueId[OO];
+           if (void 0 !== DO) return this.geometries[DO]
+         } else
+           for (let DO = 0; DO < this.geometries.length; DO++)
+             if (this.geometries[DO].uniqueId === OO) return this.geometries[DO];
+         return null
```

#### 154. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1093-L1094` → after: `L29388-L29391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29388-L29391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29388-L29391) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1093-L1094)

```diff
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+       getFrameGraphByName(OO) {
+         for (let DO = 0; DO < this.frameGraphs.length; DO++)
+           if (this.frameGraphs[DO].name === OO) return this.frameGraphs[DO];
+         return null
```

#### 155. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1096-L1097` → after: `L29393-L29396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29393-L29396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29393-L29396) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1096-L1097)

```diff
-       _checkUniform(ww) {
-         -1 === this._options.uniforms.indexOf(ww) && this._options.uniforms.push(ww)
+       pushGeometry(OO, DO) {
+         return !(!DO && this._getGeometryByUniqueId(OO.uniqueId)) && (this.addGeometry(OO), SO.e.SetImmediate((() => {
+           this.onNewGeometryAddedObservable.notifyObservers(OO)
+         })), !0)
```

#### 156. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1099-L1100` → after: `L29398-L29407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29398-L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29398-L29407) · [Before (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1099-L1100)

```diff
-       setTexture(ww, Pw) {
-         return -1 === this._options.samplers.indexOf(ww) && this._options.samplers.push(ww), this._textures[ww] = Pw, this
+       removeGeometry(OO) {
+         let DO;
+         if (this._geometriesByUniqueId) {
+           if (DO = this._geometriesByUniqueId[OO.uniqueId], void 0 === DO) return !1
+         } else if (DO = this.geometries.indexOf(OO), DO < 0) return !1;
+         if (DO !== this.geometries.length - 1) {
+           const OO = this.geometries[this.geometries.length - 1];
+           OO && (this.geometries[DO] = OO, this._geometriesByUniqueId && (this._geometriesByUniqueId[OO.uniqueId] = DO))
+         }
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[OO.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(OO), !0
```

#### 157. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1102-L1103` → after: `L29409-L29410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29409-L29410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29409-L29410) · [Before (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1102-L1103)

```diff
-       setInternalTexture(ww, Pw) {
-         return -1 === this._options.samplers.indexOf(ww) && this._options.samplers.push(ww), this._internalTextures[ww] = Pw, this
+       getGeometries() {
+         return this.geometries
```

#### 158. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1105-L1106` → after: `L29412-L29415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29412-L29415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29412-L29415) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1105-L1106)

```diff
-       removeTexture(ww) {
-         delete this._textures[ww]
+       getMeshById(OO) {
+         for (let DO = 0; DO < this.meshes.length; DO++)
+           if (this.meshes[DO].id === OO) return this.meshes[DO];
+         return null
```

#### 159. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1108-L1109` → after: `L29417-L29420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29417-L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29417-L29420) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1108-L1109)

```diff
-       setTextureArray(ww, Pw) {
-         return -1 === this._options.samplers.indexOf(ww) && this._options.samplers.push(ww), this._checkUniform(ww), this._textureArrays[ww] = Pw, this
+       getMeshesById(OO) {
+         return this.meshes.filter((function(DO) {
+           return DO.id === OO
+         }))
```

#### 160. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1111-L1112` → after: `L29422-L29425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29422-L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29422-L29425) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1111-L1112)

```diff
-       setExternalTexture(ww, Pw) {
-         return -1 === this._options.externalTextures.indexOf(ww) && this._options.externalTextures.push(ww), this._externalTextures[ww] = Pw, this
+       getTransformNodeById(OO) {
+         for (let DO = 0; DO < this.transformNodes.length; DO++)
+           if (this.transformNodes[DO].id === OO) return this.transformNodes[DO];
+         return null
```

#### 161. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1114-L1115` → after: `L29427-L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29427-L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29427-L29430) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1114-L1115)

```diff
-       setFloat(ww, Pw) {
-         return this._checkUniform(ww), this._floats[ww] = Pw, this
+       getTransformNodeByUniqueId(OO) {
+         for (let DO = 0; DO < this.transformNodes.length; DO++)
+           if (this.transformNodes[DO].uniqueId === OO) return this.transformNodes[DO];
+         return null
```

#### 162. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1117-L1118` → after: `L29432-L29435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29432-L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29432-L29435) · [Before (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1117-L1118)

```diff
-       setInt(ww, Pw) {
-         return this._checkUniform(ww), this._ints[ww] = Pw, this
+       getTransformNodesById(OO) {
+         return this.transformNodes.filter((function(DO) {
+           return DO.id === OO
+         }))
```

#### 163. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1120-L1121` → after: `L29437-L29440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29437-L29440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29437-L29440) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1120-L1121)

```diff
-       setUInt(ww, Pw) {
-         return this._checkUniform(ww), this._uints[ww] = Pw, this
+       getMeshByUniqueId(OO) {
+         for (let DO = 0; DO < this.meshes.length; DO++)
+           if (this.meshes[DO].uniqueId === OO) return this.meshes[DO];
+         return null
```

#### 164. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1123-L1124` → after: `L29442-L29445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29442-L29445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29442-L29445) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1123-L1124)

```diff
-       setFloats(ww, Pw) {
-         return this._checkUniform(ww), this._floatsArrays[ww] = Pw, this
+       getLastMeshById(OO) {
+         for (let DO = this.meshes.length - 1; DO >= 0; DO--)
+           if (this.meshes[DO].id === OO) return this.meshes[DO];
+         return null
```

#### 165. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1126-L1127` → after: `L29447-L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29447-L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29447-L29450) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1126-L1127)

```diff
-       setColor3(ww, Pw) {
-         return this._checkUniform(ww), this._colors3[ww] = Pw, this
+       getLastTransformNodeById(OO) {
+         for (let DO = this.transformNodes.length - 1; DO >= 0; DO--)
+           if (this.transformNodes[DO].id === OO) return this.transformNodes[DO];
+         return null
```

#### 166. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1129-L1130` → after: `L29452-L29467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29452-L29467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29452-L29467) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1129-L1130)

```diff
-       setColor3Array(ww, Pw) {
-         return this._checkUniform(ww), this._colors3Arrays[ww] = Pw.reduce(((ww, Pw) => (ww.push(Pw.r, Pw.g, Pw.b), ww)), []), this
+       getLastEntryById(OO) {
+         let DO;
+         for (DO = this.meshes.length - 1; DO >= 0; DO--)
+           if (this.meshes[DO].id === OO) return this.meshes[DO];
+         for (DO = this.transformNodes.length - 1; DO >= 0; DO--)
+           if (this.transformNodes[DO].id === OO) return this.transformNodes[DO];
+         for (DO = this.cameras.length - 1; DO >= 0; DO--)
+           if (this.cameras[DO].id === OO) return this.cameras[DO];
+         for (DO = this.lights.length - 1; DO >= 0; DO--)
+           if (this.lights[DO].id === OO) return this.lights[DO];
+         for (DO = this.skeletons.length - 1; DO >= 0; DO--) {
+           const MO = this.skeletons[DO];
+           for (let DO = MO.bones.length - 1; DO >= 0; DO--)
+             if (MO.bones[DO].id === OO) return MO.bones[DO]
+         }
+         return null
```

#### 167. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1132-L1133` → after: `L29469-L29479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29469-L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29469-L29479) · [Before (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1132-L1133)

```diff
-       setColor4(ww, Pw) {
-         return this._checkUniform(ww), this._colors4[ww] = Pw, this
+       getNodeById(OO) {
+         const DO = this.getMeshById(OO);
+         if (DO) return DO;
+         const MO = this.getTransformNodeById(OO);
+         if (MO) return MO;
+         const TO = this.getLightById(OO);
+         if (TO) return TO;
+         const SO = this.getCameraById(OO);
+         if (SO) return SO;
+         const HO = this.getBoneById(OO);
+         return HO || null
```

#### 168. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1135-L1136` → after: `L29481-L29491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29481-L29491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29481-L29491) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1135-L1136)

```diff
-       setColor4Array(ww, Pw) {
-         return this._checkUniform(ww), this._colors4Arrays[ww] = Pw.reduce(((ww, Pw) => (ww.push(Pw.r, Pw.g, Pw.b, Pw.a), ww)), []), this
+       getNodeByName(OO) {
+         const DO = this.getMeshByName(OO);
+         if (DO) return DO;
+         const MO = this.getTransformNodeByName(OO);
+         if (MO) return MO;
+         const TO = this.getLightByName(OO);
+         if (TO) return TO;
+         const SO = this.getCameraByName(OO);
+         if (SO) return SO;
+         const HO = this.getBoneByName(OO);
+         return HO || null
```

#### 169. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1138-L1139` → after: `L29493-L29496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29493-L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29493-L29496) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1138-L1139)

```diff
-       setVector2(ww, Pw) {
-         return this._checkUniform(ww), this._vectors2[ww] = Pw, this
+       getMeshByName(OO) {
+         for (let DO = 0; DO < this.meshes.length; DO++)
+           if (this.meshes[DO].name === OO) return this.meshes[DO];
+         return null
```

#### 170. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1141-L1142` → after: `L29498-L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29498-L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29498-L29501) · [Before (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1141-L1142)

```diff
-       setVector3(ww, Pw) {
-         return this._checkUniform(ww), this._vectors3[ww] = Pw, this
+       getTransformNodeByName(OO) {
+         for (let DO = 0; DO < this.transformNodes.length; DO++)
+           if (this.transformNodes[DO].name === OO) return this.transformNodes[DO];
+         return null
```

#### 171. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1144-L1145` → after: `L29503-L29506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29503-L29506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29503-L29506) · [Before (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1144-L1145)

```diff
-       setVector4(ww, Pw) {
-         return this._checkUniform(ww), this._vectors4[ww] = Pw, this
+       getLastSkeletonById(OO) {
+         for (let DO = this.skeletons.length - 1; DO >= 0; DO--)
+           if (this.skeletons[DO].id === OO) return this.skeletons[DO];
+         return null
```

#### 172. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1147-L1148` → after: `L29508-L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29508-L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29508-L29511) · [Before (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1147-L1148)

```diff
-       setQuaternion(ww, Pw) {
-         return this._checkUniform(ww), this._quaternions[ww] = Pw, this
+       getSkeletonByUniqueId(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++)
+           if (this.skeletons[DO].uniqueId === OO) return this.skeletons[DO];
+         return null
```

#### 173. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1150-L1151` → after: `L29513-L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29513-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29513-L29516) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1150-L1151)

```diff
-       setQuaternionArray(ww, Pw) {
-         return this._checkUniform(ww), this._quaternionsArrays[ww] = Pw.reduce(((ww, Pw) => (Pw.toArray(ww, ww.length), ww)), []), this
+       getSkeletonById(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++)
+           if (this.skeletons[DO].id === OO) return this.skeletons[DO];
+         return null
```

#### 174. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1153-L1154` → after: `L29518-L29521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29518-L29521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29518-L29521) · [Before (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1153-L1154)

```diff
-       setMatrix(ww, Pw) {
-         return this._checkUniform(ww), this._matrices[ww] = Pw, this
+       getSkeletonByName(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++)
+           if (this.skeletons[DO].name === OO) return this.skeletons[DO];
+         return null
```

#### 175. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1156-L1160` → after: `L29523-L29534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29523-L29534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29523-L29534) · [Before (L1156-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1156-L1160)

```diff
-       setMatrices(ww, Pw) {
-         this._checkUniform(ww);
-         const Uw = new Float32Array(16 * Pw.length);
-         for (let Fw = 0; Fw < Pw.length; Fw++) {
-           Pw[Fw].copyToArray(Uw, 16 * Fw)
+       getMorphTargetManagerById(OO) {
+         for (let DO = 0; DO < this.morphTargetManagers.length; DO++)
+           if (this.morphTargetManagers[DO].uniqueId === OO) return this.morphTargetManagers[DO];
+         return null
+       }
+       getMorphTargetById(OO) {
+         for (let DO = 0; DO < this.morphTargetManagers.length; ++DO) {
+           const MO = this.morphTargetManagers[DO];
+           for (let DO = 0; DO < MO.numTargets; ++DO) {
+             const TO = MO.getTarget(DO);
+             if (TO.id === OO) return TO
+           }
```

#### 176. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1162` → after: `L29536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29536) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1162)

```diff
-         return this._matrixArrays[ww] = Uw, this
+         return null
```

#### 177. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1164-L1165` → after: `L29538-L29546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29538-L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29538-L29546) · [Before (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1164-L1165)

```diff
-       setMatrix3x3(ww, Pw) {
-         return this._checkUniform(ww), this._matrices3x3[ww] = Pw, this
+       getMorphTargetByName(OO) {
+         for (let DO = 0; DO < this.morphTargetManagers.length; ++DO) {
+           const MO = this.morphTargetManagers[DO];
+           for (let DO = 0; DO < MO.numTargets; ++DO) {
+             const TO = MO.getTarget(DO);
+             if (TO.name === OO) return TO
+           }
+         }
+         return null
```

#### 178. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1167-L1168` → after: `L29548-L29553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29548-L29553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29548-L29553) · [Before (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1167-L1168)

```diff
-       setMatrix2x2(ww, Pw) {
-         return this._checkUniform(ww), this._matrices2x2[ww] = Pw, this
+       getPostProcessByName(OO) {
+         for (let DO = 0; DO < this.postProcesses.length; ++DO) {
+           const MO = this.postProcesses[DO];
+           if (MO.name === OO) return MO
+         }
+         return null
```

#### 179. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1170-L1171` → after: `L29555-L29556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29555-L29556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29555-L29556) · [Before (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1170-L1171)

```diff
-       setArray2(ww, Pw) {
-         return this._checkUniform(ww), this._vectors2Arrays[ww] = Pw, this
+       isActiveMesh(OO) {
+         return -1 !== this._activeMeshes.indexOf(OO)
```

#### 180. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1173-L1174` → after: `L29558-L29559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29558-L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29558-L29559) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1173-L1174)

```diff
-       setArray3(ww, Pw) {
-         return this._checkUniform(ww), this._vectors3Arrays[ww] = Pw, this
+       get uid() {
+         return this._uid || (this._uid = TO.f.RandomId()), this._uid
```

#### 181. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1176-L1177` → after: `L29561-L29568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29561-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29561-L29568) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1176-L1177)

```diff
-       setArray4(ww, Pw) {
-         return this._checkUniform(ww), this._vectors4Arrays[ww] = Pw, this
+       addExternalData(OO, DO) {
+         return this._externalData || (this._externalData = new kO), this._externalData.add(OO, DO)
+       }
+       getExternalData(OO) {
+         return this._externalData ? this._externalData.get(OO) : null
+       }
+       getOrAddExternalDataWithFactory(OO, DO) {
+         return this._externalData || (this._externalData = new kO), this._externalData.getOrAddWithFactory(OO, DO)
```

#### 182. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1179-L1180` → after: `L29570-L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29570-L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29570-L29571) · [Before (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1179-L1180)

```diff
-       setUniformBuffer(ww, Pw) {
-         return -1 === this._options.uniformBuffers.indexOf(ww) && this._options.uniformBuffers.push(ww), this._uniformBuffers[ww] = Pw, this
+       removeExternalData(OO) {
+         return this._externalData.remove(OO)
```

#### 183. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1182-L1183` → after: `L29573-L29580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29573-L29580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29573-L29580) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1182-L1183)

```diff
-       setTextureSampler(ww, Pw) {
-         return -1 === this._options.samplerObjects.indexOf(ww) && this._options.samplerObjects.push(ww), this._textureSamplers[ww] = Pw, this
+       _evaluateSubMesh(OO, DO, MO, TO) {
+         if (TO || OO.isInFrustum(this._frustumPlanes)) {
+           for (let TO = 0, SO = this._evaluateSubMeshStage; TO < SO.length; TO++) {
+             SO[TO].action(DO, OO)
+           }
+           const MO = OO.WMO();
+           null !== MO && void 0 !== MO && (MO.hasRenderTargetTextures && null != MO.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(MO) && (this._processedMaterials.push(MO), this._materialsRenderTargets.concatWithNoDuplicate(MO.getRenderTargetTextures())), thi … [truncated]
+         }
```

#### 184. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1185-L1186` → after: `L29582-L29583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29582-L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29582-L29583) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1185-L1186)

```diff
-       setStorageBuffer(ww, Pw) {
-         return -1 === this._options.storageBuffers.indexOf(ww) && this._options.storageBuffers.push(ww), this._storageBuffers[ww] = Pw, this
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
```

#### 185. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1188-L1191` → after: `L29585-L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29585-L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29585-L29586) · [Before (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1188-L1191)

```diff
-       setDefine(ww, Pw) {
-         const Uw = ww.trimEnd() + " ",
-           Fw = this.options.defines.findIndex((Pw => Pw === ww || Pw.startsWith(Uw)));
-         return Fw >= 0 && this.options.defines.splice(Fw, 1), ("boolean" !== typeof Pw || Pw) && this.options.defines.push(Uw + Pw), this
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
```

#### 186. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1193-L1194` → after: `L29588-L29606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29588-L29606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29588-L29606) · [Before (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1193-L1194)

```diff
-       isReadyForSubMesh(ww, Pw, Uw) {
-         return this.isReady(ww, Uw, Pw)
+       set blockfreeActiveMeshesAndRenderingGroups(OO) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== OO && (OO && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = OO)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let OO = 0; OO < this.activeCameras.length; OO++) {
+             const DO = this.activeCameras[OO];
+             DO && DO._activeMeshes && DO._activeMeshes.dispose()
+           }
+       }
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let OO = 0; OO < this.textures.length; OO++) {
+             const DO = this.textures[OO];
+             DO && DO.renderList && DO.freeRenderingGroups()
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1196-L1200` → after: `L29608-L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29608-L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29608-L29638) · [Before (L1196-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1196-L1200)

```diff
-       isReady(ww, Pw, Uw) {
-         const Fw = Uw && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const ww = Fw ? Uw._drawWrapper : this._drawWrapper;
-           if (ww.effect && ww._wasPreviouslyReady && ww._wasPreviouslyUsingInstances === Pw) return !0
+       _isInRenderingMeshEvaluation() {
+         return this._renderingMeshEvaluationDepth > 0
+       }
+       freezeActiveMeshes() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DO = arguments.length > 1 ? arguments[1] : void 0,
+           MO = arguments.length > 2 ? arguments[2] : void 0,
+           TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (this.frameGraph) {
+           this._renderWithFrameGraph(!0, !1, !0);
+           const IO = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const OO of IO) OO.objectRenderer._freezeActiveMeshes(TO);
+           return this._freezeActiveMeshesCancel = (0, SO.h)((() => {
+             let OO = !0,
+               DO = !0;
+ ... (15 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1202-L1276` → after: `L29640-L29646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29640-L29646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29640-L29646) · [Before (L1202-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1202-L1276)

```diff
-         const uw = this.K4(),
-           jw = uw.jW(),
-           pw = [],
-           ow = [];
-         let Kw = null,
-           ew = this._shaderPath,
-           gw = this._options.uniforms,
-           Ww = this._options.uniformBuffers,
-           nw = this._options.samplers;
-         jw.getCaps().multiview && uw.activeCamera && uw.activeCamera.outputRenderTarget && uw.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, pw.push("#define MULTIVIEW"), -1 !== gw.indexOf("viewProjection") && -1 === gw.indexOf("viewProjectionR") &&  … [truncated]
-         for (let Dw = 0; Dw < this._options.defines.length; Dw++) {
-           const ww = 0 === this._options.defines[Dw].indexOf("#define") ? this._options.defines[Dw] : `#define ${this._options.defines[Dw]}`;
-           pw.push(ww)
-         }
-         for (let Dw = 0; Dw < this._options.attributes.length; Dw++) ow.push(this._options.attributes[Dw]);
-         if (ww && ww.isVerticesDataPresent(Dw.l.ColorKind) && (-1 === ow.indexOf(Dw.l.ColorKind) && ow.push(Dw.l.ColorKind), pw.push("#define VERTEXCOLOR")), Pw && (pw.push("#define INSTANCES"), (0, hw.qb)(ow, this._materialHelperNeedsPreviousMatrices), ww?.hasThinInstances && (p … [truncated]
- ... (59 more removed lines; see GitHub link above)
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = HO, this._skipEvaluateActiveMeshesCompletely = OO, TO)
+               for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._freeze();
+             DO && DO()
+           } else MO && MO("No active camera found")
+         })), this
```

#### 189. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1278-L1279` → after: `L29648-L29658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29648-L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29648-L29658) · [Before (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1278-L1279)

```diff
-       bindForSubMesh(ww, Pw, Uw) {
-         this.bind(ww, Pw, Uw._drawWrapperOverride?.effect, Uw)
+       unfreezeActiveMeshes() {
+         for (let OO = 0; OO < this.meshes.length; OO++) {
+           const DO = this.meshes[OO];
+           DO._internalAbstractMeshDataInfo && (DO._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const OO = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const DO of OO) DO.objectRenderer._unfreezeActiveMeshes()
+         } else
+           for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._unFreeze();
+         return this._activeMeshesFrozen = !1, this
```

#### 190. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1281-L1296` → after: `L29660-L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29660-L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29660-L29699) · [Before (L1281-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1281-L1296)

```diff
-       bind(ww, Pw, Uw, Fw) {
-         const Dw = Fw && this._storeEffectOnSubMeshes,
-           uw = Uw ?? (Dw ? Fw.effect : this.getEffect());
-         if (!uw) return;
-         const jw = this.K4();
-         this._activeEffect = uw, this.bindOnlyWorldMatrix(ww, Uw);
-         const pw = this._options.uniformBuffers;
-         let ow = !1;
-         if (uw && pw && pw.length > 0 && jw.jW().supportsUniformBuffers)
-           for (let Kw = 0; Kw < pw.length; ++Kw) {
-             switch (pw[Kw]) {
-               case "Mesh":
-                 Pw && (Pw.getMeshUniformBuffer().bindToEffect(uw, "Mesh"), Pw.transferToEffect(ww));
-                 break;
-               case "Scene":
-                 (0, hw.x)(uw, jw.getSceneUniformBuffer()), jw.finalizeSceneUbo(), ow = !0
+       _executeActiveContainerCleanup(OO) {
+         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => OO.dispose()))
+       }
+       _evaluateActiveMeshes() {
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
+         if (this._activeMeshesFrozen && this._activeMeshes.length) {
+           if (!this._skipEvaluateActiveMeshesCompletely) {
+             const OO = this._activeMeshes.length;
+             for (let DO = 0; DO < OO; DO++) {
+               this._activeMeshes.data[DO].computeWorldMatrix()
+             }
+           }
+           if (this._activeParticleSystems) {
+             const OO = this._activeParticleSystems.length;
+             for (let DO = 0; DO < OO; DO++) this._activeParticleSystems.data[DO].animate()
+           }
+ ... (24 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1343-L1348` → after: `L29703-L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29703-L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29703-L29709) · [Before (L1343-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1343-L1348)

```diff
-         if (uw && Pw && (Lw || !this.isFrozen)) {
-           (0, hw.t)(Pw, uw), Pw.morphTargetManager && Pw.morphTargetManager.isUsingTextureForTargets && Pw.morphTargetManager._bind(uw);
-           const ww = Pw.bakedVertexAnimationManager;
-           if (ww && ww.isEnabled) {
-             const ww = Dw ? Fw._drawWrapper : this._drawWrapper;
-             Pw.bakedVertexAnimationManager?.bind(uw, !!ww._wasPreviouslyUsingInstances)
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let OO = 0; OO < this.kU.length; OO++) {
+             const DO = this.kU[OO];
+             if (!DO.isStarted() || !DO.emitter) continue;
+             const MO = DO.emitter;
+             MO.position && !MO.isEnabled() || (this._activeParticleSystems.push(DO), DO.animate(), this._renderingManager.dispatchParticles(DO))
```

#### 192. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1353-L1360` → after: `L29714-L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29714-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29714-L29715) · [Before (L1353-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1353-L1360)

```diff
-       getActiveTextures() {
-         const ww = super.getActiveTextures();
-         for (const Pw in this._textures) ww.push(this._textures[Pw]);
-         for (const Pw in this._textureArrays) {
-           const Uw = this._textureArrays[Pw];
-           for (let Pw = 0; Pw < Uw.length; Pw++) ww.push(Uw[Pw])
-         }
-         return ww
+       _prepareSkeleton(OO) {
+         this._skeletonsEnabled && OO.skeleton && (this._activeSkeletons.pushNoDuplicate(OO.skeleton) && (OO.skeleton.prepare(), this._activeBones.addCount(OO.skeleton.bones.length, !1)), OO.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(OO) && this.frameG … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1362-L1372` → after: `L29717-L29727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29717-L29727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29717-L29727) · [Before (L1362-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1362-L1372)

```diff
-       hasTexture(ww) {
-         if (super.hasTexture(ww)) return !0;
-         for (const Uw in this._textures)
-           if (this._textures[Uw] === ww) return !0;
-         const Pw = ww.getInternalTexture();
-         for (const Uw in this._internalTextures)
-           if (this._internalTextures[Uw] === Pw) return !0;
-         for (const Uw in this._textureArrays) {
-           const Pw = this._textureArrays[Uw];
-           for (let Uw = 0; Uw < Pw.length; Uw++)
-             if (Pw[Uw] === ww) return !0
+       _activeMesh(OO, DO) {
+         this._prepareSkeleton(DO);
+         let MO = OO.pMO || OO.xMO || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || DO.FW;
+         if (DO && DO.IU && DO.IU.length > 0) {
+           const TO = this.getActiveSubMeshCandidates(DO),
+             SO = TO.length;
+           MO = MO || 1 === SO;
+           for (let HO = 0; HO < SO; HO++) {
+             const SO = TO.data[HO];
+             this._evaluateSubMesh(SO, DO, OO, MO)
+           }
```

#### 194. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1376-L1416` → after: `L29730-L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29730-L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29730-L29737) · [Before (L1376-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1376-L1416)

```diff
-       clone(ww) {
-         const Pw = ow.c.Clone((() => new gw(ww, this.K4(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         Pw.name = ww, Pw.id = ww, "object" === typeof Pw._shaderPath && (Pw._shaderPath = {
-           ...Pw._shaderPath
-         }), this._options = {
-           ...this._options
-         };
-         const Uw = Object.keys(this._options);
-         for (const Fw of Uw) {
-           const ww = this._options[Fw];
-           Array.isArray(ww) && (this._options[Fw] = ww.slice(0))
-         }
-         this.stencil.copyTo(Pw.stencil);
-         for (const Fw in this._textures) Pw.setTexture(Fw, this._textures[Fw]);
-         for (const Fw in this._internalTextures) Pw.setInternalTexture(Fw, this._internalTextures[Fw]);
-         for (const Fw in this._textureArrays) Pw.setTextureArray(Fw, this._textureArrays[Fw]);
- ... (25 more removed lines; see GitHub link above)
+       updateTransformMatrix(OO) {
+         const DO = this.activeCamera;
+         if (DO)
+           if (DO._renderingMultiview) {
+             const MO = DO._rigCameras[0],
+               TO = DO._rigCameras[1];
+             this.setTransformMatrix(MO.getViewMatrix(), MO.getProjectionMatrix(OO), TO.getViewMatrix(), TO.getProjectionMatrix(OO))
+           } else this.setTransformMatrix(DO.getViewMatrix(), DO.getProjectionMatrix(OO))
```

#### 195. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1418-L1419` → after: `L29739-L29769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29739-L29769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29739-L29769) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1418-L1419)

```diff
-       dispose(ww, Pw, Uw) {
-         if (Pw) {
+       _bindFrameBuffer(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (OO && OO._multiviewTexture ? OO._multiviewTexture._bindFrameBuffer() : OO && OO.outputRenderTarget ? OO.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(OO) {
+         if (OO && OO._multiviewTexture);
+         else if (OO && OO.outputRenderTarget && !OO._renderingMultiview) {
+           const DO = OO.outputRenderTarget;
+           DO.onClearObservable.hasObservers() ? DO.onClearObservable.notifyObservers(this._engine) : DO.skipInitialClear || OO.isRightCamera || (this.autoClear && this._engine.clear(DO.clearColor || this._clearColor, !DO._cleared, !0, !0), DO._cleared = !0)
+         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
+       }
+       _renderForCamera(OO, DO) {
+         let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (OO && OO._skipRendering) return;
+         const SO = this._engine;
+         if (this._activeCamera = OO, !this.activeCamera) throw new Error("Active camera not set");
+ ... (15 more added lines; see GitHub link above)
```

#### 196. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1421-L1425` → after: `L29771-L29782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29771-L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29771-L29782) · [Before (L1421-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1421-L1425)

```diff
-           for (ww in this._textures) this._textures[ww].dispose();
-           for (ww in this._internalTextures) this._internalTextures[ww].dispose();
-           for (ww in this._textureArrays) {
-             const Pw = this._textureArrays[ww];
-             for (let ww = 0; ww < Pw.length; ww++) Pw[ww].dispose()
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             TO.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const DO = this.getBoundingBoxRenderer?.();
+             for (let MO = 0; MO < this._renderTargets.length; MO++) {
+               const TO = this._renderTargets.data[MO];
+               if (TO._shouldRender()) {
+                 this._renderId++;
+                 const MO = TO.activeCamera && TO.activeCamera !== this.activeCamera;
+                 DO && !OO && (OO = DO.renderList.length > 0 ? DO.renderList.data.slice() : [], OO.length = DO.renderList.length), TO.render(MO, this.dumpNextRenderTargets), HO = !0
+               }
+             }
+             DO && OO && (DO.renderList.data = OO, DO.renderList.length = OO.length), TO.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
```

#### 197. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1428` → after: `L29804-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29804-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29804-L29811) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1428)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(ww, Pw, Uw)
+         if (this.postProcessManager && !OO._multiviewTexture) {
+           const DO = OO.outputRenderTarget ? OO.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(OO.isIntermediate, DO)
+         }
+         for (let TO = 0, uO = this._afterCameraPostProcessStage; TO < uO.length; TO++) {
+           uO[TO].action(this.activeCamera)
+         }
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
```

#### 198. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1430-L1474` → after: `L29813-L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29813-L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29813-L29821) · [Before (L1430-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1430-L1474)

```diff
-       serialize() {
-         const ww = ow.c.Serialize(this);
-         let Pw;
-         for (Pw in ww.customType = "BABYLON.ShaderMaterial", ww.uniqueId = this.uniqueId, ww.options = this._options, ww.shaderPath = this._shaderPath, ww.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ww.stencil = this.stencil.serialize(), ww.textures = {}, this._texture … [truncated]
-         for (Pw in ww.textureArrays = {}, this._textureArrays) {
-           ww.textureArrays[Pw] = [];
-           const Uw = this._textureArrays[Pw];
-           for (let Fw = 0; Fw < Uw.length; Fw++) ww.textureArrays[Pw].push(Uw[Fw].serialize())
-         }
-         for (Pw in ww.ints = {}, this._ints) ww.ints[Pw] = this._ints[Pw];
-         for (Pw in ww.uints = {}, this._uints) ww.uints[Pw] = this._uints[Pw];
-         for (Pw in ww.floats = {}, this._floats) ww.floats[Pw] = this._floats[Pw];
-         for (Pw in ww.floatsArrays = {}, this._floatsArrays) ww.floatsArrays[Pw] = this._floatsArrays[Pw];
-         for (Pw in ww.colors3 = {}, this._colors3) {
-           const Uw = this._colors3[Pw];
-           ww.colors3[Pw] = [Uw.r, Uw.g, Uw.b]
- ... (29 more removed lines; see GitHub link above)
+       _processSubCameras(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === OO.cameraRigMode || OO._renderingMultiview) return OO._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(OO, void 0, DO), void this.onAfterRenderCameraObservable.notifyObservers(OO);
+         if (OO._useMultiviewToSingleView) this._renderMultiviewToSingleView(OO);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(OO);
+           for (let DO = 0; DO < OO._rigCameras.length; DO++) this._renderForCamera(OO._rigCameras[DO], OO)
+         }
+         this._activeCamera = OO, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(OO)
```

#### 199. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1476-L1481` → after: `L29823-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29823-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29823-L29840) · [Before (L1476-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1476-L1481)

```diff
-     }
-     gw.SnippetUrl = "https://snippet.babylonjs.com";
-     var Ww, nw, sw = Uw(42965);
-     class aw extends uw.c {
-       _isShaderMaterial(ww) {
-         return !!ww && "ShaderMaterial" === ww.getClassName()
+       _checkIntersections() {
+         for (let OO = 0; OO < this._meshesForIntersections.length; OO++) {
+           const DO = this._meshesForIntersections.data[OO];
+           if (DO.actionManager)
+             for (let OO = 0; DO.actionManager && OO < DO.actionManager.actions.length; OO++) {
+               const MO = DO.actionManager.actions[OO];
+               if (12 === MO.trigger || 13 === MO.trigger) {
+                 const OO = MO.getTriggerParameter(),
+                   TO = OO.mesh ? OO.mesh : OO,
+                   SO = TO.ZTO(DO, OO.usePreciseIntersection),
+                   HO = DO._intersectionsInProgress.indexOf(TO);
+                 SO && -1 === HO ? 12 === MO.trigger ? (MO._executeCurrent(EO.CreateNew(DO, void 0, TO)), DO._intersectionsInProgress.push(TO)) : 13 === MO.trigger && DO._intersectionsInProgress.push(TO) : !SO && HO > -1 && (13 === MO.trigger && MO._executeCurrent(EO.CreateNew(DO, … [truncated]
+                   const DO = OO.mesh ? OO.mesh : OO;
+                   return TO === DO
+                 })) && 13 !== MO.trigger || DO._intersectionsInProgress.splice(HO, 1))
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1483-L1497` → after: `L29842-L29903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29842-L29903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29842-L29903) · [Before (L1483-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1483-L1497)

```diff
-       constructor(ww) {
-         let Pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           uw = arguments.length > 5 ? arguments[5] : void 0,
-           jw = arguments.length > 6 ? arguments[6] : void 0,
-           pw = arguments.length > 7 ? arguments[7] : void 0;
-         super(ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Pw, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = uw, this.useVertexAlpha = jw, this.color = new  … [truncated]
-         const ow = {
-           attributes: [Dw.l.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? ow.defines.push("#define VERTEXALPHA") : ow.needAlphaBlending = !1, this.useVertexColor ? (ow.defines.push("#define VERTEXCOLOR"), ow.attributes.push(Dw.l.ColorKind)) : (ow.uniforms.push("color"), this._color4 = new Fw.h), pw) this.material = pw;
+       _advancePhysicsEngineStep(OO) {}
+       _animate(OO) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let OO = Math.max(HM.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HM.MaxDeltaTime)) + this._timeAccumulator;
+           const DO = this._engine.getTimeStep(),
+             MO = 1e3 / DO / 1e3;
+           let TO = 0;
+           const SO = this._engine.getLockstepMaxSteps();
+           let HO = Math.floor(OO / DO);
+           for (HO = Math.min(HO, SO); OO > 0 && TO < HO;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = DO * MO, this._animate(DO), this.onAfterAnimationsObservable.notifyObservers(this), this.SSO && this._advancePhysicsEngineStep(DO), this.onAfterStep … [truncated]
+           this._timeAccumulator = OO < 0 ? 0 : OO
+         } else {
+           const OO = this.useConstantAnimationDeltaTime ? 16 : Math.max(HM.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HM.MaxDeltaTime));
+           this._animationRatio = .06 * OO, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.SSO && this._advancePhysicsEngineStep(OO)
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1499-L1503` → after: `L29905-L29930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29905-L29930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29905-L29930) · [Before (L1499-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1499-L1503)

```diff
-           this.K4().jW().isWebGPU && !aw.ForceGLSL && (this._shaderLanguage = 1), ow.shaderLanguage = this._shaderLanguage, ow.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([Uw.e(404).then((() => Uw(56351))), Uw.e(407).then((() => Uw(56356)))]) : await Promise.all([Uw.e(394).then((() => Uw(56365))), Uw.e(397).then((() => Uw(56371)))])
-           };
-           const ww = new gw("colorShader", this.K4(), "color", ow, !1);
-           ww.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ww)
+           const DO = this.getActiveMeshCandidates(),
+             MO = DO.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let OO = 0; OO < MO; OO++) {
+                 const MO = DO.data[OO];
+                 MO._internalAbstractMeshDataInfo._wasActiveLastFrame && MO.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const OO = this._activeParticleSystems.length;
+               for (let DO = 0; DO < OO; DO++) this._activeParticleSystems.data[DO].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let TO = 0; TO < MO; TO++) {
+               const MO = DO.data[TO];
+ ... (10 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1506-L1507` → after: `L29934-L29941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29934-L29941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29934-L29941) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1506-L1507)

```diff
-       getClassName() {
-         return "LinesMesh"
+       _renderRenderTarget(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, OO._shouldRender()) {
+           if (this._renderId++, this.activeCamera = DO, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), OO.render(MO, TO)
+         }
+         this._intermediateRendering = !1
```

#### 203. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1509-L1510` → after: `L29943-L29952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29943-L29952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29943-L29952) · [Before (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1509-L1510)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       render() {
+         let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.mF) return;
+         const MO = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(OO, DO)
+         } finally {
+           this._renderingMeshEvaluationDepth = MO
+         }
```

#### 204. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1512-L1516` → after: `L29954-L30008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29954-L30008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L29954-L30008) · [Before (L1512-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1512-L1516)

```diff
-       set material(ww) {
-         const Pw = this.material;
-         if (Pw === ww) return;
-         const Uw = Pw && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(ww), Uw && Pw?.dispose()
+       _renderFrame(OO, DO) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), xO.b.iG = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const MO of this.activeCameras) this._checkCameraRenderTarget(MO);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let MO = 0, TO = this._beforeCameraUpdateStage; MO < TO.length; MO++) {
+           TO[MO].action()
+         }
+         if (OO)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let MO = 0; MO < this.activeCameras.length; MO++) {
+               const OO = this.activeCameras[MO];
+               if (OO.update(), 0 !== OO.cameraRigMode)
+                 for (let DO = 0; DO < OO._rigCameras.length; DO++) OO._rigCameras[DO].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let MO = 0; MO < this.activeCamera._rigCameras.length; MO++) this.activeCamera._rigCameras[MO].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(OO, DO);
+ ... (39 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1518-L1519` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30010-L30011) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1518-L1519)

```diff
-       _setInternalMaterial(ww) {
-         this._setMaterial(ww), this.material && (this.material.fillMode = pw.e.LineListDrawMode, this.material.disableLighting = !0)
+       freezeMaterials() {
+         for (let OO = 0; OO < this.materials.length; OO++) this.materials[OO].freeze()
```

#### 206. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1521-L1522` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30013-L30014) · [Before (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1521-L1522)

```diff
-       get checkCollisions() {
-         return !1
+       unfreezeMaterials() {
+         for (let OO = 0; OO < this.materials.length; OO++) this.materials[OO].unfreeze()
```

#### 207. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1524-L1534` → after: `L30016-L30020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30016-L30020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30016-L30020) · [Before (L1524-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1524-L1534)

```diff
-       set checkCollisions(ww) {}
-       _bind(ww, Pw) {
-         if (!this._geometry) return this;
-         const Uw = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Pw, Uw) : this._geometry._bind(Pw, Uw, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
-           const {
-             r: ww,
-             g: Pw,
-             b: Uw
-           } = this.color;
-           this._color4.set(ww, Pw, Uw, this.alpha), this.material.setColor4("color", this._color4)
+       dispose() {
+         if (this.mF) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const OO of this._activeAnimatables) OO.onAnimationEndObservable.clear(), OO.onAnimationEnd = null;
+           this.stopAllAnimations()
```

#### 208. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1536` → after: `L30022-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30022-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30022-L30051) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1536)

```diff
-         return this
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const OO = this._activeRequests.slice();
+         for (const HO of OO) HO.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.mG.notifyObservers(this)
+         } catch (SO) {
+           OM.e.Error("An error occurred while calling onDisposeObservable!", SO)
+         }
+         this.detachControl();
+         const DO = this._engine.getInputElement?.();
+         if (DO)
+           for (let HO = 0; HO < this.cameras.length; HO++) this.cameras[HO].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (OO => OO.dispose(!0))), this._disp … [truncated]
+         const MO = this.cameras;
+         this._disposeList(MO), this._disposeList(this.kU), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1538-L1541` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30053-L30057) · [Before (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1538-L1541)

```diff
-       _draw(ww, Pw, Uw) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const Fw = this.K4().jW();
-         return this._unIndexed ? Fw.drawArraysType(pw.e.LineListDrawMode, ww.verticesStart, ww.verticesCount, Uw) : Fw.drawElementsType(pw.e.LineListDrawMode, ww.indexStart, ww.indexCount, Uw), this
+       _disposeList(OO, DO) {
+         const MO = OO.slice(0);
+         DO = DO ?? (OO => OO.dispose());
+         for (const TO of MO) DO(TO);
+         OO.length = 0
```

#### 210. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1543-L1545` → after: `L30059-L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30059-L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30059-L30060) · [Before (L1543-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1543-L1545)

```diff
-       dispose(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Pw) && this.material?.dispose(!1, !1, !0), super.dispose(ww)
+       get mF() {
+         return this._isDisposed
```

#### 211. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1547-L1552` → after: `L30062-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30062-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30062-L30065) · [Before (L1547-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1547-L1552)

```diff
-       clone(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Uw = arguments.length > 2 ? arguments[2] : void 0;
-         if (Pw && void 0 === Pw._addToSceneRootNodes) {
-           const Uw = Pw;
-           return Uw.source = this, new aw(ww, this.K4(), Uw.parent, Uw.source, Uw.doNotCloneChildren)
+       clearCachedVertexData() {
+         for (let OO = 0; OO < this.meshes.length; OO++) {
+           const DO = this.meshes[OO].geometry;
+           DO && DO.clearCachedData()
```

#### 212. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1556-L1560` → after: `L30068-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30068-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30068-L30146) · [Before (L1556-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1556-L1560)

```diff
-       createInstance(ww) {
-         const Pw = new Aw(ww, this);
-         if (this.IFw) {
-           Pw.IFw = {};
-           for (const ww in this.IFw) Pw.IFw[ww] = this.IFw[ww]
+       cleanCachedTextureBuffer() {
+         for (const OO of this.textures) {
+           OO._buffer && (OO._buffer = null)
+         }
+       }
+       getWorldExtends(OO) {
+         const DO = new QO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           MO = new QO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         OO = OO || (() => !0);
+         const TO = this.meshes.filter(OO);
+         for (const SO of TO) {
+           if (SO.computeWorldMatrix(!0), !SO.IU || 0 === SO.IU.length || SO.infiniteDistance) continue;
+           const OO = SO.YG(),
+             TO = OO.boundingBox.minimumWorld,
+             HO = OO.boundingBox.maximumWorld;
+           QO.p.CheckExtends(TO, DO, MO), QO.p.CheckExtends(HO, DO, MO)
+ ... (63 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1564-L1565` → after: `L30150-L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30150-L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30150-L30151) · [Before (L1564-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1564-L1565)

```diff
-       serialize(ww) {
-         super.serialize(ww), ww.color = this.color.sUw(), ww.alpha = this.alpha
+       getMeshesByTags(OO, DO) {
+         return this._getByTags(this.meshes, OO, DO)
```

#### 214. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1567-L1569` → after: `L30153-L30154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30153-L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30153-L30154) · [Before (L1567-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1567-L1569)

```diff
-       static Parse(ww, Pw) {
-         const Uw = new aw(ww.name, Pw);
-         return Uw.color = Fw.e.FromArray(ww.color), Uw.alpha = ww.alpha, Uw
+       getCamerasByTags(OO, DO) {
+         return this._getByTags(this.cameras, OO, DO)
```

#### 215. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1571-L1575` → after: `L30156-L30157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30156-L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30156-L30157) · [Before (L1571-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1571-L1575)

```diff
-     }
-     aw.ForceGLSL = !1;
-     class Aw extends jw.d {
-       constructor(ww, Pw) {
-         super(ww, Pw), this.intersectionThreshold = Pw.intersectionThreshold
+       getLightsByTags(OO, DO) {
+         return this._getByTags(this.lights, OO, DO)
```

#### 216. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1577-L1578` → after: `L30159-L30317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30159-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30159-L30317) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1577-L1578)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       getMaterialByTags(OO, DO) {
+         return this._getByTags(this.materials, OO, DO).concat(this._getByTags(this.multiMaterials, OO, DO))
+       }
+       getTransformNodesByTags(OO, DO) {
+         return this._getByTags(this.transformNodes, OO, DO)
+       }
+       setRenderingOrder(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(OO, DO, MO, TO)
+       }
+       setRenderingAutoClearDepthStencil(OO, DO) {
+         let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(OO, DO, MO, TO)
+ ... (143 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1584-L1585` → after: `L30324-L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30324-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/341.js#L30324-L30410) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/341.js#L1584-L1585)

```diff
-       lw || (lw = !0, uw.c._LinesMeshParser = (ww, Pw) => aw.Parse(ww, Pw))
-     }(Ww = aw.prototype).enableEdgesRendering ?? (Ww.enableEdgesRendering = (0, sw.g)("LinesMesh", "enableEdgesRendering")), (nw = Aw.prototype).enableEdgesRendering ?? (nw.enableEdgesRendering = (0, sw.g)("InstancedLinesMesh", "enableEdgesRendering"))
+       IM || (IM = !0, (0, DM.d)("BABYLON.Scene", HM))
+     }(nO = HM.prototype).sortActiveAnimatables ?? (nO.sortActiveAnimatables = (0, ZO.h)("Scene", "sortActiveAnimatables")), (OD = HM.prototype).beginWeightedAnimation ?? (OD.beginWeightedAnimation = (0, ZO.h)("Scene", "beginWeightedAnimation")), (DD = HM.prototype).beginAnimation … [truncated]
+   },
+   43398: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO,
+       h: () => SO
+     });
+     class TO {}
+     TO.NAME_EFFECTLAYER = "EffectLayer", TO.NAME_LAYER = "Layer", TO.NAME_LENSFLARESYSTEM = "LensFlareSystem", TO.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", TO.NAME_PARTICLESYSTEM = "ParticleSystem", TO.NAME_GAMEPAD = "Gamepad", TO.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class SO extends Array {
+       constructor(OO) {
+         super(...OO)
+       }
+       static Create() {
+         return Object.create(SO.prototype)
+ ... (71 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L4-L6)

```diff
-   43592: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => vU
+   43449: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => RO
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L74` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L8-L15) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L8-L74)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw);
-     const jw = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       pw = 3e3;
- 
-     function ow(ww) {
-       return ww.down && ww.inPlay && !ww.bound
-     }
- 
-     function Lw(ww, Pw) {
-       let Uw = 0,
-         Fw = ww.length;
-       for (; Uw < Fw;) {
-         const Dw = Uw + Fw >> 1;
-         ww[Dw].atMs <= Pw ? Uw = Dw + 1 : Fw = Dw
- ... (51 more removed lines; see GitHub link above)
+     var TO = MO(43223),
+       SO = MO(43227),
+       HO = MO(43183),
+       IO = MO(43452),
+       uO = MO(43493),
+       kO = MO(43409),
+       aO = MO(43320);
+     let QO = (() => {
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L76-L154` → after: `L17-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L17-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L17-L76) · [Before (L76-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L76-L154)

```diff
-       const Uw = ew[ww];
-       if (void 0 !== Uw) return Uw;
-       const Fw = null !== (Pw = /^(?:Key|Digit)(.)$/.exec(ww)) && void 0 !== Pw ? Pw : /^Numpad(.+)$/.exec(ww);
-       return null !== Fw ? ww.startsWith("Numpad") ? `Num ${Fw[1]}` : Fw[1] : ww
-     }
-     const hw = 250,
-       Ew = 60;
-     var Zw = Uw(1428);
-     const gw = 6;
- 
-     function Ww(ww) {
-       const Pw = Math.max(0, Math.floor(ww / 1e3)),
-         Uw = Math.floor(Pw / 3600),
-         Fw = Math.floor(Pw % 3600 / 60),
-         Dw = String(Pw % 60).padStart(2, "0");
-       return Uw > 0 ? `${Uw}:${String(Fw).padStart(2,"0")}:${Dw}` : `${Fw}:${Dw}`
- ... (63 more removed lines; see GitHub link above)
+       let DO, MO, IO, uO, QO, LO, gO, zO, EO, PO, xO, XO = [],
+         pO = [],
+         wO = [],
+         CO = [],
+         ZO = [],
+         KO = [],
+         UO = [],
+         sO = [],
+         AO = [],
+         RO = [],
+         jO = [],
+         eO = [],
+         yO = [],
+         iO = [],
+         YO = [],
+         WO = [],
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L156-L173` → after: `L78-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L78-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L78-L321) · [Before (L156-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L156-L173)

```diff
-         }), [ww])
-       }(Pw, Mw, Aw), (0, Fw.useEffect)((() => {
-         const ww = Aw.current,
-           Pw = new ResizeObserver((() => {
-             dw(ww.clientWidth)
-           }));
-         return Pw.observe(ww), () => {
-           Pw.disconnect()
-         }
-       }), []);
-       const fw = (0, Fw.useMemo)((() => 0 === lw ? null : function(ww, Pw, Uw) {
-           const Fw = Math.max(1, Math.min(Uw, Math.floor(Pw.durationMs / hw))),
-             Dw = Pw.durationMs / Fw,
-             uw = new Array(Fw).fill(0);
-           for (const jw of ww) Pw.contains(jw.atMs) && uw[Math.min(Fw - 1, Math.floor(Pw.toPosition(jw.atMs) / Dw))]++;
-           return {
- ... (2 more removed lines; see GitHub link above)
+         }
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const OO = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * OO
+         }
+       }, (() => {
+         const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (228 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L175-L200` → after: `L323-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L323-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L323-L429) · [Before (L175-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L175-L200)

```diff
-         }(Uw, ew, Math.round(lw))), [Uw, ew, lw]),
-         Bw = Pw.lowFps,
-         zw = (0, Fw.useMemo)((() => null === fw ? null : (ww, Pw, Uw, Fw) => {
-           ! function(ww, Pw, Uw, Fw, Dw, uw) {
-             ww.clearRect(0, 0, Uw, Fw);
-             const jw = Uw / Pw.fps.length;
-             Pw.fps.forEach(((Pw, Uw) => {
-               if (null === Pw) return;
-               const pw = Math.max(1, Math.min(Pw, Ew) / Ew * Fw);
-               ww.fillStyle = Pw < Dw ? uw.lowFps : uw.fps, ww.fillRect(Uw * jw, Fw - pw, Math.max(1, jw), pw)
-             }))
-           }(ww, fw, Pw, Uw, Bw, {
-             fps: nw(Fw, "--brv-fps"),
-             lowFps: nw(Fw, "--brv-low-fps")
-           })
-         }), [fw, Bw]),
- ... (10 more removed lines; see GitHub link above)
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const aO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DO = [(0, SO.J)()], MO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+ ... (91 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L202-L204` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L431-L442) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L202-L204)

```diff
-             return {
-               presses: Dw,
-               unbound: uw
+           },
+           metadata: aO
+         }, kO, QO), (0, TO.j)(null, null, HO, {
+           kind: "field",
+           name: "wheelPrecisionZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelPrecisionZ" in OO,
+             get: OO => OO.wheelPrecisionZ,
+             set: (OO, DO) => {
+               OO.wheelPrecisionZ = DO
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L206-L219` → after: `L444-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L444-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L444-L546) · [Before (L206-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L206-L219)

```diff
-           }(Dw.keys, ew, Math.max(1, Math.round(lw)));
-           return (Pw, Uw, Fw, Dw) => {
-             ! function(ww, Pw, Uw, Fw, Dw) {
-               ww.clearRect(0, 0, Uw, Fw);
-               const uw = Uw / Pw.presses.length;
-               Pw.presses.forEach(((Uw, jw) => {
-                 if (0 === Uw) return;
-                 const pw = Pw.unbound[jw] > 0;
-                 ww.globalAlpha = pw ? 1 : Math.min(1, .35 + .15 * Uw), ww.fillStyle = pw ? Dw.unbound : Dw.presses, ww.fillRect(jw * uw, 0, Math.max(pw ? 2 : 1, uw), Fw)
-               })), ww.globalAlpha = 1
-             }(Pw, ww, Uw, Fw, {
-               presses: nw(Dw, "--brv-key-press"),
-               unbound: nw(Dw, "--brv-key-unbound")
-             })
+           },
+           metadata: aO
+         }, zO, PO), aO && Object.defineProperty(OO, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: aO
+         })
+       })(), OO
+     })();
+     var xO;
+     ! function(OO) {
+       OO[OO.MoveRelative = 0] = "MoveRelative", OO[OO.RotateRelative = 1] = "RotateRelative", OO[OO.MoveScene = 2] = "MoveScene"
+     }(xO || (xO = {}));
+     let XO = (() => {
+       var OO;
+ ... (87 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L221-L232` → after: `L548-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L548-L556) · [Before (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L221-L232)

```diff
-         }), [Dw, ew, lw]),
-         Sw = (0, Fw.useMemo)((() => function(ww) {
-           const Pw = [];
-           for (const Fw of ww) {
-             var Uw;
-             if (!ow(Fw)) continue;
-             let ww = Pw.at(-1);
-             (void 0 === ww || Fw.atMs - ww.endMs > pw) && (ww = {
-               startMs: Fw.atMs,
-               endMs: Fw.atMs,
-               counts: new Map
-             }, Pw.push(ww)), ww.endMs = Fw.atMs, ww.counts.set(Fw.code, (null !== (Uw = ww.counts.get(Fw.code)) && void 0 !== Uw ? Uw : 0) + 1)
+           switch (MO) {
+             case 0:
+               TO.set(OO, 0, 0);
+               break;
+             case 1:
+               TO.set(0, OO, 0);
+               break;
+             case 2:
+               TO.set(0, 0, OO)
```

#### 9. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L234-L243` → after: `L558-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L558-L569) · [Before (L234-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L234-L243)

```diff
-           return Pw.map((ww => {
-             let {
-               startMs: Pw,
-               endMs: Uw,
-               counts: Fw
-             } = ww;
-             return {
-               startMs: Pw,
-               endMs: Uw,
-               keys: [...Fw].sort(tw)
+         }
+       }, (() => {
+         const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(zO[Symbol.metadata] ?? null) : void 0;
+         DO = [(0, SO.J)()], MO = [(0, SO.J)()], IO = [(0, SO.J)()], uO = [(0, SO.J)()], kO = [(0, SO.J)()], aO = [(0, SO.J)()], QO = [(0, SO.J)()], LO = [(0, SO.J)()], gO = [(0, SO.J)()], (0, TO.j)(OO, null, DO, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelXMoveRelative" in OO,
+             set: (OO, DO) => {
+               OO.wheelXMoveRelative = DO
```

#### 10. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L245-L320` → after: `L571-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L571-L581) · [Before (L245-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L245-L320)

```diff
-           }))
-         }(Dw.keys.filter((ww => ew.contains(ww.atMs))))), [Dw.keys, ew]),
-         iw = ww => ew.toPosition(ww) / mw * 100,
-         kw = ww => iw(ww) / 100 * lw,
-         xw = ww => {
-           const Pw = Aw.current.getBoundingClientRect();
-           return {
-             px: ww - Pw.left,
-             positionMs: Math.max(0, Math.min(Pw.width, ww - Pw.left)) / Pw.width * mw
-           }
-         },
-         Gw = null === Hw || 0 === lw ? null : {
-           px: Hw,
-           positionMs: Math.max(0, Math.min(lw, Hw)) / lw * mw
-         },
-         vw = null === Gw || null === fw ? null : function(ww, Pw) {
- ... (60 more removed lines; see GitHub link above)
+           },
+           metadata: HO
+         }, null, EO), (0, TO.j)(OO, null, MO, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelYMoveRelative" in OO,
+             set: (OO, DO) => {
+               OO.wheelYMoveRelative = DO
```

#### 11. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L347-L370` → after: `L584-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L584-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L584-L673) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L347-L370)

```diff
-           children: [Ww(Gw.positionMs), null !== vw && ` \xb7 ${Kw.fps(vw)}`, void 0 !== yw && ` \xb7 ${sw(yw,Kw)}`, Cw && ` \xb7 ${Kw.videoGap}`, void 0 !== Rw && ` \xb7 ${Kw.unboundKeys((Ow=Rw.keys,Ow.map((ww=>{let[Pw,Uw]=ww;return Uw>1?`${Qw(Pw)} \xd7${Uw}`:Qw(Pw)})).join(", " … [truncated]
-         })]
-       });
-       var Ow
-     }
-     var lw = Uw(7253),
-       dw = Uw(1527),
-       Hw = Uw(7023),
-       qw = Uw(1951),
-       Mw = Uw(1943),
-       mw = Uw(1853),
-       fw = Uw(9453),
-       Bw = Uw(8041),
-       zw = Uw(8033);
-     const Yw = [.5, 1, 2, 4, 8, 16];
-     var Sw = Uw(43596);
- ... (8 more removed lines; see GitHub link above)
+           metadata: HO
+         }, null, EO), (0, TO.j)(OO, null, IO, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelZMoveRelative" in OO,
+             set: (OO, DO) => {
+               OO.wheelZMoveRelative = DO
+             }
+           },
+           metadata: HO
+         }, null, EO), (0, TO.j)(OO, null, uO, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+ ... (74 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L372-L393` → after: `L675-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L675-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L675-L687) · [Before (L372-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L372-L393)

```diff
-       }
-       return Uw
-     }
-     class kw {
-       constructor(ww) {
-         this.Le = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Le = iw(ww), this.positionStarts = [];
-         let Pw = 0;
-         for (const Uw of this.Le) this.positionStarts.push(Pw), Pw += Uw.endMs - Uw.startMs;
-         this.durationMs = Pw
-       }
-       get startMs() {
-         var ww, Pw;
-         return null !== (ww = null === (Pw = this.Le[0]) || void 0 === Pw ? void 0 : Pw.startMs) && void 0 !== ww ? ww : 0
-       }
-       get endMs() {
-         var ww, Pw;
- ... (6 more removed lines; see GitHub link above)
+       })(), OO
+     })();
+     uO.b.FreeCameraMouseWheelInput = XO;
+     let pO = (() => {
+       var OO;
+       let DO, MO, IO = [],
+         uO = [],
+         kO = [],
+         QO = [];
+       return OO = class {
+         constructor() {
+           let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           this.allowMouse = OO, this.touchAngularSensibility = (0, TO.m)(this, IO, 2e5), this.touchMoveSensibility = ((0, TO.m)(this, uO), (0, TO.m)(this, kO, 250)), this.singleFingerRotate = ((0, TO.m)(this, QO), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```
