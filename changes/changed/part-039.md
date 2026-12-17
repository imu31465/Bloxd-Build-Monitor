# Changed — Bundle Modifications Report (Part 039 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `39 / 102` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 13. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L395-L409` → after: `L689-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L689-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L689-L718) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(ww) {
-         const Pw = Math.max(0, Math.min(this.durationMs, ww));
-         for (let Uw = this.Le.length - 1; Uw >= 0; Uw--)
-           if (Pw >= this.positionStarts[Uw]) return this.Le[Uw].startMs + (Pw - this.positionStarts[Uw]);
-         return this.startMs
-       }
-       contains(ww) {
-         return this.Le.some((Pw => ww >= Pw.startMs && ww < Pw.endMs))
-       }
-       nextPlayableTime(ww) {
-         for (const Pw of this.Le) {
-           if (ww < Pw.startMs) return Pw.startMs;
-           if (ww < Pw.endMs) return ww
+         attachControl(OO) {
+           OO = aO.f.BackCompatCameraNoPreventDefault(arguments);
+           let DO = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = MO => {
+               const TO = MO.event,
+                 SO = "mouse" === TO.pointerType || this._isSafari && "undefined" === typeof TO.pointerType;
+               if (this.allowMouse || !SO)
+                 if (MO.type === gO.e.POINTERDOWN) {
+                   if (OO || TO.preventDefault(), this._pointerPressed.push(TO.pointerId), 1 !== this._pointerPressed.length) return;
+                   DO = {
+                     x: TO.clientX,
+                     y: TO.clientY
+                   }
+                 } else if (MO.type === gO.e.POINTERUP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L411-L443` → after: `L720-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L720-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L720-L795) · [Before (L411-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L411-L443)

```diff
-         return null
-       }
-     }
- 
-     function xw(ww) {
-       return [...ww].sort(((ww, Pw) => ww.startMs - Pw.startMs))
-     }
- 
-     function Gw(ww, Pw) {
-       let Uw = 1 / 0,
-         Fw = -1 / 0;
-       const Dw = ww => {
-         Uw = Math.min(Uw, ww), Fw = Math.max(Fw, ww)
-       };
-       for (const uw of [...ww.videoSegments, ...ww.telemetryChunks]) Dw(uw.startMs), Dw(uw.endMs);
-       for (const uw of ww.domEvents) Dw(Pw.toEpoch(uw.timestamp));
- ... (17 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const OO = this.camera.Dp().getInputElement();
+               OO && OO.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const OO = this.camera,
+             DO = OO.movement.input,
+             MO = DO.getEntry("touch", "rotate"),
+             TO = DO.getEntry("touch", "translate"),
+ ... (60 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L445-L446` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L797-L798) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       addKeyboard() {
+         return this.add(new QO), this
```

#### 16. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L448-L449` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L800-L802) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L448-L449)

```diff
-       timeAtWall(ww) {
-         return this.playingState ? this.anchorTimeMs + (ww - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       addMouse() {
+         let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new zO(OO), this.add(this._mouseInput)), this
```

#### 17. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L451-L452` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L804-L805) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 18. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L454-L455` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L807-L808) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new XO, this.add(this._mouseWheelInput)), this
```

#### 19. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L457-L458` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L810-L811) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L457-L458)

```diff
-       seek(ww) {
-         this.anchorTimeMs = ww, this.anchorWallMs = this.wallNowMs()
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 20. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L460-L461` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L813-L814) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L460-L461)

```diff
-       setSpeed(ww) {
-         this.reanchor(), this.speedState = ww
+       addTouch() {
+         return this.add(new pO), this
```

#### 21. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L463-L465` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L816-L817) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L463-L465)

```diff
-       reanchor() {
-         const ww = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(ww), this.anchorWallMs = ww
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 22. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L467-L477` → after: `L819-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L819-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L819-L1028) · [Before (L467-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L467-L477)

```diff
-     }
-     const Cw = "bloxd-clock";
-     class yw {
-       constructor(ww) {
-         this.samples = void 0, this.samples = [];
-         for (const Uw of ww) {
-           var Pw;
-           const ww = Uw.data;
-           Uw.type === Sw.d.Custom && (null === ww || void 0 === ww ? void 0 : ww.tag) === Cw && "number" === typeof(null === (Pw = ww.payload) || void 0 === Pw ? void 0 : Pw.epochMs) && this.samples.push({
-             domMs: Uw.timestamp,
-             offsetMs: ww.payload.epochMs - Uw.timestamp
+     }(wO = UO.prototype).addDeviceOrientation ?? (wO.addDeviceOrientation = (0, KO.h)("FreeCameraInputsManager", "addDeviceOrientation")), (CO = UO.prototype).addVirtualJoystick ?? (CO.addVirtualJoystick = (0, KO.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ZO = UO.prot … [truncated]
+     var sO = MO(43088),
+       AO = MO(43214);
+     let RO = (() => {
+         var OO;
+         let DO, MO, uO, kO, QO = IO.d,
+           LO = [],
+           gO = [],
+           zO = [],
+           EO = [],
+           PO = [],
+           xO = [],
+           XO = [],
+           pO = [];
+         return OO = class extends QO {
+           get angularSensibility() {
+ ... (194 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L482-L483` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1075-L1076) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L482-L483)

```diff
-       toEpoch(ww) {
-         return ww + this.offsetAtDom(ww)
+       get shaderPath() {
+         return this._shaderPath
```

#### 24. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L485-L486` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1078-L1079) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L485-L486)

```diff
-       toDom(ww) {
-         return ww - this.offsetAtDom(ww)
+       set shaderPath(OO) {
+         this._shaderPath = OO
```

#### 25. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L488-L496` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1081-L1082) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L488-L496)

```diff
-       offsetAtDom(ww) {
-         var Pw, Uw;
-         let Fw = 0,
-           Dw = this.samples.length - 1;
-         for (; Fw < Dw;) {
-           const Pw = Math.ceil((Fw + Dw) / 2);
-           this.samples[Pw].domMs <= ww ? Fw = Pw : Dw = Pw - 1
-         }
-         return null !== (Pw = null === (Uw = this.samples[Fw]) || void 0 === Uw ? void 0 : Uw.offsetMs) && void 0 !== Pw ? Pw : 0
+       get options() {
+         return this._options
```

#### 26. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L498-L560` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1084-L1085) · [Before (L498-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L498-L560)

```diff
-     }
-     const Rw = new Set([Sw.g.MouseMove, Sw.g.MouseInteraction, Sw.g.Scroll, Sw.g.Input, Sw.g.TouchMove, Sw.g.Drag]),
-       Ow = "bloxd-active",
-       Tw = "player_death",
-       Jw = "error",
-       Vw = {
-         $exception: "error",
-         [Jw]: "error",
-         death: "death",
-         [Tw]: "death"
-       };
- 
-     function rw(ww, Pw, Uw) {
-       return function(ww, Pw) {
-         const Uw = [];
-         for (const Fw of ww) {
- ... (47 more removed lines; see GitHub link above)
+       get isMultiview() {
+         return this._multiview
```

#### 27. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L562-L599` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1087-L1088) · [Before (L562-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L562-L599)

```diff
-     }
- 
-     function wP(ww) {
-       var Pw;
-       return ww.type === Sw.d.IncrementalSnapshot && (null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.source) === Sw.g.Scroll
-     }
- 
-     function PP(ww, Pw, Uw) {
-       const Fw = [],
-         Dw = {},
-         uw = (ww, Pw) => {
-           const Uw = Dw[ww];
-           void 0 !== Uw && (Fw.push({
-             startMs: Uw.sinceMs,
-             endMs: Math.min(Pw, Uw.sinceMs + 6e4)
-           }), delete Dw[ww])
- ... (22 more removed lines; see GitHub link above)
+       getClassName() {
+         return "ShaderMaterial"
```

#### 28. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L601-L621` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1090-L1091) · [Before (L601-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L601-L621)

```diff
-       return pw(1 / 0), uw("mouse", 1 / 0), uw("touch", 1 / 0), Fw.sort(((ww, Pw) => ww.startMs - Pw.startMs))
-     }
- 
-     function UP(ww, Pw) {
-       const Uw = [];
-       for (const jw of ww)
-         if (jw.type === Sw.d.Custom) {
-           var Fw;
-           const ww = null === (Fw = jw.data) || void 0 === Fw ? void 0 : Fw.tag,
-             Dw = void 0 === ww ? void 0 : Vw[ww];
-           void 0 !== Dw && Uw.push({
-             kind: Dw,
-             atMs: Pw.toEpoch(jw.timestamp)
-           })
-         } else if (jw.type === Sw.d.Plugin) {
-         var Dw, uw;
- ... (5 more removed lines; see GitHub link above)
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
```

#### 29. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L623-L657` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1093-L1094) · [Before (L623-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L623-L657)

```diff
-       return Uw
-     }
-     const FP = 3e6;
-     class DP {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FP;
-         this.fetchUrls = ww, this.onUrls = Pw, this.wallNowMs = Uw, this.refreshableAfterMs = Fw, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Uw()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const ww = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
- ... (19 more removed lines; see GitHub link above)
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
```

#### 30. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L659-L672` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1096-L1097) · [Before (L659-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L659-L672)

```diff
-     }
-     class uP {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FP;
-         this.source = ww, this.description = Pw, this.wallNowMs = Uw, this.refreshableAfterMs = Fw, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
-       }
-       reset(ww) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const Pw = this.wallNowMs();
-         for (const Uw of ww) this.entries.set(Uw.sequence, {
-           urls: Uw,
-           fetchedAtWallMs: Pw
-         })
+       _checkUniform(OO) {
+         -1 === this._options.uniforms.indexOf(OO) && this._options.uniforms.push(OO)
```

#### 31. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L674-L709` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1099-L1100) · [Before (L674-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L674-L709)

```diff
-       get(ww) {
-         const Pw = this.getFresh(ww);
-         return null !== Pw ? Pw : null === this.source || this.unavailable.has(ww) || this.failedFetches > 0 ? "failed" : "pending"
-       }
-       needs(ww) {
-         return null === this.getFresh(ww) && !this.unavailable.has(ww)
-       }
-       request(ww) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const Pw = ww.filter((ww => this.needs(ww)));
-         Pw.length > 0 && this.fetch(this.source, Pw.slice(0, this.source.maxSequences))
-       }
-       destroy() {
-         this.destroyed = !0
-       }
-       getFresh(ww) {
- ... (20 more removed lines; see GitHub link above)
+       setTexture(OO, DO) {
+         return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._textures[OO] = DO, this
```

#### 32. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L711-L751` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1102-L1103) · [Before (L711-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L711-L751)

```diff
-     }
-     class jP {
-       constructor(ww, Pw, Uw, Fw) {
-         let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           jw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FP;
-         this.load = Pw, this.onLoaded = Uw, this.onFailed = Fw, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pP([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ww].sort(((ww, Pw) => ww.startMs - Pw.startMs)).map((ww => ({
-           chunk: ww,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new uP(Dw, "telemetry URLs", uw, jw), this.urls.reset(KP(ww))
-       }
-       get telemetry() {
-         return this.merged
-       }
- ... (25 more removed lines; see GitHub link above)
+       setInternalTexture(OO, DO) {
+         return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._internalTextures[OO] = DO, this
```

#### 33. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L753-L758` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1105-L1106) · [Before (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L753-L758)

```diff
-       replaceUrls(ww) {
-         this.urls.reset(KP(ww));
-         for (const Pw of this.chunks) {
-           const Uw = ww.find((ww => ww.startMs === Pw.chunk.startMs && ww.endMs === Pw.chunk.endMs));
-           void 0 !== Uw && (Pw.chunk = Uw, "failed" === Pw.status && (Pw.status = "idle"))
-         }
+       removeTexture(OO) {
+         delete this._textures[OO]
```

#### 34. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L760-L761` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1108-L1109) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       setTextureArray(OO, DO) {
+         return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._checkUniform(OO), this._textureArrays[OO] = DO, this
```

#### 35. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L763-L814` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1111-L1112) · [Before (L763-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L763-L814)

```diff
-       getUrl(ww) {
-         var Pw;
-         if (void 0 === ww.sequence) return null !== (Pw = ww.url) && void 0 !== Pw ? Pw : null;
-         const Uw = this.urls.get(ww.sequence);
-         return "string" === typeof Uw ? null : Uw.url
-       }
-       startLoad(ww, Pw, Uw) {
-         ww.status = "loading", ww.attempts++, this.loading++, Uw(Pw).then((Pw => {
-           this.destroyed || (ww.status = "loaded", ww.telemetry = Pw, this.merge(), this.onLoaded())
-         })).catch((Pw => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ww.chunk.startMs}-${ww.chunk.endMs}.`, Pw), ww.status = ww.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
-       }
-       merge() {
- ... (36 more removed lines; see GitHub link above)
+       setExternalTexture(OO, DO) {
+         return -1 === this._options.externalTextures.indexOf(OO) && this._options.externalTextures.push(OO), this._externalTextures[OO] = DO, this
```

#### 36. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L816-L825` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1114-L1115) · [Before (L816-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L816-L825)

```diff
-     }
- 
-     function pP(ww) {
-       return {
-         inputRecorded: ww.some((ww => ww.keys.length > 0)),
-         frames: ww.flatMap((ww => ww.frames)),
-         states: ww.flatMap((ww => ww.states)),
-         events: ww.flatMap((ww => ww.events)),
-         actions: ww.flatMap((ww => ww.actions)),
-         keys: ww.flatMap((ww => ww.keys))
+       setFloat(OO, DO) {
+         return this._checkUniform(OO), this._floats[OO] = DO, this
```

#### 37. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L827-L838` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1117-L1118) · [Before (L827-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L827-L838)

```diff
-     }
- 
-     function oP(ww, Pw) {
-       const {
-         actions: Uw
-       } = ww;
-       return !ww.inputRecorded || Uw.length > 0 && Uw[0].atMs <= Pw.startMs + 1 ? ww : {
-         ...ww,
-         actions: [{
-           atMs: Pw.startMs,
-           bits: 0
-         }, ...Uw]
+       setInt(OO, DO) {
+         return this._checkUniform(OO), this._ints[OO] = DO, this
```

#### 38. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L840-L849` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1120-L1121) · [Before (L840-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L840-L849)

```diff
-     }
- 
-     function LP(ww, Pw) {
-       const Uw = ww.actions.at(-1);
-       return void 0 === Uw || 0 === Uw.bits ? ww : {
-         ...ww,
-         actions: [...ww.actions, {
-           atMs: Pw,
-           bits: 0
-         }]
+       setUInt(OO, DO) {
+         return this._checkUniform(OO), this._uints[OO] = DO, this
```

#### 39. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L851-L992` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1123-L1124) · [Before (L851-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L851-L992)

```diff
-     }
- 
-     function KP(ww) {
-       return ww.flatMap((ww => {
-         let {
-           sequence: Pw,
-           url: Uw
-         } = ww;
-         return void 0 === Pw || void 0 === Uw ? [] : [{
-           sequence: Pw,
-           url: Uw
-         }]
-       }))
-     }
- 
-     function tP(ww, Pw) {
- ... (126 more removed lines; see GitHub link above)
+       setFloats(OO, DO) {
+         return this._checkUniform(OO), this._floatsArrays[OO] = DO, this
```

#### 40. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L994-L1108` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1126-L1127) · [Before (L994-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L994-L1108)

```diff
-       record(ww) {
-         if (ww.type === Sw.d.FullSnapshot) this.addedAt.clear();
-         else if (ww.type === Sw.d.IncrementalSnapshot && ww.data.source === Sw.g.Mutation) {
-           for (const {
-               id: Pw
-             }
-             of ww.data.removes) this.addedAt.delete(Pw);
-           for (const {
-               node: Pw
-             }
-             of ww.data.adds) this.addedAt.set(Pw.id, ww.timestamp)
-         }
-       }
-     }
-     const EP = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       ZP = new Set(["srcset", "imagesrcset"]),
- ... (99 more removed lines; see GitHub link above)
+       setColor3(OO, DO) {
+         return this._checkUniform(OO), this._colors3[OO] = DO, this
```

#### 41. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1110-L1124` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1129-L1130) · [Before (L1110-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1110-L1124)

```diff
-       return Pw
-     }
- 
-     function SP(ww, Pw) {
-       const Uw = (ww, Fw) => {
-         if (null === ww || "object" !== typeof ww) return;
-         const Dw = ww;
-         if (Pw(Dw, Fw), Array.isArray(Dw.childNodes))
-           for (const Pw of Dw.childNodes) Uw(Pw, Dw.id)
-       };
-       for (const Fw of ww) {
-         const ww = Fw.data;
-         if (Fw.type === Sw.d.FullSnapshot) Uw(null === ww || void 0 === ww ? void 0 : ww.node, null);
-         else if (Fw.type === Sw.d.IncrementalSnapshot && Array.isArray(null === ww || void 0 === ww ? void 0 : ww.adds))
-           for (const Pw of ww.adds) Uw(null === Pw || void 0 === Pw ? void 0 : Pw.node, null === Pw || void 0 === Pw ? void 0 : Pw.parentId)
+       setColor3Array(OO, DO) {
+         return this._checkUniform(OO), this._colors3Arrays[OO] = DO.reduce(((OO, DO) => (OO.push(DO.r, DO.g, DO.b), OO)), []), this
```

#### 42. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1126-L1198` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1132-L1133) · [Before (L1126-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1126-L1198)

```diff
-     }
- 
-     function iP(ww) {
-       const Pw = new Set,
-         Uw = [];
-       SP(ww, ((ww, Fw) => {
-         let {
-           id: Dw,
-           tagName: uw
-         } = ww;
-         "number" === typeof Dw && ("string" === typeof uw && "style" === uw.toLowerCase() && Pw.add(Dw), Uw.push({
-           id: Dw,
-           parentId: Fw
-         }))
-       }));
-       const Fw = new Set;
- ... (57 more removed lines; see GitHub link above)
+       setColor4(OO, DO) {
+         return this._checkUniform(OO), this._colors4[OO] = DO, this
```

#### 43. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1200-L1250` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1135-L1136) · [Before (L1200-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1200-L1250)

```diff
-       return Uw
-     }
- 
-     function JP(ww, Pw, Uw) {
-       var Fw;
-       if ("string" === typeof ww) {
-         if (!Pw) return ww;
-         const Fw = function(ww) {
-           return ww.replace(RP, "$1-webkit-mask-clip: $3; $2")
-         }(ww);
-         return null === Uw.pointer ? Fw : function(ww, Pw) {
-           return ww.replace(CP, (ww => ww.replace(yP, ((ww, Uw, Fw) => {
-             const Dw = Uw.toLowerCase(),
-               uw = kP[Pw][Dw];
-             if (void 0 === Fw) return "none" === uw ? vP : GP;
-             const jw = Fw.toLowerCase();
- ... (35 more removed lines; see GitHub link above)
+       setColor4Array(OO, DO) {
+         return this._checkUniform(OO), this._colors4Arrays[OO] = DO.reduce(((OO, DO) => (OO.push(DO.r, DO.g, DO.b, DO.a), OO)), []), this
```

#### 44. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1252-L1309` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1138-L1139) · [Before (L1252-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1252-L1309)

```diff
-       return null !== (Fw = pw) && void 0 !== Fw ? Fw : Dw
-     }
-     const VP = "brv-styles",
-       rP = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       IP = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class XP {
-       static create(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
-         if (!Pw.some((ww => ww.type === Sw.d.FullSnapshot))) return null;
-         const ow = function(ww, Pw) {
-           const Uw = {
-             sheets: TP(ww),
-             styleTextIds: iP(ww),
-             pointer: Pw
-           };
-           return ww.map((ww => {
-             if (ww.type !== Sw.d.FullSnapshot && ww.type !== Sw.d.IncrementalSnapshot) return ww;
- ... (42 more removed lines; see GitHub link above)
+       setVector2(OO, DO) {
+         return this._checkUniform(OO), this._vectors2[OO] = DO, this
```

#### 45. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1311-L1313` → after: `L1141-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1141-L1142) · [Before (L1311-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1311-L1313)

```diff
-       sync(ww, Pw) {
-         const Uw = this.domOffsetAt(ww);
-         Pw ? this.replayer.play(Uw) : this.replayer.pause(Uw), this.lastDomCheckMs = performance.now()
+       setVector3(OO, DO) {
+         return this._checkUniform(OO), this._vectors3[OO] = DO, this
```

#### 46. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1315-L1316` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1144-L1145) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1315-L1316)

```diff
-       update(ww, Pw, Uw) {
-         Uw - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Uw, this.placeVideoOverCanvas()), Pw && Uw - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Uw, this.checkDrift(ww))
+       setVector4(OO, DO) {
+         return this._checkUniform(OO), this._vectors4[OO] = DO, this
```

#### 47. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1318-L1321` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1147-L1148) · [Before (L1318-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1318-L1321)

```diff
-       setSpeed(ww) {
-         this.replayer.setConfig({
-           speed: ww
-         })
+       setQuaternion(OO, DO) {
+         return this._checkUniform(OO), this._quaternions[OO] = DO, this
```

#### 48. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1323-L1324` → after: `L1150-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1150-L1151) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1323-L1324)

```diff
-       invalidateCanvasRect() {
-         this.lastCanvasRectMs = -1 / 0
+       setQuaternionArray(OO, DO) {
+         return this._checkUniform(OO), this._quaternionsArrays[OO] = DO.reduce(((OO, DO) => (DO.toArray(OO, OO.length), OO)), []), this
```

#### 49. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1326-L1327` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1153-L1154) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1326-L1327)

```diff
-       destroy() {
-         this.replayer.destroy()
+       setMatrix(OO, DO) {
+         return this._checkUniform(OO), this._matrices[OO] = DO, this
```

#### 50. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1329-L1330` → after: `L1156-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1156-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1156-L1162) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1329-L1330)

```diff
-       domOffsetAt(ww) {
-         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ww)) - this.firstDomMs)
+       setMatrices(OO, DO) {
+         this._checkUniform(OO);
+         const MO = new Float32Array(16 * DO.length);
+         for (let TO = 0; TO < DO.length; TO++) {
+           DO[TO].copyToArray(MO, 16 * TO)
+         }
+         return this._matrixArrays[OO] = MO, this
```

#### 51. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1332-L1334` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1164-L1165) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1332-L1334)

```diff
-       checkDrift(ww) {
-         const Pw = this.domOffsetAt(ww);
-         Pw >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Pw) > 400 && this.replayer.play(Pw)
+       setMatrix3x3(OO, DO) {
+         return this._checkUniform(OO), this._matrices3x3[OO] = DO, this
```

#### 52. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1336-L1346` → after: `L1167-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1167-L1168) · [Before (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1336-L1346)

```diff
-       placeVideoOverCanvas() {
-         const ww = this.replayer.iframe.contentDocument,
-           Pw = null === ww ? null : function(ww, Pw) {
-             for (const Uw of Pw) {
-               const Pw = ww.querySelector(Uw);
-               if (null !== Pw) return Pw
-             }
-             return null
-           }(ww, this.canvasSelectors),
-           Uw = this.videoLayer.element;
-         null !== Pw ? (Uw.previousSibling !== Pw && Pw.after(Uw), Uw.style.display = "", Uw.style.left = `${Pw.offsetLeft}px`, Uw.style.top = `${Pw.offsetTop}px`, Uw.style.width = `${Pw.offsetWidth}px`, Uw.style.height = `${Pw.offsetHeight}px`) : Uw.style.display = "none"
+       setMatrix2x2(OO, DO) {
+         return this._checkUniform(OO), this._matrices2x2[OO] = DO, this
```

#### 53. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1348-L1357` → after: `L1170-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1170-L1171) · [Before (L1348-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1348-L1357)

```diff
-     }
-     const NP = {
-       width: 1280,
-       height: 720
-     };
-     class bP {
-       constructor(ww, Pw) {
-         this.root = ww, this.onViewportChanged = Pw, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ww.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ww)
+       setArray2(OO, DO) {
+         return this._checkUniform(OO), this._vectors2Arrays[OO] = DO, this
```

#### 54. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1359-L1361` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1173-L1174) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1359-L1361)

```diff
-       setViewport(ww) {
-         var Pw;
-         null === ww || ww.width <= 0 || ww.height <= 0 || ww.width === (null === (Pw = this.viewport) || void 0 === Pw ? void 0 : Pw.width) && ww.height === this.viewport.height || (this.viewport = ww, this.element.style.width = `${ww.width}px`, this.element.style.height = `${ww. … [truncated]
+       setArray3(OO, DO) {
+         return this._checkUniform(OO), this._vectors3Arrays[OO] = DO, this
```

#### 55. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1363-L1364` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1176-L1177) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1363-L1364)

```diff
-       destroy() {
-         this.resizeObserver.disconnect(), this.element.remove()
+       setArray4(OO, DO) {
+         return this._checkUniform(OO), this._vectors4Arrays[OO] = DO, this
```

#### 56. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1366-L1373` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1179-L1180) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1366-L1373)

```diff
-       fit() {
-         var ww;
-         const Pw = null !== (ww = this.viewport) && void 0 !== ww ? ww : NP,
-           Uw = this.root.getBoundingClientRect(),
-           Fw = Math.min(Uw.width / Pw.width, Uw.height / Pw.height),
-           Dw = (Uw.width - Pw.width * Fw) / 2,
-           uw = (Uw.height - Pw.height * Fw) / 2;
-         this.element.style.transform = `translate(${Dw}px, ${uw}px) scale(${Fw})`
+       setUniformBuffer(OO, DO) {
+         return -1 === this._options.uniformBuffers.indexOf(OO) && this._options.uniformBuffers.push(OO), this._uniformBuffers[OO] = DO, this
```

#### 57. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1375-L1394` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1182-L1183) · [Before (L1375-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1375-L1394)

```diff
-     }
-     class wU {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FP;
-         this.urls = void 0, this.urls = new uP(ww, "video URLs", Pw, Uw)
-       }
-       reset(ww) {
-         this.urls.reset(ww.flatMap((ww => {
-           var Pw;
-           return null !== (Pw = function(ww) {
-             return "url" in ww ? null === ww.url ? null : {
-               sequence: ww.sequence,
-               url: ww.url
-             } : void 0 === ww.partUrls ? null : {
-               sequence: ww.sequence,
- ... (4 more removed lines; see GitHub link above)
+       setTextureSampler(OO, DO) {
+         return -1 === this._options.samplerObjects.indexOf(OO) && this._options.samplerObjects.push(OO), this._textureSamplers[OO] = DO, this
```

#### 58. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1396-L1397` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1185-L1186) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1396-L1397)

```diff
-       get(ww) {
-         return this.urls.get(ww)
+       setStorageBuffer(OO, DO) {
+         return -1 === this._options.storageBuffers.indexOf(OO) && this._options.storageBuffers.push(OO), this._storageBuffers[OO] = DO, this
```

#### 59. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1399-L1402` → after: `L1188-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1188-L1191) · [Before (L1399-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1399-L1402)

```diff
-       update(ww, Pw, Uw) {
-         this.urls.request(function(ww, Pw, Uw, Fw) {
-           return ww.filter((ww => ww.endMs > Pw && ww.startMs < Pw + Uw && Fw(ww.sequence))).map((ww => ww.sequence))
-         }(ww, Pw, 12e4 * Math.max(1, Uw), (ww => this.urls.needs(ww))))
+       setDefine(OO, DO) {
+         const MO = OO.trimEnd() + " ",
+           TO = this.options.defines.findIndex((DO => DO === OO || DO.startsWith(MO)));
+         return TO >= 0 && this.options.defines.splice(TO, 1), ("boolean" !== typeof DO || DO) && this.options.defines.push(MO + DO), this
```

#### 60. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1404-L1405` → after: `L1193-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1193-L1194) · [Before (L1404-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1404-L1405)

```diff
-       destroy() {
-         this.urls.destroy()
+       isReadyForSubMesh(OO, DO, MO) {
+         return this.isReady(OO, MO, DO)
```

#### 61. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1407-L1422` → after: `L1196-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1196-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1196-L1200) · [Before (L1407-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1407-L1422)

```diff
-     }
-     async function PU(ww, Pw, Uw) {
-       const Fw = [];
-       let Dw = ww.length,
-         uw = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, ww.length)
-       }, (() => (async () => {
-         for (; uw < Dw;) {
-           const pw = uw++;
-           try {
-             Fw[pw] = await Pw(ww[pw], Uw)
-           } catch (jw) {
-             if (Uw.aborted) throw jw;
-             console.warn(`Replay video part ${pw} failed to load; playing the parts before it.`, jw), Dw = Math.min(Dw, pw)
-           }
+       isReady(OO, DO, MO) {
+         const TO = MO && this._storeEffectOnSubMeshes;
+         if (this.isFrozen) {
+           const OO = TO ? MO._drawWrapper : this._drawWrapper;
+           if (OO.effect && OO._wasPreviouslyReady && OO._wasPreviouslyUsingInstances === DO) return !0
```

#### 62. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1424-L1522` → after: `L1202-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1202-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1202-L1214) · [Before (L1424-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1424-L1522)

```diff
-       })()))), Fw.slice(0, Dw)
-     }
- 
-     function UU(ww) {
-       const Pw = [];
-       let Uw = 0;
-       for (const Kw of ww) Pw.push(Uw), Uw += Kw.byteLength;
-       let Fw = 0;
-       const Dw = Uw => {
-           for (; Pw[Fw] > Uw;) Fw--;
-           for (; Fw + 1 < Pw.length && Pw[Fw + 1] <= Uw;) Fw++;
-           return ww[Fw][Uw - Pw[Fw]]
-         },
-         uw = ww => Dw(ww) * 2 ** 24 + 65536 * Dw(ww + 1) + 256 * Dw(ww + 2) + Dw(ww + 3);
-       let jw = 0,
-         pw = !1,
- ... (83 more removed lines; see GitHub link above)
+         const HO = this.iG(),
+           IO = HO.Dp(),
+           uO = [],
+           kO = [];
+         let QO = null,
+           gO = this._shaderPath,
+           XO = this._options.uniforms,
+           pO = this._options.uniformBuffers,
+           wO = this._options.samplers;
+         IO.getCaps().multiview && HO.activeCamera && HO.activeCamera.outputRenderTarget && HO.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, uO.push("#define MULTIVIEW"), -1 !== XO.indexOf("viewProjection") && -1 === XO.indexOf("viewProjectionR") &&  … [truncated]
+         for (let SO = 0; SO < this._options.defines.length; SO++) {
+           const OO = 0 === this._options.defines[SO].indexOf("#define") ? this._options.defines[SO] : `#define ${this._options.defines[SO]}`;
+           uO.push(OO)
```

#### 63. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1524-L1658` → after: `L1216-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1216-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1216-L1297) · [Before (L1524-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1524-L1658)

```diff
-       }
-       return null
-     }
- 
-     function oU(ww, Pw) {
-       return (Pw - ww.startMs) / 1e3
-     }
- 
-     function LU(ww) {
-       return Math.max(.4, .1 * ww)
-     }
- 
-     function KU(ww) {
-       return Math.max(.0625, Math.min(16, ww))
-     }
-     class tU {
- ... (119 more removed lines; see GitHub link above)
+         for (let SO = 0; SO < this._options.attributes.length; SO++) kO.push(this._options.attributes[SO]);
+         if (OO && OO.isVerticesDataPresent(SO.l.ColorKind) && (-1 === kO.indexOf(SO.l.ColorKind) && kO.push(SO.l.ColorKind), uO.push("#define VERTEXCOLOR")), DO && (uO.push("#define INSTANCES"), (0, EO.ob)(kO, this._materialHelperNeedsPreviousMatrices), OO?.hasThinInstances && (u … [truncated]
+           kO.push(SO.l.MatricesIndicesKind), kO.push(SO.l.MatricesWeightsKind), OO.numBoneInfluencers > 4 && (kO.push(SO.l.MatricesIndicesExtraKind), kO.push(SO.l.MatricesWeightsExtraKind));
+           const DO = OO.skeleton;
+           uO.push("#define NUM_BONE_INFLUENCERS " + OO.numBoneInfluencers), QO = new LO.b, QO.addCPUSkinningFallback(0, OO), DO.isUsingTextureForMatrices ? (uO.push("#define BONETEXTURE"), -1 === XO.indexOf("boneTextureInfo") && XO.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+         } else uO.push("#define NUM_BONE_INFLUENCERS 0");
+         let CO = 0;
+         const ZO = OO ? OO.morphTargetManager : null;
+         if (ZO) {
+           const DO = -1 !== uO.indexOf("#define UV1"),
+             MO = -1 !== uO.indexOf("#define UV2"),
+             TO = -1 !== uO.indexOf("#define TANGENT"),
+             SO = -1 !== uO.indexOf("#define NORMAL"),
+             HO = -1 !== uO.indexOf("#define VERTEXCOLOR");
+           CO = (0, EO.O)(ZO, uO, kO, OO, !0, SO, TO, DO, MO, HO), ZO.isUsingTextureForTargets && (-1 === XO.indexOf("morphTargetTextureIndices") && XO.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+         } else uO.push("#define NUM_MORPH_INFLUENCERS 0");
+ ... (66 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1660-L1695` → after: `L1299-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1299-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1299-L1313) · [Before (L1660-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1660-L1695)

```diff
-         }({
-           targetS: Pw,
-           currentS: Uw.currentTime,
-           playing: uw,
-           speed: Dw,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === jw.kind) {
-           const Pw = this.seekLatencyS * Dw,
-             pw = Fw ? uw ? Math.min(Pw, LU(Dw) / 2) : Pw : 0;
-           ww.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, uw && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Uw.currentTime = Math.max(0, jw.mediaTimeS + pw)
-         } else "rate" === jw.kind && Math.abs(Uw.playbackRate - jw.playbackRate) > .001 && (Uw.playbackRate = jw.playbackRate);
-         uw && Uw.paused && Uw.currentTime < Uw.duration ? (Uw.playbackRate = KU(Dw), Uw.play().catch((ww => {
-           console.warn("Replay video refused to play.", ww)
-         }))) : uw || Uw.paused || Uw.pause()
-       }
- ... (20 more removed lines; see GitHub link above)
+         const aO = DO && SO ? this._mustRebind(IO, HO, TO, DO.visibility) : IO.getCachedMaterial() !== this;
+         if (HO && aO) {
+           let OO;
+           for (OO in kO || -1 === this._options.uniforms.indexOf("view") || HO.setMatrix("view", IO.getViewMatrix()), kO || -1 === this._options.uniforms.indexOf("projection") || HO.setMatrix("projection", IO.getProjectionMatrix()), kO || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (OO in this._internalTextures) HO._bindTexture(OO, this._internalTextures[OO]);
+           for (OO in this._textureArrays) HO.setTextureArray(OO, this._textureArrays[OO]);
+           for (OO in this._ints) HO.setInt(OO, this._ints[OO]);
+           for (OO in this._uints) HO.setUInt(OO, this._uints[OO]);
+           for (OO in this._floats) HO.setFloat(OO, this._floats[OO]);
+           for (OO in this._floatsArrays) HO.setArray(OO, this._floatsArrays[OO]);
+           for (OO in this._colors3) HO.setColor3(OO, this._colors3[OO]);
+           for (OO in this._colors3Arrays) HO.setArray3(OO, this._colors3Arrays[OO]);
+           for (OO in this._colors4) {
+             const DO = this._colors4[OO];
+             HO.setFloat4(OO, DO.r, DO.g, DO.b, DO.a)
```

#### 65. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1697-L1748` → after: `L1315-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1315-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1315-L1330) · [Before (L1697-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1697-L1748)

```diff
-         })), Dw.addEventListener("loadeddata", (() => {
-           this.slots.get(ww.sequence) === uw && this.failed.delete(ww.sequence)
-         })), Dw.addEventListener("error", (() => {
-           this.slots.get(ww.sequence) === uw && (console.error(`Replay video segment ${ww.sequence} failed to load.`, Dw.error), this.markFailed(ww))
-         })), this.watchFrames(uw), this.element.appendChild(Dw), this.slots.set(ww.sequence, uw), uw
-       }
-       loadParts(ww, Pw) {
-         this.blobs.load(ww.segment.sequence, Pw, ww.abort.signal).then((Pw => {
-           if (this.slots.get(ww.segment.sequence) === ww) return null === Pw ? (console.error(`Replay video segment ${ww.segment.sequence} has no playable parts.`), void this.markFailed(ww.segment)) : void this.playBlob(ww, Pw)
-         }), (Pw => {
-           this.slots.get(ww.segment.sequence) === ww && (console.error(`Replay video segment ${ww.segment.sequence} failed to load.`, Pw), this.markFailed(ww.segment))
-         }))
-       }
-       playBlob(ww, Pw) {
-         ww.objectUrl = URL.createObjectURL(Pw), ww.video.src = ww.objectUrl
-       }
- ... (36 more removed lines; see GitHub link above)
+           for (OO in this._colors4Arrays) HO.setArray4(OO, this._colors4Arrays[OO]);
+           for (OO in this._vectors2) HO.setVector2(OO, this._vectors2[OO]);
+           for (OO in this._vectors3) HO.setVector3(OO, this._vectors3[OO]);
+           for (OO in this._vectors4) HO.setVector4(OO, this._vectors4[OO]);
+           for (OO in this._quaternions) HO.setQuaternion(OO, this._quaternions[OO]);
+           for (OO in this._matrices) HO.setMatrix(OO, this._matrices[OO]);
+           for (OO in this._matrixArrays) HO.setMatrices(OO, this._matrixArrays[OO]);
+           for (OO in this._matrices3x3) HO.setMatrix3x3(OO, this._matrices3x3[OO]);
+           for (OO in this._matrices2x2) HO.setMatrix2x2(OO, this._matrices2x2[OO]);
+           for (OO in this._vectors2Arrays) HO.setArray2(OO, this._vectors2Arrays[OO]);
+           for (OO in this._vectors3Arrays) HO.setArray3(OO, this._vectors3Arrays[OO]);
+           for (OO in this._vectors4Arrays) HO.setArray4(OO, this._vectors4Arrays[OO]);
+           for (OO in this._quaternionsArrays) HO.setArray4(OO, this._quaternionsArrays[OO]);
+           for (OO in this._uniformBuffers) {
+             const DO = this._uniformBuffers[OO].getBuffer();
+             DO && HO.bindUniformBuffer(DO, OO)
```

#### 66. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1750-L1784` → after: `L1332-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1332-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1332-L1348) · [Before (L1750-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1750-L1784)

```diff
-           this.lastPresented = {
-             slot: ww,
-             mediaTimeS: Dw.mediaTime,
-             clockMediaTimeS: pw
-           }, Pw.requestVideoFrameCallback(Uw)
-         };
-         Pw.requestVideoFrameCallback(Uw)
-       }
-     }
-     const eU = 1 / 30,
-       QU = ["#noa-canvas", "#noa-container"];
-     class hU {
-       constructor(ww, Pw) {
-         var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
-         let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           const MO = IO.Dp(),
+             uO = MO.setExternalTexture;
+           if (uO)
+             for (OO in this._externalTextures) uO.call(MO, OO, this._externalTextures[OO]);
+           const aO = MO.setTextureSampler;
+           if (aO)
+             for (OO in this._textureSamplers) aO.call(MO, OO, this._textureSamplers[OO]);
+           const QO = MO.setStorageBuffer;
+           if (QO)
+             for (OO in this._storageBuffers) QO.call(MO, OO, this._storageBuffers[OO])
+         }
+         if (HO && DO && (aO || !this.isFrozen)) {
+           (0, EO.v)(DO, HO), DO.morphTargetManager && DO.morphTargetManager.isUsingTextureForTargets && DO.morphTargetManager._bind(HO);
+           const OO = DO.bakedVertexAnimationManager;
+           if (OO && OO.isEnabled) {
+             const OO = SO ? TO._drawWrapper : this._drawWrapper;
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1817-L1827` → after: `L1362-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1362-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1362-L1372) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1817-L1827)

```diff
-       getState() {
-         const ww = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ww),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ww),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       hasTexture(OO) {
+         if (super.hasTexture(OO)) return !0;
+         for (const MO in this._textures)
+           if (this._textures[MO] === OO) return !0;
+         const DO = OO.getInternalTexture();
+         for (const MO in this._internalTextures)
+           if (this._internalTextures[MO] === DO) return !0;
+         for (const MO in this._textureArrays) {
+           const DO = this._textureArrays[MO];
+           for (let MO = 0; MO < DO.length; MO++)
+             if (DO[MO] === OO) return !0
```

#### 68. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1830-L1831` → after: `L1376-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1376-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1376-L1416) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+       clone(OO) {
+         const DO = kO.d.Clone((() => new XO(OO, this.iG(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         DO.name = OO, DO.id = OO, "object" === typeof DO._shaderPath && (DO._shaderPath = {
+           ...DO._shaderPath
+         }), this._options = {
+           ...this._options
+         };
+         const MO = Object.keys(this._options);
+         for (const TO of MO) {
+           const OO = this._options[TO];
+           Array.isArray(OO) && (this._options[TO] = OO.slice(0))
+         }
+         this.stencil.copyTo(DO.stencil);
+         for (const TO in this._textures) DO.setTexture(TO, this._textures[TO]);
+         for (const TO in this._internalTextures) DO.setInternalTexture(TO, this._internalTextures[TO]);
+         for (const TO in this._textureArrays) DO.setTextureArray(TO, this._textureArrays[TO]);
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1833-L1834` → after: `L1418-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1418-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1418-L1474) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+       dispose(OO, DO, MO) {
+         if (DO) {
+           let OO;
+           for (OO in this._textures) this._textures[OO].dispose();
+           for (OO in this._internalTextures) this._internalTextures[OO].dispose();
+           for (OO in this._textureArrays) {
+             const DO = this._textureArrays[OO];
+             for (let OO = 0; OO < DO.length; OO++) DO[OO].dispose()
+           }
+         }
+         this._textures = {}, this._internalTextures = {}, super.dispose(OO, DO, MO)
+       }
+       serialize() {
+         const OO = kO.d.Serialize(this);
+         let DO;
+         for (DO in OO.customType = "BABYLON.ShaderMaterial", OO.uniqueId = this.uniqueId, OO.options = this._options, OO.shaderPath = this._shaderPath, OO.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, OO.stencil = this.stencil.serialize(), OO.textures = {}, this._texture … [truncated]
+ ... (41 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1836-L1837` → after: `L1476-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1476-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1476-L1481) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+     }
+     XO.SnippetUrl = "https://snippet.babylonjs.com";
+     var pO, wO, CO = MO(43074);
+     class ZO extends HO.d {
+       _isShaderMaterial(OO) {
+         return !!OO && "ShaderMaterial" === OO.getClassName()
```

#### 71. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1839-L1840` → after: `L1483-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1483-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1483-L1504) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       constructor(OO) {
+         let DO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           HO = arguments.length > 5 ? arguments[5] : void 0,
+           IO = arguments.length > 6 ? arguments[6] : void 0,
+           uO = arguments.length > 7 ? arguments[7] : void 0;
+         super(OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, DO, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HO, this.useVertexAlpha = IO, this.color = new  … [truncated]
+         const kO = {
+           attributes: [SO.l.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? kO.defines.push("#define VERTEXALPHA") : kO.needAlphaBlending = !1, this.useVertexColor ? (kO.defines.push("#define VERTEXCOLOR"), kO.attributes.push(SO.l.ColorKind)) : (kO.uniforms.push("color"), this._color4 = new TO.e), uO) this.material = uO;
+         else {
+ ... (6 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1842-L1843` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1506-L1507) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+       getClassName() {
+         return "LinesMesh"
```

#### 73. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1845-L1846` → after: `L1509-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1509-L1510) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 74. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1848-L1849` → after: `L1512-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1512-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1512-L1516) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1848-L1849)

```diff
-       seekToPosition(ww) {
-         this.seekToTime(this.timeline.toTime(ww))
+       set material(OO) {
+         const DO = this.material;
+         if (DO === OO) return;
+         const MO = DO && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(OO), MO && DO?.dispose()
```

#### 75. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1851-L1852` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1518-L1519) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1851-L1852)

```diff
-       seekBy(ww) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ww)
+       _setInternalMaterial(OO) {
+         this._setMaterial(OO), this.material && (this.material.fillMode = uO.e.LineListDrawMode, this.material.disableLighting = !0)
```

#### 76. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1854-L1855` → after: `L1521-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1521-L1522) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1854-L1855)

```diff
-       stepFrame(ww) {
-         this.clock.pause(), this.seekBy(ww * eU * 1e3)
+       get checkCollisions() {
+         return !1
```

#### 77. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1857-L1859` → after: `L1524-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1524-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1524-L1536) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1857-L1859)

```diff
-       setSpeed(ww) {
-         var Pw;
-         this.clock.setSpeed(ww), null === (Pw = this.domLayer) || void 0 === Pw || Pw.setSpeed(ww), this.emit()
+       set checkCollisions(OO) {}
+       _bind(OO, DO) {
+         if (!this._geometry) return this;
+         const MO = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(DO, MO) : this._geometry._bind(DO, MO, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: OO,
+             g: DO,
+             b: MO
+           } = this.color;
+           this._color4.set(OO, DO, MO, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 78. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1861-L1862` → after: `L1538-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1538-L1541) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1861-L1862)

```diff
-       setSkipInactive(ww) {
-         this.skipInactive = ww, this.emit()
+       _draw(OO, DO, MO) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const TO = this.iG().Dp();
+         return this._unIndexed ? TO.drawArraysType(uO.e.LineListDrawMode, OO.verticesStart, OO.verticesCount, MO) : TO.drawElementsType(uO.e.LineListDrawMode, OO.indexStart, OO.indexCount, MO), this
```

#### 79. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1864-L1867` → after: `L1543-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1543-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1543-L1554) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1864-L1867)

```diff
-       goToChapter(ww) {
-         const Pw = this.clock.timeMs(),
-           Uw = 1 === ww ? this.chapters.find((ww => ww.startMs > Pw + 500)) : this.chapters.findLast((ww => ww.startMs < Pw - 2e3));
-         void 0 !== Uw && this.seekToTime(Uw.startMs)
+       dispose(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || DO) && this.material?.dispose(!1, !1, !0), super.dispose(OO)
+       }
+       clone(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           MO = arguments.length > 2 ? arguments[2] : void 0;
+         if (DO && void 0 === DO._addToSceneRootNodes) {
+           const MO = DO;
+           return MO.source = this, new ZO(OO, this.iG(), MO.parent, MO.source, MO.doNotCloneChildren)
+         }
+         return new ZO(OO, this.iG(), DO, this, MO)
```

#### 80. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1869-L1871` → after: `L1556-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1556-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1556-L1562) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1869-L1871)

```diff
-       destroy() {
-         var ww;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ww = this.domLayer) || void 0 === ww || ww.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       createInstance(OO) {
+         const DO = new KO(OO, this);
+         if (this.JTO) {
+           DO.JTO = {};
+           for (const OO in this.JTO) DO.JTO[OO] = this.JTO[OO]
+         }
+         return DO
```

#### 81. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1873-L1874` → after: `L1564-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1564-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1564-L1565) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1873-L1874)

```diff
-       getNotice(ww) {
-         return this.annotations.isHiddenAt(ww) ? "tabHidden" : this.videoLayer.failedAt(ww) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ww) ? "videoGap" : null : "nothingToShow"
+       serialize(OO) {
+         super.serialize(OO), OO.color = this.color.QMO(), OO.alpha = this.alpha
```

#### 82. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1876-L1891` → after: `L1567-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1567-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1567-L1569) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1876-L1891)

```diff
-       applySkips() {
-         var ww;
-         if (!this.clock.playing) return;
-         const Pw = this.clock.timeMs(),
-           Uw = this.timeline.nextPlayableTime(Pw);
-         if (null === Uw) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const Fw = this.skipInactive ? this.annotations.inactiveRanges.find((ww => Uw >= ww.startMs && Uw < ww.endMs - 500)) : void 0,
-           Dw = null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.endMs) && void 0 !== ww ? ww : Uw;
-         Dw !== Pw && this.seekToTime(Dw)
-       }
-       seekToTime(ww) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ww))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var ww;
-         null === (ww = this.domLayer) || void 0 === ww || ww.sync(this.clock.timeMs(), this.clock.playing)
+       static Parse(OO, DO) {
+         const MO = new ZO(OO.name, DO);
+         return MO.color = TO.c.FromArray(OO.color), MO.alpha = OO.alpha, MO
```

#### 83. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1893-L1894` → after: `L1571-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1571-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1571-L1575) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+     }
+     ZO.ForceGLSL = !1;
+     class KO extends IO.d {
+       constructor(OO, DO) {
+         super(OO, DO), this.intersectionThreshold = DO.intersectionThreshold
```

#### 84. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1896-L1898` → after: `L1577-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1577-L1578) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1896-L1898)

```diff
-       emitState(ww) {
-         this.lastState = ww;
-         for (const Pw of this.listeners) Pw(ww)
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 85. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1901-L2106` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1581) · [Before (L1901-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L1901-L2106)

```diff
-     const EU = 2500,
-       ZU = 5;
- 
-     function gU(ww) {
-       let {
-         label: Pw,
-         held: Uw,
-         wide: Fw = !1
-       } = ww;
-       return (0, Zw.jsx)("span", {
-         className: `brv-key${Uw?" brv-key-held":""}${Fw?" brv-key-wide":""}`,
-         children: Pw
-       })
-     }
-     const WU = [{
-       action: "primary",
- ... (190 more removed lines; see GitHub link above)
+     let UO = !1;
```

#### 86. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L2108-L2711` → after: `L1583-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1583-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/342.js#L1583-L1585) · [Before (L2108-L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/342.js#L2108-L2711)

```diff
-     function HU(ww) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === ww ? document.exitFullscreen() : ww.requestFullscreen()).catch((ww => {
-         console.warn("Couldn't toggle fullscreen.", ww)
-       }))
-     }
- 
-     function qU(ww) {
-       let {
-         data: Pw,
-         className: Uw,
-         autoPlay: Dw = !1,
-         options: uw,
-         labels: jw = aU,
-         onController: pw
-       } = ww;
- ... (588 more removed lines; see GitHub link above)
+     function sO() {
+       UO || (UO = !0, HO.d._LinesMeshParser = (OO, DO) => ZO.Parse(OO, DO))
+     }(pO = ZO.prototype).enableEdgesRendering ?? (pO.enableEdgesRendering = (0, CO.h)("LinesMesh", "enableEdgesRendering")), (wO = KO.prototype).enableEdgesRendering ?? (wO.enableEdgesRendering = (0, CO.h)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L4-L6) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L5-L10)

```diff
-   43596: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => mj,
-       g: () => fj,
-       j: () => Bj,
-       l: () => Lo
+   43707: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => qM
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L12-L40` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L8-L12) · [Before (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L12-L40)

```diff
-     var Fw, Dw = Object.defineProperty,
-       uw = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? Dw(ww, Pw, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Uw
-       }) : ww[Pw] = Uw)(ww, "symbol" !== typeof Pw ? Pw + "" : Pw, Uw),
-       jw = Object.defineProperty,
-       pw = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? jw(ww, Pw, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Uw
-       }) : ww[Pw] = Uw)(ww, "symbol" !== typeof Pw ? Pw + "" : Pw, Uw),
-       ow = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(ow || {});
-     const Lw = {
- ... (13 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO);
+     const IO = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       uO = 3e3;
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L43-L67` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L15-L23) · [Before (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L43-L67)

```diff
-       if (tw[ww]) return tw[ww];
-       const Pw = globalThis[ww],
-         Uw = Pw.prototype,
-         Fw = ww in Lw ? Lw[ww] : void 0,
-         Dw = Boolean(Fw && Fw.every((ww => {
-           var Pw, Fw;
-           return Boolean(null == (Fw = null == (Pw = Object.getOwnPropertyDescriptor(Uw, ww)) ? void 0 : Pw.get) ? void 0 : Fw.toString().includes("[native code]"))
-         }))),
-         uw = ww in Kw ? Kw[ww] : void 0,
-         jw = Boolean(uw && uw.every((ww => {
-           var Pw;
-           return "function" === typeof Uw[ww] && (null == (Pw = Uw[ww]) ? void 0 : Pw.toString().includes("[native code]"))
-         })));
-       if (Dw && jw && !globalThis.Zone) return tw[ww] = Pw.prototype, Pw.prototype;
-       try {
-         const Fw = document.createElement("iframe");
- ... (9 more removed lines; see GitHub link above)
+       return OO.down && OO.inPlay && !OO.bound
+     }
+ 
+     function aO(OO, DO) {
+       let MO = 0,
+         TO = OO.length;
+       for (; MO < TO;) {
+         const SO = MO + TO >> 1;
+         OO[SO].atMs <= DO ? MO = SO + 1 : TO = SO
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L72-L78` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L28-L33) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L72-L78)

```diff
-     function Ew(ww, Pw, Uw) {
-       var Fw, Dw;
-       const uw = null == (Fw = hw[ww]) ? void 0 : Fw[Uw];
-       if (uw) return uw.call(Pw);
-       const jw = Qw(ww),
-         pw = null == (Dw = Object.getOwnPropertyDescriptor(jw, Uw)) ? void 0 : Dw.get;
-       return pw ? ((hw[ww] || (hw[ww] = {}))[Uw] = pw, pw.call(Pw)) : Pw[Uw]
+     function QO(OO) {
+       let {
+         code: DO,
+         unbound: MO
+       } = OO;
+       return `${DO}:${MO}`
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L82-L86` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L36-L37) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L82-L86)

```diff
-     function gw(ww, Pw, Uw) {
-       const Fw = `${ww}.${String(Uw)}`;
-       if (Zw[Fw]) return Zw[Fw].bind(Pw);
-       const Dw = Qw(ww)[Uw];
-       return "function" !== typeof Dw ? Pw[Uw] : (Zw[Fw] = Dw, Dw.bind(Pw))
+     function LO(OO, DO) {
+       return DO[1] - OO[1] || (OO[0] < DO[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L91-L159` → after: `L40-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L40-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L40-L71) · [Before (L91-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L91-L159)

```diff
-       ownerDocument: function(ww) {
-         return Ew("Node", ww, "ownerDocument")
-       },
-       childNodes: function(ww) {
-         return Ew("Node", ww, "childNodes")
-       },
-       parentNode: function(ww) {
-         return Ew("Node", ww, "parentNode")
-       },
-       parentElement: function(ww) {
-         return Ew("Node", ww, "parentElement")
-       },
-       textContent: function(ww) {
-         return Ew("Node", ww, "textContent")
-       },
-       firstChild: function(ww) {
- ... (53 more removed lines; see GitHub link above)
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L163` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L75-L79) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L163)

```diff
-       return ww.nodeType === ww.ELEMENT_NODE
+       var DO;
+       const MO = gO[OO];
+       if (void 0 !== MO) return MO;
+       const TO = null !== (DO = /^(?:Key|Digit)(.)$/.exec(OO)) && void 0 !== DO ? DO : /^Numpad(.+)$/.exec(OO);
+       return null !== TO ? OO.startsWith("Numpad") ? `Num ${TO[1]}` : TO[1] : OO
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L167-L168` → after: `L87-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L87-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L87-L106) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L167-L168)

```diff
-       const Pw = ww && "host" in ww && "mode" in ww && nw.host(ww) || null;
-       return Boolean(Pw && "shadowRoot" in Pw && nw.shadowRoot(Pw) === ww)
+       const DO = Math.max(0, Math.floor(OO / 1e3)),
+         MO = Math.floor(DO / 3600),
+         TO = Math.floor(DO % 3600 / 60),
+         SO = String(DO % 60).padStart(2, "0");
+       return MO > 0 ? `${MO}:${String(TO).padStart(2,"0")}:${SO}` : `${TO}:${SO}`
+     }
+ 
+     function wO(OO, DO) {
+       return getComputedStyle(OO).getPropertyValue(DO).trim()
+     }
+ 
+     function CO(OO, DO) {
+       switch (OO.kind) {
+         case "note":
+           return OO.label;
+         case "hidden":
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L172` → after: `L110-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L110-L127) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(ww)
+       let {
+         draw: DO,
+         className: MO
+       } = OO;
+       const SO = (0, TO.useRef)(null);
+       return (0, TO.useEffect)((() => {
+         const OO = SO.current,
+           MO = OO.getContext("2d");
+         if (null === DO || null === MO) return;
+         const {
+           clientWidth: TO,
+           clientHeight: HO
+         } = OO, IO = window.devicePixelRatio;
+         OO.width = Math.round(TO * IO), OO.height = Math.round(HO * IO), MO.setTransform(IO, 0, 0, IO, 0, 0), DO(MO, TO, HO, OO)
+       }), [DO]), (0, xO.jsx)("canvas", {
+         ref: SO,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L176-L183` → after: `L131-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L131-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L131-L410) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L176-L183)

```diff
-       try {
-         const Uw = ww.rules || ww.cssRules;
-         if (!Uw) return null;
-         let Fw = ww.href;
-         !Fw && ww.ownerNode && (Fw = ww.ownerNode.baseURI);
-         const Dw = Array.from(Uw, (ww => dw(ww, Fw))).join("");
-         return (Pw = Dw).includes(" background-clip: text;") && !Pw.includes(" -webkit-background-clip: text;") && (Pw = Pw.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Pw
-       } catch (Uw) {
+       let {
+         controller: DO,
+         frames: MO,
+         input: SO,
+         markers: HO,
+         inactiveRanges: IO,
+         videoGaps: aO,
+         labels: QO
+       } = OO;
+       const {
+         timeline: gO
+       } = DO, KO = (0, TO.useRef)(null), [UO, sO] = (0, TO.useState)(0), [AO, RO] = (0, TO.useState)(null), jO = (0, TO.useRef)(null), eO = Math.max(1, gO.durationMs);
+       ! function(OO, DO, MO) {
+         (0, TO.useEffect)((() => {
+           let TO = 0,
+             SO = NaN;
+ ... (264 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L186` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L413-L416) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L186)

```diff
-       var Pw
+     }
+ 
+     function dO(OO) {
+       return [...OO].sort(((OO, DO) => OO.startMs - DO.startMs))
```

#### 12. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L190-L214` → after: `L420-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L420-L432) · [Before (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L190-L214)

```diff
-       if (function(ww) {
-           return "styleSheet" in ww
-         }(ww)) {
-         let Pw;
-         try {
-           Pw = lw(ww.styleSheet) || function(ww) {
-             const {
-               cssText: Pw
-             } = ww;
-             if (Pw.split('"').length < 3) return Pw;
-             const Uw = ["@import", `url(${JSON.stringify(ww.href)})`];
-             return "" === ww.layerName ? Uw.push("layer") : ww.layerName && Uw.push(`layer(${ww.layerName})`), ww.supportsText && Uw.push(`supports(${ww.supportsText})`), ww.media.length && Uw.push(ww.media.mediaText), Uw.join(" ") + ";"
-           }(ww)
-         } catch (Uw) {
-           Pw = ww.cssText
-         }
- ... (9 more removed lines; see GitHub link above)
+       let MO = 1 / 0,
+         TO = -1 / 0;
+       const SO = OO => {
+         MO = Math.min(MO, OO), TO = Math.max(TO, OO)
+       };
+       for (const HO of [...OO.videoSegments, ...OO.telemetryChunks]) SO(HO.startMs), SO(HO.endMs);
+       for (const HO of OO.domEvents) SO(DO.toEpoch(HO.timestamp));
+       return MO < TO ? {
+         startMs: MO,
+         endMs: TO
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 13. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L218-L219` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L436-L437) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L218-L219)

```diff
-       constructor() {
-         pw(this, "idNodeMap", new Map), pw(this, "nodeMetaMap", new WeakMap)
+       constructor(OO, DO) {
+         this.wallNowMs = DO, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = OO, this.anchorWallMs = DO()
```

#### 14. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L221-L224` → after: `L439-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L439-L443) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L221-L224)

```diff
-       getId(ww) {
-         var Pw;
-         if (!ww) return -1;
-         return (null == (Pw = this.getMeta(ww)) ? void 0 : Pw.id) ?? -1
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
```

#### 15. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L226-L227` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L445-L446) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L226-L227)

```diff
-       Qy(ww) {
-         return this.idNodeMap.get(ww) || null
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
```

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L229-L230` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L448-L449) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       timeAtWall(OO) {
+         return this.playingState ? this.anchorTimeMs + (OO - this.anchorWallMs) * this.speedState : this.anchorTimeMs
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L232-L233` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L451-L452) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L232-L233)

```diff
-       getMeta(ww) {
-         return this.nodeMetaMap.get(ww) || null
+       play() {
+         this.reanchor(), this.playingState = !0
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L235-L237` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L454-L455) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L235-L237)

```diff
-       removeNodeFromMap(ww) {
-         const Pw = this.getId(ww);
-         this.idNodeMap.delete(Pw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
+       pause() {
+         this.reanchor(), this.playingState = !1
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L239-L240` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L457-L458) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L239-L240)

```diff
-       has(ww) {
-         return this.idNodeMap.has(ww)
+       seek(OO) {
+         this.anchorTimeMs = OO, this.anchorWallMs = this.wallNowMs()
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L242-L243` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L460-L461) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L242-L243)

```diff
-       hasNode(ww) {
-         return this.nodeMetaMap.has(ww)
+       setSpeed(OO) {
+         this.reanchor(), this.speedState = OO
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L245-L247` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L463-L465) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L245-L247)

```diff
-       add(ww, Pw) {
-         const Uw = Pw.id;
-         this.idNodeMap.set(Uw, ww), this.nodeMetaMap.set(ww, Pw)
+       reanchor() {
+         const OO = this.wallNowMs();
+         this.anchorTimeMs = this.timeAtWall(OO), this.anchorWallMs = OO
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L249-L253` → after: `L467-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L467-L478) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L249-L253)

```diff
-       replace(ww, Pw) {
-         const Uw = this.Qy(ww);
-         if (Uw) {
-           const ww = this.nodeMetaMap.get(Uw);
-           ww && this.nodeMetaMap.set(Pw, ww)
+     }
+     const rO = "bloxd-clock";
+     class cO {
+       constructor(OO) {
+         this.samples = void 0, this.samples = [];
+         for (const MO of OO) {
+           var DO;
+           const OO = MO.data;
+           MO.type === fO.c.Custom && (null === OO || void 0 === OO ? void 0 : OO.tag) === rO && "number" === typeof(null === (DO = OO.payload) || void 0 === DO ? void 0 : DO.epochMs) && this.samples.push({
+             domMs: MO.timestamp,
+             offsetMs: OO.payload.epochMs - MO.timestamp
+           })
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L255` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L480-L483) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L255)

```diff
-         this.idNodeMap.set(ww, Pw)
+         this.samples.sort(((OO, DO) => OO.domMs - DO.domMs))
+       }
+       toEpoch(OO) {
+         return OO + this.offsetAtDom(OO)
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L257-L258` → after: `L485-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L485-L496) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       toDom(OO) {
+         return OO - this.offsetAtDom(OO)
+       }
+       offsetAtDom(OO) {
+         var DO, MO;
+         let TO = 0,
+           SO = this.samples.length - 1;
+         for (; TO < SO;) {
+           const DO = Math.ceil((TO + SO) / 2);
+           this.samples[DO].domMs <= OO ? TO = DO : SO = DO - 1
+         }
+         return null !== (DO = null === (MO = this.samples[TO]) || void 0 === MO ? void 0 : MO.offsetMs) && void 0 !== DO ? DO : 0
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L262-L263` → after: `L510-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L510-L535) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L262-L263)

```diff
-     function qw() {
-       return new Hw
+     function oO(OO, DO, MO) {
+       return function(OO, DO) {
+         const MO = [];
+         for (const TO of OO) {
+           let OO = TO.startMs;
+           for (const SO of DO) SO.endMs <= OO || SO.startMs >= TO.endMs || (SO.startMs > OO && MO.push({
+             startMs: OO,
+             endMs: SO.startMs
+           }), OO = Math.max(OO, SO.endMs));
+           OO < TO.endMs && MO.push({
+             startMs: OO,
+             endMs: TO.endMs
+           })
+         }
+         return MO
+       }(function(OO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L267-L276` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L539-L540) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L267-L276)

```diff
-       let {
-         element: Pw,
-         maskInputOptions: Uw,
-         tagName: Fw,
-         type: Dw,
-         value: uw,
-         maskInputFn: jw
-       } = ww, pw = uw || "";
-       const ow = Dw && mw(Dw);
-       return (Uw[Fw.toLowerCase()] || ow && Uw[ow]) && (pw = jw ? jw(pw, Pw) : "*".repeat(pw.length)), pw
+       var DO, MO, TO;
+       return OO.type === fO.c.IncrementalSnapshot ? JO.has(null !== (MO = null === (TO = OO.data) || void 0 === TO ? void 0 : TO.source) && void 0 !== MO ? MO : -1) : OO.type === fO.c.Custom && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.tag) === BO
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L280` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L553-L561) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L280)

```diff
-       return ww.toLowerCase()
+       var DO, MO;
+       const TO = OO.data;
+       if (OO.type !== fO.c.IncrementalSnapshot || (null === TO || void 0 === TO ? void 0 : TO.source) !== fO.f.MouseInteraction) return null;
+       const SO = VO[null !== (DO = TO.type) && void 0 !== DO ? DO : -1],
+         HO = null !== SO && void 0 !== SO ? SO : bO[null !== (MO = TO.type) && void 0 !== MO ? MO : -1];
+       return void 0 === HO ? null : {
+         kind: 1 === TO.pointerType ? "touch" : HO,
+         change: void 0 === SO ? -1 : 1
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L285-L286` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L565-L566) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L285-L286)

```diff
-       const Pw = ww.type;
-       return ww.hasAttribute("data-rr-is-password") ? "password" : Pw ? mw(Pw) : null
+       var DO;
+       return OO.type === fO.c.IncrementalSnapshot && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.source) === fO.f.Scroll
```

#### 29. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L289-L294` → after: `L569-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L569-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L569-L599) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L289-L294)

```diff
-     function zw(ww, Pw) {
-       let Uw;
-       try {
-         Uw = new URL(ww, Pw ?? window.location.href)
-       } catch (Dw) {
-         return null
+     function OD(OO, DO, MO) {
+       const TO = [],
+         SO = {},
+         HO = (OO, DO) => {
+           const MO = SO[OO];
+           void 0 !== MO && (TO.push({
+             startMs: MO.sinceMs,
+             endMs: Math.min(DO, MO.sinceMs + 6e4)
+           }), delete SO[OO])
+         };
+       let IO = 0;
+       const uO = OO => {
+         for (; IO < MO.length && MO[IO].startMs <= OO; IO++) HO("mouse", MO[IO].startMs), HO("touch", MO[IO].startMs)
+       };
+       for (const kO of OO) {
+         const OO = DO.toEpoch(kO.timestamp);
+ ... (15 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L296-L297` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L601) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L296-L297)

```diff
-       const Fw = Uw.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == Fw ? void 0 : Fw[1]) ?? null
+       return uO(1 / 0), HO("mouse", 1 / 0), HO("touch", 1 / 0), TO.sort(((OO, DO) => OO.startMs - DO.startMs))
```

#### 31. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L305-L319` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L605-L623) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L305-L319)

```diff
-       return (ww || "").replace(Yw, ((ww, Uw, Fw, Dw, uw, jw) => {
-         const pw = Fw || uw || jw,
-           ow = Uw || Dw || "";
-         if (!pw) return ww;
-         if (Sw.test(pw) || iw.test(pw)) return `url(${ow}${pw}${ow})`;
-         if (kw.test(pw)) return `url(${ow}${pw}${ow})`;
-         if ("/" === pw[0]) return `url(${ow}${function(ww){let Pw="";return Pw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],Pw=Pw.split("?")[0],Pw}(Pw)+pw}${ow})`;
-         const Lw = pw.split("#")[0],
-           Kw = pw.substring(Lw.length),
-           tw = Pw.split("#")[0].split("/"),
-           ew = Lw.split("/");
-         tw.pop();
-         for (const Pw of ew) "." !== Pw && (".." === Pw ? tw.pop() : tw.push(Pw));
-         return `url(${ow}${tw.join("/")}${Kw}${ow})`
-       }))
+       const MO = [];
+       for (const IO of OO)
+         if (IO.type === fO.c.Custom) {
+           var TO;
+           const OO = null === (TO = IO.data) || void 0 === TO ? void 0 : TO.tag,
+             SO = void 0 === OO ? void 0 : tO[OO];
+           void 0 !== SO && MO.push({
+             kind: SO,
+             atMs: DO.toEpoch(IO.timestamp)
+           })
+         } else if (IO.type === fO.c.Plugin) {
+         var SO, HO;
+         const OO = IO.data;
+         "rrweb/console@1" !== (null === OO || void 0 === OO ? void 0 : OO.plugin) || "error" !== (null === (SO = OO.payload) || void 0 === SO ? void 0 : SO.level) && "assert" !== (null === (HO = OO.payload) || void 0 === HO ? void 0 : HO.level) || MO.push({
+           kind: "error",
+           atMs: DO.toEpoch(IO.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L321-L326` → after: `L625-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L625-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L625-L658) · [Before (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L321-L326)

```diff
-     const Gw = "(?:/\\*[^*]*\\*/)|[\\s;]",
-       vw = new RegExp(`${Gw}|\\b(0)px?`, "g"),
-       Cw = new RegExp(Gw, "g");
- 
-     function yw(ww) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ww.replace(Cw, "") : ww.replace(vw, "$1")
+     const MD = 3e6;
+     class TD {
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MD;
+         this.fetchUrls = OO, this.onUrls = DO, this.wallNowMs = MO, this.refreshableAfterMs = TO, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = MO()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const OO = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         OO > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L328-L375` → after: `L660-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L660-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L660-L757) · [Before (L328-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L328-L375)

```diff
- 
-     function Rw(ww, Pw) {
-       return function(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Fw = Array.from(Pw.childNodes),
-           Dw = [];
-         let uw = 0;
-         if (Fw.length > 1 && ww && "string" === typeof ww) {
-           let Pw = yw(ww, Uw);
-           const jw = Pw.length / ww.length;
-           for (let pw = 1; pw < Fw.length; pw++)
-             if (Fw[pw].textContent && "string" === typeof Fw[pw].textContent) {
-               const ow = yw(Fw[pw].textContent, Uw),
-                 Lw = 100;
-               let Kw = 3;
-               for (; Kw < ow.length && (ow[Kw].match(/[a-zA-Z0-9]/) || -1 !== ow.indexOf(ow.substring(0, Kw), 1)); Kw++);
- ... (32 more removed lines; see GitHub link above)
+     class SD {
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MD;
+         this.source = OO, this.description = DO, this.wallNowMs = MO, this.refreshableAfterMs = TO, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(OO) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const DO = this.wallNowMs();
+         for (const MO of OO) this.entries.set(MO.sequence, {
+           urls: MO,
+           fetchedAtWallMs: DO
+         })
+       }
+       get(OO) {
+         const DO = this.getFresh(OO);
+ ... (82 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L377-L378` → after: `L759-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L759-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L759-L815) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L377-L378)

```diff
-         return Dw.push(ww), Dw
-       }(ww, Pw).join("/* rr_split */")
+       }
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
+       }
+       getUrl(OO) {
+         var DO;
+         if (void 0 === OO.sequence) return null !== (DO = OO.url) && void 0 !== DO ? DO : null;
+         const MO = this.urls.get(OO.sequence);
+         return "string" === typeof MO ? null : MO.url
+       }
+       startLoad(OO, DO, MO) {
+         OO.status = "loading", OO.attempts++, this.loading++, MO(DO).then((DO => {
+           this.destroyed || (OO.status = "loaded", OO.telemetry = DO, this.merge(), this.onLoaded())
+         })).catch((DO => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${OO.chunk.startMs}-${OO.chunk.endMs}.`, DO), OO.status = OO.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+ ... (41 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L383-L384` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L818-L826) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L383-L384)

```diff
-     function Jw() {
-       return Ow++
+     function ID(OO) {
+       return {
+         inputRecorded: OO.some((OO => OO.keys.length > 0)),
+         frames: OO.flatMap((OO => OO.frames)),
+         states: OO.flatMap((OO => OO.states)),
+         events: OO.flatMap((OO => OO.events)),
+         actions: OO.flatMap((OO => OO.actions)),
+         keys: OO.flatMap((OO => OO.keys))
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L392-L396` → after: `L830-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L830-L839) · [Before (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L392-L396)

```diff
-       return Pw && "" !== Pw.trim() ? PP(ww, Pw) : Pw
-     }
- 
-     function wP(ww) {
-       return Boolean("svg" === ww.tagName || ww.ownerSVGElement)
+       const {
+         actions: MO
+       } = OO;
+       return !OO.inputRecorded || MO.length > 0 && MO[0].atMs <= DO.startMs + 1 ? OO : {
+         ...OO,
+         actions: [{
+           atMs: DO.startMs,
+           bits: 0
+         }, ...MO]
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L400-L404` → after: `L843-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L843-L850) · [Before (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L400-L404)

```diff
-       let Uw = Nw.get(ww);
-       if (Uw || (Uw = ww.createElement("a"), Nw.set(ww, Uw)), Pw) {
-         if (Pw.startsWith("blob:") || Pw.startsWith("data:")) return Pw
-       } else Pw = "";
-       return Uw.setAttribute("href", Pw), Uw.href
+       const MO = OO.actions.at(-1);
+       return void 0 === MO || 0 === MO.bits ? OO : {
+         ...OO,
+         actions: [...OO.actions, {
+           atMs: DO,
+           bits: 0
+         }]
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L407-L444` → after: `L853-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L853-L863) · [Before (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L407-L444)

```diff
-     function UP(ww, Pw, Uw, Fw) {
-       return Fw ? "src" === Uw || "href" === Uw && ("use" !== Pw || "#" !== Fw[0]) || "xlink:href" === Uw && "#" !== Fw[0] || "background" === Uw && ["table", "td", "th"].includes(Pw) ? bw(ww, Fw) : "srcset" === Uw ? function(ww, Pw) {
-         if ("" === Pw.trim()) return Pw;
-         let Uw = 0;
- 
-         function Fw(ww) {
-           let Fw;
-           const Dw = ww.exec(Pw.substring(Uw));
-           return Dw ? (Fw = Dw[0], Uw += Fw.length, Fw) : ""
-         }
-         const Dw = [];
-         for (; Fw(Xw), !(Uw >= Pw.length);) {
-           let uw = Fw(Iw);
-           if ("," === uw.slice(-1)) uw = bw(ww, uw.substring(0, uw.length - 1)), Dw.push(uw);
-           else {
-             let Fw = "";
- ... (22 more removed lines; see GitHub link above)
+     function aD(OO) {
+       return OO.flatMap((OO => {
+         let {
+           sequence: DO,
+           url: MO
+         } = OO;
+         return void 0 === DO || void 0 === MO ? [] : [{
+           sequence: DO,
+           url: MO
+         }]
+       }))
```

#### 39. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L447-L448` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L866-L867) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L447-L448)

```diff
-     function FP(ww, Pw, Uw) {
-       return ["video", "audio"].includes(ww) && "autoplay" === mw(Pw)
+     function QD(OO, DO) {
+       return OO < DO.startMs ? DO.startMs - OO : OO > DO.endMs ? 2 * (OO - DO.endMs) : 0
```

#### 40. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L450-L456` → after: `L869-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L869-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L869-L873) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L450-L456)

```diff
- 
-     function DP(ww, Pw, Uw) {
-       if (!ww) return !1;
-       if (ww.nodeType !== ww.ELEMENT_NODE) return !!Uw && DP(nw.parentNode(ww), Pw, Uw);
-       for (let Fw = ww.classList.length; Fw--;) {
-         const Uw = ww.classList[Fw];
-         if (Pw.test(Uw)) return !0
+     class LD {
+       constructor(OO, DO, MO, TO) {
+         this.data = OO, this.domClock = DO, this.timeline = MO, this.options = TO, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new HD(OO.telemetryChunks, TO.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), TO.onTelemetryFailed, TO.telemetryUrls), this.rebuild()
```

#### 41. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L458-L467` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L875-L876) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L458-L467)

```diff
-       return !!Uw && DP(nw.parentNode(ww), Pw, Uw)
-     }
- 
-     function uP(ww, Pw, Uw, Fw) {
-       let Dw;
-       if (sw(ww)) {
-         if (Dw = ww, !nw.childNodes(Dw).length) return !1
-       } else {
-         if (null === nw.parentElement(ww)) return !1;
-         Dw = nw.parentElement(ww)
+       get markers() {
+         return this.markerList
```

#### 42. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L469-L672` → after: `L878-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L878-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L878-L943) · [Before (L469-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L469-L672)

```diff
-       try {
-         if ("string" === typeof Pw) {
-           if (Fw) {
-             if (Dw.closest(`.${Pw}`)) return !0
-           } else if (Dw.classList.contains(Pw)) return !0
-         } else if (DP(Dw, Pw, Fw)) return !0;
-         if (Uw)
-           if (Fw) {
-             if (Dw.closest(Uw)) return !0
-           } else if (Dw.matches(Uw)) return !0
-       } catch (uw) {}
-       return !1
-     }
- 
-     function jP(ww, Pw) {
-       const {
- ... (188 more removed lines; see GitHub link above)
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+         return this.videoGapRanges
+       }
+       get frames() {
+         return this.telemetry.telemetry.frames
+       }
+       get input() {
+         return this.telemetry.telemetry
+       }
+       get telemetryChunksLoaded() {
+         return this.telemetry.loadedCount
+       }
+       update(OO, DO) {
+ ... (50 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L674-L694` → after: `L945-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L945-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L945-L960) · [Before (L674-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L674-L694)

```diff
-               type: ow.Text,
-               textContent: Lw || "",
-               rootId: Dw
-             }
-           }(ww, {
-             doc: Uw,
-             needsMask: jw,
-             maskTextFn: Kw,
-             rootId: Ww,
-             cssCaptured: gw
-           });
-         case ww.CDATA_SECTION_NODE:
-           return {
-             type: ow.CDATA, textContent: "", rootId: Ww
-           };
-         case ww.COMMENT_NODE:
- ... (5 more removed lines; see GitHub link above)
+               kind: "graphicsCrash",
+               atMs: DO
+             }
+           })), ...OO.hidden.map((OO => ({
+             kind: "hidden",
+             atMs: OO.startMs,
+             endMs: OO.endMs
+           }))), ...OO.extraMarkers].filter((OO => OO.atMs >= DO.startMs && OO.atMs <= DO.endMs && (DO.contains(OO.atMs) || DO.contains(OO.atMs - 1)))).sort(((OO, DO) => OO.atMs - DO.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: OO,
+           extraMarkers: this.data.markers,
+           hidden: DO,
+           timeline: this.timeline
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L699` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L965) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L699)

```diff
-       return void 0 === ww || null === ww ? "" : ww.toLowerCase()
+       return DO => OO >= DO.startMs && OO < DO.endMs
```

#### 45. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L701-L715` → after: `L967-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L967-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L967-L1006) · [Before (L701-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L701-L715)

```diff
- 
-     function oP(ww) {
-       return !0 === ww || "all" === ww ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === ww,
-         headMetaDescKeywords: "all" === ww,
-         headTitleMutations: "all" === ww
-       } : ww || {}
+     class zD {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (OO, DO, MO) => {
+             let {
+               replayer: TO
+             } = MO;
+             this.record(OO), DO && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(TO)
+             })))
+           }
+         }
+       }
+       settle(OO) {
+         const DO = OO.iframe.contentDocument;
+         if (null === DO || void 0 === DO || !DO.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L745-L769` → after: `L1022-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1022-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1022-L1026) · [Before (L745-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L745-L769)

```diff
-         needsMask: Bw
-       } = Pw, {
-         preserveWhiteSpace: Yw = !0
-       } = Pw;
-       if (!Bw) {
-         Bw = uP(ww, jw, pw, void 0 === Bw)
-       }
-       const Sw = jP(ww, {
-         doc: Uw,
-         mirror: Fw,
-         blockClass: Dw,
-         blockSelector: uw,
-         needsMask: Bw,
-         inlineStylesheet: Kw,
-         maskInputOptions: tw,
-         maskTextFn: ew,
- ... (9 more removed lines; see GitHub link above)
+         hosts: MO
+       } = DO, TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const SO = OO.trim();
+       if (/[\\\u0000-\u001f]/.test(SO)) return !1;
+       if (!KD.test(SO)) return !0;
```

#### 47. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L771-L784` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1028-L1030) · [Before (L771-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L771-L784)

```diff
-       iw = Fw.hasNode(ww) ? Fw.getId(ww) : function(ww, Pw) {
-         if (Pw.comment && ww.type === ow.Comment) return !0;
-         if (ww.type === ow.Element) {
-           if (Pw.script && ("script" === ww.tagName || "link" === ww.tagName && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === ww.tagName && "prefetch" === ww.attributes.rel && "string" === typeof ww.attri … [truncated]
-           if (Pw.headFavicon && ("link" === ww.tagName && "shortcut icon" === ww.attributes.rel || "meta" === ww.tagName && (pP(ww.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pP(ww.attributes.name) || "icon" === pP(ww.attributes.rel) || " … [truncated]
-           if ("meta" === ww.tagName) {
-             if (Pw.headMetaDescKeywords && pP(ww.attributes.name).match(/^description|keywords$/)) return !0;
-             if (Pw.headMetaSocial && (pP(ww.attributes.property).match(/^(og|twitter|fb):/) || pP(ww.attributes.name).match(/^(og|twitter):/) || "pinterest" === pP(ww.attributes.name))) return !0;
-             if (Pw.headMetaRobots && ("robots" === pP(ww.attributes.name) || "googlebot" === pP(ww.attributes.name) || "bingbot" === pP(ww.attributes.name))) return !0;
-             if (Pw.headMetaHttpEquiv && void 0 !== ww.attributes["http-equiv"]) return !0;
-             if (Pw.headMetaAuthorship && ("author" === pP(ww.attributes.name) || "generator" === pP(ww.attributes.name) || "framework" === pP(ww.attributes.name) || "publisher" === pP(ww.attributes.name) || "progid" === pP(ww.attributes.name) || pP(ww.attributes.property).match(/ … [truncated]
-             if (Pw.headMetaVerification && ("google-site-verification" === pP(ww.attributes.name) || "yandex-verification" === pP(ww.attributes.name) || "csrf-token" === pP(ww.attributes.name) || "p:domain_verify" === pP(ww.attributes.name) || "verify-v1" === pP(ww.attributes.nam … [truncated]
-           }
-         }
+       try {
+         HO = new URL(SO.startsWith("//") ? `https:${SO}` : SO)
+       } catch {
```

#### 48. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L841-L935` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1033) · [Before (L841-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L841-L935)

```diff
-       const Gw = nw.parentNode(ww);
-       return Gw && aw(Gw) && Aw(Gw) && (kw.isShadow = !0), kw.type === ow.Element && "iframe" === kw.tagName && function(ww, Pw, Uw) {
-         const Fw = ww.contentWindow;
-         if (!Fw) return;
-         let Dw, uw = !1;
-         try {
-           Dw = Fw.document.readyState
-         } catch (pw) {
-           return
-         }
-         if ("complete" !== Dw) {
-           const Fw = setTimeout((() => {
-             uw || (Pw(), uw = !0)
-           }), Uw);
-           return void ww.addEventListener("load", (() => {
-             clearTimeout(Fw), uw = !0, Pw()
- ... (79 more removed lines; see GitHub link above)
+       return "data:" === HO.protocol ? TO ? "text/css" !== SO.slice(5).split(/[,;]/)[0].trim().toLowerCase() : UD.test(SO) : "blob:" === HO.protocol || ("http:" === HO.protocol || "https:" === HO.protocol) && MO.some((OO => HO.hostname === OO || HO.hostname.endsWith(`.${OO}`)))
```

#### 49. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L961-L962` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1036-L1042) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L961-L962)

```diff
-     function QP(ww) {
-       return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
+     function RD(OO, DO) {
+       return OO.replace(pD, (function(OO) {
+         for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
+         if (AD(TO.slice(0, 7).find((OO => "string" === typeof OO)), DO, !0)) return OO;
+         const HO = OO.slice(0, 4).toLowerCase();
+         return "url(" === HO ? `url("${sD}")` : "@imp" === HO ? `@import "${sD}"` : `"${sD}"`
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L966-L984` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1046) · [Before (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L966-L984)

```diff
-       if (ww.__esModule) return ww;
-       var Pw = ww.default;
-       if ("function" == typeof Pw) {
-         var Uw = function ww() {
-           return this instanceof ww ? Reflect.construct(Pw, arguments, this.constructor) : Pw.apply(this, arguments)
-         };
-         Uw.prototype = Pw.prototype
-       } else Uw = {};
-       return Object.defineProperty(Uw, "__esModule", {
-         value: !0
-       }), Object.keys(ww).forEach((function(Pw) {
-         var Fw = Object.getOwnPropertyDescriptor(ww, Pw);
-         Object.defineProperty(Uw, Pw, Fw.get ? Fw : {
-           enumerable: !0,
-           get: function() {
-             return ww[Pw]
- ... (3 more removed lines; see GitHub link above)
+       return ZD.test(OO.replace(pD, '""'))
```

#### 51. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L990-L1024` → after: `L1049-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1049-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1049-L1062) · [Before (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L990-L1024)

```diff
-     function gP() {
-       if (EP) return ZP.exports;
-       EP = 1;
-       var ww = String,
-         Pw = function() {
-           return {
-             isColorSupported: !1,
-             reset: ww,
-             bold: ww,
-             dim: ww,
-             italic: ww,
-             underline: ww,
-             inverse: ww,
-             hidden: ww,
-             strikethrough: ww,
-             black: ww,
- ... (19 more removed lines; see GitHub link above)
+     function eD(OO) {
+       let DO = "between";
+       for (let MO = 0; MO < OO.length; MO++) {
+         const TO = OO[MO];
+         if ("/" === TO && "*" === OO[MO + 1]) {
+           if (MO = OO.indexOf("*/", MO + 2), -1 === MO) return "open";
+           MO++, DO = "between"
+         } else if ('"' === TO || "'" === TO) {
+           for (MO++; MO < OO.length && OO[MO] !== TO && !/[\n\r\f]/.test(OO[MO]); MO++) "\\" === OO[MO] && MO++;
+           if (MO >= OO.length) return "open";
+           DO = "token"
+         } else "\\" === TO ? (MO++, DO = "token") : ";" === TO || "{" === TO || "}" === TO ? DO = "between" : /\s/.test(TO) || (DO = "token")
+       }
+       return DO
```

#### 52. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1034-L1077` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1065-L1072) · [Before (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1034-L1077)

```diff
-     function aP() {
-       if (sP) return nP;
-       sP = 1;
-       let ww = gP(),
-         Pw = WP;
-       class Uw extends Error {
-         constructor(ww, Pw, Fw, Dw, uw, jw) {
-           super(ww), this.name = "CssSyntaxError", this.reason = ww, uw && (this.file = uw), Dw && (this.source = Dw), jw && (this.plugin = jw), "undefined" !== typeof Pw && "undefined" !== typeof Fw && ("number" === typeof Pw ? (this.line = Pw, this.column = Fw) : (this.line = P … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Uw) {
-           if (!this.source) return "";
-           let Fw = this.source;
-           null == Uw && (Uw = ww.isColorSupported), Pw && Uw && (Fw = Pw(Fw));
- ... (28 more removed lines; see GitHub link above)
+     function yD(OO, DO) {
+       const MO = RD(OO, DO);
+       if (jD(MO) || "open" === eD(MO)) return "";
+       if (!MO.includes("\\")) return MO;
+       const TO = function(OO) {
+         return OO.replace(CD, ((OO, DO, MO) => void 0 !== DO ? String.fromCodePoint(Math.min(parseInt(DO, 16), 1114111)) : null !== MO && void 0 !== MO ? MO : ""))
+       }(MO);
+       return RD(TO, DO) !== TO || jD(TO) ? "" : MO
```

#### 53. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1081-L1082` → after: `L1075-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1075-L1077) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1081-L1082)

```diff
-     function dU() {
-       return AP || (AP = 1, lU.isClean = Symbol("isClean"), lU.my = Symbol("my")), lU
+     function iD(OO, DO) {
+       const MO = wD.test(OO) ? yD(OO, DO) : OO;
+       return MO.split("/* rr_split */").every((OO => "between" === eD(OO))) ? MO : ""
```

#### 54. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1085-L1153` → after: `L1080-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1080-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1080-L1091) · [Before (L1085-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1085-L1153)

```diff
-     function HU() {
-       if (dP) return lP;
-       dP = 1;
-       const ww = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (53 more removed lines; see GitHub link above)
+     function YD(OO, DO, MO) {
+       if ("string" === typeof DO) {
+         const TO = OO.toLowerCase();
+         if (XD.has(TO)) return null;
+         if (PD.has(TO)) return function(OO, DO) {
+           return OO.split(",").every((OO => {
+             const MO = OO.trim().split(/\s+/)[0];
+             return void 0 === MO || "" === MO || AD(MO, DO)
+           }))
+         }(DO, MO) ? DO : null;
+         if (xD.has(TO)) {
+           return DO.split(";").every((OO => AD(OO, MO))) ? YD("", DO, MO) : null
```

#### 55. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1155-L1171` → after: `L1093-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1093-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1093-L1106) · [Before (L1155-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1155-L1171)

```diff
-         raw(Pw, Uw, Fw) {
-           let Dw;
-           if (Fw || (Fw = Uw), Uw && (Dw = Pw.raws[Uw], "undefined" !== typeof Dw)) return Dw;
-           let uw = Pw.parent;
-           if ("before" === Fw) {
-             if (!uw || "root" === uw.type && uw.first === Pw) return "";
-             if (uw && "document" === uw.type) return ""
-           }
-           if (!uw) return ww[Fw];
-           let jw = Pw.root();
-           if (jw.rawCache || (jw.rawCache = {}), "undefined" !== typeof jw.rawCache[Fw]) return jw.rawCache[Fw];
-           if ("before" === Fw || "after" === Fw) return this.beforeAfter(Pw, Fw);
-           {
-             let ww = "raw" + ((pw = Fw)[0].toUpperCase() + pw.slice(1));
-             this[ww] ? Dw = this[ww](jw, Pw) : jw.walk((ww => {
-               if (Dw = ww.raws[Uw], "undefined" !== typeof Dw) return !1
- ... (1 more removed lines; see GitHub link above)
+         return ED.has(TO) ? AD(DO, MO) ? DO : null : "_csstext" === TO ? iD(DO, MO) : wD.test(DO) ? yD(DO, MO) : DO
+       }
+       if (Array.isArray(DO)) return DO.map((OO => YD("", OO, MO)));
+       if (null !== DO && "object" === typeof DO) {
+         const TO = "style" === OO.toLowerCase(),
+           SO = {};
+         for (const [OO, IO] of Object.entries(DO)) SO[OO] = YD(TO ? "" : OO, IO, MO);
+         const {
+           id: HO
+         } = SO;
+         if ("number" === typeof HO && MO.styleTextIds.has(HO))
+           for (const OO of ["textContent", "value"]) {
+             const DO = SO[OO];
+             "string" === typeof DO && (SO[OO] = iD(DO, MO))
```

#### 56. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1173-L1249` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1108) · [Before (L1173-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1173-L1249)

```diff
-           var pw;
-           return "undefined" === typeof Dw && (Dw = ww[Fw]), jw.rawCache[Fw] = Dw, Dw
-         }
-         rawBeforeClose(ww) {
-           let Pw;
-           return ww.walk((ww => {
-             if (ww.nodes && ww.nodes.length > 0 && "undefined" !== typeof ww.raws.after) return Pw = ww.raws.after, Pw.includes("\n") && (Pw = Pw.replace(/[^\n]+$/, "")), !1
-           })), Pw && (Pw = Pw.replace(/\S/g, "")), Pw
-         }
-         rawBeforeComment(ww, Pw) {
-           let Uw;
-           return ww.walkComments((ww => {
-             if ("undefined" !== typeof ww.raws.before) return Uw = ww.raws.before, Uw.includes("\n") && (Uw = Uw.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Uw ? Uw = this.raw(Pw, null, "beforeDecl") : Uw && (Uw = Uw.replace(/\S/g, "")), Uw
-         }
-         rawBeforeDecl(ww, Pw) {
- ... (61 more removed lines; see GitHub link above)
+         return SO
```

#### 57. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1251` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1110) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1251)

```diff
-       return lP = Pw, Pw.default = Pw, lP
+       return DO
```

#### 58. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1254-L1260` → after: `L1113-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1113-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1113-L1124) · [Before (L1254-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1254-L1260)

```diff
-     function qU() {
-       if (qP) return HP;
-       qP = 1;
-       let ww = HU();
- 
-       function Pw(Pw, Uw) {
-         new ww(Uw).stringify(Pw)
+     function WD(OO, DO) {
+       const MO = (OO, TO) => {
+         if (null === OO || "object" !== typeof OO) return;
+         const SO = OO;
+         if (DO(SO, TO), Array.isArray(SO.childNodes))
+           for (const DO of SO.childNodes) MO(DO, SO.id)
+       };
+       for (const TO of OO) {
+         const OO = TO.data;
+         if (TO.type === fO.c.FullSnapshot) MO(null === OO || void 0 === OO ? void 0 : OO.node, null);
+         else if (TO.type === fO.c.IncrementalSnapshot && Array.isArray(null === OO || void 0 === OO ? void 0 : OO.adds))
+           for (const DO of OO.adds) MO(null === DO || void 0 === DO ? void 0 : DO.node, null === DO || void 0 === DO ? void 0 : DO.parentId)
```

#### 59. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1265-L1324` → after: `L1128-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1128-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1128-L1144) · [Before (L1265-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1265-L1324)

```diff
-     function MU() {
-       if (mP) return MP;
-       mP = 1;
-       let {
-         isClean: ww,
-         my: Pw
-       } = dU(), Uw = aP(), Fw = HU(), Dw = qU();
- 
-       function uw(ww, Pw) {
-         let Uw = new ww.constructor;
-         for (let Fw in ww) {
-           if (!Object.prototype.hasOwnProperty.call(ww, Fw)) continue;
-           if ("proxyCache" === Fw) continue;
-           let Dw = ww[Fw],
-             jw = typeof Dw;
-           "parent" === Fw && "object" === jw ? Pw && (Uw[Fw] = Pw) : "source" === Fw ? Uw[Fw] = Dw : Array.isArray(Dw) ? Uw[Fw] = Dw.map((ww => uw(ww, Uw))) : ("object" === jw && null !== Dw && (Dw = uw(Dw)), Uw[Fw] = Dw)
- ... (44 more removed lines; see GitHub link above)
+     function fD(OO) {
+       const DO = new Set,
+         MO = [];
+       WD(OO, ((OO, TO) => {
+         let {
+           id: SO,
+           tagName: HO
+         } = OO;
+         "number" === typeof SO && ("string" === typeof HO && "style" === HO.toLowerCase() && DO.add(SO), MO.push({
+           id: SO,
+           parentId: TO
+         }))
+       }));
+       const TO = new Set;
+       for (const {
+           id: SO,
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1326-L1329` → after: `L1146-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1146-L1160) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1326-L1329)

```diff
-         cloneBefore() {
-           let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             Pw = this.clone(ww);
-           return this.parent.insertBefore(this, Pw), Pw
+         of MO) "number" === typeof HO && DO.has(HO) && TO.add(SO);
+       return TO
+     }
+     const ND = {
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
```

#### 61. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1331-L1344` → after: `L1162-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1162-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1162-L1197) · [Before (L1331-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1331-L1344)

```diff
-         error(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: Uw,
-               start: Fw
-             } = this.rangeBy(Pw);
-             return this.source.input.error(ww, {
-               column: Fw.column,
-               line: Fw.line
-             }, {
-               column: Uw.column,
-               line: Uw.line
-             }, Pw)
+       },
+       lD = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
+       },
+       dD = "(min-width: 0px)",
+       qD = "(not (min-width: 0px))",
+       hD = /@media\b[^{;]*/gi,
+       rD = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       cD = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       JD = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function BD(OO) {
+       const DO = OO.attributes,
+ ... (20 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1346-L1351` → after: `L1199-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1199-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1199-L1238) · [Before (L1346-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1346-L1351)

```diff
-           return new Uw(ww)
-         }
-         getProxyProcessor() {
-           return {
-             get: (ww, Pw) => "proxyOf" === Pw ? ww : "root" === Pw ? () => ww.root().toProxy() : ww[Pw],
-             set: (ww, Pw, Uw) => (ww[Pw] === Uw || (ww[Pw] = Uw, "prop" !== Pw && "value" !== Pw && "name" !== Pw && "params" !== Pw && "important" !== Pw && "text" !== Pw || ww.markDirty()), !0)
+       }
+       return MO
+     }
+ 
+     function FD(OO, DO, MO) {
+       var TO;
+       if ("string" === typeof OO) {
+         if (!DO) return OO;
+         const TO = function(OO) {
+           return OO.replace(cD, "$1-webkit-mask-clip: $3; $2")
+         }(OO);
+         return null === MO.pointer ? TO : function(OO, DO) {
+           return OO.replace(hD, (OO => OO.replace(rD, ((OO, MO, TO) => {
+             const SO = MO.toLowerCase(),
+               HO = ND[DO][SO];
+             if (void 0 === TO) return "none" === HO ? qD : dD;
+ ... (24 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1353-L1482` → after: `L1240-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1240-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1240-L1250) · [Before (L1353-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1353-L1482)

```diff
-         }
-         markDirty() {
-           if (this[ww]) {
-             this[ww] = !1;
-             let Pw = this;
-             for (; Pw = Pw.parent;) Pw[ww] = !1
-           }
-         }
-         next() {
-           if (!this.parent) return;
-           let ww = this.parent.index(this);
-           return this.parent.nodes[ww + 1]
-         }
-         positionBy(ww, Pw) {
-           let Uw = this.source.start;
-           if (ww.index) Uw = this.positionInside(ww.index, Pw);
- ... (114 more removed lines; see GitHub link above)
+         }(OO, MO),
+         {
+           id: HO
+         } = SO,
+         IO = "number" === typeof HO && MO.styleTextIds.has(HO);
+       let uO = null;
+       for (const [kO, aO] of Object.entries(SO)) {
+         const OO = FD(aO, JD.has(kO) || IO && ("textContent" === kO || "value" === kO), MO);
+         OO !== aO && (uO ??= {
+           ...SO
+         }, uO[kO] = OO)
```

#### 64. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1484` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1252) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1484)

```diff
-       return MP = jw, jw.default = jw, MP
+       return null !== (TO = uO) && void 0 !== TO ? TO : SO
```

#### 65. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1486-L1493` → after: `L1254-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1254-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1254-L1279) · [Before (L1486-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1486-L1493)

```diff
- 
-     function mU() {
-       if (BP) return fP;
-       BP = 1;
-       let ww = MU();
-       class Pw extends ww {
-         constructor(ww) {
-           ww && "undefined" !== typeof ww.value && "string" !== typeof ww.value && (ww = {
+     const tD = "brv-styles",
+       oD = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       vD = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class VD {
+       static create(OO, DO, MO, TO, SO, HO, IO, uO) {
+         if (!DO.some((OO => OO.type === fO.c.FullSnapshot))) return null;
+         const kO = function(OO, DO) {
+           const MO = {
+             sheets: mD(OO),
+             styleTextIds: fD(OO),
+             pointer: DO
+           };
+           return OO.map((OO => {
+             if (OO.type !== fO.c.FullSnapshot && OO.type !== fO.c.IncrementalSnapshot) return OO;
+             const DO = FD(OO.data, !1, MO);
+             return DO === OO.data ? OO : {
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1495-L1500` → after: `L1281-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1281-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1281-L1346) · [Before (L1495-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1495-L1500)

```diff
-             value: String(ww.value)
-           }), super(ww), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+             data: YD("data", OO.data, MO)
+           }))
+         }(DO, HO), MO);
+         return new VD(OO, kO, TO, SO, IO, uO)
+       }
+       constructor(OO, DO, MO, TO, SO, HO) {
+         var IO, uO, kO, aO;
+         this.domClock = MO, this.canvasSelectors = TO, this.videoLayer = SO, this.replayer = void 0, this.pausedAnimations = new zD, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (IO = n … [truncated]
+           root: OO,
+           speed: 1,
+           skipInactive: !1,
+           mouseTail: !1,
+           showWarning: !1,
+           triggerFocus: !1,
+           pauseAnimation: !0,
+           plugins: [this.pausedAnimations.plugin],
+ ... (50 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1504-L1524` → after: `L1349-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1349-L1374) · [Before (L1504-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1504-L1524)

```diff
- 
-     function fU() {
-       if (YP) return zP;
-       YP = 1;
-       return zP = {
-         nanoid: function() {
-           let ww = "",
-             Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Pw--;) ww += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return ww
-         },
-         customAlphabet: function(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Uw = "",
-               Fw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pw;
- ... (5 more removed lines; see GitHub link above)
+     const bD = {
+       width: 1280,
+       height: 720
+     };
+     class GD {
+       constructor(OO, DO) {
+         this.root = OO, this.onViewportChanged = DO, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", OO.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(OO)
+       }
+       setViewport(OO) {
+         var DO;
+         null === OO || OO.width <= 0 || OO.height <= 0 || OO.width === (null === (DO = this.viewport) || void 0 === DO ? void 0 : DO.width) && OO.height === this.viewport.height || (this.viewport = OO, this.element.style.width = `${OO.width}px`, this.element.style.height = `${OO. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1526-L1553` → after: `L1376-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1376-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1376-L1383) · [Before (L1526-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1526-L1553)

```diff
- 
-     function BU() {
-       if (iP) return SP;
-       iP = 1;
-       let {
-         SourceMapConsumer: ww,
-         SourceMapGenerator: Pw
-       } = WP, {
-         existsSync: Uw,
-         readFileSync: Fw
-       } = WP, {
-         dirname: Dw,
-         join: uw
-       } = WP;
-       class jw {
-         constructor(ww, Pw) {
- ... (12 more removed lines; see GitHub link above)
+     class nD {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MD;
+         this.urls = void 0, this.urls = new SD(OO, "video URLs", DO, MO)
+       }
+       reset(OO) {
+         this.urls.reset(OO.flatMap((OO => {
```

#### 69. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1555-L1604` → after: `L1385-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1385-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1385-L1405) · [Before (L1555-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1555-L1604)

```diff
-           let Uw = ww.match(/data:application\/json;([^,]+),/)[1];
-           throw new Error("Unsupported source map encoding " + Uw)
-         }
-         getAnnotationURL(ww) {
-           return ww.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
-         }
-         isMap(ww) {
-           return "object" === typeof ww && ("string" === typeof ww.mappings || "string" === typeof ww._mappings || Array.isArray(ww.sections))
-         }
-         loadAnnotation(ww) {
-           let Pw = ww.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!Pw) return;
-           let Uw = ww.lastIndexOf(Pw.pop()),
-             Fw = ww.indexOf("*/", Uw);
-           Uw > -1 && Fw > -1 && (this.annotation = this.getAnnotationURL(ww.substring(Uw, Fw)))
-         }
- ... (34 more removed lines; see GitHub link above)
+           return null !== (DO = function(OO) {
+             return "url" in OO ? null === OO.url ? null : {
+               sequence: OO.sequence,
+               url: OO.url
+             } : void 0 === OO.partUrls ? null : {
+               sequence: OO.sequence,
+               partUrls: OO.partUrls
+             }
+           }(OO)) && void 0 !== DO ? DO : []
+         })))
+       }
+       get(OO) {
+         return this.urls.get(OO)
+       }
+       update(OO, DO, MO) {
+         this.urls.request(function(OO, DO, MO, TO) {
+ ... (5 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1608-L1730` → after: `L1408-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1408-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1408-L1421) · [Before (L1608-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1608-L1730)

```diff
- 
-     function zU() {
-       if (xP) return kP;
-       xP = 1;
-       let {
-         SourceMapConsumer: ww,
-         SourceMapGenerator: Pw
-       } = WP, {
-         fileURLToPath: Uw,
-         pathToFileURL: Fw
-       } = WP, {
-         isAbsolute: Dw,
-         resolve: uw
-       } = WP, {
-         nanoid: jw
-       } = fU(), pw = WP, ow = aP(), Lw = BU(), Kw = Symbol("fromOffsetCache"), tw = Boolean(ww && Pw), ew = Boolean(uw && Dw);
- ... (107 more removed lines; see GitHub link above)
+     async function OM(OO, DO, MO) {
+       const TO = [];
+       let SO = OO.length,
+         HO = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, OO.length)
+       }, (() => (async () => {
+         for (; HO < SO;) {
+           const uO = HO++;
+           try {
+             TO[uO] = await DO(OO[uO], MO)
+           } catch (IO) {
+             if (MO.aborted) throw IO;
+             console.warn(`Replay video part ${uO} failed to load; playing the parts before it.`, IO), SO = Math.min(SO, uO)
```

#### 71. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1745-L1746` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1424) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1745-L1746)

```diff
-       }
-       return kP = Qw, Qw.default = Qw, pw && pw.registerInput && pw.registerInput(Qw), kP
+       })()))), TO.slice(0, SO)
```

#### 72. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1749-L1896` → after: `L1427-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1427-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1427-L1482) · [Before (L1749-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1749-L1896)

```diff
-     function YU() {
-       if (vP) return GP;
-       vP = 1;
-       let {
-         SourceMapConsumer: ww,
-         SourceMapGenerator: Pw
-       } = WP, {
-         dirname: Uw,
-         relative: Fw,
-         resolve: Dw,
-         sep: uw
-       } = WP, {
-         pathToFileURL: jw
-       } = WP, pw = zU(), ow = Boolean(ww && Pw), Lw = Boolean(Uw && Dw && Fw && uw);
-       return GP = class {
-         constructor(ww, Pw, Uw, Fw) {
- ... (132 more removed lines; see GitHub link above)
+     function DM(OO) {
+       const DO = [];
+       let MO = 0;
+       for (const QO of OO) DO.push(MO), MO += QO.byteLength;
+       let TO = 0;
+       const SO = MO => {
+           for (; DO[TO] > MO;) TO--;
+           for (; TO + 1 < DO.length && DO[TO + 1] <= MO;) TO++;
+           return OO[TO][MO - DO[TO]]
+         },
+         HO = OO => SO(OO) * 2 ** 24 + 65536 * SO(OO + 1) + 256 * SO(OO + 2) + SO(OO + 3);
+       let IO = 0,
+         uO = !1,
+         kO = !1,
+         aO = 0;
+       for (; IO + 8 <= MO;) {
+ ... (40 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1898-L1926` → after: `L1484-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1484-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1484-L1489) · [Before (L1898-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1898-L1926)

```diff
-             }
-           }));
-           else if (this.css) {
-             let ww = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(ww, this.css)
-           }
-         }
-         sourcePath(ww) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ww.source.input.from) : this.toUrl(this.path(ww.source.input.from))
-         }
-         toBase64(ww) {
-           return Buffer ? Buffer.from(ww).toString("base64") : window.btoa(unescape(encodeURIComponent(ww)))
-         }
-         toFileUrl(ww) {
-           let Pw = this.memoizedFileURLs.get(ww);
-           if (Pw) return Pw;
- ... (13 more removed lines; see GitHub link above)
+               return MO
+             }(DO, MO), {
+               type: "video/mp4"
+             })
+           }(TO);
+         return null !== SO && TO.length === DO.length && this.remember(SM(OO, DO.length), SO), SO
```

#### 74. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1928-L1937` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1491-L1492) · [Before (L1928-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1928-L1937)

```diff
-     }
- 
-     function SU() {
-       if (yP) return CP;
-       yP = 1;
-       let ww = MU();
-       class Pw extends ww {
-         constructor(ww) {
-           super(ww), this.type = "comment"
-         }
+       remember(OO, DO) {
+         this.blobs.delete(OO), this.blobs.set(OO, DO), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
```

#### 75. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1942-L1955` → after: `L1496-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1496-L1498) · [Before (L1942-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1942-L1955)

```diff
-     function iU() {
-       if (OP) return RP;
-       OP = 1;
-       let ww, Pw, Uw, Fw, {
-           isClean: Dw,
-           my: uw
-         } = dU(),
-         jw = mU(),
-         pw = SU(),
-         ow = MU();
- 
-       function Lw(ww) {
-         return ww.map((ww => (ww.nodes && (ww.nodes = Lw(ww.nodes)), delete ww.source, ww)))
-       }
+     function SM(OO, DO) {
+       return `${OO}/${DO}`
+     }
```

#### 76. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1957-L2132` → after: `L1500-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1500-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1500-L1504) · [Before (L1957-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L1957-L2132)

```diff
-       function Kw(ww) {
-         if (ww[Dw] = !1, ww.proxyOf.nodes)
-           for (let Pw of ww.proxyOf.nodes) Kw(Pw)
-       }
-       class tw extends ow {
-         append() {
-           for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
-           for (let Fw of Pw) {
-             let ww = this.normalize(Fw, this.last);
-             for (let Pw of ww) this.proxyOf.nodes.push(Pw)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(ww) {
-           if (super.cleanRaws(ww), this.nodes)
-             for (let Pw of this.nodes) Pw.cleanRaws(ww)
- ... (160 more removed lines; see GitHub link above)
+     function HM(OO) {
+       const DO = function(OO) {
+         return OO.map(((DO, MO) => {
+           const TO = OO[MO + 1];
+           return void 0 === TO ? DO.endMs : Math.min(DO.endMs, TO.startMs)
```

#### 77. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2134` → after: `L1506-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1506-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1506-L1510) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2134)

```diff
-       }, RP
+       }(OO);
+       return OO.map(((OO, MO) => ({
+         ...OO,
+         endMs: DO[MO]
+       }))).filter((OO => OO.endMs > OO.startMs))
```

#### 78. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2137-L2150` → after: `L1513-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1513-L1522) · [Before (L2137-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2137-L2150)

```diff
-     function kU() {
-       if (TP) return cP;
-       TP = 1;
-       let ww, Pw, Uw = iU();
-       class Fw extends Uw {
-         constructor(ww) {
-           super({
-             type: "document",
-             ...ww
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new ww(new Pw, this, Uw).stringify()
+     function IM(OO, DO) {
+       let MO = 0,
+         TO = OO.length - 1;
+       for (; MO <= TO;) {
+         const SO = MO + TO >> 1,
+           HO = OO[SO];
+         if (DO < HO.startMs) TO = SO - 1;
+         else {
+           if (!(DO >= HO.endMs)) return HO;
+           MO = SO + 1
```

#### 79. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2153-L2157` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1525) · [Before (L2153-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2153-L2157)

```diff
-       return Fw.registerLazyResult = Pw => {
-         ww = Pw
-       }, Fw.registerProcessor = ww => {
-         Pw = ww
-       }, cP = Fw, Fw.default = Fw, cP
+       return null
```

#### 80. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2160-L2166` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1528-L1529) · [Before (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2160-L2166)

```diff
-     function xU() {
-       if (VP) return JP;
-       VP = 1;
-       let ww = {};
-       return JP = function(Pw) {
-         ww[Pw] || (ww[Pw] = !0, "undefined" !== typeof console && console.warn && console.warn(Pw))
-       }
+     function uM(OO, DO) {
+       return (DO - OO.startMs) / 1e3
```

#### 81. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2169-L2189` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1532-L1533) · [Before (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2169-L2189)

```diff
-     function GU() {
-       if (IP) return rP;
-       IP = 1;
-       class ww {
-         constructor(ww) {
-           let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = ww, Pw.node && Pw.node.source) {
-             let ww = Pw.node.rangeBy(Pw);
-             this.line = ww.start.line, this.column = ww.start.column, this.endLine = ww.end.line, this.endColumn = ww.end.column
-           }
-           for (let Uw in Pw) this[Uw] = Pw[Uw]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (5 more removed lines; see GitHub link above)
+     function kM(OO) {
+       return Math.max(.4, .1 * OO)
```

#### 82. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2192-L2207` → after: `L1536-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1536-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1536-L1559) · [Before (L2192-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2192-L2207)

```diff
-     function vU() {
-       if (NP) return XP;
-       NP = 1;
-       let ww = GU();
-       class Pw {
-         constructor(ww, Pw, Uw) {
-           this.processor = ww, this.messages = [], this.root = Pw, this.opts = Uw, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(Pw) {
-           let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Uw.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Uw.plugin = this.lastPlugin.postcssPlugin);
-           let Fw = new ww(Pw, Uw);
-           return this.messages.push(Fw), Fw
+     function aM(OO) {
+       return Math.max(.0625, Math.min(16, OO))
+     }
+     class QM {
+       constructor(OO, DO, MO, TO, SO, HO, IO) {
+         this.still = DO, this.clock = MO, this.frameDurationS = TO, this.wallNowMs = SO, this.onLoadFailed = IO, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new TM, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HM(OO), this.segmentUrls = new nD(HO), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+ ... (8 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2209-L2210` → after: `L1561-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1561-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1561-L1589) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((ww => "warning" === ww.type))
+       }
+       failedAt(OO) {
+         const DO = IM(this.segments, OO);
+         return null !== DO && this.failed.has(DO.sequence)
+       }
+       replaceSegments(OO, DO) {
+         for (const MO of this.slots.values()) this.release(MO);
+         this.slots.clear(), this.failed.clear(), this.segments = HM(OO), this.segmentUrls.reset(this.segments), this.still = DO
+       }
+       update(OO) {
+         var DO, MO;
+         this.segmentUrls.update(this.segments, OO, this.clock.speed);
+         const TO = IM(this.segments, OO),
+           SO = function(OO, DO) {
+             const MO = OO.find((OO => OO.startMs > DO));
+             return void 0 === MO ? null : MO.startMs - DO <= ("parts" in MO ? 15e3 : 8e3) ? MO : null
+ ... (13 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2212-L2213` → after: `L1591-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1591-L1605) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+       }
+       getSyncStats() {
+         const {
+           frames: OO,
+           sumAbsDriftMs: DO,
+           maxAbsDriftMs: MO,
+           withinOneFrame: TO,
+           seeks: SO
+         } = this.stats;
+         return {
+           frames: OO,
+           meanAbsDriftMs: 0 === OO ? 0 : DO / OO,
+           maxAbsDriftMs: MO,
+           withinOneFrame: 0 === OO ? 1 : TO / OO,
+           seeks: SO
```

#### 85. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2216-L2231` → after: `L1608-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1608-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1608-L1614) · [Before (L2216-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2216-L2231)

```diff
-       return XP = Pw, Pw.default = Pw, XP
-     }
- 
-     function CU() {
-       if (UU) return PU;
-       UU = 1;
-       let ww = iU();
-       class Pw extends ww {
-         constructor(ww) {
-           super(ww), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 86. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2234` → after: `L1617-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1617-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1617-L1757) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2234)

```diff
-       return PU = Pw, Pw.default = Pw, ww.registerAtRule(Pw), PU
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       }
+       destroy() {
+         for (const OO of this.slots.values()) this.release(OO);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       }
+       sync(OO, DO) {
+         const {
+           video: MO
+         } = OO;
+         if (MO.seeking) return;
+         const {
+           playing: TO,
+           speed: SO
+         } = this.clock, HO = TO && SO < 16, IO = function(OO) {
+ ... (125 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2236-L2255` → after: `L1759-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1759-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1759-L1814) · [Before (L2236-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2236-L2255)

```diff
- 
-     function yU() {
-       if (DU) return FU;
-       DU = 1;
-       let ww, Pw, Uw = iU();
-       class Fw extends Uw {
-         constructor(ww) {
-           super(ww), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(ww, Pw, Uw) {
-           let Fw = super.normalize(ww);
-           if (Pw)
-             if ("prepend" === Uw) this.nodes.length > 1 ? Pw.raws.before = this.nodes[1].raws.before : delete Pw.raws.before;
-             else if (this.first !== Pw)
-             for (let Dw of Fw) Dw.raws.before = Pw.raws.before;
-           return Fw
- ... (4 more removed lines; see GitHub link above)
+     const LM = 1 / 30,
+       gM = ["#noa-canvas", "#noa-container"];
+     class zM {
+       constructor(OO, DO) {
+         var MO, TO, SO, HO, IO, uO, kO, aO;
+         let QO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.fL);
+           const OO = performance.now();
+           this.applySkips();
+           const DO = this.clock.timeMs();
+           this.annotations.update(DO, this.clock.speed), this.videoLayer.update(DO), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(DO)) : this.domLayer.update(DO, this.clock.playing, OO);
+           const MO = this.getState();
+           (null === this.lastState || function(OO, DO) {
+             return Object.keys(OO).some((MO => "positionMs" === MO ? Math.floor(OO.positionMs / 1e3) !== Math.floor(DO.positionMs / 1e3) : OO[MO] !== DO[MO]))
+           }(MO, this.lastState)) && this.emitState(MO)
+ ... (40 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2257-L2259` → after: `L1816-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1816-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1816-L1827) · [Before (L2257-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2257-L2259)

```diff
-         toResult() {
-           let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new ww(new Pw, this, Uw).stringify()
+       }
+       getState() {
+         const OO = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(OO),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(OO),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
```

#### 89. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2262-L2266` → after: `L1830-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1830-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1830-L1899) · [Before (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2262-L2266)

```diff
-       return Fw.registerLazyResult = Pw => {
-         ww = Pw
-       }, Fw.registerProcessor = ww => {
-         Pw = ww
-       }, FU = Fw, Fw.default = Fw, Uw.registerRoot(Fw), FU
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
+       }
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
+       }
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
+       }
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       }
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
+       }
+       togglePlay() {
+ ... (54 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2269-L2287` → after: `L1904-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1904-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1904-L1913) · [Before (L2269-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2269-L2287)

```diff
-     function RU() {
-       if (jU) return uU;
-       jU = 1;
-       let ww = {
-         comma: Pw => ww.split(Pw, [","], !0),
-         space: Pw => ww.split(Pw, [" ", "\n", "\t"]),
-         split(ww, Pw, Uw) {
-           let Fw = [],
-             Dw = "",
-             uw = !1,
-             jw = 0,
-             pw = !1,
-             ow = "",
-             Lw = !1;
-           for (let Kw of ww) Lw ? Lw = !1 : "\\" === Kw ? Lw = !0 : pw ? Kw === ow && (pw = !1) : '"' === Kw || "'" === Kw ? (pw = !0, ow = Kw) : "(" === Kw ? jw += 1 : ")" === Kw ? jw > 0 && (jw -= 1) : 0 === jw && Pw.includes(Kw) && (uw = !0), uw ? ("" !== Dw && Fw.push(Dw.trim … [truncated]
-           return (Uw || "" !== Dw) && Fw.push(Dw.trim()), Fw
- ... (3 more removed lines; see GitHub link above)
+     function xM(OO) {
+       let {
+         label: DO,
+         held: MO,
+         wide: TO = !1
+       } = OO;
+       return (0, xO.jsx)("span", {
+         className: `brv-key${MO?" brv-key-held":""}${TO?" brv-key-wide":""}`,
+         children: DO
+       })
```

#### 91. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2290-L2305` → after: `L1926-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1926-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1926-L1976) · [Before (L2290-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2290-L2305)

```diff
-     function OU() {
-       if (oU) return pU;
-       oU = 1;
-       let ww = iU(),
-         Pw = RU();
-       class Uw extends ww {
-         constructor(ww) {
-           super(ww), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return Pw.comma(this.selector)
-         }
-         set selectors(ww) {
-           let Pw = this.selector ? this.selector.match(/,\s*/) : null,
-             Uw = Pw ? Pw[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = ww.join(Uw)
+     function pM(OO) {
+       const [DO, MO] = (0, TO.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, TO.useEffect)((() => {
+         let DO = 0,
+           TO = "";
+         const SO = () => {
+           DO = requestAnimationFrame(SO);
+           const HO = OO.timeline.toTime(OO.getPositionMs()),
+             {
+               actions: IO,
+               keys: uO
+             } = OO.input,
+             gO = function(OO, DO) {
+ ... (35 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2307-L2308` → after: `L1978-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1978-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L1978-L2105) · [Before (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2307-L2308)

```diff
-       }
-       return pU = Uw, Uw.default = Uw, ww.registerRule(Uw), pU
+       }), [OO]), DO
+     }
+ 
+     function wM(OO) {
+       let {
+         controller: DO,
+         labels: MO
+       } = OO;
+       const {
+         bits: TO,
+         presses: SO
+       } = pM(DO), HO = OO => function(OO, DO) {
+         return 0 !== (OO & 1 << IO.indexOf(DO))
+       }(TO, OO);
+       return (0, xO.jsxs)("div", {
+         className: "brv-input",
+ ... (112 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2311-L2348` → after: `L2108-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2108-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2108-L2113) · [Before (L2311-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2311-L2348)

```diff
-     function cU() {
-       if (KU) return LU;
-       KU = 1;
-       let ww = mU(),
-         Pw = function() {
-           if (wU) return bP;
-           wU = 1;
-           const ww = "'".charCodeAt(0),
-             Pw = '"'.charCodeAt(0),
-             Uw = "\\".charCodeAt(0),
-             Fw = "/".charCodeAt(0),
-             Dw = "\n".charCodeAt(0),
-             uw = " ".charCodeAt(0),
-             jw = "\f".charCodeAt(0),
-             pw = "\t".charCodeAt(0),
-             ow = "\r".charCodeAt(0),
- ... (22 more removed lines; see GitHub link above)
+     function sM(OO) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === OO ? document.exitFullscreen() : OO.requestFullscreen()).catch((OO => {
+         console.warn("Couldn't toggle fullscreen.", OO)
+       }))
+     }
```

#### 94. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2350-L2351` → after: `L2115-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2115-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2115-L2221) · [Before (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2350-L2351)

```diff
-             function Rw(ww) {
-               throw lw.error("Unclosed " + ww, vw)
+     function AM(OO) {
+       let {
+         data: DO,
+         className: MO,
+         autoPlay: SO = !1,
+         options: HO,
+         labels: IO = CM,
+         onController: uO
+       } = OO;
+       const kO = (0, TO.useRef)(null),
+         aO = (0, TO.useRef)(null),
+         QO = (0, TO.useRef)(HO);
+       QO.current = HO;
+       const LO = (0, TO.useRef)(SO);
+       LO.current = SO;
+       const gO = (0, TO.useRef)(uO);
+ ... (91 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2353-L2355` → after: `L2223-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2223-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2223-L2283) · [Before (L2353-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2353-L2355)

```diff
-             return {
-               back: function(ww) {
-                 yw.push(ww)
+           }(OO);
+           null !== DO && null !== zO && null !== PO && (OO.preventDefault(), function(OO, DO, MO, TO) {
+             switch (DO.type) {
+               case "togglePlay":
+                 OO.togglePlay();
+                 break;
+               case "seekBy":
+                 OO.seekBy(DO.deltaMs);
+                 break;
+               case "stepFrame":
+                 OO.stepFrame(DO.direction);
+                 break;
+               case "setSpeed":
+                 OO.setSpeed(DO.speed);
+                 break;
+               case "chapter":
+ ... (45 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2357-L2358` → after: `L2285-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2285-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2285-L2292) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2357-L2358)

```diff
-               endOfFile: function() {
-                 return 0 === yw.length && vw >= Gw
+               children: [OO.label, " \xb7 ", pO(OO.endMs - OO.startMs)]
+             }, OO.startMs)))
+           }), (0, xO.jsxs)("div", {
+             className: "brv-controls",
+             children: [(0, xO.jsx)(UM, {
+               label: PO.playing ? IO.pause : IO.play,
+               onClick: () => {
+                 zO.togglePlay()
```

#### 97. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2360-L2432` → after: `L2294-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2294-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2294-L2306) · [Before (L2360-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2360-L2432)

```diff
-               nextToken: function(lw) {
-                 if (yw.length) return yw.pop();
-                 if (vw >= Gw) return;
-                 let iw = !!lw && lw.ignoreUnclosed;
-                 switch (dw = kw.charCodeAt(vw), dw) {
-                   case Dw:
-                   case uw:
-                   case pw:
-                   case ow:
-                   case jw:
-                     Hw = vw;
-                     do {
-                       Hw += 1, dw = kw.charCodeAt(Hw)
-                     } while (dw === uw || dw === Dw || dw === pw || dw === ow || dw === jw);
-                     Sw = ["space", kw.slice(vw, Hw)], vw = Hw - 1;
-                     break;
- ... (57 more removed lines; see GitHub link above)
+               children: (0, xO.jsx)(ZM, {
+                 path: PO.playing ? KM.pause : KM.play
+               })
+             }), (0, xO.jsxs)("span", {
+               className: "brv-time",
+               children: [pO(PO.positionMs), " / ", pO(PO.durationMs)]
+             }), (0, xO.jsx)("select", {
+               className: "brv-speed",
+               value: PO.speed,
+               title: `${IO.speed} (1-${WO.length})`,
+               "aria-label": IO.speed,
+               onChange: OO => {
+                 zO.setSpeed(Number(OO.target.value))
```

#### 98. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2434-L2580` → after: `L2308-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2308-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2308-L2385) · [Before (L2434-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2434-L2580)

```diff
-               position: function() {
-                 return vw
-               }
-             }
-           }, bP
-         }(),
-         Uw = SU(),
-         Fw = CU(),
-         Dw = yU(),
-         uw = OU();
-       const jw = {
-         empty: !0,
-         space: !0
-       };
-       return LU = class {
-         constructor(ww) {
- ... (131 more removed lines; see GitHub link above)
+               children: WO.map((OO => (0, xO.jsxs)("option", {
+                 value: OO,
+                 children: [OO, "x"]
+               }, OO)))
+             }), (0, xO.jsxs)("button", {
+               type: "button",
+               role: "switch",
+               className: "brv-switch",
+               "aria-checked": PO.skipInactive,
+               title: `${IO.skipInactive} (S)`,
+               onClick: () => {
+                 zO.setSkipInactive(!PO.skipInactive)
+               },
+               children: [(0, xO.jsx)("span", {
+                 className: "brv-switch-track",
+                 "aria-hidden": !0
+ ... (62 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2583-L2669` → after: `L2388-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2388-L2398) · [Before (L2583-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2583-L2669)

```diff
-         emptyRule(ww) {
-           let Pw = new uw;
-           this.init(Pw, ww[2]), Pw.selector = "", Pw.raws.between = "", this.current = Pw
-         }
-         end(ww) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.pH(ww … [truncated]
-         }
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.pH(this.tokenizer.positio … [truncated]
-         }
-         freeSemicolon(ww) {
-           if (this.spaces += ww[1], this.current.nodes) {
-             let ww = this.current.nodes[this.current.nodes.length - 1];
-             ww && "rule" === ww.type && !ww.raws.ownSemicolon && (ww.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
-         }
- ... (71 more removed lines; see GitHub link above)
+       }(IO)), [IO]), gO = (0, TO.useMemo)((() => ({
+         resourceHosts: jM,
+         loadTelemetryChunk: yO.y,
+         refreshUrls: async () => (0, yO.r)(await RM.b.getReplay(SO, DO, MO)),
+         segmentUrls: {
+           load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, OO, [])).videoSegments,
+           maxSequences: YO.b
+         },
+         telemetryUrls: {
+           load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, [], OO)).telemetrySegments,
+           maxSequences: YO.g
```

#### 100. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2671-L2680` → after: `L2400-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2400-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2400-L2423) · [Before (L2671-L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2671-L2680)

```diff
-         precheckMissedSemicolon() {}
-         raw(ww, Pw, Uw, Fw) {
-           let Dw, uw, pw, ow, Lw = Uw.length,
-             Kw = "",
-             tw = !0;
-           for (let ew = 0; ew < Lw; ew += 1) Dw = Uw[ew], uw = Dw[0], "space" !== uw || ew !== Lw - 1 || Fw ? "comment" === uw ? (ow = Uw[ew - 1] ? Uw[ew - 1][0] : "empty", pw = Uw[ew + 1] ? Uw[ew + 1][0] : "empty", jw[ow] || jw[pw] || "," === Kw.slice(-1) ? tw = !1 : Kw += Dw[1] … [truncated]
-           if (!tw) {
-             let Fw = Uw.reduce(((ww, Pw) => ww + Pw[1]), "");
-             ww.raws[Pw] = {
-               raw: Fw,
+       })), [DO, MO]);
+       return (0, TO.useEffect)((() => {
+         let OO = !1;
+         return kO({
+           status: "loading"
+         }), (0, yO.B)({
+           getReplay: () => RM.b.getReplay(SO, DO, MO),
+           loadDomEvents: yO.x,
+           onPreparing: () => {
+             kO({
+               status: "preparing"
+             })
+           },
+           wait: OO => new Promise((DO => {
+             setTimeout(DO, OO)
+           })),
+ ... (8 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2682` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2425) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2682)

```diff
-             }
+             })
```

#### 102. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2684-L2740` → after: `L2427-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2427-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2427-L2430) · [Before (L2684-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2684-L2740)

```diff
-           ww[Pw] = Kw
-         }
-         rule(ww) {
-           ww.pop();
-           let Pw = new uw;
-           this.init(Pw, ww[0][2]), Pw.raws.between = this.spacesAndCommentsFromEnd(ww), this.raw(Pw, "selector", ww), this.current = Pw
-         }
-         spacesAndCommentsFromEnd(ww) {
-           let Pw, Uw = "";
-           for (; ww.length && (Pw = ww[ww.length - 1][0], "space" === Pw || "comment" === Pw);) Uw = ww.pop()[1] + Uw;
-           return Uw
-         }
-         spacesAndCommentsFromStart(ww) {
-           let Pw, Uw = "";
-           for (; ww.length && (Pw = ww[0][0], "space" === Pw || "comment" === Pw);) Uw += ww.shift()[1];
-           return Uw
- ... (41 more removed lines; see GitHub link above)
+         })).catch((DO => {
+           console.error("Failed to load studio replay", DO), OO || kO({
+             status: "error",
+             message: (0, yO.k)(DO, IO("studio:replayLoadFailed"))
```

#### 103. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2742-L2763` → after: `L2432-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2432-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2432-L2455) · [Before (L2742-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2742-L2763)

```diff
-         }
-       }
-     }
- 
-     function TU() {
-       if (eU) return tU;
-       eU = 1;
-       let ww = iU(),
-         Pw = cU(),
-         Uw = zU();
- 
-       function Fw(ww, Fw) {
-         let Dw = new Uw(ww, Fw),
-           uw = new Pw(Dw);
-         try {
-           uw.parse()
- ... (6 more removed lines; see GitHub link above)
+         })), () => {
+           OO = !0
+         }
+       }), [DO, MO, aO]), "loading" === uO.status ? (0, xO.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, xO.jsx)(RO.c, {})
+       }) : "preparing" === uO.status ? (0, xO.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, xO.jsx)(RO.c, {}), IO("studio:replayPreparing")]
+       }) : "error" === uO.status ? (0, xO.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [uO.message, (0, xO.jsx)(jO.X, {
+           onClick: () => {
+             QO((OO => OO + 1))
+           },
+           children: IO("general:tryAgain")
+ ... (8 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2766-L2768` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2458) · [Before (L2766-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2766-L2768)

```diff
-     function JU() {
-       if (hU) return QU;
-       hU = 1;
+     function yM(OO) {
```

#### 105. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2770-L3356` → after: `L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2460) · [Before (L2770-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L2770-L3356)

```diff
-         isClean: ww,
-         my: Pw
-       } = dU(), Uw = YU(), Fw = qU(), Dw = iU(), uw = kU(), jw = (xU(), vU()), pw = TU(), ow = yU();
-       const Lw = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
-           rule: "Rule"
-         },
-         Kw = {
-           AtRule: !0,
-           AtRuleExit: !0,
-           Comment: !0,
-           CommentExit: !0,
- ... (571 more removed lines; see GitHub link above)
+         onPlay: DO
```

#### 106. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3393-L3479` → after: `L2463-L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2463-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2463-L2476) · [Before (L3393-L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3393-L3479)

```diff
-         doc: Fw,
-         hackCss: Dw,
-         cache: uw
-       } = Pw;
-       switch (ww.type) {
-         case ow.Document:
-           return Fw.implementation.createDocument(null, "", null);
-         case ow.DocumentType:
-           return Fw.implementation.createDocumentType(ww.name || "html", ww.publicId, ww.systemId);
-         case ow.Element: {
-           const Dw = function(ww) {
-             let Pw = IU[ww.tagName] ? IU[ww.tagName] : ww.tagName;
-             return "link" === Pw && ww.attributes._cssText && (Pw = "style"), Pw
-           }(ww);
-           let uw;
-           ww.isSVG ? uw = Fw.createElementNS("http://www.w3.org/2000/svg", Dw) : (ww.isCustom && (null == (Uw = Fw.defaultView) ? void 0 : Uw.customElements) && !Fw.defaultView.customElements.get(ww.tagName) && Fw.defaultView.customElements.define(ww.tagName, class extends Fw.def … [truncated]
- ... (71 more removed lines; see GitHub link above)
+         t: MO
+       } = (0, sO.E)();
+       return (0, xO.jsx)("button", {
+         type: "button",
+         className: "StudioReplayPlaceholder",
+         "aria-label": MO("general:play"),
+         onClick: DO,
+         children: (0, xO.jsx)("span", {
+           className: "StudioReplayPlaceholderPlay",
+           children: (0, xO.jsx)(eO.b, {
+             name: "play"
+           })
+         })
+       })
```

#### 107. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3482-L3489` → after: `L2506-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2506-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2506-L2510) · [Before (L3482-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3482-L3489)

```diff
-     function DF(ww, Pw) {
-       const {
-         doc: Uw,
-         mirror: Fw,
-         skipChild: Dw = !1,
-         hackCss: uw = !0,
-         afterAppend: jw,
-         cache: pw
+     function dM(OO) {
+       let {
+         item: DO,
+         selected: MO,
+         onSelect: TO
```

#### 108. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3531-L3560` → after: `L2513-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2513-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2513-L2536) · [Before (L3531-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3531-L3560)

```diff
-         doc: Uw,
-         onVisit: Fw,
-         hackCss: Dw = !0,
-         afterAppend: uw,
-         cache: jw,
-         mirror: pw = new Hw
-       } = Pw, Lw = DF(ww, {
-         doc: Uw,
-         mirror: pw,
-         skipChild: !1,
-         hackCss: Dw,
-         afterAppend: uw,
-         cache: jw
-       });
-       return function(ww, Pw) {
-         for (const Fw of ww.getIds()) ww.has(Fw) && (Uw = ww.Qy(Fw), Pw(Uw));
- ... (14 more removed lines; see GitHub link above)
+         t: SO
+       } = (0, sO.E)(), IO = (0, yO.n)(DO);
+       return (0, xO.jsxs)("button", {
+         type: "button",
+         className: HO()("StudioReplayListItem", {
+           StudioReplayListItemSelected: MO
+         }),
+         onClick: TO,
+         children: [(0, xO.jsxs)("div", {
+           className: "StudioReplayListItemTop",
+           children: [(0, xO.jsx)("span", {
+             children: (0, yO.i)(DO.startedAtMs)
+           }), (0, xO.jsx)("span", {
+             className: "StudioReplayListItemDuration",
+             children: pO(DO.inGameDurationMs)
+           })]
+ ... (8 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3623` → after: `L2540-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2540-L2564) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3623)

```diff
-       return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
+       let {
+         gameAnalyticsId: DO,
+         userContext: MO,
+         availability: TO
+       } = OO;
+       const {
+         t: SO
+       } = (0, sO.E)();
+       return "on" === TO ? (0, xO.jsx)(hM, {
+         gameAnalyticsId: DO,
+         userContext: MO
+       }) : "failed" === TO ? (0, xO.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, xO.jsx)(eO.b, {
+           name: "face-dizzy"
+         }), SO("studio:replaysStartFailed"), (0, xO.jsx)(jO.X, {
+ ... (9 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3627-L3682` → after: `L2568-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2568-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2568-L2596) · [Before (L3627-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3627-L3682)

```diff
-       if (ww.__esModule) return ww;
-       var Pw = ww.default;
-       if ("function" == typeof Pw) {
-         var Uw = function ww() {
-           return this instanceof ww ? Reflect.construct(Pw, arguments, this.constructor) : Pw.apply(this, arguments)
-         };
-         Uw.prototype = Pw.prototype
-       } else Uw = {};
-       return Object.defineProperty(Uw, "__esModule", {
-         value: !0
-       }), Object.keys(ww).forEach((function(Pw) {
-         var Fw = Object.getOwnPropertyDescriptor(ww, Pw);
-         Object.defineProperty(Uw, Pw, Fw.get ? Fw : {
-           enumerable: !0,
-           get: function() {
-             return ww[Pw]
- ... (40 more removed lines; see GitHub link above)
+       var DO, MO;
+       let {
+         gameAnalyticsId: SO,
+         userContext: IO
+       } = OO;
+       const {
+         t: uO
+       } = (0, sO.E)(), kO = function(OO, DO) {
+         const {
+           t: MO
+         } = (0, sO.E)(), [SO, HO] = (0, TO.useState)({
+           status: "loading"
+         });
+         return (0, TO.useEffect)((() => {
+           let TO = !1;
+           return HO({
+ ... (13 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3684-L3693` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2598-L2599) · [Before (L3684-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3684-L3693)

```diff
-         };
-       return hF.exports = Pw(), hF.exports.createColors = Pw, hF.exports
-     }
-     const ZF = eF(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var gF, WF;
+         }), [OO]), SO
+       }(SO, IO), [aO, QO] = (0, AO.j)(), LO = (0, yO.K)(aO.get(WM)), gO = (0, yO.I)(aO.get(fM)), zO = aO.get(YM), EO = "loaded" === kO.status ? (0, yO.b)(kO.value.recordings, LO, gO) : [], PO = "loaded" === kO.status ? (0, yO.P)(kO.value.recordings, EO, zO) : [], XO = null !== (D … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3695-L3736` → after: `L2601-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2601-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2601-L2606) · [Before (L3695-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3695-L3736)

```diff
-     function nF() {
-       if (WF) return gF;
-       WF = 1;
-       let ww = EF(),
-         Pw = ZF;
-       class Uw extends Error {
-         constructor(ww, Pw, Fw, Dw, uw, jw) {
-           super(ww), this.name = "CssSyntaxError", this.reason = ww, uw && (this.file = uw), Dw && (this.source = Dw), jw && (this.plugin = jw), "undefined" !== typeof Pw && "undefined" !== typeof Fw && ("number" === typeof Pw ? (this.line = Pw, this.column = Fw) : (this.line = P … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Uw) {
-           if (!this.source) return "";
-           let Fw = this.source;
-           null == Uw && (Uw = ww.isColorSupported), Pw && Uw && (Fw = Pw(Fw));
- ... (26 more removed lines; see GitHub link above)
+       function WO(OO) {
+         OO === pO && OO === XO || (YO.current = null, UO.current = !0, ZO(!0), wO(OO), QO((DO => {
+           (0, AO.g)(DO, YM, OO)
+         }), {
+           push: !0
+         }))
```

#### 113. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3746-L3910` → after: `L2609-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2609-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2609-L2613) · [Before (L3746-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3746-L3910)

```diff
-     function lD() {
-       if (AF) return aF;
-       AF = 1;
-       const ww = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (149 more removed lines; see GitHub link above)
+       function fO(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         XO !== pO && (YO.current = XO), QO((MO => {
+           (0, AO.g)(MO, YM, XO), (0, AO.g)(MO, WM, (0, yO.e)(OO)), DO && (0, AO.g)(MO, fM, null)
+         }))
```

#### 114. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L3912-L10356` → after: `L2615-L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2615-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2615-L2651) · [Before (L3912-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L3912-L10356)

```diff
-       return aF = Pw, Pw.default = Pw, aF
-     }
- 
-     function dD() {
-       if (dF) return lF;
-       dF = 1;
-       let ww = lD();
- 
-       function Pw(Pw, Uw) {
-         new ww(Uw).stringify(Pw)
-       }
-       return lF = Pw, Pw.default = Pw, lF
-     }
- 
-     function HD() {
-       if (qF) return HF;
- ... (6429 more removed lines; see GitHub link above)
+       if ((0, TO.useEffect)((() => {
+           null !== zO && zO !== YO.current && wO(zO)
+         }), [zO]), (0, TO.useEffect)((() => {
+           UO.current && null !== KO.current && (UO.current = !1, KO.current.scrollIntoView({
+             block: "nearest",
+             behavior: "smooth"
+           }))
+         }), [pO, kO.status]), "loading" === kO.status) return (0, xO.jsx)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: (0, xO.jsx)(RO.c, {})
+       });
+       if ("error" === kO.status) return (0, xO.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, xO.jsx)(eO.b, {
+           name: "face-dizzy"
+         }), kO.message]
+ ... (21 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L10358-L10374` → after: `L2653-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2653-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2653-L2663) · [Before (L10358-L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L10358-L10374)

```diff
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
-               }
-             }
-           }
-         }, {
-           actions: {
-             setSpeed: (ww, Pw) => {
- ... (1 more removed lines; see GitHub link above)
+             children: [uO("studio:replaysFilterEndedAt", {
+               minutes: (0, iO.v)(gO.minute, gO.orLonger ? gO.minute : 1 / 0)
+             }), (0, xO.jsx)(eO.b, {
+               name: "xmark"
+             })]
+           }), dO.map((OO => (0, xO.jsx)(jO.X, {
+             active: LO.includes(OO),
+             onClick: () => {
+               ! function(OO) {
+                 fO(LO.includes(OO) ? LO.filter((DO => DO !== OO)) : [...LO, OO])
+               }(OO)
```

#### 116. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L10376-L10678` → after: `L2665-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2665-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2665-L2669) · [Before (L10376-L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L10376-L10678)

```diff
-             recordSpeed: vp({
-               normalSpeed: ww => ww.timer.speed
-             }),
-             restoreSpeed: ww => {
-               ww.timer.setSpeed(ww.normalSpeed)
-             }
-           }
-         })), this.speedService.start(), this.speedService.subscribe((ww => {
-           this.emitter.emit(ij.StateChange, {
-             speed: ww
-           })
-         })), this.mediaManager = new Uo({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
- ... (287 more removed lines; see GitHub link above)
+             children: uO(NM[OO])
+           }, OO))), lO > 0 && (0, xO.jsx)("span", {
+             className: "StudioReplaysQuota",
+             children: uO("studio:replaysQuota", {
+               count: lO
```

#### 117. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L10680-L10716` → after: `L2671-L2680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2671-L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2671-L2680) · [Before (L10680-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L10680-L10716)

```diff
-           } else {
-             const Fw = await Promise.all(ww.args.map(Np(this.imageMap, null, Uw)));
-             !1 === Uw.isUnchanged && this.canvasEventMap.set(Pw, {
-               ...ww,
-               args: Fw
-             })
-           }
-         }
-       }
-       applyIncremental(ww, Pw) {
-         var Uw, Fw, Dw;
-         const {
-           data: uw
-         } = ww;
-         switch (uw.source) {
-           case fj.Mutation:
- ... (21 more removed lines; see GitHub link above)
+           })]
+         }), (0, xO.jsxs)("div", {
+           className: "StudioReplaysBody",
+           children: [(0, xO.jsxs)("div", {
+             className: "StudioReplaysList",
+             children: [0 === EO.length && (0, xO.jsxs)("div", {
+               className: "StudioReplaysListEmpty",
+               children: [uO("studio:replaysNoMatch"), (0, xO.jsx)(jO.X, {
+                 onClick: () => {
+                   fO([], !0)
```

#### 118. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L10718-L11241` → after: `L2682-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2682-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/343.js#L2682-L2710) · [Before (L10718-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/343.js#L10718-L11241)

```diff
-                 delay: Uw.timeOffset + ww.timestamp - this.service.state.context.baselineTime
-               };
-               this.timer.addAction(Fw)
-             })), this.timer.addAction({
-               doAction() {},
-               delay: ww.delay - (null == (Uw = uw.positions[0]) ? void 0 : Uw.timeOffset)
-             });
-             break;
-           case fj.MouseInteraction: {
-             if (-1 === uw.id) break;
-             const ww = new Event(mw(Bj[uw.type])),
-               Uw = this.mirror.Qy(uw.id);
-             if (!Uw) return this.debugNodeNotFound(uw, uw.id);
-             this.emitter.emit(ij.MouseInteraction, {
-               type: uw.type,
-               target: Uw
- ... (508 more removed lines; see GitHub link above)
+                 children: uO("studio:replaysClearFilters")
+               })]
+             }), PO.map((OO => (0, xO.jsx)(dM, {
+               item: OO,
+               selected: OO.recordingId === XO,
+               onSelect: () => {
+                 WO(OO.recordingId)
+               }
+             }, OO.recordingId)))]
+           }), null !== XO && (0, xO.jsxs)(iM.b, {
+             level: 2,
+             surface: "page",
+             ref: KO,
+             className: HO()("StudioReplayViewer", {
+               StudioReplayViewerWaiting: qO
+             }),
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see awn0ps.344.c78d0e1e.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.344.d164f72e.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/344.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/344.js#L5-L24)

```diff
-   43614: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       FirebaseError: () => Fw.c,
-       SDK_VERSION: () => Fw.f,
-       _DEFAULT_ENTRY_NAME: () => Fw.i,
-       LO: () => Fw.l,
-       _addOrOverwriteComponent: () => Fw.n,
-       _apps: () => Fw.r,
-       _clearComponents: () => Fw.s,
-       _components: () => Fw.w,
-       _getProvider: () => Fw.x,
-       _registerComponent: () => Fw.A,
-       _removeServiceInstance: () => Fw.B,
-       deleteApp: () => Fw.D,
-       getApp: () => Fw.L,
-       getApps: () => Fw.H,
- ... (4 more removed lines; see GitHub link above)
+   43712: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => jI,
+       f: () => eI,
+       g: () => yI,
+       h: () => uk
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L12-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/344.js#L12-L11249) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/344.js#L26-L27)

```diff
-     var Fw = Uw(43623);
-     (0, Fw.P)("firebase", "9.23.0", "app")
+     var TO, SO = Object.defineProperty,
+       HO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? SO(OO, DO, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: MO
+       }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
+       IO = Object.defineProperty,
+       uO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? IO(OO, DO, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: MO
+       }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
+       kO = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(kO || {});
+     const aO = {
+ ... (11222 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/345.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/345.js#L1)

```diff
- /*! For license information please see awn0ps.345.c01de342.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.345.9e50952d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L30` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/345.js#L5-L24) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/345.js#L5-L30)

```diff
-   43630: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       $: () => Ew,
-       C: () => Bw,
-       F: () => tw,
-       G: () => Kw,
-       I: () => ew,
-       K: () => Cw,
-       L: () => hw,
-       N: () => Zw,
-       R: () => Hw,
-       U: () => Ww,
-       Y: () => nw,
-       ab: () => gw,
-       c: () => Qw,
-       eb: () => fw,
- ... (10 more removed lines; see GitHub link above)
+   43722: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       FirebaseError: () => TO.b,
+       SDK_VERSION: () => TO.c,
+       _DEFAULT_ENTRY_NAME: () => TO.d,
+       Yq: () => TO.f,
+       _addOrOverwriteComponent: () => TO.j,
+       _apps: () => TO.m,
+       _clearComponents: () => TO.p,
+       _components: () => TO.t,
+       _getProvider: () => TO.v,
+       _registerComponent: () => TO.z,
+       _removeServiceInstance: () => TO.B,
+       deleteApp: () => TO.E,
+       getApp: () => TO.I,
+       getApps: () => TO.G,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L32-L1233` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/345.js#L26-L27) · [Before (L32-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/345.js#L32-L1233)

```diff
-     const Fw = function(ww) {
-         const Pw = [];
-         let Uw = 0;
-         for (let Fw = 0; Fw < ww.length; Fw++) {
-           let Dw = ww.charCodeAt(Fw);
-           Dw < 128 ? Pw[Uw++] = Dw : Dw < 2048 ? (Pw[Uw++] = Dw >> 6 | 192, Pw[Uw++] = 63 & Dw | 128) : 55296 === (64512 & Dw) && Fw + 1 < ww.length && 56320 === (64512 & ww.charCodeAt(Fw + 1)) ? (Dw = 65536 + ((1023 & Dw) << 10) + (1023 & ww.charCodeAt(++Fw)), Pw[Uw++] = Dw >> 1 … [truncated]
-         }
-         return Pw
-       },
-       Dw = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (1186 more removed lines; see GitHub link above)
+     var TO = MO(43728);
+     (0, TO.O)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L1)

```diff
- /*! For license information please see awn0ps.346.6495f20e.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.346.0f925a01.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L5-L18` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L5-L30) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L5-L18)

```diff
-   43641: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       getAnalytics: () => VP,
-       getGoogleAnalyticsClientId: () => NP,
-       initializeAnalytics: () => rP,
-       isSupported: () => IP,
-       logEvent: () => FU,
-       setAnalyticsCollectionEnabled: () => PU,
-       setConsent: () => DU,
-       setCurrentScreen: () => XP,
-       setDefaultEventParameters: () => UU,
-       setUserId: () => bP,
-       setUserProperties: () => wU,
-       settings: () => TP
+   43739: (OO, DO, MO) => {
+     MO.d(DO, {
+       B: () => QO,
+       F: () => gO,
+       G: () => rO,
+       H: () => EO,
+       L: () => xO,
+       P: () => AO,
+       S: () => pO,
+       U: () => wO,
+       W: () => PO,
+       Z: () => XO,
+       ab: () => yO,
+       b: () => zO,
+       c: () => UO,
+       cb: () => eO,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L20-L23` → after: `L32-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L32-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L32-L438) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L20-L23)

```diff
-     var Fw = Uw(43623),
-       Dw = Uw(43634),
-       uw = Uw(43630),
-       jw = Uw(43626);
+     const TO = function(OO) {
+         const DO = [];
+         let MO = 0;
+         for (let TO = 0; TO < OO.length; TO++) {
+           let SO = OO.charCodeAt(TO);
+           SO < 128 ? DO[MO++] = SO : SO < 2048 ? (DO[MO++] = SO >> 6 | 192, DO[MO++] = 63 & SO | 128) : 55296 === (64512 & SO) && TO + 1 < OO.length && 56320 === (64512 & OO.charCodeAt(TO + 1)) ? (SO = 65536 + ((1023 & SO) << 10) + (1023 & OO.charCodeAt(++TO)), DO[MO++] = SO >> 1 … [truncated]
+         }
+         return DO
+       },
+       SO = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (391 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L124-L129` → after: `L539-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L539-L583) · [Before (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L124-L129)

```diff
-     const lw = "@firebase/installations",
-       dw = "0.6.4",
-       Hw = 1e4,
-       qw = `w:${dw}`,
-       Mw = "FIS_v2",
-       mw = 36e5,
+     class KO {
+       constructor(OO) {
+         this.container = OO
+       }
+       getPlatformInfoString() {
+         return this.container.getProviders().map((OO => {
+           if (function(OO) {
+               const DO = OO.getComponent();
+               return "VERSION" === (null === DO || void 0 === DO ? void 0 : DO.type)
+             }(OO)) {
+             const DO = OO.getImmediate();
+             return `${DO.library}/${DO.version}`
+           }
+           return null
+         })).filter((OO => OO)).join(" ")
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L131-L136` → after: `L585-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L585-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L585-L610) · [Before (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L131-L136)

```diff
-         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
-         "not-registered": "Firebase Installation is not registered.",
-         "installation-not-found": "Firebase Installation not found.",
-         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
-         "app-offline": "Could not process request. Application offline.",
-         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
+         [UO]: "fire-core",
+         [RO]: "fire-core-compat",
+         [eO]: "fire-analytics",
+         [jO]: "fire-analytics-compat",
+         [iO]: "fire-app-check",
+         [yO]: "fire-app-check-compat",
+         [YO]: "fire-auth",
+         [WO]: "fire-auth-compat",
+         [fO]: "fire-rtdb",
+         [NO]: "fire-rtdb-compat",
+         [lO]: "fire-fn",
+         [dO]: "fire-fn-compat",
+         [qO]: "fire-iid",
+         [hO]: "fire-iid-compat",
+         [rO]: "fire-fcm",
+         [cO]: "fire-fcm-compat",
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L138` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L612-L613) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L138)

```diff
-       Bw = new uw.f("installations", "Installations", fw);
+       OD = new Map,
+       DD = new Map;
```

#### 7. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L140-L141` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L615-L620) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L140-L141)

```diff
-     function zw(ww) {
-       return ww instanceof uw.j && ww.code.includes("request-failed")
+     function MD(OO, DO) {
+       try {
+         OO.container.rG(DO)
+       } catch (MO) {
+         AO.debug(`Component ${DO.name} failed to register with FirebaseApp ${OO.name}`, MO)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L144-L148` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L623-L624) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L144-L148)

```diff
-     function Yw(ww) {
-       let {
-         projectId: Pw
-       } = ww;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${Pw}/installations`
+     function TD(OO, DO) {
+       OO.container.addOrOverwriteComponent(DO)
```

#### 9. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L152-L167` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L628-L632) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L152-L167)

```diff
-       return {
-         token: ww.token,
-         requestStatus: 2,
-         expiresIn: (Pw = ww.expiresIn, Number(Pw.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var Pw
-     }
-     async function iw(ww, Pw) {
-       const Uw = (await Pw.json()).error;
-       return Bw.create("request-failed", {
-         requestName: ww,
-         serverCode: Uw.code,
-         serverMessage: Uw.message,
-         serverStatus: Uw.status
-       })
+       const DO = OO.name;
+       if (DD.has(DO)) return AO.debug(`There were multiple attempts to register component ${DO}.`), !1;
+       DD.set(DO, OO);
+       for (const MO of OD.values()) MD(MO, OO);
+       return !0
```

#### 10. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L170-L178` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L635-L639) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L170-L178)

```diff
-     function kw(ww) {
-       let {
-         apiKey: Pw
-       } = ww;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": Pw
-       })
+     function HD(OO, DO) {
+       const MO = OO.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return MO && MO.triggerHeartbeat(), OO.container.getProvider(DO)
```

#### 11. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L182-L188` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L643-L644) · [Before (L182-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L182-L188)

```diff
-       let {
-         refreshToken: Uw
-       } = Pw;
-       const Fw = kw(ww);
-       return Fw.append("Authorization", function(ww) {
-         return `${Mw} ${ww}`
-       }(Uw)), Fw
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GO;
+       HD(OO, DO).clearInstance(MO)
```

#### 12. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L190-L192` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L646-L648) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L190-L192)

```diff
-     async function Gw(ww) {
-       const Pw = await ww();
-       return Pw.status >= 500 && Pw.status < 600 ? ww() : Pw
+ 
+     function uD() {
+       DD.clear()
```

#### 13. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L196-L198` → after: `L701-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L701-L727) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L196-L198)

```diff
-       return new Promise((Pw => {
-         setTimeout(Pw, ww)
-       }))
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         MO = OO;
+       if ("object" !== typeof DO) {
+         DO = {
+           name: DO
+         }
+       }
+       const SO = Object.assign({
+           name: GO,
+           automaticDataCollectionEnabled: !1
+         }, DO),
+         IO = SO.name;
+       if ("string" !== typeof IO || !IO) throw aD.create("bad-app-name", {
+         appName: String(IO)
+       });
+       if (MO || (MO = (0, HO.x)()), !MO) throw aD.create("no-options");
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L203-L214` → after: `L731-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L731-L737) · [Before (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L203-L214)

```diff
-       try {
-         const ww = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(ww), ww[0] = 112 + ww[0] % 16;
-         const Pw = function(ww) {
-           const Pw = (Uw = ww, btoa(String.fromCharCode(...Uw)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var Uw;
-           return Pw.substr(0, 22)
-         }(ww);
-         return Cw.test(Pw) ? Pw : ""
-       } catch (ww) {
-         return ""
-       }
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GO;
+       const DO = OD.get(OO);
+       if (!DO && OO === GO && (0, HO.x)()) return gD();
+       if (!DO) throw aD.create("no-app", {
+         appName: OO
+       });
+       return DO
```

#### 15. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L217-L218` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L740-L741) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L217-L218)

```diff
-     function Rw(ww) {
-       return `${ww.appName}!${ww.appId}`
+     function ED() {
+       return Array.from(OD.values())
```

#### 16. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L220-L232` → after: `L743-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L743-L745) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L220-L232)

```diff
-     const Ow = new Map;
- 
-     function Tw(ww, Pw) {
-       const Uw = Rw(ww);
-       Jw(Uw, Pw),
-         function(ww, Pw) {
-           const Uw = rw();
-           Uw && Uw.postMessage({
-             key: ww,
-             fid: Pw
-           });
-           Iw()
-         }(Uw, Pw)
+     async function PD(OO) {
+       const DO = OO.name;
+       OD.has(DO) && (OD.delete(DO), await Promise.all(OO.container.getProviders().map((OO => OO.delete()))), OO.isDeleted = !0)
```

#### 17. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L235-L238` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L748-L761) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L235-L238)

```diff
-     function Jw(ww, Pw) {
-       const Uw = Ow.get(ww);
-       if (Uw)
-         for (const Fw of Uw) Fw(Pw)
+     function xD(OO, DO, MO) {
+       var SO;
+       let HO = null !== (SO = nO[OO]) && void 0 !== SO ? SO : OO;
+       MO && (HO += `-${MO}`);
+       const IO = HO.match(/\s|\//),
+         uO = DO.match(/\s|\//);
+       if (IO || uO) {
+         const OO = [`Unable to register library "${HO}" with version "${DO}":`];
+         return IO && OO.push(`library name "${HO}" contains illegal characters (whitespace or "/")`), IO && uO && OO.push("and"), uO && OO.push(`version name "${DO}" contains illegal characters (whitespace or "/")`), void AO.warn(OO.join(" "))
+       }
+       SD(new TO.f(`${HO}-version`, (() => ({
+         library: HO,
+         version: DO
+       })), "VERSION"))
```

#### 18. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L242-L245` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L764-L766) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L242-L245)

```diff
-     function rw() {
-       return !Vw && "BroadcastChannel" in self && (Vw = new BroadcastChannel("[Firebase] FID Change"), Vw.onmessage = ww => {
-         Jw(ww.data.key, ww.data.fid)
-       }), Vw
+     function XD(OO, DO) {
+       if (null !== OO && "function" !== typeof OO) throw aD.create("invalid-log-argument");
+       (0, SO.n)(OO, DO)
```

#### 19. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L248-L249` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L769-L770) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L248-L249)

```diff
-     function Iw() {
-       0 === Ow.size && Vw && (Vw.close(), Vw = null)
+     function pD(OO) {
+       (0, SO.m)(OO)
```

#### 20. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L251` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L772) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L251)

```diff
-     const Xw = "firebase-installations-store";
+     const wD = "firebase-heartbeat-store";
```

#### 21. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L265-L267` → after: `L786-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L786-L788) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L265-L267)

```diff
-           Fw(gw(jw.result), ww.oldVersion, ww.newVersion, gw(jw.transaction))
-         })), Uw && jw.addEventListener("blocked", (() => Uw())), pw.then((ww => {
-           uw && ww.addEventListener("close", (() => uw())), Dw && ww.addEventListener("versionchange", (() => Dw()))
+           TO(xO(IO.result), OO.oldVersion, OO.newVersion, xO(IO.transaction), OO)
+         })), MO && IO.addEventListener("blocked", (OO => MO(OO.oldVersion, OO.newVersion, OO))), uO.then((OO => {
+           HO && OO.addEventListener("close", (() => HO())), SO && OO.addEventListener("versionchange", (OO => SO(OO.oldVersion, OO.newVersion, OO)))
```

#### 22. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L269` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L790) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L269)

```diff
-       }("firebase-installations-database", 1, {
+       }("firebase-heartbeat-database", 1, {
```

#### 23. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L273` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L794-L798) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L273)

```diff
-       })), Nw
+       }).catch((OO => {
+         throw aD.create("idb-open", {
+           originalErrorMessage: OO.message
+         })
+       }))), CD
```

#### 24. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L276-L285` → after: `L801-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L801-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L801-L813) · [Before (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L276-L285)

```diff
-       const Uw = Rw(ww),
-         Fw = (await bw()).transaction(Xw, "readwrite"),
-         Dw = Fw.objectStore(Xw),
-         uw = await Dw.get(Uw);
-       return await Dw.put(Pw, Uw), await Fw.done, uw && uw.fid === Pw.fid || Tw(ww, Pw.fid), Pw
-     }
-     async function PP(ww) {
-       const Pw = Rw(ww),
-         Uw = (await bw()).transaction(Xw, "readwrite");
-       await Uw.objectStore(Xw).delete(Pw), await Uw.done
+       try {
+         const MO = (await ZD()).transaction(wD, "readwrite"),
+           TO = MO.objectStore(wD);
+         await TO.put(DO, UD(OO)), await MO.done
+       } catch (MO) {
+         if (MO instanceof HO.f) AO.warn(MO.message);
+         else {
+           const OO = aD.create("idb-set", {
+             originalErrorMessage: null === MO || void 0 === MO ? void 0 : MO.message
+           });
+           AO.warn(OO.message)
+         }
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L287-L293` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L815-L817) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L287-L293)

```diff
-     async function UP(ww, Pw) {
-       const Uw = Rw(ww),
-         Fw = (await bw()).transaction(Xw, "readwrite"),
-         Dw = Fw.objectStore(Xw),
-         uw = await Dw.get(Uw),
-         jw = Pw(uw);
-       return void 0 === jw ? await Dw.delete(Uw) : await Dw.put(jw, Uw), await Fw.done, !jw || uw && uw.fid === jw.fid || Tw(ww, jw.fid), jw
+ 
+     function UD(OO) {
+       return `${OO.name}!${OO.options.appId}`
```

#### 26. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L295-L310` → after: `L819-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L819-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L819-L851) · [Before (L295-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L295-L310)

```diff
-     async function FP(ww) {
-       let Pw;
-       const Uw = await UP(ww.appConfig, (Uw => {
-         const Fw = function(ww) {
-             const Pw = ww || {
-               fid: yw(),
-               registrationStatus: 0
-             };
-             return jP(Pw)
-           }(Uw),
-           Dw = function(ww, Pw) {
-             if (0 === Pw.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: Pw,
-                   registrationPromise: Promise.reject(Bw.create("app-offline"))
+     class sD {
+       constructor(OO) {
+         this.container = OO, this._heartbeatsCache = null;
+         const DO = this.container.getProvider("app").getImmediate();
+         this.HSO = new RD(DO), this._heartbeatsCachePromise = this.HSO.read().then((OO => (this._heartbeatsCache = OO, OO)))
+       }
+       async triggerHeartbeat() {
+         const OO = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           DO = AD();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== DO && !this._heartbeatsCache.heartbeats.some((OO => OO.date === DO))) return this._heartbeatsCache.heartbeats.push({
+           date: DO,
+           agent: OO
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((OO => {
+           const DO = new Date(OO.date).valueOf();
+           return Date.now() - DO <= 2592e6
+         })), this.HSO.overwrite(this._heartbeatsCache)
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L313-L370` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L860) · [Before (L313-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L313-L370)

```diff
-               const Uw = {
-                   fid: Pw.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 Fw = async function(ww, Pw) {
-                   try {
-                     const Uw = await async function(ww, Pw) {
-                       let {
-                         appConfig: Uw,
-                         heartbeatServiceProvider: Fw
-                       } = ww, {
-                         fid: Dw
-                       } = Pw;
-                       const uw = Yw(Uw),
-                         jw = kw(Uw),
- ... (42 more removed lines; see GitHub link above)
+               TO = TO.slice(1)
```

#### 28. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L372-L376` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L862-L864) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L372-L376)

```diff
-             return 1 === Pw.registrationStatus ? {
-               installationEntry: Pw,
-               registrationPromise: DP(ww)
-             } : {
-               installationEntry: Pw
+             return {
+               heartbeatsToSend: MO,
+               unsentEntries: TO
```

#### 29. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L378-L385` → after: `L866-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L866-L871) · [Before (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L378-L385)

```diff
-           }(ww, Fw);
-         return Pw = Dw.registrationPromise, Dw.installationEntry
-       }));
-       return "" === Uw.fid ? {
-         installationEntry: await Pw
-       } : {
-         installationEntry: Uw,
-         registrationPromise: Pw
+           }(this._heartbeatsCache.heartbeats),
+           TO = (0, HO.k)(JSON.stringify({
+             version: 2,
+             heartbeats: DO
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = OO, MO.length > 0 ? (this._heartbeatsCache.heartbeats = MO, await this.HSO.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.HSO.overwrite(this._heartbeatsCache)), TO
```

#### 30. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L408-L413` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L875-L876) · [Before (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L408-L413)

```diff
-     function jP(ww) {
-       return 1 === (Pw = ww).registrationStatus && Pw.registrationTime + Hw < Date.now() ? {
-         fid: ww.fid,
-         registrationStatus: 0
-       } : ww;
-       var Pw
+     function AD() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 31. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L415-L432` → after: `L878-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L878-L880) · [Before (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L415-L432)

```diff
-     async function pP(ww, Pw) {
-       let {
-         appConfig: Uw,
-         heartbeatServiceProvider: Fw
-       } = ww;
-       const Dw = function(ww, Pw) {
-           let {
-             fid: Uw
-           } = Pw;
-           return `${Yw(ww)}/${Uw}/authTokens:generate`
-         }(Uw, Pw),
-         uw = xw(Uw, Pw),
-         jw = Fw.getImmediate({
-           optional: !0
-         });
-       if (jw) {
- ... (2 more removed lines; see GitHub link above)
+     class RD {
+       constructor(OO) {
+         this.app = OO, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
```

#### 32. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L434-L447` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L882-L883) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L434-L447)

```diff
-       const pw = {
-           installation: {
-             sdkVersion: qw,
-             appId: Uw.appId
-           }
-         },
-         ow = {
-           method: "POST",
-           headers: uw,
-           body: JSON.stringify(pw)
-         },
-         Lw = await Gw((() => fetch(Dw, ow)));
-       if (Lw.ok) {
-         return Sw(await Lw.json())
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, HO.U)() && (0, HO.gb)().then((() => !0)).catch((() => !1))
```

#### 33. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L449-L479` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L885-L887) · [Before (L449-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L449-L479)

```diff
-       throw await iw("Generate Auth Token", Lw)
-     }
-     async function oP(ww) {
-       let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Fw = await UP(ww.appConfig, (Fw => {
-         if (!KP(Fw)) throw Bw.create("not-registered");
-         const Dw = Fw.authToken;
-         if (!Uw && function(ww) {
-             return 2 === ww.requestStatus && ! function(ww) {
-               const Pw = Date.now();
-               return Pw < ww.creationTime || ww.creationTime + ww.expiresIn < Pw + mw
-             }(ww)
-           }(Dw)) return Fw;
-         if (1 === Dw.requestStatus) return Pw = async function(ww, Pw) {
-           let Uw = await LP(ww.appConfig);
-           for (; 1 === Uw.authToken.requestStatus;) await vw(100), Uw = await LP(ww.appConfig);
- ... (15 more removed lines; see GitHub link above)
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(OO) {
```

#### 34. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L481-L485` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L889-L890) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L481-L485)

```diff
-               const Uw = await pP(ww, Pw),
-                 Fw = Object.assign(Object.assign({}, Pw), {
-                   authToken: Uw
-                 });
-               return await wP(ww.appConfig, Fw), Uw
+               const DO = await ZD();
+               return await DO.transaction(wD).objectStore(wD).get(UD(OO))
```

#### 35. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L487-L491` → after: `L892-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L892-L895) · [Before (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L487-L491)

```diff
-               if (!zw(Uw) || 401 !== Uw.customData.serverCode && 404 !== Uw.customData.serverCode) {
-                 const Uw = Object.assign(Object.assign({}, Pw), {
-                   authToken: {
-                     requestStatus: 0
-                   }
+               if (DO instanceof HO.f) AO.warn(DO.message);
+               else {
+                 const OO = aD.create("idb-get", {
+                   originalErrorMessage: null === DO || void 0 === DO ? void 0 : DO.message
```

#### 36. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L493-L495` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L897-L898) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L493-L495)

```diff
-                 await wP(ww.appConfig, Uw)
-               } else await PP(ww.appConfig);
-               throw Uw
+                 AO.warn(OO.message)
+               }
```

#### 37. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L497-L509` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L900-L901) · [Before (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L497-L509)

```diff
-           }(ww, Uw), Uw
-         }
-       }));
-       return Pw ? await Pw : Fw.authToken
-     }
- 
-     function LP(ww) {
-       return UP(ww, (ww => {
-         if (!KP(ww)) throw Bw.create("not-registered");
-         const Pw = ww.authToken;
-         return 1 === (Uw = Pw).requestStatus && Uw.requestTime + Hw < Date.now() ? Object.assign(Object.assign({}, ww), {
-           authToken: {
-             requestStatus: 0
+           }(this.app) || {
+             heartbeats: []
```

#### 38. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L563-L571` → after: `L905-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L905-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L905-L925) · [Before (L563-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L563-L571)

```diff
-           getId: () => async function(ww) {
-             const Pw = ww,
-               {
-                 installationEntry: Uw,
-                 registrationPromise: Fw
-               } = await FP(Pw);
-             return Fw ? Fw.catch(console.error) : oP(Pw).catch(console.error), Uw.fid
-           }(Uw),
-           getToken: ww => tP(Uw, ww)
+           heartbeats: []
+         }
+       }
+       async overwrite(OO) {
+         var DO;
+         if (await this._canUseIndexedDBPromise) {
+           const MO = await this.read();
+           return KD(this.app, {
+             lastSentHeartbeatDate: null !== (DO = OO.lastSentHeartbeatDate) && void 0 !== DO ? DO : MO.lastSentHeartbeatDate,
+             heartbeats: OO.heartbeats
+           })
+         }
+       }
+       async add(OO) {
+         var DO;
+         if (await this._canUseIndexedDBPromise) {
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L605-L617` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L931-L934) · [Before (L605-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L605-L617)

```diff
-       return Promise.all(ww.map((ww => ww.catch((ww => ww)))))
-     }
- 
-     function lP(ww, Pw) {
-       const Uw = function(ww, Pw) {
-           let Uw;
-           return window.trustedTypes && (Uw = window.trustedTypes.createPolicy(ww, Pw)), Uw
-         }("firebase-js-sdk-policy", {
-           createScriptURL: aP
-         }),
-         Fw = document.createElement("script"),
-         Dw = `${gP}?l=${ww}&id=${Pw}`;
-       Fw.src = Uw ? null === Uw || void 0 === Uw ? void 0 : Uw.createScriptURL(Dw) : Dw, Fw.async = !0, document.head.appendChild(Fw)
+       return (0, HO.k)(JSON.stringify({
+         version: 2,
+         heartbeats: OO
+       })).length
```

#### 40. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L619-L675` → after: `L936-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L936-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L936-L947) · [Before (L619-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L619-L675)

```diff
- 
-     function dP(ww, Pw, Uw, Fw) {
-       return async function(Dw) {
-         try {
-           for (var uw = arguments.length, jw = new Array(uw > 1 ? uw - 1 : 0), pw = 1; pw < uw; pw++) jw[pw - 1] = arguments[pw];
-           if ("event" === Dw) {
-             const [Fw, Dw] = jw;
-             await async function(ww, Pw, Uw, Fw, Dw) {
-               try {
-                 let uw = [];
-                 if (Dw && Dw.send_to) {
-                   let ww = Dw.send_to;
-                   Array.isArray(ww) || (ww = [ww]);
-                   const Fw = await AP(Uw);
-                   for (const Uw of ww) {
-                     const ww = Fw.find((ww => ww.measurementId === Uw)),
- ... (41 more removed lines; see GitHub link above)
+     var eD;
+     eD = "", SD(new TO.f("platform-logger", (OO => new KO(OO)), "PRIVATE")), SD(new TO.f("heartbeat", (OO => new sD(OO)), "PRIVATE")), xD(UO, sO, eD), xD(UO, sO, "esm2017"), xD("fire-js", "")
+   },
+   43732: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO,
+       f: () => SO
+     });
+     var TO = MO(43739);
+     class SO {
+       constructor(OO, DO, MO) {
+         this.name = OO, this.instanceFactory = DO, this.type = MO, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
```

#### 41. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L677-L682` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L949-L950) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L677-L682)

```diff
-     }
-     const HP = new class {
-       constructor() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = ww, this.intervalMillis = Pw
+       setInstantiationMode(OO) {
+         return this.instantiationMode = OO, this
```

#### 42. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L684-L685` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L952-L953) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L684-L685)

```diff
-       getThrottleMetadata(ww) {
-         return this.throttleMetadata[ww]
+       setMultipleInstances(OO) {
+         return this.multipleInstances = OO, this
```

#### 43. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L687-L688` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L955-L956) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L687-L688)

```diff
-       setThrottleMetadata(ww, Pw) {
-         this.throttleMetadata[ww] = Pw
+       setServiceProps(OO) {
+         return this.serviceProps = OO, this
```

#### 44. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L690-L691` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L958-L959) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L690-L691)

```diff
-       deleteThrottleMetadata(ww) {
-         delete this.throttleMetadata[ww]
+       setInstanceCreatedCallback(OO) {
+         return this.onInstanceCreated = OO, this
```

#### 45. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L730-L758` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L962-L965) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L730-L758)

```diff
-     async function mP(ww, Pw, Uw) {
-       let {
-         throttleEndTimeMillis: Fw,
-         backoffCount: Dw
-       } = Pw, jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HP;
-       var pw;
-       const {
-         appId: ow,
-         measurementId: Lw
-       } = ww;
-       try {
-         await
-         function(ww, Pw) {
-           return new Promise(((Uw, Fw) => {
-             const Dw = Math.max(Pw - Date.now(), 0),
-               uw = setTimeout(Uw, Dw);
- ... (13 more removed lines; see GitHub link above)
+     const HO = "[DEFAULT]";
+     class IO {
+       constructor(OO, DO) {
+         this.name = OO, this.container = DO, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
```

#### 46. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L760-L771` → after: `L967-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L967-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L967-L1012) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L760-L771)

```diff
-       try {
-         const Pw = await async function(ww) {
-           var Pw;
-           const {
-             appId: Uw,
-             apiKey: Fw
-           } = ww, Dw = {
-             method: "GET",
-             headers: qP(Fw)
-           }, uw = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Uw), jw = await fetch(uw, Dw);
-           if (200 !== jw.status && 304 !== jw.status) {
-             let ww = "";
+       get(OO) {
+         const DO = this.normalizeInstanceIdentifier(OO);
+         if (!this.instancesDeferred.has(DO)) {
+           const OO = new TO.b;
+           if (this.instancesDeferred.set(DO, OO), this.isInitialized(DO) || this.shouldAutoInitialize()) try {
+             const MO = this.getOrInitializeService({
+               instanceIdentifier: DO
+             });
+             MO && OO.resolve(MO)
+           } catch (MO) {}
+         }
+         return this.instancesDeferred.get(DO).promise
+       }
+       getImmediate(OO) {
+         var DO;
+         const MO = this.normalizeInstanceIdentifier(null === OO || void 0 === OO ? void 0 : OO.identifier),
+ ... (30 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L773-L774` → after: `L1014-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1014-L1017) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L773-L774)

```diff
-               const Uw = await jw.json();
-               (null === (Pw = Uw.error) || void 0 === Pw ? void 0 : Pw.message) && (ww = Uw.error.message)
+               const OO = this.getOrInitializeService({
+                 instanceIdentifier: TO
+               });
+               MO.resolve(OO)
```

#### 48. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L804-L807` → after: `L1022-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1022-L1024) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L804-L807)

```diff
-     }
-     class fP {
-       constructor() {
-         this.listeners = []
+       clearInstance() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+         this.instancesDeferred.delete(OO), this.instancesOptions.delete(OO), this.instances.delete(OO)
```

#### 49. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L809-L810` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1026-L1028) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L809-L810)

```diff
-       addEventListener(ww) {
-         this.listeners.push(ww)
+       async delete() {
+         const OO = Array.from(this.instances.values());
+         await Promise.all([...OO.filter((OO => "INTERNAL" in OO)).map((OO => OO.INTERNAL.delete())), ...OO.filter((OO => "_delete" in OO)).map((OO => OO._delete()))])
```

#### 50. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L812-L813` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1030-L1031) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((ww => ww()))
+       isComponentSet() {
+         return null != this.component
```

#### 51. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L815-L840` → after: `L1033-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1033-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1033-L1053) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L815-L840)

```diff
-     }
-     let BP, zP;
- 
-     function YP(ww) {
-       zP = ww
-     }
- 
-     function SP(ww) {
-       BP = ww
-     }
-     async function iP(ww, Pw, Uw, Fw, Dw, jw, pw) {
-       var ow;
-       const Lw = MP(ww);
-       Lw.then((Pw => {
-         Uw[Pw.measurementId] = Pw.appId, ww.options.measurementId && Pw.measurementId !== ww.options.measurementId && WP.warn(`The measurement ID in the local Firebase config (${ww.options.measurementId}) does not match the measurement ID fetched from the server (${Pw.measurement … [truncated]
-       })).catch((ww => WP.error(ww))), Pw.push(Lw);
- ... (10 more removed lines; see GitHub link above)
+       isInitialized() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+         return this.instances.has(OO)
+       }
+       getOptions() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+         return this.instancesOptions.get(OO) || {}
+       }
+       initialize() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         const {
+           options: DO = {}
+         } = OO, MO = this.normalizeInstanceIdentifier(OO.instanceIdentifier);
+         if (this.isInitialized(MO)) throw Error(`${this.name}(${MO}) has already been initialized`);
+         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
+         const TO = this.getOrInitializeService({
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L842-L851` → after: `L1055-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1055-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1055-L1094) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L842-L851)

```diff
-         return !0
-       }().then((ww => ww ? Fw.getId() : void 0)), [tw, ew] = await Promise.all([Lw, Kw]);
-       (function(ww) {
-         const Pw = window.document.getElementsByTagName("script");
-         for (const Uw of Object.values(Pw))
-           if (Uw.src && Uw.src.includes(gP) && Uw.src.includes(ww)) return Uw;
-         return null
-       })(jw) || lP(jw, tw.measurementId), zP && (Dw("consent", "default", zP), YP(void 0)), Dw("js", new Date);
-       const Qw = null !== (ow = null === pw || void 0 === pw ? void 0 : pw.config) && void 0 !== ow ? ow : {};
-       return Qw.origin = "firebase", Qw.update = !0, null != ew && (Qw.firebase_id = ew), Dw("config", tw.measurementId, Qw), BP && (Dw("set", BP), SP(void 0)), tw.measurementId
+         return TO
+       }
+       dL(OO, DO) {
+         var MO;
+         const TO = this.normalizeInstanceIdentifier(DO),
+           SO = null !== (MO = this.onInitCallbacks.get(TO)) && void 0 !== MO ? MO : new Set;
+         SO.add(OO), this.onInitCallbacks.set(TO, SO);
+         const HO = this.instances.get(TO);
+         return HO && OO(HO, TO), () => {
+           SO.delete(OO)
+         }
+       }
+       invokeOnInitCallbacks(OO, DO) {
+         const MO = this.onInitCallbacks.get(DO);
+         if (MO)
+           for (const SO of MO) try {
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L855` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1098) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L855)

```diff
-         this.app = ww
+         this.name = OO, this.providers = new Map
```

#### 54. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L857-L858` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1100-L1103) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L857-L858)

```diff
-       _delete() {
-         return delete xP[this.app.options.appId], Promise.resolve()
+       rG(OO) {
+         const DO = this.getProvider(OO.name);
+         if (DO.isComponentSet()) throw new Error(`Component ${OO.name} has already been registered with ${this.name}`);
+         DO.setComponent(OO)
```

#### 55. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L860-L911` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1105-L1106) · [Before (L860-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L860-L911)

```diff
-     }
-     let xP = {},
-       GP = [];
-     const vP = {};
-     let CP, yP, RP = "dataLayer",
-       OP = "gtag",
-       cP = !1;
- 
-     function TP(ww) {
-       if (cP) throw sP.create("already-initialized");
-       ww.dataLayerName && (RP = ww.dataLayerName), ww.gtagName && (OP = ww.gtagName)
-     }
- 
-     function JP(ww, Pw, Uw) {
-       ! function() {
-         const ww = [];
- ... (36 more removed lines; see GitHub link above)
+       addOrOverwriteComponent(OO) {
+         this.getProvider(OO.name).isComponentSet() && this.providers.delete(OO.name), this.rG(OO)
```

#### 56. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L913-L943` → after: `L1108-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1108-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1108-L1114) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L913-L943)

```diff
-       xP[Fw] = iP(ww, GP, vP, Pw, CP, RP, Uw);
-       return new kP(ww)
-     }
- 
-     function VP() {
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
-       ww = (0, uw.K)(ww);
-       const Pw = (0, Fw.x)(ww, ZP);
-       return Pw.isInitialized() ? Pw.getImmediate() : rP(ww)
-     }
- 
-     function rP(ww) {
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Uw = (0, Fw.x)(ww, ZP);
-       if (Uw.isInitialized()) {
-         const ww = Uw.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       getProvider(OO) {
+         if (this.providers.has(OO)) return this.providers.get(OO);
+         const DO = new IO(OO, this);
+         return this.providers.set(OO, DO), DO
+       }
+       getProviders() {
+         return Array.from(this.providers.values())
```

#### 57. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L946-L999` → after: `L1117-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1117-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1117-L1200) · [Before (L946-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L946-L999)

```diff
- 
-     function XP(ww, Pw, Uw) {
-       ww = (0, uw.K)(ww), async function(ww, Pw, Uw, Fw) {
-         if (Fw && Fw.global) return ww("set", {
-           screen_name: Uw
-         }), Promise.resolve();
-         ww("config", await Pw, {
-           update: !0,
-           screen_name: Uw
-         })
-       }(yP, xP[ww.app.options.appId], Pw, Uw).catch((ww => WP.error(ww)))
-     }
-     async function NP(ww) {
-       return ww = (0, uw.K)(ww), async function(ww, Pw) {
-         const Uw = await Pw;
-         return new Promise(((Pw, Fw) => {
- ... (38 more removed lines; see GitHub link above)
+   },
+   43748: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO,
+       i: () => aO,
+       m: () => QO,
+       n: () => LO
+     });
+     const TO = [];
+     var SO;
+     ! function(OO) {
+       OO[OO.DEBUG = 0] = "DEBUG", OO[OO.VERBOSE = 1] = "VERBOSE", OO[OO.INFO = 2] = "INFO", OO[OO.WARN = 3] = "WARN", OO[OO.ERROR = 4] = "ERROR", OO[OO.SILENT = 5] = "SILENT"
+     }(SO || (SO = {}));
+     const HO = {
+         debug: SO.DEBUG,
+         verbose: SO.VERBOSE,
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L1003-L1015` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1204-L1206) · [Before (L1003-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L1003-L1015)

```diff
-       yP ? yP("set", ww) : SP(ww)
-     }
- 
-     function FU(ww, Pw, Uw, Fw) {
-       ww = (0, uw.K)(ww), async function(ww, Pw, Uw, Fw, Dw) {
-         if (Dw && Dw.global) ww("event", Uw, Fw);
-         else {
-           const Dw = await Pw;
-           ww("event", Uw, Object.assign(Object.assign({}, Fw), {
-             send_to: Dw
-           }))
-         }
-       }(yP, xP[ww.app.options.appId], Pw, Uw, Fw).catch((ww => WP.error(ww)))
+       TO.forEach((DO => {
+         DO.setLogLevel(OO)
+       }))
```

#### 59. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L1018-L1032` → after: `L1209-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1209-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1209-L1230) · [Before (L1018-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L1018-L1032)

```diff
-     function DU(ww) {
-       yP ? yP("consent", "update", ww) : YP(ww)
-     }
-     const uU = "@firebase/analytics",
-       jU = "0.10.0";
-     (0, Fw.A)(new jw.g(ZP, ((ww, Pw) => {
-       let {
-         options: Uw
-       } = Pw;
-       return JP(ww.getProvider("app").getImmediate(), ww.getProvider("installations-internal").getImmediate(), Uw)
-     }), "PUBLIC")), (0, Fw.A)(new jw.g("analytics-internal", (function(ww) {
-       try {
-         const Pw = ww.getProvider(ZP).getImmediate();
-         return {
-           logEvent: (ww, Uw, Fw) => FU(Pw, ww, Uw, Fw)
+     function LO(OO, DO) {
+       for (const MO of TO) {
+         let TO = null;
+         DO && DO.level && (TO = HO[DO.level]), MO.userLogHandler = null === OO ? null : function(DO, MO) {
+           for (var HO = arguments.length, IO = new Array(HO > 2 ? HO - 2 : 0), uO = 2; uO < HO; uO++) IO[uO - 2] = arguments[uO];
+           const kO = IO.map((OO => {
+             if (null == OO) return null;
+             if ("string" === typeof OO) return OO;
+             if ("number" === typeof OO || "boolean" === typeof OO) return OO.toString();
+             if (OO instanceof Error) return OO.message;
+             try {
+               return JSON.stringify(OO)
+             } catch (DO) {
+               return null
+             }
+           })).filter((OO => OO)).join(" ");
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L1039` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/346.js#L1233) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/346.js#L1039)

```diff
-     }), "PRIVATE")), (0, Fw.P)(uU, jU), (0, Fw.P)(uU, jU, "esm2017")
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L1)

```diff
- /*! For license information please see awn0ps.347.ddd7b89c.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.347.eacdcae6.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L3074` → after: `L5-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L5-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L5-L229) · [Before (L5-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L5-L3074)

```diff
-     43647: (ww, Pw, Uw) => {
-         Uw.r(Pw), Uw.d(Pw, {
-           ActionCodeOperation: () => ew,
-           ActionCodeURL: () => NP,
-           AuthCredential: () => vP,
-           AuthErrorCodes: () => gw,
-           EmailAuthCredential: () => JP,
-           EmailAuthProvider: () => wU,
-           FacebookAuthProvider: () => DU,
-           FactorId: () => ow,
-           GithubAuthProvider: () => jU,
-           GoogleAuthProvider: () => uU,
-           OAuthCredential: () => rP,
-           OAuthProvider: () => FU,
-           OperationType: () => tw,
-           PhoneAuthCredential: () => XP,
- ... (3054 more removed lines; see GitHub link above)
+   43754: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       getAnalytics: () => tD,
+       getGoogleAnalyticsClientId: () => bD,
+       initializeAnalytics: () => oD,
+       isSupported: () => vD,
+       logEvent: () => MM,
+       setAnalyticsCollectionEnabled: () => OM,
+       setConsent: () => TM,
+       setCurrentScreen: () => VD,
+       setDefaultEventParameters: () => DM,
+       setUserId: () => GD,
+       setUserProperties: () => nD,
+       settings: () => mD
+     });
+     var TO = MO(43728),
+ ... (209 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3076-L3228` → after: `L231-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L231-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L231-L301) · [Before (L3076-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3076-L3228)

```diff
-           return new zF(Fw).toPromise()
-         }
- 
-         function kF(ww, Pw) {
-           const Uw = YF(ww, !0).delete(Pw);
-           return new zF(Uw).toPromise()
-         }
-         class xF {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await SF()), this.db
-           }
-           async _withRetries(ww) {
-             let Pw = 0;
- ... (137 more removed lines; see GitHub link above)
+           vO()
+         }(MO, DO)
+     }
+ 
+     function FO(OO, DO) {
+       const MO = BO.get(OO);
+       if (MO)
+         for (const TO of MO) TO(DO)
+     }
+     let tO = null;
+ 
+     function oO() {
+       return !tO && "BroadcastChannel" in self && (tO = new BroadcastChannel("[Firebase] FID Change"), tO.onmessage = OO => {
+         FO(OO.data.key, OO.data.fid)
+       }), tO
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3230-L3375` → after: `L303-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L303-L311) · [Before (L3230-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3230-L3375)

```diff
-             const Fw = "string" === typeof ww ? document.getElementById(ww) : ww;
-             Hw(Fw, "argument-error", {
-               appName: Pw
-             }), this.container = Fw, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
-           }
-           getResponse() {
-             return this.checkIfDeleted(), this.responseToken
-           }
-           delete() {
-             this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
-           }
-           execute() {
-             this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
-               this.responseToken = function(ww) {
-                 const Pw = [],
-                   Uw = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
- ... (130 more removed lines; see GitHub link above)
+             return HD(DO)
+           }(MO),
+           SO = function(OO, DO) {
+             if (0 === DO.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: DO,
+                   registrationPromise: Promise.reject(iO.create("app-offline"))
+                 }
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3377-L3458` → after: `L313-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L313-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L313-L364) · [Before (L3377-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3377-L3458)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(ww, this.parameters)
-             }
-             return this.widgetId
-           }
-           async init() {
-             Hw(fw() && !MF(), this.auth, "internal-error"), await
-             function() {
-               let ww = null;
-               return new Promise((Pw => {
-                 "complete" !== document.readyState ? (ww = () => Pw(), window.addEventListener("load", ww)) : Pw()
-               })).catch((Pw => {
-                 throw ww && window.removeEventListener("load", ww), Pw
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const ww = await async function(ww) {
-               return (await Gw(ww, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
- ... (66 more removed lines; see GitHub link above)
+               const MO = {
+                   fid: DO.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 TO = async function(OO, DO) {
+                   try {
+                     const MO = await async function(OO, DO) {
+                       let {
+                         appConfig: MO,
+                         heartbeatServiceProvider: TO
+                       } = OO, {
+                         fid: SO
+                       } = DO;
+                       const HO = WO(MO),
+                         IO = lO(MO),
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3460-L3461` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L366-L369) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3460-L3461)

```diff
-                 });
-                 return jw.phoneResponseInfo.sessionInfo
+                 }(OO, MO);
+               return {
+                 installationEntry: MO,
+                 registrationPromise: TO
```

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3474-L3556` → after: `L372-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L372-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L372-L422) · [Before (L3474-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3474-L3556)

```diff
-           } finally {
-             Uw._reset()
-           }
-         }
-         async function PD(ww, Pw) {
-           await WU((0, Fw.K)(ww), Pw)
-         }
-         class UD {
-           constructor(ww) {
-             this.providerId = UD.PROVIDER_ID, this.auth = YP(ww)
-           }
-           verifyPhoneNumber(ww, Pw) {
-             return wD(this.auth, ww, (0, Fw.K)(Pw))
-           }
-           static credential(ww, Pw) {
-             return XP._fromVerification(ww, Pw)
- ... (67 more removed lines; see GitHub link above)
+             return 1 === DO.registrationStatus ? {
+               installationEntry: DO,
+               registrationPromise: TD(OO)
+             } : {
+               installationEntry: DO
+             }
+           }(OO, TO);
+         return DO = SO.registrationPromise, SO.installationEntry
+       }));
+       return "" === MO.fid ? {
+         installationEntry: await DO
+       } : {
+         installationEntry: MO,
+         registrationPromise: DO
+       }
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3558-L3587` → after: `L424-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L424-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L424-L470) · [Before (L3558-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3558-L3587)

```diff
-           return Hw(Uw, Pw, "internal-error"), WU(Uw, new DD(ww), ww.bypassAuthState)
-         }
-         class oD {
-           constructor(ww, Pw, Uw, Fw) {
-             let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-             this.auth = ww, this.resolver = Uw, this.user = Fw, this.bypassAuthState = Dw, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Pw) ? Pw : [Pw]
-           }
-           execute() {
-             return new Promise((async (ww, Pw) => {
-               this.pendingPromise = {
-                 resolve: ww,
-                 reject: Pw
-               };
-               try {
-                 this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
-               } catch (Uw) {
- ... (14 more removed lines; see GitHub link above)
+           return `${WO(OO)}/${MO}/authTokens:generate`
+         }(MO, DO),
+         HO = dO(MO, DO),
+         IO = TO.getImmediate({
+           optional: !0
+         });
+       if (IO) {
+         const OO = await IO.getHeartbeatsHeader();
+         OO && HO.append("x-firebase-client", OO)
+       }
+       const uO = {
+           installation: {
+             sdkVersion: RO,
+             appId: MO.appId
+           }
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3589-L3595` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L472-L473) · [Before (L3589-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3589-L3595)

```diff
-               auth: this.auth,
-               requestUri: Pw,
-               sessionId: Uw,
-               tenantId: Dw || void 0,
-               postBody: Fw || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
+               requestStatus: 1,
+               requestTime: Date.now()
```

#### 10. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3598` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L481-L485) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3598)

```diff
-               this.resolve(await this.getIdpTask(jw)(pw))
+               const MO = await ID(OO, DO),
+                 TO = Object.assign(Object.assign({}, DO), {
+                   authToken: MO
+                 });
+               return await nO(OO.appConfig, TO), MO
```

#### 11. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3600-L3618` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L487-L495) · [Before (L3600-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3600-L3618)

```diff
-               this.reject(ow)
-             }
-           }
-           onError(ww) {
-             this.reject(ww)
-           }
-           getIdpTask(ww) {
-             switch (ww) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return uD;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return pD;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
- ... (3 more removed lines; see GitHub link above)
+               if (!YO(MO) || 401 !== MO.customData.serverCode && 404 !== MO.customData.serverCode) {
+                 const MO = Object.assign(Object.assign({}, DO), {
+                   authToken: {
+                     requestStatus: 0
+                   }
+                 });
+                 await nO(OO.appConfig, MO)
+               } else await OD(OO.appConfig);
+               throw MO
```

#### 12. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3620-L3709` → after: `L497-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L497-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L497-L549) · [Before (L3620-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3620-L3709)

```diff
-           }
-           resolve(ww) {
-             Mw(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ww), this.unregisterAndCleanUp()
-           }
-           reject(ww) {
-             Mw(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ww), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const LD = new zw(2e3, 1e4);
-         async function KD(ww, Pw, Uw) {
-           const Fw = YP(ww);
-           lw(ww, Pw, PU);
-           const Dw = FD(Fw, Uw);
- ... (74 more removed lines; see GitHub link above)
+           }(OO, MO), MO
+         }
+       }));
+       return DO ? await DO : TO.authToken
+     }
+ 
+     function kD(OO) {
+       return DD(OO, (OO => {
+         if (!aD(OO)) throw iO.create("not-registered");
+         const DO = OO.authToken;
+         return 1 === (MO = DO).requestStatus && MO.requestTime + AO < Date.now() ? Object.assign(Object.assign({}, OO), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : OO;
+         var MO
+ ... (37 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3854-L3884` → after: `L552-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L552-L602) · [Before (L3854-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3854-L3884)

```diff
-           for (const Fw of Pw) try {
-             if (SD(Fw)) return
-           } catch (Uw) {}
-           sw(ww, "unauthorized-domain")
-         }
- 
-         function SD(ww) {
-           const Pw = mw(),
-             {
-               protocol: Uw,
-               hostname: Fw
-             } = new URL(Pw);
-           if (ww.startsWith("chrome-extension://")) {
-             const Dw = new URL(ww);
-             return "" === Dw.hostname && "" === Fw ? "chrome-extension:" === Uw && ww.replace("chrome-extension://", "") === Pw.replace("chrome-extension://", "") : "chrome-extension:" === Uw && Dw.hostname === Fw
-           }
- ... (15 more removed lines; see GitHub link above)
+         return {
+           app: DO,
+           appConfig: MO,
+           heartbeatServiceProvider: (0, TO.v)(DO, "heartbeat"),
+           _delete: () => Promise.resolve()
+         }
+       },
+       ED = OO => {
+         const DO = OO.getProvider("app").getImmediate(),
+           MO = (0, TO.v)(DO, gD).getImmediate();
+         return {
+           getId: () => async function(OO) {
+             const DO = OO,
+               {
+                 installationEntry: MO,
+                 registrationPromise: TO
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3886-L3889` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L604-L606) · [Before (L3886-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3886-L3889)

```diff
-         function GD(ww) {
-           return xD = xD || function(ww) {
-             return new Promise(((Pw, Uw) => {
-               var Fw, Dw, uw;
+     function ZD(OO) {
+       return Promise.all(OO.map((OO => OO.catch((OO => OO)))))
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3891-L3900` → after: `L608-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L608-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L608-L645) · [Before (L3891-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3891-L3900)

```diff
-               function jw() {
-                 kD(), gapi.load("gapi.iframes", {
-                   callback: () => {
-                     Pw(gapi.iframes.getContext())
-                   },
-                   ontimeout: () => {
-                     kD(), Uw(aw(ww, "network-request-failed"))
-                   },
-                   timeout: iD.get()
-                 })
+     function KD(OO, DO) {
+       const MO = function(OO, DO) {
+           let MO;
+           return window.trustedTypes && (MO = window.trustedTypes.createPolicy(OO, DO)), MO
+         }("firebase-js-sdk-policy", {
+           createScriptURL: CD
+         }),
+         TO = document.createElement("script"),
+         SO = `${xD}?l=${OO}&id=${DO}`;
+       TO.src = MO ? null === MO || void 0 === MO ? void 0 : MO.createScriptURL(SO) : SO, TO.async = !0, document.head.appendChild(TO)
+     }
+ 
+     function UD(OO, DO, MO, TO) {
+       return async function(SO) {
+         try {
+           for (var HO = arguments.length, IO = new Array(HO > 1 ? HO - 1 : 0), uO = 1; uO < HO; uO++) IO[uO - 1] = arguments[uO];
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3902-L3908` → after: `L647-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L647-L656) · [Before (L3902-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3902-L3908)

```diff
-               if (null === (Dw = null === (Fw = qF().gapi) || void 0 === Fw ? void 0 : Fw.iframes) || void 0 === Dw ? void 0 : Dw.Iframe) Pw(gapi.iframes.getContext());
-               else {
-                 if (!(null === (uw = qF().gapi) || void 0 === uw ? void 0 : uw.load)) {
-                   const Pw = MP("iframefcb");
-                   return qF()[Pw] = () => {
-                     gapi.load ? jw() : Uw(aw(ww, "network-request-failed"))
-                   }, qP(`https://apis.google.com/js/api.js?onload=${Pw}`).catch((ww => Uw(ww)))
+             }(OO, DO, MO, TO, SO)
+           } else if ("config" === SO) {
+             const [SO, HO] = IO;
+             await async function(OO, DO, MO, TO, SO, HO) {
+               const IO = TO[SO];
+               try {
+                 if (IO) await DO[IO];
+                 else {
+                   const OO = (await ZD(MO)).find((OO => OO.measurementId === SO));
+                   OO && await DO[OO.appId]
```

#### 17. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3910` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L658-L659) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3910)

```diff
-                 jw()
+               } catch (uO) {
+                 XD.error(uO)
```

#### 18. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3912-L3913` → after: `L661-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L661-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L661-L749) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3912-L3913)

```diff
-             })).catch((ww => {
-               throw xD = null, ww
+               OO("config", SO, HO)
+             }(OO, DO, MO, TO, SO, HO)
+           } else if ("consent" === SO) {
+             const [DO] = IO;
+             OO("consent", "update", DO)
+           } else if ("get" === SO) {
+             const [DO, MO, TO] = IO;
+             OO("get", DO, MO, TO)
+           } else if ("set" === SO) {
+             const [DO] = IO;
+             OO("set", DO)
+           } else OO(SO, ...IO)
+         } catch (kO) {
+           XD.error(kO)
+         }
+       }
+ ... (73 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3915-L3952` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L751-L756) · [Before (L3915-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3915-L3952)

```diff
-           }(ww), xD
-         }
-         const vD = new zw(5e3, 15e3),
-           CD = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           yD = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
- ... (22 more removed lines; see GitHub link above)
+           }))
+         }(MO, TO)
+       } catch (QO) {
+         if (aO) return XD.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${aO} provided in the "measurementId" field in the local Firebase config. [${null===QO||void 0===QO?void 0:QO.message}]`), {
+           appId: kO,
+           measurementId: aO
```

#### 20. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3954-L3960` → after: `L758-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L758-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L758-L774) · [Before (L3954-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3954-L3960)

```diff
-         class cD {
-           constructor(ww) {
-             this.window = ww, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
+         throw QO
+       }
+       try {
+         const DO = await async function(OO) {
+           var DO;
+           const {
+             appId: MO,
+             apiKey: TO
+           } = OO, SO = {
+             method: "GET",
+             headers: AD(TO)
+           }, HO = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", MO), IO = await fetch(HO, SO);
+           if (200 !== IO.status && 304 !== IO.status) {
+             let OO = "";
+             try {
+               const MO = await IO.json();
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3964-L3997` → after: `L797-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L797-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L797-L1013) · [Before (L3964-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3964-L3997)

```diff
- 
-         function TD(ww, Pw, Uw) {
-           let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const jw = Math.max((window.screen.availHeight - uw) / 2, 0).toString(),
-             pw = Math.max((window.screen.availWidth - Dw) / 2, 0).toString();
-           let ow = "";
-           const Lw = Object.assign(Object.assign({}, OD), {
-               width: Dw.toString(),
-               height: uw.toString(),
-               top: jw,
-               left: pw
-             }),
-             Kw = (0, Fw.L)().toLowerCase();
-           Uw && (ow = hP(Kw) ? "_blank" : Uw), eP(Kw) && (Pw = Pw || "http://localhost", Lw.scrollbars = "yes");
-           const tw = Object.entries(Lw).reduce(((ww, Pw) => {
- ... (18 more removed lines; see GitHub link above)
+         const TO = 503 === Number(null === (uO = null === DO || void 0 === DO ? void 0 : DO.customData) || void 0 === uO ? void 0 : uO.httpStatus) ? (0, HO.o)(SO, IO.intervalMillis, 30) : (0, HO.o)(SO, IO.intervalMillis),
+           LO = {
+             throttleEndTimeMillis: Date.now() + TO,
+             backoffCount: SO + 1
+           };
+         return IO.setThrottleMetadata(kO, LO), XD.debug(`Calling attemptFetch again in ${TO} millis`), jD(OO, LO, MO, IO)
+       }
+     }
+     class eD {
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(OO) {
+         this.listeners.push(OO)
+       }
+       abort() {
+ ... (201 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L3999-L4026` → after: `L1015-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L1015-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/347.js#L1015-L1043) · [Before (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/347.js#L3999-L4026)

```diff
-         const JD = "__/auth/handler",
-           VD = "emulator/auth/handler",
-           rD = encodeURIComponent("fac");
-         async function ID(ww, Pw, Uw, uw, jw, pw) {
-             Hw(ww.config.authDomain, ww, "auth-domain-config-required"), Hw(ww.config.apiKey, ww, "invalid-api-key");
-             const ow = {
-               apiKey: ww.config.apiKey,
-               appName: ww.name,
-               authType: Uw,
-               redirectUrl: uw,
-               v: Dw.f,
-               eventId: jw
-             };
-             if (Pw instanceof PU) {
-               Pw.setDefaultLanguage(ww.languageCode), ow.providerId = Pw.providerId || "", (0, Fw.R)(Pw.getCustomParameters()) || (ow.customParameters = JSON.stringify(Pw.getCustomParameters()));
-               for (const [ww, Pw] of Object.entries(pw || {})) ow[ww] = Pw
- ... (12 more removed lines; see GitHub link above)
+       }(rD, lD[OO.app.options.appId], DO, MO, TO).catch((OO => XD.error(OO)))
+     }
+ 
+     function TM(OO) {
+       rD ? rD("consent", "update", OO) : YD(OO)
+     }
+     const SM = "@firebase/analytics",
+       HM = "0.10.0";
+     (0, TO.z)(new IO.f(PD, ((OO, DO) => {
+       let {
+         options: MO
+       } = DO;
+       return FD(OO.getProvider("app").getImmediate(), OO.getProvider("installations-internal").getImmediate(), MO)
+     }), "PUBLIC")), (0, TO.z)(new IO.f("analytics-internal", (function(OO) {
+       try {
+         const DO = OO.getProvider(PD).getImmediate();
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L47` → after: `L5-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L5-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/348.js#L5-L536) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/348.js#L4-L47)

```diff
-   43656: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       VenatusHashedEmailId: () => tw,
-       hashEmailForVenatus: () => Kw,
-       normaliseEmailForVenatus: () => Lw,
-       startVenatusHashedEmailId: () => ew
-     });
-     var Fw = Uw(1107),
-       Dw = Uw(1209),
-       uw = Uw(1768),
-       jw = Uw(6114),
-       pw = Uw(25),
-       ow = Uw(1462);
- 
-     function Lw(ww) {
-       const Pw = ww.trim().toLowerCase(),
- ... (28 more removed lines; see GitHub link above)
+     43759: (OO, DO, MO) => {
+         MO.r(DO), MO.d(DO, {
+           ActionCodeOperation: () => gO,
+           ActionCodeURL: () => bD,
+           AuthCredential: () => qD,
+           AuthErrorCodes: () => XO,
+           EmailAuthCredential: () => FD,
+           EmailAuthProvider: () => nD,
+           FacebookAuthProvider: () => TM,
+           FactorId: () => kO,
+           GithubAuthProvider: () => HM,
+           GoogleAuthProvider: () => SM,
+           OAuthCredential: () => oD,
+           OAuthProvider: () => MM,
+           OperationType: () => LO,
+           PhoneAuthCredential: () => VD,
+ ... (516 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L49-L51` → after: `L538-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L538-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/348.js#L538-L1173) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/348.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((ww, Pw) => {
-             Pw.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }
+         async function hO(OO, DO, MO) {
+           OO._canInitEmulator = !1;
+           const SO = Object.assign(Object.assign({}, NO), DO);
+           try {
+             const DO = new JO(OO),
+               TO = await Promise.race([MO(), DO.promise]);
+             DO.clearNetworkTimeout();
+             const HO = await TO.json();
+             if ("needConfirmation" in HO) throw BO(OO, "account-exists-with-different-credential", HO);
+             if (TO.ok && !("errorMessage" in HO)) return HO;
+             {
+               const DO = TO.ok ? HO.errorMessage : HO.error.message,
+                 [MO, IO] = DO.split(" : ");
+               if ("FEDERATED_USER_ID_ALREADY_LINKED" === MO) throw BO(OO, "credential-already-in-use", HO);
+               if ("EMAIL_EXISTS" === MO) throw BO(OO, "email-already-in-use", HO);
+ ... (620 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L53-L56` → after: `L1175-L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1175-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/348.js#L1175-L3068) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/348.js#L53-L56)

```diff
-         })),
-         Pw = Pw => {
-           ww.onLogin(Pw.type).catch((ww => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", ww)
+         }
+ 
+         function RD(OO) {
+           return `__${OO}${Math.floor(1e6*Math.random())}`
+         }
+         class jD {
+           constructor(OO) {
+             this.type = "recaptcha-enterprise", this.auth = YD(OO)
+           }
+           async verify() {
+             let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
+               DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ 
+             function MO(DO, MO, TO) {
+               const SO = window.grecaptcha;
+               UD(SO) ? SO.enterprise.ready((() => {
+ ... (1878 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L58-L65` → after: `L3070-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L3070-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/348.js#L3070-L4026) · [Before (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/348.js#L58-L65)

```diff
-         },
-         Uw = ow.userContextManager.peekCurrentUserContext();
-       null !== Uw && Pw(Uw), pw.l.subscribe("userContextUpdated", Pw)
-     }
-   }
- };
- Object.freeze(modules);
- for (const ww in modules) Object.freeze(modules[ww]);
+         }
+         async function fT(OO, DO, MO) {
+           const TO = YT(OO, !0).put({
+             [yT]: DO,
+             value: MO
+           });
+           return new iT(TO).toPromise()
+         }
+ 
+         function NT(OO, DO) {
+           const MO = YT(OO, !0).delete(DO);
+           return new iT(MO).toPromise()
+         }
+         class lT {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+ ... (941 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L144` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/349.js#L4-L9) · [Before (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/349.js#L4-L144)

```diff
-   43663: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       $: () => wU,
-       $b: () => Ww,
-       $e: () => mU,
-       $f: () => rU,
-       Ab: () => UU,
-       Ac: () => LP,
-       Ad: () => IP,
-       Ae: () => bU,
-       B: () => cP,
-       Bf: () => gU,
-       Cb: () => hP,
-       Cd: () => yP,
-       Ce: () => YU,
-       Cf: () => NU,
- ... (125 more removed lines; see GitHub link above)
+   43768: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       VenatusHashedEmailId: () => LO,
+       hashEmailForVenatus: () => QO,
+       normaliseEmailForVenatus: () => aO,
+       startVenatusHashedEmailId: () => gO
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L146-L916` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/349.js#L11-L16) · [Before (L146-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/349.js#L146-L916)

```diff
-     const Fw = -2147483648,
-       Dw = 12,
-       uw = 12,
-       jw = 4095,
-       pw = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       ow = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (755 more removed lines; see GitHub link above)
+     var TO = MO(1027),
+       SO = MO(1150),
+       HO = MO(1770),
+       IO = MO(6120),
+       uO = MO(18),
+       kO = MO(1415);
```
