# Changed — Bundle Modifications Report (Part 012 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `12 / 73` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 25. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2736-L2764` → after: `L577-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L577-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L577-L603) · [Before (L2736-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2736-L2764)

```diff
-     NX._IdentityReadOnly = NX.Identity();
-     class eX {}
-     eX.tG = (0, aX.g)(11, hX.Zero), eX.Matrix = (0, aX.g)(2, NX.Identity), eX.Quaternion = (0, aX.g)(3, GX.Zero);
-     class bX {}
-     bX.Vector2 = (0, aX.g)(3, dX.Zero), bX.tG = (0, aX.g)(13, hX.Zero), bX.Vector4 = (0, aX.g)(3, PX.Zero), bX.Quaternion = (0, aX.g)(3, GX.Zero), bX.Matrix = (0, aX.g)(8, NX.Identity);
-     const QX = NX.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
-     let TX = !1;
- 
-     function uX() {
-       TX || (TX = !0, Object.defineProperties(dX.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
- ... (13 more removed lines; see GitHub link above)
+     const PC = (CC, DC, lC, aC, PC) => {
+         let AC = 1;
+         return "boost" === lC.lookCurve ? AC = CC.update(DC, lC, PC) : CC.reset(),
+           function(CC, DC) {
+             let {
+               yawBoost: lC = 1,
+               aiming: aC = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const PC = (0, oC.j)((0, oC.m)(CC, DC.lookDeadzone), DC.lookCurve),
+               AC = 220 * Math.PI / 180,
+               KC = aC ? DC.aimLookSensitivity / 100 : 1,
+               LC = DC.lookSensitivityX / 100 * KC,
+               vC = DC.lookSensitivityY / 100 * KC;
+             return {
+               yawRadPerSec: PC.x * AC * LC * lC * (DC.invertLookX ? -1 : 1),
+               pitchRadPerSec: PC.y * AC * .7 * vC * (DC.invertLookY ? -1 : 1)
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2766-L2771` → after: `L605-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L605-L621) · [Before (L2766-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2766-L2771)

```diff
-       }), Object.defineProperties(GX.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       },
+       KC = (CC, DC) => DC ? {
+         move: CC.rightStick,
+         look: CC.leftStick
+       } : {
+         move: CC.leftStick,
+         look: CC.rightStick
+       },
+       LC = (CC, DC) => {
+         const lC = (0, oC.m)(CC, DC),
+           aC = Math.min(1, Math.hypot(lC.x, lC.y));
+         return {
+           magnitude: aC,
+           speed: Math.min(1, aC / .8),
+           headingOffset: 0 === aC ? 0 : Math.atan2(lC.x, -lC.y),
+           x: lC.x,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2773-L2778` → after: `L623-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L623-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L623-L648) · [Before (L2773-L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2773-L2778)

```diff
-       }), Object.defineProperties(NX.prototype, {
-         dimension: {
-           value: [4, 4]
-         },
-         rank: {
-           value: 2
+       },
+       vC = (CC, DC) => {
+         let {
+           sprintPressed: lC,
+           magnitude: oC,
+           autoSprint: aC,
+           nowMs: PC
+         } = DC;
+         const AC = lC ? PC : CC.latchedAtMs,
+           KC = (CC => {
+             let {
+               running: DC,
+               magnitude: lC,
+               sprintPressed: oC,
+               autoSprint: aC
+             } = CC;
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2780-L2781` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L650-L658) · [Before (L2780-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2780-L2781)

```diff
-       }), (0, LX.f)("BABYLON.Vector2", dX), (0, LX.f)("BABYLON.Vector3", hX), (0, LX.f)("BABYLON.Vector4", PX), (0, LX.f)("BABYLON.Matrix", NX))
-     }
+       },
+       bC = (CC, DC, lC) => lC && CC.gyroAiming && "button" === CC.gyroActivation && CC.gyroButton !== DC ? CC.gyroButton : null,
+       cC = (CC, DC) => DC ? {
+         ...CC,
+         isHeld: lC => lC !== DC && CC.isHeld(lC),
+         wasPressed: lC => lC !== DC && CC.wasPressed(lC),
+         wasReleased: lC => lC !== DC && CC.wasReleased(lC),
+         value: lC => lC === DC ? 0 : CC.value(lC)
+       } : CC
```

#### 29. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2783` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L660) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2783)

```diff
-   38580: (XX, RX, CX) => {
+   43097: (CC, DC, lC) => {
```

#### 30. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2785` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L662-L663) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2785)

```diff
-       d: () => AX
+       b: () => aC,
+       f: () => oC
```

#### 31. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2787-L2801` → after: `L665-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L665-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L665-L688) · [Before (L2787-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2787-L2801)

```diff
-     const fX = "undefined" !== typeof WeakRef;
-     class aX {
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 ? arguments[2] : void 0,
-           fX = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(XX, RX, CX, fX)
-       }
-       initialize(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 ? arguments[2] : void 0,
-           fX = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = XX, this.skipNextObservers = RX, this.target = CX, this.currentTarget = fX, this
-       }
-     }
+     const oC = CC => {
+       let {
+         mode: DC,
+         sneakHeld: lC,
+         sneakPressed: oC,
+         sneakTogglePressed: aC,
+         descending: PC,
+         canCrouch: AC,
+         toggled: KC
+       } = CC;
+       return AC ? PC ? {
+         crouchHeld: lC,
+         toggled: !1
+       } : "hold" === DC ? {
+         crouchHeld: lC,
+         toggled: aC ? !KC : KC
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2803-L2809` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L690-L703) · [Before (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2803-L2809)

```diff
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = XX, this.mask = RX, this.scope = CX, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(XX)
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(CC, DC) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = DC, this.graceEndsMs = DC + 500);
+         const lC = DC < this.graceEndsMs;
+         return lC && (CC.sneakPressed || CC.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, DC + 300))), CC.sneakHeld ? lC && CC.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: CC.sneakHeld && !this.ignoringHeld,
+           sneakPressed: CC.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: CC.sneakTogglePressed && !lC
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2812-L2855` → after: `L706-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L706-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L706-L736) · [Before (L2812-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2812-L2855)

```diff
-     class AX {
-       static FromPromise(XX, RX) {
-         const CX = new AX;
-         return XX.then((XX => {
-           CX.notifyObservers(XX)
-         })).catch((XX => {
-           if (!RX) throw XX;
-           RX.notifyObservers(XX)
-         })), CX
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = RX, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aX(0), XX && (this._onObserverAdded = XX)
- ... (28 more removed lines; see GitHub link above)
+   },
+   43067: (CC, DC, lC) => {
+     lC(10238)
+   },
+   43072: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => RC
+     });
+     var oC = lC(29),
+       aC = lC(10181),
+       PC = lC(10193),
+       AC = lC(9583),
+       KC = lC(9612),
+       LC = lC(9589),
+       vC = lC(43075),
+       bC = lC(43082),
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2857-L2900` → after: `L738-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L738-L761) · [Before (L2857-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2857-L2900)

```diff
-         return !1
-       }
-       _deferUnregister(XX) {
-         XX._willBeUnregistered || (this._numObserversMarkedAsDeleted++, XX.unregisterOnNextCall = !1, XX._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(XX)
-         }), 0))
-       }
-       _remove(XX) {
-         let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!XX) return !1;
-         const CX = this._observers.indexOf(XX);
-         return -1 !== CX && (RX && this._numObserversMarkedAsDeleted--, this._observers.splice(CX, 1), !0)
-       }
-       makeObserverTopPriority(XX) {
-         this._remove(XX, !1), this._observers.unshift(XX)
-       }
- ... (28 more removed lines; see GitHub link above)
+       }, {
+         isOpen: kC.d,
+         openButton: () => (0, AC.i)("chat"),
+         aim: CC => {
+           oC.h.zb(kC.f, CC)
+         },
+         commit: CC => {
+           oC.h.zb(kC.k, CC)
+         },
+         close: () => {
+           oC.h.zb(kC.i)
+         },
+         keptOpenBy: [bC.d]
+       }, {
+         isOpen: QC.o,
+         openButton: () => (0, AC.i)("actionButton"),
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2902-L2915` → after: `L763-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L763-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L763-L800) · [Before (L2902-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2902-L2915)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
-       }
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
-       }
-       clone() {
-         const XX = new AX;
-         return XX._observers = this._observers.slice(0), XX
-       }
-       hasSpecificMask() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const RX of this._observers)
-           if (RX.mask & XX || RX.mask === XX) return !0;
-         return !1
+       }],
+       yC = () => {
+         var CC;
+         return null !== (CC = rC.find((CC => CC.isOpen()))) && void 0 !== CC ? CC : null
+       },
+       iC = CC => (0, AC.S)(CC.openButton()),
+       XC = (CC, DC) => !(0, hC.J)(CC.frame.values, DC),
+       RC = () => {
+         let CC = null,
+           DC = !1,
+           lC = !1;
+         return KC.c.register({
+           name: "wheel",
+           isActive: () => null !== yC(),
+           peek: () => {
+             const CC = yC();
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   38664: (XX, RX, CX) => {
+   40543: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L6-L9)

```diff
-       b: () => dX,
-       d: () => hX,
-       h: () => NX,
-       k: () => PX
+       d: () => QC
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L11-L26` → after: `L8-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L8-L607) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L11-L26)

```diff
-     var fX = CX(38561),
-       aX = CX(38552),
-       nX = CX(38584),
-       AX = CX(38593);
- 
-     function oX(XX) {
-       return Math.pow(XX, aX.f)
-     }
- 
-     function iX(XX) {
-       return XX <= .04045 ? .0773993808 * XX : Math.pow(.947867299 * (XX + .055), 2.4)
-     }
- 
-     function LX(XX) {
-       return Math.pow(XX, aX.d)
-     }
+     var oC = lC(226),
+       aC = lC(39732);
+     const PC = 1.2,
+       AC = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+           height: 2.8
+         },
+         eyeHeight: 2.3,
+         rideHeight: 2.3,
+         MA: .5,
+ ... (584 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L29-L325` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L610) · [Before (L29-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L29-L325)

```diff
-       return XX <= .0031308 ? 12.92 * XX : 1.055 * Math.pow(XX, .41666) - .055
-     }
-     class dX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = XX, this.g = RX, this.b = CX
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
- ... (281 more removed lines; see GitHub link above)
+       return kC[CC]
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L327-L562` → after: `L612-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L612-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L612-L716) · [Before (L327-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L327-L562)

```diff
-     dX._V8PerformanceHack = new dX(.5, .5, .5), dX._BlackReadOnly = dX.Black();
-     class hX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = XX, this.g = RX, this.b = CX, this.a = fX
-       }
-       CaX() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return XX[RX] = this.r, XX[RX + 1] = this.g, XX[RX + 2] = this.b, XX[RX + 3] = this.a, this
-       }
- ... (220 more removed lines; see GitHub link above)
+   },
+   39121: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     const oC = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (89 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L564-L578` → after: `L718-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L718-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L718-L733) · [Before (L564-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L564-L578)

```diff
-         return XX
-       }
-     }
-     hX._V8PerformanceHack = new hX(.5, .5, .5, .5);
-     class PX {}
-     PX.Color3 = (0, fX.d)(3, dX.Black), PX.Color4 = (0, fX.d)(3, (() => new hX(0, 0, 0, 0)));
-     let GX = !1;
- 
-     function NX() {
-       GX || (GX = !0, Object.defineProperties(dX.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L580-L585` → after: `L735-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L735-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L735-L744) · [Before (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L580-L585)

```diff
-       }), Object.defineProperties(hX.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       },
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L587` → after: `L746-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L746-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L746-L774) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L587)

```diff
-       }), (0, AX.f)("BABYLON.Color3", dX), (0, AX.f)("BABYLON.Color4", hX))
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L590` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L777) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L590)

```diff
-   38552: (XX, RX, CX) => {
+   39740: (CC, DC, lC) => {
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L592-L594` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L779) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L592-L594)

```diff
-       b: () => nX,
-       d: () => fX,
-       f: () => aX
+       b: () => AC
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L596-L604` → after: `L781-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L781-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L781-L786) · [Before (L596-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L596-L604)

```diff
-     const fX = 1 / 2.2,
-       aX = 2.2;
-     Math.sqrt(5);
-     let nX = .001
-   },
-   38584: (XX, RX, CX) => {
-     function fX(XX) {
-       return parseInt(XX.toString().replace(/\W/g, ""))
-     }
+     var oC = lC(393),
+       aC = lC.n(oC),
+       PC = lC(2178);
+     let AC;
+     var KC, LC, vC, bC, cC, hC, kC, QC, rC;
+     const yC = [2, 0, 1, 8, 3, 41, 193, 38, 187, 6, "d", 255, "length", 111, 4, "undefined", void 0, "c", 157, "a", 63, "fromCodePoint", 7, 12, "push", 208, 15, "h", 176, "g", 91, 172, 195, 8191, 88, 13, 14, 33554432, 67108864, "b", 167, "e", 94, 136, 186, 18, 52, 169, 155, "i",  … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L606-L608` → after: `L788-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L788-L800) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L606-L608)

```diff
-     function aX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(XX - RX) <= CX
+     function iC(...CC) {
+       return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
+         for (sC(CC[yC[12]] = yC[2], CC[yC[5]] = '"kOFGfsToYc[;mCd{n0]?X,u<Vv8ry>4Jb7.!qS*}:|(egp@H&MB^=U56A1z)l2w~+KILDjNQ9Rx%a$/P`_W3ZitEh#', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[4]] = CC[yC[0]].length, CC[yC[10]] = [], CC[yC[8]] = yC[1], CC[yC[9]] = yC[1], CC[-yC[7]] = -yC … [truncated]
+           if (CC[-yC[6]] = CC[yC[5]].indexOf(CC[yC[0]][CC[yC[3]]]), CC[-yC[6]] !== -yC[2])
+             if (CC[-yC[7]] < yC[1]) CC[-yC[7]] = CC[-yC[6]];
+             else {
+               sC(CC[-yC[7]] += CC[-yC[6]] * yC[30], CC[yC[8]] |= CC[-yC[7]] << CC[yC[9]], CC[yC[9]] += (CC[-yC[7]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+               do {
+                 sC(CC[yC[10]].push(CC[yC[8]] & yC[11]), CC[yC[8]] >>= yC[3], CC[yC[9]] -= yC[3])
+               } while (CC[yC[9]] > yC[22]);
+               CC[-yC[7]] = -yC[2]
+             } return CC[-yC[7]] > -yC[2] && CC[yC[10]].push((CC[yC[8]] | CC[-yC[7]] << CC[yC[9]]) & yC[11]), XC(CC[yC[10]])
+       }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L611-L613` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L803-L804) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L611-L613)

```diff
-     function nX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return XX < RX - fX || XX > CX + fX
+     function XC(...CC) {
+       return CC[yC[12]] = yC[2], typeof bC !== yC[15] && bC ? (new bC).decode(new cC(CC[yC[1]])) : typeof hC !== yC[15] && hC ? hC.from(CC[yC[1]]).toString("utf-8") : rC(CC[yC[1]])
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L616-L618` → after: `L807-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L807-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L807-L859) · [Before (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L616-L618)

```diff
-     function AX(XX, RX) {
-       return XX === RX ? XX : Math.random() * (RX - XX) + XX
-     }
+     function RC() {}
+     sC(KC = {}, LC = ["^H1oNMQ1B]S", "2z|Qn%Psg0JnodAy^AnJ5B*@o+<2.Ss", "eB=%[5|p~=HD#Sk(9uxfdA*]F)*49<}SCk", 'I|3v>Z@:i]zCOfq]JAO8LpC!"Kxo4S*0)rlT"*<oUm', 'S(D4P2"', 'Hs`U5qZTHAZ`$VjVn(gT$%|>t?tINd3}")R=>@7OLAS/>Sr>^}QY&6"', "IH7xb.iiW]_y8C)|[0w%FiooFU(CZHK0.Hho+/&kq~Xq@OX8jLhB< … [truncated]
+       sC(CC[yC[12]] = yC[1], CC[-yC[13]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], CC[yC[2]] = yC[16], CC[yC[0]] = []);
+       try {
+         sC(CC[yC[2]] = Object, CC[yC[0]][yC[24]]("".__proto__.constructor.name))
+       } catch (LC) {}
+       CC: for (CC[yC[10]] = yC[1]; CC[yC[10]] < CC[-yC[13]][yC[12]]; CC[yC[10]]++) try {
+         for (CC[yC[2]] = CC[-yC[13]][CC[yC[10]]](), CC[yC[14]] = yC[1]; CC[yC[14]] < CC[yC[0]][yC[12]]; CC[yC[14]]++)
+ ... (37 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L620-L621` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L861-L862) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L620-L621)

```diff
-     function oX(XX, RX, CX) {
-       return XX + (RX - XX) * CX
+     function sC() {
+       sC = function() {}
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L624-L627` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L885-L887) · [Before (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L624-L627)

```diff
-     function iX(XX, RX, CX) {
-       let fX = eX(RX - XX, 360);
-       return fX > 180 && (fX -= 360), XX + fX * hX(CX)
-     }
+           function lC(...CC) {
+             return CC[yC[12]] = yC[0], vC(AC(hC(CC[yC[1]]), hC(CC[yC[2]])))
+           }
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L629-L632` → after: `L889-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L889-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L889-L891) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L629-L632)

```diff
-     function LX(XX, RX, CX) {
-       let fX;
-       return fX = XX != RX ? hX((CX - XX) / (RX - XX)) : 0, fX
-     }
+           function oC(CC, DC) {
+             return bC(AC(hC(CC), hC(DC)))
+           }
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L634-L638` → after: `L893-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L893-L895) · [Before (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L634-L638)

```diff
-     function cX(XX, RX, CX, fX, aX) {
-       const nX = aX * aX,
-         AX = aX * nX;
-       return XX * (2 * AX - 3 * nX + 1) + CX * (-2 * AX + 3 * nX) + RX * (AX - 2 * nX + aX) + fX * (AX - nX)
-     }
+           function aC(CC, DC, lC) {
+             return cC(AC(hC(CC), hC(DC)), lC)
+           }
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L640-L643` → after: `L897-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L897-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L897-L899) · [Before (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L640-L643)

```diff
-     function dX(XX, RX, CX, fX, aX) {
-       const nX = aX * aX;
-       return 6 * (nX - aX) * XX + (3 * nX - 4 * aX + 1) * RX + 6 * (-nX + aX) * CX + (3 * nX - 2 * aX) * fX
-     }
+           function PC(...CC) {
+             return CC[yC[12]] = yC[2], QC(SC(kC(CC[yC[1]]), CC[yC[1]].length * yC[3]))
+           }
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L645-L649` → after: `L901-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L901-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L901-L913) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L645-L649)

```diff
-     function hX(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(CX, Math.max(RX, XX))
-     }
+           function AC(...CC) {
+             function DC(...CC) {
+               for (sC(CC[yC[12]] = yC[2], CC[-yC[56]] = 'wAqoNRkSXBcEtslI$.?Cm~`4)#n9Z(]!1;jhU8>D2aT7*W"Yp<vF&|@:Ji+f/MOg0xLd[y5G3Hb6%e}uQ=Pr,^_zVK{', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[55]] = CC[yC[0]].length, CC[yC[58]] = [], CC[yC[41]] = yC[1], CC[yC[52]] = yC[1], CC[yC … [truncated]
+                 if (CC[-yC[57]] = CC[-yC[56]].indexOf(CC[yC[0]][CC[yC[27]]]), CC[-yC[57]] !== -yC[2])
+                   if (CC[yC[22]] < yC[1]) CC[yC[22]] = CC[-yC[57]];
+                   else {
+                     sC(CC[yC[22]] += CC[-yC[57]] * yC[30], CC[yC[41]] |= CC[yC[22]] << CC[yC[52]], CC[yC[52]] += (CC[yC[22]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                     do {
+                       sC(CC[yC[58]].push(CC[yC[41]] & yC[11]), CC[yC[41]] >>= yC[3], CC[yC[52]] -= yC[3])
+                     } while (CC[yC[52]] > yC[22]);
+                     CC[yC[22]] = -yC[2]
+                   } return CC[yC[22]] > -yC[2] && CC[yC[58]].push((CC[yC[41]] | CC[yC[22]] << CC[yC[52]]) & yC[11]), XC(CC[yC[58]])
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L651-L653` → after: `L915-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L915-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L915-L925) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L651-L653)

```diff
-     function PX(XX) {
-       return XX -= 2 * Math.PI * Math.floor((XX + Math.PI) / (2 * Math.PI))
-     }
+             function lC(...CC) {
+               return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = DC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
+             }
+             CC[yC[12]] = yC[0], CC[-yC[59]] = kC(CC[yC[1]]), CC[-yC[59]].length > yC[60] && (CC[-yC[59]] = SC(CC[-yC[59]], CC[yC[1]].length * yC[3]));
+             var oC = Array(yC[60]),
+               aC = Array(yC[60]);
+             for (CC[yC[4]] = yC[1]; CC[yC[4]] < yC[60]; CC[yC[4]]++) sC(oC[CC[yC[4]]] = 909522486 ^ CC[-yC[59]][CC[yC[4]]], aC[CC[yC[4]]] = 1549556828 ^ CC[-yC[59]][CC[yC[4]]]);
+             return CC[yC[17]] = SC(oC.concat(kC(CC[yC[2]])), yC[62] + CC[yC[2]].length * yC[3]), QC(SC(aC.concat(CC[yC[17]]), function(...CC) {
+               if (CC[yC[12]] = yC[4], CC[yC[1]] === iC(92) + yC[61]) return CC[yC[2]] + CC[yC[0]]
+             }(lC(yC[63]) + yC[61], yC[62], 256)))
+           }
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L655-L658` → after: `L927-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L927-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L927-L939) · [Before (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L655-L658)

```diff
-     function GX(XX) {
-       const RX = XX.toString(16);
-       return XX <= 15 ? ("0" + RX).toUpperCase() : RX.toUpperCase()
-     }
+           function vC(...DC) {
+             function lC(...CC) {
+               for (sC(CC[yC[12]] = yC[2], CC[yC[2]] = 'hsQpKTbSeEjZgRtXHNAdrFJDP,GYaqvO>cnuM;V.#_I6i^Bo]U8?{+kmW=C@/|<l7$L%z(x915y"`*}&:2[!~w40)f3', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[40]] = CC[yC[0]].length, CC[yC[10]] = [], CC[yC[51]] = yC[1], CC[-yC[63]] = yC[1], CC[yC[ … [truncated]
+                 if (CC[yC[53]] = CC[yC[2]].indexOf(CC[yC[0]][CC[-yC[3]]]), CC[yC[53]] !== -yC[2])
+                   if (CC[yC[59]] < yC[1]) CC[yC[59]] = CC[yC[53]];
+                   else {
+                     sC(CC[yC[59]] += CC[yC[53]] * yC[30], CC[yC[51]] |= CC[yC[59]] << CC[-yC[63]], CC[-yC[63]] += (CC[yC[59]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                     do {
+                       sC(CC[yC[10]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[-yC[63]] -= yC[3])
+                     } while (CC[-yC[63]] > yC[22]);
+                     CC[yC[59]] = -yC[2]
+                   } return CC[yC[59]] > -yC[2] && CC[yC[10]].push((CC[yC[51]] | CC[yC[59]] << CC[-yC[63]]) & yC[11]), XC(CC[yC[10]])
+             }
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L660-L671` → after: `L941-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L941-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L941-L952) · [Before (L660-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L660-L671)

```diff
-     function NX(XX) {
-       if (Math.log2) return Math.floor(Math.log2(XX));
-       if (XX < 0) return NaN;
-       if (0 === XX) return -1 / 0;
-       let RX = 0;
-       if (XX < 1) {
-         for (; XX < 1;) RX++, XX *= 2;
-         RX = -RX
-       } else if (XX > 1)
-         for (; XX > 1;) RX++, XX = Math.floor(XX / 2);
-       return RX
-     }
+             function oC(...CC) {
+               return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = lC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
+             }
+             DC[yC[12]] = yC[2];
+             try {
+               CC[yC[39]]
+             } catch (aC) {
+               CC[yC[39]] = yC[1]
+             }
+             for (sC(DC[yC[2]] = CC[yC[39]] ? oC(yC[64]) + oC(yC[98]) + oC(109) : oC(yC[64]) + oC(110) + oC(yC[13]), DC[yC[0]] = "", DC[yC[17]] = yC[16]), DC[yC[14]] = yC[1]; DC[yC[14]] < DC[yC[1]].length; DC[yC[14]]++) sC(DC[yC[17]] = DC[yC[1]].charCodeAt(DC[yC[14]]), DC[yC[0]] + … [truncated]
+             return DC[yC[0]]
+           }
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L673-L675` → after: `L954-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L954-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L954-L970) · [Before (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L673-L675)

```diff
-     function eX(XX, RX) {
-       return XX - Math.floor(XX / RX) * RX
-     }
+           function bC(...DC) {
+             function lC(CC) {
+               var DC, lC, oC, aC, PC, AC, KC, LC = 'MGjnTA.b8,m*/up&$<?DJvXNky_s`f7%~t)09V4Idw3x{"ULCg=^Z(@2E+YF>6e}SaWz:qORP1#HoQ5h![c;]|lBrKi';
+               for (sC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = yC[1], PC = yC[1], AC = -yC[2]), KC = yC[1]; KC < lC; KC++) {
+                 var vC = LC.indexOf(DC[KC]);
+                 if (vC !== -yC[2])
+                   if (AC < yC[1]) AC = vC;
+                   else {
+                     sC(AC += vC * yC[30], aC |= AC << PC, PC += (AC & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                     do {
+                       sC(oC.push(aC & yC[11]), aC >>= yC[3], PC -= yC[3])
+                     } while (PC > yC[22]);
+                     AC = -yC[2]
+                   }
+               }
+               return AC > -yC[2] && oC.push((aC | AC << PC) & yC[11]), XC(oC)
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L677-L679` → after: `L972-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L972-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L972-L984) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L677-L679)

```diff
-     function bX(XX, RX, CX) {
-       return (XX - RX) / (CX - RX)
-     }
+             function oC(...CC) {
+               return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = lC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
+             }
+             DC[yC[12]] = yC[2];
+             try {
+               CC[-yC[65]]
+             } catch (aC) {
+               CC[-yC[65]] = ""
+             }
+             for (sC(DC[yC[19]] = iC(112) + iC(113) + oC(114) + oC(115) + oC(yC[97]) + oC(yC[56]) + oC(118) + "/", DC[yC[67]] = "", DC[yC[17]] = DC[yC[1]].length), DC[yC[14]] = yC[1]; DC[yC[14]] < DC[yC[17]]; DC[yC[14]] += yC[4])
+               for (DC[yC[51]] = DC[yC[1]].charCodeAt(DC[yC[14]]) << yC[60] | (DC[yC[14]] + yC[2] < DC[yC[17]] ? DC[yC[1]].charCodeAt(DC[yC[14]] + yC[2]) << yC[3] : yC[1]) | (DC[yC[14]] + yC[0] < DC[yC[17]] ? DC[yC[1]].charCodeAt(DC[yC[14]] + yC[0]) : yC[1]), DC[-yC[66]] = yC[1];  … [truncated]
+             return DC[yC[67]]
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L681-L683` → after: `L986-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L986-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L986-L996) · [Before (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L681-L683)

```diff
-     function QX(XX, RX, CX) {
-       return XX * (CX - RX) + RX
-     }
+           function cC(...CC) {
+             var DC, lC, oC, aC;
+             for (sC(CC[yC[12]] = yC[0], CC[yC[68]] = CC[yC[2]].length, CC[yC[4]] = Array()), CC[yC[17]] = Array(Math.ceil(CC[yC[1]].length / yC[0])), DC = yC[1]; DC < CC[yC[17]].length; DC++) CC[yC[17]][DC] = CC[yC[1]].charCodeAt(DC * yC[0]) << yC[3] | CC[yC[1]].charCodeAt(DC * y … [truncated]
+             for (; CC[yC[17]].length > yC[1];) {
+               for (sC(aC = Array(), oC = yC[1]), DC = yC[1]; DC < CC[yC[17]].length; DC++) sC(oC = (oC << yC[60]) + CC[yC[17]][DC], lC = Math.floor(oC / CC[yC[68]]), oC -= lC * CC[yC[68]]), (aC.length > yC[1] || lC > yC[1]) && (aC[aC.length] = lC);
+               sC(CC[yC[4]][CC[yC[4]].length] = oC, CC[yC[17]] = aC)
+             }
+             for (CC[yC[69]] = "", DC = CC[yC[4]].length - yC[2]; DC >= yC[1]; DC--) CC[yC[69]] += CC[yC[2]].charAt(CC[yC[4]][DC]);
+             for (CC[yC[41]] = Math.ceil(CC[yC[1]].length * yC[3] / (Math.log(CC[yC[2]].length) / Math.log(yC[0]))), DC = CC[yC[69]].length; DC < CC[yC[41]]; DC++) CC[yC[69]] = CC[yC[2]][yC[1]] + CC[yC[69]];
+             return CC[yC[69]]
+           }
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L685-L688` → after: `L998-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L998-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L998-L1002) · [Before (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L685-L688)

```diff
-     function TX(XX, RX) {
-       let CX = eX(RX - XX, 360);
-       return CX > 180 && (CX -= 360), CX
-     }
+           function hC(...CC) {
+             var DC, lC;
+             for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = "", CC[yC[0]] = -yC[2]); ++CC[yC[0]] < CC[yC[1]].length;) sC(DC = CC[yC[1]].charCodeAt(CC[yC[0]]), lC = CC[yC[0]] + yC[2] < CC[yC[1]].length ? CC[yC[1]].charCodeAt(CC[yC[0]] + yC[2]) : yC[1]), 55296 <= DC && DC <= 56319 && 5632 … [truncated]
+             return CC[yC[19]]
+           }
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L690-L693` → after: `L1004-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1004-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1004-L1009) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L690-L693)

```diff
-     function uX(XX, RX) {
-       const CX = eX(XX, 2 * RX);
-       return RX - Math.abs(CX - RX)
-     }
+           function kC(CC) {
+             var DC, lC = Array(CC.length >> yC[0]);
+             for (DC = yC[1]; DC < lC.length; DC++) lC[DC] = yC[1];
+             for (DC = yC[1]; DC < CC.length * yC[3]; DC += yC[3]) lC[DC >> yC[51]] |= (CC.charCodeAt(DC / yC[3]) & yC[11]) << yC[75] - DC % yC[74];
+             return lC
+           }
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L695-L698` → after: `L1011-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1011-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1011-L1014) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L695-L698)

```diff
-     function jX(XX, RX, CX) {
-       let fX = hX(CX);
-       return fX = -2 * fX * fX * fX + 3 * fX * fX, RX * fX + XX * (1 - fX)
-     }
+           function QC(...CC) {
+             for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = ""), CC[yC[39]] = yC[1]; CC[yC[39]] < CC[yC[1]].length * yC[74]; CC[yC[39]] += yC[3]) CC[yC[19]] += String.fromCharCode(CC[yC[1]][CC[yC[39]] >> yC[51]] >>> yC[75] - CC[yC[39]] % yC[74] & yC[11]);
+             return CC[yC[19]]
+           }
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L700-L703` → after: `L1016-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1016-L1018) · [Before (L700-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L700-L703)

```diff
-     function SX(XX, RX, CX) {
-       let fX;
-       return fX = Math.abs(RX - XX) <= CX ? RX : XX + Math.sign(RX - XX) * CX, fX
-     }
+           function rC(...CC) {
+             return CC[yC[12]] = yC[0], CC[yC[1]] >>> CC[yC[2]] | CC[yC[1]] << yC[74] - CC[yC[2]]
+           }
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L705-L709` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1020-L1022) · [Before (L705-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L705-L709)

```diff
-     function zX(XX, RX, CX) {
-       const fX = TX(XX, RX);
-       let aX;
-       return aX = -CX < fX && fX < CX ? RX : SX(XX, RX = XX + fX, CX), aX
-     }
+           function RC(...CC) {
+             return CC[yC[12]] = yC[0], CC[yC[1]] >>> CC[yC[2]]
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L711-L713` → after: `L1024-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1024-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1024-L1026) · [Before (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L711-L713)

```diff
-     function WX(XX, RX, CX) {
-       return (XX - RX) / (CX - RX)
-     }
+           function EC(...CC) {
+             return CC[yC[12]] = yC[4], CC[yC[1]] & CC[yC[2]] ^ ~CC[yC[1]] & CC[yC[0]]
+           }
```

#### 33. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L715-L717` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1028-L1030) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L715-L717)

```diff
-     function ZX(XX, RX, CX) {
-       return (CX - RX) * XX + RX
-     }
+           function xC(...CC) {
+             return CC[yC[12]] = yC[4], CC[yC[1]] & CC[yC[2]] ^ CC[yC[1]] & CC[yC[0]] ^ CC[yC[2]] & CC[yC[0]]
+           }
```

#### 34. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L719-L755` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1032-L1034) · [Before (L719-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L719-L755)

```diff
-     function JX(XX, RX) {
-       const CX = XX % RX;
-       return 0 === CX ? RX : JX(RX, CX)
-     }
-     CX.r(RX), CX.d(RX, {
-       Clamp: () => hX,
-       DeltaAngle: () => TX,
-       Denormalize: () => QX,
-       ExtractAsInt: () => fX,
-       Hermite: () => cX,
-       Hermite1stDerivative: () => dX,
-       HighestCommonFactor: () => JX,
-       ILog2: () => NX,
-       InverseLerp: () => LX,
-       Lerp: () => oX,
-       LerpAngle: () => iX,
- ... (21 more removed lines; see GitHub link above)
+           function nC(...CC) {
+             return CC[yC[12]] = yC[2], rC(CC[yC[1]], yC[0]) ^ rC(CC[yC[1]], yC[35]) ^ rC(CC[yC[1]], 22)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L757-L780` → after: `L1036-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1036-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1036-L1096) · [Before (L757-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L757-L780)

```diff
-     function aX(XX, RX) {
-       return fX(XX, RX)
-     }
-     CX.d(RX, {
-       d: () => fX,
-       g: () => aX,
-       k: () => AX
-     });
-     const nX = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function AX(XX, RX) {
-       const CX = nX.map((CX => function(XX, RX, CX) {
-         const fX = XX[RX];
-         if ("function" !== typeof fX) return null;
-         const aX = function() {
-           const fX = XX.length,
- ... (8 more removed lines; see GitHub link above)
+           function wC(...CC) {
+             return CC[yC[12]] = yC[2], rC(CC[yC[1]], yC[9]) ^ rC(CC[yC[1]], 11) ^ rC(CC[yC[1]], 25)
+           }
+ 
+           function uC(...CC) {
+             return CC[yC[12]] = yC[2], rC(CC[yC[1]], yC[22]) ^ rC(CC[yC[1]], yC[45]) ^ RC(CC[yC[1]], yC[4])
+           }
+ 
+           function jC(...CC) {
+             return CC[yC[12]] = yC[2], rC(CC[yC[1]], 17) ^ rC(CC[yC[1]], yC[77]) ^ RC(CC[yC[1]], yC[76])
+           }
+ 
+           function SC(...DC) {
+             var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC;
+             for (sC(DC[yC[12]] = yC[0], DC[-yC[78]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), DC[yC[39]] = new Array(yC[79])), sC(DC[yC[1]][DC[yC[2]] >> yC[51]] |= yC[73] << yC[75] - DC[yC[2]] % yC[74], DC[yC[1] … [truncated]
+               for (sC(lC = DC[-yC[78]][yC[1]], oC = DC[-yC[78]][yC[2]], aC = DC[-yC[78]][yC[0]], PC = DC[-yC[78]][yC[4]], AC = DC[-yC[78]][yC[14]], KC = DC[-yC[78]][yC[51]], LC = DC[-yC[78]][yC[9]], vC = DC[-yC[78]][yC[22]]), cC = yC[1]; cC < yC[79]; cC++) sC(DC[yC[39]][cC] = cC  … [truncated]
+ ... (45 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L782-L784` → after: `L1098-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1098-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1098-L1195) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L782-L784)

```diff
-       }(XX, CX, RX)));
-       return () => {
-         for (const XX of CX) XX?.()
+         sC(BC(xC, EC, SC), BC(nC, SC, EC), aC()[DC(yC[96])](wC, SC, nC));
+         const jC = aC()[rC(yC[48])](SC),
+           ZC = aC()[rC(156)](EC, SC) / CC[yC[51]] / jC,
+           UC = Math[rC(yC[18])](ZC, yC[1]) + yC[2];
+         if (CC[yC[51]] * CC[yC[51]] < aC()[yC[94]](nC)) {
+           function TC(CC) {
+             var DC, lC, oC, aC, PC, AC, KC;
+             for (sC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = yC[1], PC = yC[1], AC = -yC[2]), KC = yC[1]; KC < lC; KC++) {
+               var LC = 'syptEfgZHAcruD?ioQ]9BqGM>#$Ra2Y/C03;|(^%5IvNLOK_z~{&wm`U*lxnF<@[4+)kW1S"h!djbe,.=T6PV:7X}J8'.indexOf(DC[KC]);
+               if (LC !== -yC[2])
+                 if (AC < yC[1]) AC = LC;
+                 else {
+                   sC(AC += LC * yC[30], aC |= AC << PC, PC += (AC & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                   do {
+                     sC(oC.push(aC & yC[11]), aC >>= yC[3], PC -= yC[3])
+                   } while (PC > yC[22]);
+ ... (82 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L788` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1200) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L788)

```diff
-   38593: (XX, RX, CX) => {
+   39732: (CC, DC, lC) => {
```

#### 38. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L790-L791` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1202-L1203) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L790-L791)

```diff
-       e: () => nX,
-       f: () => aX
+       b: () => LC,
+       c: () => KC
```

#### 39. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L793` → after: `L1205-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1205-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1205-L1247) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L793)

```diff
-     const fX = {};
+     var oC = lC(39740),
+       aC = lC(2178);
+     const PC = 2,
+       AC = 1,
+       KC = {
+         MA: 1,
+         fluidDrag: -1,
+         fluidDragHorizontal: -1,
+         fluidDragVertical: -1,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.8,
+         canRun: !0,
+         jumpMultiplier: 1,
+         upwardImpulseOnUse: 0,
+         canAutoStep: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L795-L800` → after: `L1249-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1249-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/265.js#L1249-L1259) · [Before (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/265.js#L795-L800)

```diff
-     function aX(XX, RX) {
-       fX[XX] = RX
-     }
- 
-     function nX(XX) {
-       return fX[XX]
+     function LC(CC, DC, lC, KC, LC, vC, bC) {
+       if (LC.speed) return (0, oC.b)(DC, lC, KC, LC, vC, bC, CC), void(LC.ticksToReachMaxIdleFriction = PC);
+       const cC = KC.isOnGround(),
+         hC = DC.bloxd.getSyncedClientOptions(DC.bloxd.getPlayerReader(lC)),
+         kC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "groundFrictionScale") : hC.groundFrictionScale,
+         QC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "airFrictionScale") : hC.airFrictionScale,
+         rC = cC ? kC : QC,
+         yC = Math.max(AC, rC),
+         iC = LC.ticksToReachMaxIdleFriction / PC,
+         XC = (0, aC.B)(yC, rC, iC);
+       vC.friction = CC.standingFriction * ((null === hC ? DC.bloxd.getClientPredictedOption(lC, "airMomentumConservation") : hC.airMomentumConservation) ? XC : rC), LC.ticksToReachMaxIdleFriction > 0 && LC.ticksToReachMaxIdleFriction--
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/266.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   38574: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => aX
+   42331: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       getBlockFaces: () => hC,
+       getIngameIconUrl: () => rC,
+       getItemIconUrl: () => QC,
+       getItemTextureUrl: () => kC,
+       getParticleTextureUrl: () => yC
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L11` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/266.js#L12-L30) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/266.js#L8-L11)

```diff
-     var fX = CX(38580);
-     class aX {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+     var oC = lC(5510),
+       aC = lC(39094),
+       PC = lC(10700),
+       AC = lC(4603);
+     const KC = new Set,
+       LC = new Set;
+     let vC = null;
+ 
+     function bC(CC) {
+       KC.has(CC) || (KC.add(CC), LC.add(CC), vC ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${LC.size} names`, [...LC]), LC.clear(), vC = null
+       }), 1e3))
+     }
+ 
+     function cC(CC, DC) {
+       try {
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L13-L14` → after: `L32-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L32-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/266.js#L32-L71) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/266.js#L13-L14)

```diff
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+     }
+ 
+     function hC(CC) {
+       var DC, lC;
+       const PC = aC.s[CC];
+       if (!PC || PC.itemTexture || !PC.textureInfo) return null;
+       const {
+         textureInfo: KC,
+         texturePerSide: LC
+       } = PC, vC = CC => {
+         return "string" === typeof(DC = LC && Array.isArray(KC) ? KC[LC[CC]] : KC) ? cC(DC, AC.e.BLOCK) : DC && "object" === typeof DC && "animTextures" in DC ? cC((0, oC.j)(DC), AC.e.BLOCK) : null;
+         var DC
+       }, bC = vC(2);
+       return bC ? {
+         top: bC,
+         left: null !== (DC = vC(4)) && void 0 !== DC ? DC : bC,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L19-L144` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/266.js#L75) · [Before (L19-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/266.js#L19-L144)

```diff
-   40274: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX
-     });
-     var fX = CX(40278);
-     const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
-       ...XX
-     } : null : XX.clone(RX) : null;
-     class nX {
-       static DeepCopy(XX, RX, CX, nX) {
-         let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const oX = function(XX) {
-           const RX = [];
-           do {
-             const CX = Object.getOwnPropertyNames(XX);
-             for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
- ... (110 more removed lines; see GitHub link above)
+   39121: (CC, DC, lC) => {
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L148-L154` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/266.js#L79-L235) · [Before (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/266.js#L148-L154)

```diff
-     const fX = "undefined" !== typeof WeakRef;
-     class aX {
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 ? arguments[2] : void 0,
-           fX = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(XX, RX, CX, fX)
+     const oC = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/267.js#L4-L215) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   38625: (XX, RX, CX) => {
+   39147: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       e: () => oC,
+       i: () => aC
+     });
+     const oC = 1 / 2.2,
+       aC = 2.2;
+     Math.sqrt(5);
+     let PC = .001
+   },
+   39177: (CC, DC, lC) => {
+     function oC(CC) {
+       return parseInt(CC.toString().replace(/\W/g, ""))
+     }
+ 
+ ... (196 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L77-L390` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/267.js#L220-L228) · [Before (L77-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/267.js#L77-L390)

```diff
-     var fX = CX(38608),
-       aX = CX(395),
-       nX = CX(2110),
-       AX = CX(38625);
- 
-     function oX(XX) {
-       if ("QC" in XX) return ZX.createAnimationScript(XX);
-       return new cX(XX).createAnimationScript()
-     }
- 
-     function iX(XX, RX, CX, aX) {
-       const nX = XX.QC <= 0 ? 1 : RX + CX * Math.max(0, aX) / XX.QC;
-       return XX.TC === fX.m.LoopOnLastFrame ? nX % 1 : XX.TC === fX.m.NoLoop && nX >= 1 ? null : Math.min(1, nX)
-     }
-     class LX {
-       createAnimationScript(XX) {
- ... (298 more removed lines; see GitHub link above)
+     const oC = {};
+ 
+     function aC(CC, DC) {
+       oC[CC] = DC
+     }
+ 
+     function PC(CC) {
+       return oC[CC]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/268.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [268];
+ export const ids = [268, 275];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L5-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L5-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/268.js#L5-L1660) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   38657: (XX, RX, CX) => {
+   40373: CC => {
+     CC.exports = function(CC) {
+       return null != CC && null != CC.constructor && "function" === typeof CC.constructor.isBuffer && CC.constructor.isBuffer(CC)
+     }
+   },
+   40352: (CC, DC, lC) => {
+     var oC = lC(40359),
+       aC = lC(40364),
+       PC = lC(40373);
+     lC.g.__TYPEDARRAY_POOL || (lC.g.__TYPEDARRAY_POOL = {
+       UINT8: aC([32, 0]),
+       UINT16: aC([32, 0]),
+       UINT32: aC([32, 0]),
+       INT8: aC([32, 0]),
+       INT16: aC([32, 0]),
+       INT32: aC([32, 0]),
+ ... (1640 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6-L7` → after: `L1662-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L1662-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/268.js#L1662-L1753) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/268.js#L6-L7)

```diff
-       Color3: () => fX.b,
-       d: () => fX.d
+       c: () => aC
+     });
+     var oC = lC(39144);
+     class aC {
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L10` → after: `L1755-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L1755-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/268.js#L1755-L1786) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/268.js#L9-L10)

```diff
-     var fX = CX(38664);
-     (0, fX.h)()
+     var oC = lC(39144);
+     (0, oC.f)()
+   },
+   40182: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     class oC {
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
+       }
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       }
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [269, 275, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L4-L7)

```diff
-   64798: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       DEVTOOLS_SHADERS: () => nX,
-       registerDevtoolsShader: () => AX
+   42781: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC,
+       d: () => KC
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L15` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L9-L24) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L9-L15)

```diff
-     var fX = CX(41826),
-       aX = CX(38676);
-     const nX = {
-       devtoolsNormal: function(XX) {
-         return {
-           vertex: `\n\t\t\t${(0,aX.f)(XX,"position","vec3")}\n\t\t\t${(0,aX.f)(XX,"normal","vec3")}\n\t\t\t${(0,aX.vb)(XX,"worldViewProjection","mat4")}\n\t\t\t${(0,aX.vb)(XX,"world","mat4")}\n\t\t\t${(0,aX.xb)(XX,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aX.zb)(XX,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,aX.xb)(XX,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aX.N)(XX,`\n\t\t\t\t\n\t\t\t\t${(0,aX.B)(XX,"vec3","normalColor",`abs(${(0,aX.O)(XX,"vNormal")})`)}\n\t\t\t\t${(0,aX.L)(XX)} = ${(0,aX.l)(XX,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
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

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L17-L21` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L26-L30) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(XX) {
-         return {
-           vertex: `\n\t\t\t${(0,aX.f)(XX,"position","vec3")}\n\t\t\t${(0,aX.vb)(XX,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aX.zb)(XX,`\n\t\t\t\t${(0,aX.k)(XX)} = ${(0,aX.wb)(XX,"worldViewProjection")} * ${(0,aX.l)(XX,"vec4",(0,aX.Cb)(XX,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,aX.N)(XX,`\n\t\t\t\t${(0,aX.L)(XX)} = ${(0,aX.l)(XX,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+       }
+       removeByType(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L23-L27` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L32-L36) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(XX) {
-         return {
-           vertex: `\n\t\t\t${(0,aX.f)(XX,"position","vec3")}\n\t\t\t${(0,aX.vb)(XX,"worldViewProjection","mat4")}\n\t\t\t${(0,aX.vb)(XX,"world","mat4")}\n\t\t\t${(0,aX.vb)(XX,"cameraPosition","vec3")}\n\t\t\t${(0,aX.xb)(XX,"vDepth","float","mediump")}\n\n\t\t\t${(0,aX.zb)(XX,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,aX.xb)(XX,"vDepth","float","mediump")}\n\t\t\t${(0,aX.vb)(XX,"maxDepth","float")}\n\t\t\t${(0,aX.vb)(XX,"minDepth","float")}\n\n\t\t\t${(0,aX.N)(XX,`\n\t\t\t\t\n\t\t\t\t${(0,aX.B)(XX,"float","normalizedDepth",`clamp((${(0,aX.O)(XX,"vDepth")} - ${ … [truncated]
+       }
+       _addCheckInputs(CC) {
+         const DC = this.checkInputs;
+         return () => {
+           DC(), CC()
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L30-L37` → after: `L39-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L39-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L39-L93) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L30-L37)

```diff
-     };
- 
-     function AX(XX, RX) {
-       const {
-         vertex: CX,
-         fragment: aX
-       } = nX[XX](RX), AX = fX.d.GetShadersStore(RX);
-       AX[`${XX}VertexShader`] = CX, AX[`${XX}FragmentShader`] = aX
+       attachInput(CC) {
+         this.attachedToElement && CC.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
+           for (const DC in this.attached) this.attached[DC].attachControl(CC)
+         }
+       }
+       detachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L40` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L96) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L40)

```diff
-   38676: (XX, RX, CX) => {
+   42788: (CC, DC, lC) => {
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L42-L78` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L98) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L42-L78)

```diff
-       B: () => cX,
-       C: () => WX,
-       Cb: () => JX,
-       F: () => UX,
-       Gb: () => pX,
-       I: () => nX,
-       L: () => yX,
-       M: () => xX,
-       N: () => uX,
-       O: () => BX,
-       Q: () => MX,
-       U: () => vX,
-       V: () => aX,
-       Z: () => FX,
-       b: () => fX,
-       bb: () => qX,
- ... (21 more removed lines; see GitHub link above)
+       b: () => oC.d
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L80-L128` → after: `L100-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L100-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L100-L194) · [Before (L80-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L80-L128)

```diff
-     const fX = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function aX(XX) {
-       return XX === fX.WGSL
-     }
- 
-     function nX(XX, RX, CX) {
-       return aX(XX) ? CX : RX
-     }
-     const AX = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
- ... (33 more removed lines; see GitHub link above)
+     var oC = lC(42796);
+     (0, oC.h)()
+   },
+   42796: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => bC,
+       h: () => hC
+     });
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(39268),
+       KC = lC(42801),
+       LC = lC(42763),
+       vC = lC(39182);
+     let bC = (() => {
+ ... (79 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L130-L133` → after: `L196-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L196-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L196-L214) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L130-L133)

```diff
- 
-     function PX(XX, RX, CX, fX, nX) {
-       if (aX(XX)) {
-         return `fn ${CX}(${fX.map((RX=>`${RX.name}: ${oX(XX,RX.type)}`)).join(", ")}) -> ${oX(XX,RX)} {${nX}}`
+   },
+   39266: (CC, DC, lC) => {
+     lC.d(DC, {
+       Color3: () => oC.e,
+       e: () => oC.f
+     });
+     var oC = lC(39268);
+     (0, oC.g)()
+   },
+   39847: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39854);
+     class aC {
+       static GetPlanes(CC) {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L135-L168` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L216-L218) · [Before (L135-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L135-L168)

```diff
-       return `${RX} ${CX}(${fX.map((XX=>`${XX.type} ${XX.name}`)).join(", ")}) {${nX}}`
-     }
- 
-     function GX(XX, RX) {
-       return !RX || aX(XX) ? "" : `${RX} `
-     }
- 
-     function NX(XX, RX, CX, fX) {
-       return aX(XX) ? `attribute ${RX}: ${oX(XX,CX)};` : `attribute ${GX(XX,fX)}${CX} ${RX};`
-     }
- 
-     function eX(XX, RX, CX, fX) {
-       return aX(XX) ? `varying ${RX}: ${oX(XX,CX)};` : `varying ${GX(XX,fX)}${CX} ${RX};`
-     }
- 
-     function bX(XX, RX, CX) {
- ... (18 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L170-L179` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L220-L222) · [Before (L170-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L170-L179)

```diff
-       return `uniform highp ${"2dArray"===CX?"sampler2DArray":"sampler2D"} ${RX};`
-     }
- 
-     function SX(XX, RX, CX) {
-       return aX(XX) ? `textureSample(${RX}, ${RX}Sampler, ${CX})` : `texture2D(${RX}, ${CX})`
-     }
- 
-     function zX(XX, RX, CX, fX, nX) {
-       if (aX(XX)) {
-         return `${nX?"textureSampleLevel":"textureSample"}(${RX}, ${RX}Sampler, ${CX}, ${LX(XX,`round(${fX})`)}${nX?`, ${nX}`:""})`
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L181-L193` → after: `L224-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L224-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L224-L246) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L181-L193)

```diff
-       const AX = iX(XX, "vec3", CX, fX);
-       return nX ? `textureLod(${RX}, ${AX}, ${nX})` : `texture(${RX}, ${AX})`
-     }
- 
-     function WX(XX) {
-       return aX(XX) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
-     }
- 
-     function ZX(XX) {
-       return aX(XX) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
+       }
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
+       }
+       static GetTopPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
+       }
+       static GetBottomPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L196-L210` → after: `L249-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L249-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L249-L331) · [Before (L196-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L196-L210)

```diff
- 
-     function JX(XX, RX) {
-       return aX(XX) ? `vertexInputs.${RX}` : RX
-     }
- 
-     function pX(XX, RX) {
-       return aX(XX) ? `vertexOutputs.${RX}` : RX
-     }
- 
-     function BX(XX, RX) {
-       return aX(XX) ? `fragmentInputs.${RX}` : RX
-     }
- 
-     function VX(XX, RX) {
-       return aX(XX) ? `uniforms.${RX}` : RX
+   },
+   39854: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39144);
+     class aC {
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L212-L214` → after: `L333-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L333-L364) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L212-L214)

```diff
- 
-     function MX(XX, RX, CX) {
-       return aX(XX) ? `frame.${RX}` : CX
+     aC._TmpMatrix = oC.d.Identity()
+   },
+   39136: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       Matrix: () => oC.d,
+       Quaternion: () => oC.e,
+       RegisterMathVector: () => oC.f,
+       TmpVectors: () => oC.g,
+       Vector2: () => oC.i,
+       tQ: () => oC.k,
+       Vector4: () => oC.l
+     });
+     var oC = lC(39144);
+     (0, oC.f)()
+   },
+   40182: (CC, DC, lC) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L218` → after: `L378-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L378-L427) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L218)

```diff
-       return aX(XX) ? "scene.vEyePosition" : "vEyePosition"
+       let DC = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const lC = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         PC = [],
+         LC = CC.width || CC.size || 1,
+         vC = CC.height || CC.size || 1,
+         bC = CC.depth || CC.size || 1,
+         cC = CC.wrap || !1;
+       let hC = void 0 === CC.topBaseAt ? 1 : CC.topBaseAt,
+         kC = void 0 === CC.bottomBaseAt ? 0 : CC.bottomBaseAt;
+       hC = (hC + 4) % 4, kC = (kC + 4) % 4;
+       let QC = [2, 0, 3, 1][hC],
+         rC = [2, 0, 1, 3][kC],
+         yC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (cC) {
+         DC = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], yC = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let CC = [
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L222-L223` → after: `L431-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L431-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L431-L455) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L222-L223)

```diff
-       return aX(XX) ? "mesh.visibility" : "visibility"
-     }
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = new PC.b(CC, lC);
+       DC.sideOrientation = PC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
+       return LC(DC).applyToMesh(oC, DC.updatable), oC
+     }
+     let bC = !1;
+     bC || (bC = !0, AC.e.CreateBox = LC, PC.b.CreateBox = function(CC, DC) {
+       return vC(CC, {
+         size: DC,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+   },
+   42983: (CC, DC, lC) => {
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L226` → after: `L458-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L458-L486) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L226)

```diff
-       return aX(XX) ? "fragmentInputs.position" : "gl_FragCoord"
+       const DC = [],
+         lC = [],
+         oC = CC.lines,
+         aC = CC.colors,
+         AC = [];
+       let KC = 0;
+       for (let PC = 0; PC < oC.length; PC++) {
+         const CC = oC[PC];
+         for (let oC = 0; oC < CC.length; oC++) {
+           const {
+             x: LC,
+             y: vC,
+             z: bC
+           } = CC[oC];
+           if (lC.push(LC, vC, bC), aC) {
+             const CC = aC[PC],
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L230` → after: `L490-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L490-L507) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L230)

```diff
-       return aX(XX) ? "fragmentOutputs.color" : "gl_FragColor"
+       const DC = CC.dashSize || 3,
+         lC = CC.gapSize || 1,
+         aC = CC.dashNb || 200,
+         AC = CC.points,
+         KC = [],
+         LC = [],
+         vC = oC.k.Zero();
+       let bC, cC, hC, kC = 0,
+         QC = 0;
+       for (hC = 0; hC < AC.length - 1; hC++) AC[hC + 1].subtractToRef(AC[hC], vC), kC += vC.length();
+       const rC = kC / aC,
+         yC = DC * rC / (DC + lC);
+       for (hC = 0; hC < AC.length - 1; hC++) {
+         AC[hC + 1].subtractToRef(AC[hC], vC), bC = Math.floor(vC.length() / rC), vC.normalize();
+         for (let CC = 0; CC < bC; CC++) cC = rC * CC, KC.push(AC[hC].x + cC * vC.x, AC[hC].y + cC * vC.y, AC[hC].z + cC * vC.z), KC.push(AC[hC].x + (cC + yC) * vC.x, AC[hC].y + (cC + yC) * vC.y, AC[hC].z + (cC + yC) * vC.z), LC.push(QC, QC + 1), QC += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L234` → after: `L511-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L511-L529) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L234)

```diff
-       return aX(XX) ? `dpdx(${RX})` : `dFdx(${RX})`
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = DC.instance,
+         aC = DC.lines,
+         PC = DC.colors;
+       if (oC) {
+         const CC = oC.getVerticesData(KC.l.PositionKind);
+         let DC, lC;
+         PC && (DC = oC.getVerticesData(KC.l.ColorKind));
+         let AC = 0,
+           LC = 0;
+         for (let oC = 0; oC < aC.length; oC++) {
+           const KC = aC[oC];
+           for (let aC = 0; aC < KC.length; aC++) CC[AC] = KC[aC].x, CC[AC + 1] = KC[aC].y, CC[AC + 2] = KC[aC].z, PC && DC && (lC = PC[oC], DC[LC] = lC[aC].r, DC[LC + 1] = lC[aC].g, DC[LC + 2] = lC[aC].b, DC[LC + 3] = lC[aC].a, LC += 4), AC += 3
+         }
+         return oC.updateVerticesData(KC.l.PositionKind, CC, !1, !1), PC && DC && oC.updateVerticesData(KC.l.ColorKind, DC, !1, !1), oC.refreshBoundingInfo(), oC
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L238` → after: `L533-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L533-L542) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L238)

```diff
-       return aX(XX) ? `dpdy(${RX})` : `dFdy(${RX})`
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = DC.colors ? [DC.colors] : null;
+       return cC(CC, {
+         lines: [DC.points],
+         updatable: DC.updatable,
+         instance: DC.instance,
+         colors: oC,
+         useVertexAlpha: DC.useVertexAlpha,
+         material: DC.material
+       }, lC)
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L242-L250` → after: `L546-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L546-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L546-L691) · [Before (L242-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L242-L250)

```diff
-       return aX(XX) ? `inverseSqrt(${RX})` : `inversesqrt(${RX})`
-     }
- 
-     function KX(XX, RX, CX, fX) {
-       return aX(XX) ? `select(${fX}, ${CX}, ${RX})` : `((${RX}) ? (${CX}) : (${fX}))`
-     }
- 
-     function qX(XX, RX, CX) {
-       return aX(XX) ? `((${RX}) - (${CX}) * floor((${RX}) / (${CX})))` : `mod(${RX}, ${CX})`
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const PC = DC.points,
+         KC = DC.instance,
+         vC = DC.gapSize || 1,
+         cC = DC.dashSize || 3;
+       if (KC) {
+         const CC = CC => {
+           const DC = oC.k.Zero(),
+             lC = CC.length / 6;
+           let aC, AC, LC, vC, bC = 0,
+             cC = 0;
+           for (LC = 0; LC < PC.length - 1; LC++) PC[LC + 1].subtractToRef(PC[LC], DC), bC += DC.length();
+           const hC = bC / lC,
+             kC = KC._creationDataStorage.dashSize,
+             QC = kC * hC / (kC + KC._creationDataStorage.gapSize);
+           for (LC = 0; LC < PC.length - 1; LC++)
+ ... (130 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L252-L254` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L693-L700) · [Before (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L252-L254)

```diff
- 
-     function lX(XX, RX, CX) {
-       return aX(XX) ? `${RX} = vec4f(${CX}, ${RX}.a);` : `${RX}.rgb = ${CX};`
+     hC.ForceGLSL = !1;
+     class kC extends LC.c {
+       constructor(CC, DC) {
+         super(CC, DC), this.intersectionThreshold = DC.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L257-L258` → after: `L704-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L704-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L704-L748) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L257-L258)

```diff
-     function YX(XX, RX, CX) {
-       return aX(XX) ? `${RX} = vec4f(${RX}.rgb * (${CX}), ${RX}.a);` : `${RX}.rgb *= ${CX};`
+     function rC() {
+       QC || (QC = !0, KC.b._LinesMeshParser = (CC, DC) => hC.Parse(CC, DC))
+     }(oC = hC.prototype).enableEdgesRendering ?? (oC.enableEdgesRendering = (0, cC.i)("LinesMesh", "enableEdgesRendering")), (aC = kC.prototype).enableEdgesRendering ?? (aC.enableEdgesRendering = (0, cC.i)("InstancedLinesMesh", "enableEdgesRendering"))
+   },
+   40806: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(40814);
+     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
+       ...CC
+     } : null : CC.clone(DC) : null;
+     class PC {
+       static DeepCopy(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const KC = function(CC) {
+ ... (29 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L260-L262` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L750-L756) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L260-L262)

```diff
- 
-     function DX(XX, RX, CX) {
-       return aX(XX) ? `${RX} = vec4f(${CX}, ${RX}.w);` : `${RX}.xyz = ${CX};`
+   },
+   40003: (CC, DC, lC) => {
+     function oC() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L265` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L762) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L265)

```diff
-   41826: (XX, RX, CX) => {
+   40814: (CC, DC, lC) => {
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L267` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L764) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L267)

```diff
-       d: () => fX
+       c: () => oC
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L270-L271` → after: `L767-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L767-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L767-L782) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersRepository : fX.ShadersRepositoryWGSL
+       static _CheckLimit(CC, DC) {
+         let lC = oC._LogLimitOutputs[CC];
+         return lC ? lC.current++ : (lC = {
+           limit: DC,
+           current: 1
+         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
+       }
+       static _GenerateLimitMessage(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const lC = oC._LogLimitOutputs[CC];
+         if (!lC || !oC.MessageLimitReached) return;
+         const aC = this._Levels[DC];
+         lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
+       }
+       static _AddLogEntry(CC) {
+         oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L273-L274` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L784-L787) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersStore : fX.ShadersStoreWGSL
+       static _FormatMessage(CC) {
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
+           lC = new Date;
+         return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L276-L277` → after: `L789-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L789-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L789-L816) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.IncludesShadersStore : fX.IncludesShadersStoreWGSL
+       static _LogDisabled(CC, DC) {}
+       static _LogEnabled() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         const aC = Array.isArray(DC) ? DC[0] : DC;
+         if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
+         const PC = oC._FormatMessage(aC),
+           AC = this._Levels[CC],
+           KC = Array.isArray(DC) ? DC.slice(1) : [];
+         AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
+         oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
+       }
+       static get LogCache() {
+         return oC._LogCache
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L280` → after: `L819-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L819-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/269.js#L819-L838) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/269.js#L280)

```diff
-     fX.ShadersRepository = "src/Shaders/", fX.ShadersStore = {}, fX.IncludesShadersStore = {}, fX.ShadersRepositoryWGSL = "src/ShadersWGSL/", fX.ShadersStoreWGSL = {}, fX.IncludesShadersStoreWGSL = {}
+     oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels =  … [truncated]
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
+     }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
+   },
+   42639: (CC, DC, lC) => {
+     lC.d(DC, {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [270, 275];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   43068: (XX, RX, CX) => {
+   54712: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L6)

```diff
-       noaDevTools: () => dX
+       e: () => AC
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L8-L10) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L8-L12)

```diff
-     var fX = CX(38937),
-       aX = CX(38922),
-       nX = CX(2458),
-       AX = CX(1926),
-       oX = CX(42995);
+     var oC = lC(54648),
+       aC = lC(42521);
+     let PC = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L14-L26` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L12-L23) · [Before (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L14-L26)

```diff
-     function iX(XX) {
-       const {
-         Yd: RX
-       } = XX, CX = RX.engine, fX = {
-         width: CX.getRenderWidth(),
-         height: CX.getRenderHeight()
-       };
-       return {
-         canvas: CX.getRenderingCanvas(),
-         maxTextureSize: CX.getCaps().maxTextureSize,
-         vd: () => !XX.Dd,
-         resize: (XX, RX) => {
-           CX.setSize(XX, RX)
+     function AC() {
+       PC || (PC = !0, aC.b.prototype._sphericalPolynomialTargetSize = 0, aC.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(aC.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = oC.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = CC, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L28-L29` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L25-L26) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L28-L29)

```diff
-         restoreSize: () => {
-           CX.setSize(fX.width, fX.height), RX.resize()
+         set: function(CC) {
+           this._texture && (this._texture._sphericalPolynomial = CC)
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L31-L228` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L28-L29) · [Before (L31-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L31-L228)

```diff
-         onFrameDrawn: CX => {
-           const fX = () => {
-             RX.MJ && CX()
-           };
-           return XX.on("afterRender", fX), () => {
-             XX.off("afterRender", fX)
-           }
-         }
-       }
-     }
-     var LX = CX(35369);
- 
-     function cX(XX, RX) {
-       let {
-         width: LX,
-         height: cX,
- ... (182 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L231-L233` → after: `L32-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L32-L50) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L231-L233)

```diff
-     const dX = new class {
-       constructor() {
-         this.tools = LX.ALL_DEV_TOOLS
+   },
+   39266: (CC, DC, lC) => {
+     lC.d(DC, {
+       Color3: () => oC.e,
+       e: () => oC.f
+     });
+     var oC = lC(39268);
+     (0, oC.g)()
+   },
+   39847: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39854);
+     class aC {
+       static GetPlanes(CC) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L235-L236` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L52-L54) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L235-L236)

```diff
-       downloadScene(XX, RX) {
-         return cX(XX, RX)
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L238-L242` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L56-L70) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L238-L242)

```diff
-       async setAmbientLightIntensity(XX) {
-         const {
-           Color3: RX
-         } = await Promise.all([CX.e(265), CX.e(268)]).then((() => CX(38657)));
-         (0, nX.f)().Yd.Bx().ambientColor = RX.FromArray([XX, XX, XX])
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
+       }
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
+       }
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
+       }
+       static GetTopPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L244-L247` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L72-L74) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L244-L247)

```diff
-       capturePhoto(XX, RX, CX) {
-         return function(XX, RX, CX, fX) {
-           return (0, oX.e)(iX(XX), RX, CX, fX)
-         }((0, nX.f)(), XX, RX, CX)
+       static GetBottomPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L249-L250` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L76-L82) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, oX.k)(iX((0, nX.f)()))
+       static GetPlanesToRef(CC, DC) {
+         aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
+       }
+       static IsPointInFrustum(CC, DC) {
+         for (let lC = 0; lC < 6; lC++)
+           if (DC[lC].dotCoordinate(CC) < 0) return !1;
+         return !0
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L254` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L86) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L254)

```diff
-   42995: (XX, RX, CX) => {
+   39854: (CC, DC, lC) => {
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L256-L258` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L88) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L256-L258)

```diff
-       e: () => oX,
-       h: () => LX,
-       k: () => iX
+       c: () => aC
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L260-L326` → after: `L90-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L90-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L90-L140) · [Before (L260-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L260-L326)

```diff
-     var fX = CX(1939);
-     const aX = 33177600,
-       nX = 3e4;
-     let AX = !1;
- 
-     function oX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: oX = 1,
-         type: iX = "image/png",
-         quality: LX
-       } = fX;
-       return XX.vd() ? AX ? Promise.reject(new Error("A screenshot is already being taken")) : (AX = !0, new Promise(((fX, cX) => {
-         let dX, hX = 2,
-           PX = null;
-         const GX = () => {
- ... (51 more removed lines; see GitHub link above)
+     var oC = lC(39144);
+     class aC {
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let CC = this.normal.getHashCode();
+ ... (35 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L328-L341` → after: `L142-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L142-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L142-L166) · [Before (L328-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L328-L341)

```diff
-         const aX = XX.onFrameDrawn((() => {
-           aX(), clearTimeout(fX), createImageBitmap(XX.canvas).then(RX, CX)
-         }));
-         fX = setTimeout((() => {
-           aX(), CX(new Error("No frame was drawn to take"))
-         }), nX)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function LX(XX, RX, CX) {
-       try {
-         const aX = await oX(XX, RX, CX);
-         (0, fX.c)(aX.blob, `bloxd-screenshot-${aX.width}x${aX.height}-${Date.now()}.png`)
-       } catch (aX) {
-         console.error("Error taking screenshot:", aX)
+         return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
+       }
+       isFrontFacingTo(CC, DC) {
+         return oC.k.Dot(this.normal, CC) <= DC
+       }
+       signedDistanceTo(CC) {
+         return oC.k.Dot(CC, this.normal) + this.d
+       }
+       static FromArray(CC) {
+         return new aC(CC[0], CC[1], CC[2], CC[3])
+       }
+       static FromPoints(CC, DC, lC) {
+         const oC = new aC(0, 0, 0, 0);
+         return oC.copyFromPoints(CC, DC, lC), oC
+       }
+       static FromPositionAndNormal(CC, DC) {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L345` → after: `L171-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L171-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L171-L184) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L345)

```diff
-   38937: (XX, RX, CX) => {
+   39136: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       Matrix: () => oC.d,
+       Quaternion: () => oC.e,
+       RegisterMathVector: () => oC.f,
+       TmpVectors: () => oC.g,
+       Vector2: () => oC.i,
+       tQ: () => oC.k,
+       Vector4: () => oC.l
+     });
+     var oC = lC(39144);
+     (0, oC.f)()
+   },
+   40182: (CC, DC, lC) => {
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L347-L349` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L186) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L347-L349)

```diff
-       b: () => LX,
-       c: () => oX,
-       e: () => AX
+       d: () => oC
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L383-L384` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L189-L190) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L383-L384)

```diff
-       constructor(XX, RX) {
-         this.Ud = XX, this.engine = RX, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L386-L428` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L192-L199) · [Before (L386-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L386-L428)

```diff
-       apply(XX, RX) {
-         if (!RX) return;
-         const CX = RX.getProjectionMatrix().m,
-           AX = 0 === nX && 0 === CX[15],
-           oX = RX.globalPosition,
-           {
-             engine: LX
-           } = this,
-           cX = AX ? (0, aX.b)(CX, LX.getRenderWidth(), LX.getRenderHeight()) : 0;
-         oX.x === this.eyeX && oX.y === this.eyeY && oX.z === this.eyeZ && cX === this.focalPx && AX === this.culling || (this.epoch++, this.eyeX = oX.x, this.eyeY = oX.y, this.eyeZ = oX.z, this.focalPx = cX, this.culling = AX);
-         const {
-           epoch: dX,
-           range: hX
-         } = this, PX = this.Ud / 2, GX = PX * Math.sqrt(3), NX = XX.data, eX = XX.length;
-         let bX = 0;
-         for (let nX = 0; nX < eX; nX++) {
- ... (27 more removed lines; see GitHub link above)
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       }
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+       }
+       clone() {
+         return new oC(this.x, this.y, this.width, this.height)
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L432` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L203) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L432)

```diff
-   38922: (XX, RX, CX) => {
+   54648: (CC, DC, lC) => {
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L437-L447` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L207-L215) · [Before (L437-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L437-L447)

```diff
-     const fX = new WeakSet;
-     let aX = 0;
-     const nX = new Set;
- 
-     function AX(XX, RX) {
-       XX._data = RX
-     }
- 
-     function oX(XX) {
-       var RX, CX;
-       (null !== (RX = null === (CX = XX.getBuffer()) || void 0 === CX ? void 0 : CX.dh) && void 0 !== RX ? RX : 0) > 0 && (fX.add(XX), 0 === aX ? AX(XX, null) : nX.add(XX))
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(42517),
+       AC = lC(39147),
+       KC = lC(39268);
+     class LC {
+       constructor(CC, DC, lC, oC) {
+         this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L449-L459` → after: `L217-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L217-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L217-L282) · [Before (L449-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L449-L459)

```diff
- 
-     function iX(XX) {
-       aX++;
-       for (const CX of function(XX) {
-           const RX = new Set;
-           for (const aX of XX) {
-             const XX = aX.geometry;
-             for (const aX of Object.values(null !== (CX = null === XX || void 0 === XX ? void 0 : XX.getVertexBuffers()) && void 0 !== CX ? CX : {})) {
-               var CX;
-               const XX = aX.getWrapperBuffer();
-               fX.has(XX) && RX.add(XX)
+     class vC {
+       static _NearestPow2Floor(CC) {
+         return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(CC) {
+         if (!CC.isCube) return null;
+         CC.YV()?.eQ().flushFramebuffer();
+         const DC = CC.getSize().width,
+           lC = CC._sphericalPolynomialTargetSize,
+           oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
+           aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
+           PC = oC > 0 && oC < DC && aC,
+           AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
+           KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
+           LC = CC.readPixels(0, AC, void 0, !1),
+           vC = CC.readPixels(1, AC, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L472-L479` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L344) · [Before (L472-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L472-L479)

```diff
- 
-     function LX(XX) {
-       const RX = XX.getBuffer();
-       if (!RX || !(RX.dh > 0)) return;
-       const CX = XX._engine,
-         fX = new Uint8Array(RX.dh);
-       CX.bindArrayBuffer(RX), CX._gl.getBufferSubData(CX._gl.ARRAY_BUFFER, 0, fX), CX._resetVertexBufferBinding(), AX(XX, fX)
-     }
+     vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), ne … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L481` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L346) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L481)

```diff
-   38930: (XX, RX, CX) => {
+   54484: (CC, DC, lC) => {
```

#### 26. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L483-L489` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L348-L349) · [Before (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L483-L489)

```diff
-       d: () => AX,
-       h: () => nX,
-       i: () => iX,
-       m: () => fX,
-       q: () => oX,
-       s: () => aX,
-       v: () => LX
+       c: () => oC.i,
+       d: () => oC.n
```

#### 27. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L491-L505` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L351-L359) · [Before (L491-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L491-L505)

```diff
-     const fX = 6,
-       aX = [0, 2, 4, 1, 3, 5, 0, 2],
-       nX = 6,
-       AX = [1, 0, 3, 2, 5, 4];
-     for (let cX = nX; cX < aX.length; cX++)
-       if (aX[cX] !== aX[cX - nX]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const oX = aX.length + 1,
-       iX = (() => {
-         const XX = [];
-         for (let RX = 0; RX < nX; RX++) XX[aX[RX]] = RX;
-         return XX
-       })();
- 
-     function LX(XX) {
-       return !!XX && XX.backFaceCulling && (0 === XX.transparencyMode || 1 === XX.transparencyMode)
+     var oC = lC(42585);
+     (0, oC.q)()
+   },
+   40003: (CC, DC, lC) => {
+     function oC() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L508` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L365) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L508)

```diff
-   38941: (XX, RX, CX) => {
+   54687: (CC, DC, lC) => {
```

#### 29. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L510-L514` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L367) · [Before (L510-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L510-L514)

```diff
-       b: () => oX,
-       f: () => iX,
-       h: () => cX,
-       k: () => LX,
-       o: () => GX
+       d: () => PC
```

#### 30. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L516-L523` → after: `L369-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L369-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L369-L407) · [Before (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L516-L523)

```diff
-     var fX = CX(38930);
-     const aX = 1 / 16,
-       nX = 1 / 64,
-       AX = 2048;
-     fX.m;
- 
-     function oX(XX, RX, CX) {
-       return Math.min(Math.abs(XX[0] * RX), Math.abs(XX[5] * CX)) / 2
+     var oC = lC(54675),
+       aC = lC(54691);
+     class PC {
+       static ExpandRGBDTexture(CC) {
+         const DC = CC._texture;
+         if (!DC || !CC.isRGBD) return;
+         const aC = DC.eQ(),
+           PC = aC.getCaps(),
+           AC = DC.isReady;
+         let KC = !1;
+         PC.textureHalfFloatRender && PC.textureHalfFloatLinearFiltering ? (KC = !0, DC.type = 2) : PC.textureFloatRender && PC.textureFloatLinearFiltering && (KC = !0, DC.type = 1), KC && (DC.isReady = !1, DC._isRGBD = !1, DC.invertY = !1);
+         const LC = async () => {
+           const PC = aC.isWebGPU,
+             AC = PC ? 1 : 0;
+           DC.isReady = !1, PC ? await lC.e(666).then((() => lC(65190))) : await lC.e(648).then((() => lC(65195)));
+           const KC = new oC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aC, !1, void 0, DC.type, void 0, null, !1, void 0, AC);
+ ... (23 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L525-L527` → after: `L409-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L409-L452) · [Before (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L525-L527)

```diff
- 
-     function iX(XX, RX) {
-       return aX + nX * XX * XX / RX
+   },
+   65022: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       AsyncLoop: () => oC.d,
+       RegisterTools: () => oC.h,
+       Tools: () => oC.j,
+       className: () => oC.k
+     });
+     var oC = lC(42651);
+     (0, oC.h)()
+   },
+   54730: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC
+     });
+     class oC {
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L529-L532` → after: `L454-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L454-L480) · [Before (L529-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L529-L532)

```diff
- 
-     function LX(XX, RX, CX, aX, nX) {
-       const AX = fX.q;
-       return cX(XX[AX], XX[AX + 1], XX[AX + 2], XX[AX + 3], XX[AX + 4], XX[AX + 5], RX, CX, aX, nX)
+     class aC extends oC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.DefaultOptions;
+         super([]), this._maxWorkers = CC, this._createWorkerAsync = DC, this._options = lC
+       }
+       push(CC) {
+         if (!this._executeOnIdleWorker(CC))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const DC = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(DC), this._execute(DC, CC)
+           } else this._pendingActions.push(CC)
+       }
+       _execute(CC, DC) {
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L534-L536` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L482-L483) · [Before (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L534-L536)

```diff
- 
-     function cX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
-       return (AX <= XX - LX ? 0 : 1) | (AX >= RX + LX ? 0 : 2) | (oX <= CX - LX ? 0 : 4) | (oX >= fX + LX ? 0 : 8) | (iX <= aX - LX ? 0 : 16) | (iX >= nX + LX ? 0 : 32)
+     aC.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

#### 34. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L538` → after: `L485-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L485-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L485-L619) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L538)

```diff
-     const dX = (() => {
+   },
+   65063: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       AbstractThreeMfSerializer: () => GK,
+       BVHExporter: () => BA,
+       ContentTypeFileName: () => rK,
+       DefaultXmlSerializerFormatOptions: () => HA,
+       DefaultXmlSerializerNumberOptions: () => VA,
+       EXT_lights_area: () => Xa,
+       EXT_mesh_gpu_instancing: () => Jo,
+       EXT_texture_avif: () => AA,
+       EXT_texture_webp: () => lA,
+       GLTF2Export: () => qo,
+       GLTFData: () => vC,
+       GetXmlFieldMeta: () => qA,
+       GetXmlName: () => tA,
+ ... (119 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L540-L549` → after: `L621-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L621-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L621-L650) · [Before (L540-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L540-L549)

```diff
-         for (let RX = 0; RX < fX.s.length; RX++) {
-           let CX = 0;
-           for (let aX = RX + 1; aX <= fX.s.length; aX++) {
-             const nX = 1 << fX.s[aX - 1];
-             if (CX & nX) break;
-             CX |= nX, XX.push({
-               start: RX,
-               end: aX,
-               RX: CX
-             })
+         let LC = 1,
+           vC = 1;
+         DC && (lC || (lC = "mat"), KC.push("mtllib " + lC + ".mtl"));
+         for (let bC = 0; bC < CC.length; bC++) {
+           const lC = CC[bC],
+             cC = lC.name || `mesh${bC}}`;
+           KC.push(`o ${cC}`);
+           let hC = null;
+           if (AC) {
+             const CC = lC.computeWorldMatrix(!0);
+             hC = new oC.Matrix, CC.invertToRef(hC), lC.bakeTransformIntoVertices(CC)
+           }
+           if (DC) {
+             const CC = lC.material;
+             CC && KC.push("usemtl " + CC.id)
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L558` → after: `L671-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L671-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L671-L680) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L552-L558)

```diff
-         return XX
-       })(),
-       hX = [];
- 
-     function PX(XX, RX) {
-       const CX = fX.i[RX];
-       return XX[CX + 1] - XX[CX]
+         return KC.join("\n")
+       }
+       static MTL(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const lC = [],
+           oC = CC.material;
+         lC.push("newmtl " + DC), lC.push("  Ns " + oC.specularPower.toFixed(4)), lC.push("  Ni 1.5000"), lC.push("  d " + oC.alpha.toFixed(4)), lC.push("  Tr 0.0000"), lC.push("  Tf 1.0000 1.0000 1.0000"), lC.push("  illum 2"), lC.push("  Ka " + oC.ambientColor.r.toFixed(4) + " " … [truncated]
+         oC.ambientTexture && lC.push("  map_Ka " + oC.ambientTexture.name), oC.diffuseTexture && lC.push("  map_Kd " + oC.diffuseTexture.name), oC.specularTexture && lC.push("  map_Ks " + oC.specularTexture.name), oC.bumpTexture && lC.push("  map_bump -imfchan z " + oC.bumpTextur … [truncated]
+         return lC.join("\n")
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L560-L595` → after: `L682-L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L682-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/270.js#L682-L16192) · [Before (L560-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/270.js#L560-L595)

```diff
- 
-     function GX(XX, RX, CX) {
-       let aX = 0;
-       for (let AX = 0; AX < fX.m; AX++) PX(XX, AX) > 0 && (aX |= 1 << AX);
-       if (0 === (RX &= aX)) return 0;
-       if (RX === aX) return CX[0] = 0, CX[1] = XX[fX.h], 1;
-       let nX = null,
-         oX = 1 / 0;
-       for (const LX of function(XX) {
-           let RX = hX[XX];
-           if (RX) return RX;
-           const CX = new Map,
-             fX = (XX, RX) => {
-               const fX = 4 * XX + RX.length / 2;
-               CX.has(fX) || CX.set(fX, {
-                 RX: XX,
- ... (20 more removed lines; see GitHub link above)
+     var KC = 0,
+       LC = lC(54484);
+     class vC {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const CC in this.files) {
+           const DC = this.files[CC],
+             lC = new Blob([DC], {
+               type: (0, LC.c)(CC)
+             });
+           aC.Tools.Download(lC, CC)
+ ... (15495 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L5` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L4-L46) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L4-L5)

```diff
-   39226: (XX, RX, CX) => {
-     var fX = CX(39234);
+   39165: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC
+     });
+     var oC = lC(39174);
+     class aC {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
+   },
+   39157: (CC, DC, lC) => {
+ ... (27 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L10` → after: `L49-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L49-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L49-L1710) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L8-L10)

```diff
-       for (var RX, CX, aX = 0, nX = XX.length, AX = 0; AX < XX.length;) {
-         for (RX = XX[AX], CX = 0; AX < nX && XX[AX] === RX;) ++AX, ++CX;
-         aX += fX.log2(CX) / 7 | 0, aX += fX.log2(RX >>> 0) / 7 | 0, aX += 2
+       CC.updateFlag = oC._UpdateFlagSeed++
+     }
+ 
+     function PC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const aC = CC.OaC(),
+         PC = DC.OaC(),
+         AC = aC[0],
+         KC = aC[1],
+         LC = aC[2],
+         vC = aC[3],
+         bC = aC[4],
+         cC = aC[5],
+         hC = aC[6],
+         kC = aC[7],
+         QC = aC[8],
+ ... (1646 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L12-L121` → after: `L1712-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1712-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L1712-L1836) · [Before (L12-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L12-L121)

```diff
-       return aX
-     }
-     RX.size = aX, RX.encode = function(XX, RX) {
-       RX || (RX = new Uint8Array(aX(XX)));
-       for (var CX, fX, nX = 0, AX = RX.length, oX = 0; oX < XX.length;) {
-         for (CX = XX[oX], fX = 0; oX < XX.length && XX[oX] === CX;) ++oX, ++fX;
-         for (; nX < AX && fX >= 128;) RX[nX++] = 128 + (127 & fX), fX >>>= 7;
-         if (nX >= AX) throw new Error("RLE buffer overflow");
-         for (RX[nX++] = fX, CX >>>= 0; nX < AX && CX >= 128;) RX[nX++] = 128 + (127 & CX), CX >>>= 7;
-         if (nX >= AX) throw new Error("RLE buffer overflow");
-         RX[nX++] = CX
-       }
-       return RX
-     }, RX.decode = function(XX, RX) {
-       for (var CX, fX, aX, nX, AX = RX.length, oX = XX.length, iX = 0, LX = 0; LX < oX;) {
-         for (CX = 0, fX = 0; LX < oX && XX[LX] >= 128;) CX += (127 & XX[LX++]) << fX, fX += 7;
- ... (94 more removed lines; see GitHub link above)
+       static Dot(CC, DC) {
+         return CC._x * DC._x + CC._y * DC._y + CC._z * DC._z + CC._w * DC._w
+       }
+       static AreClose(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
+         const oC = QC.Dot(CC, DC);
+         return 1 - oC * oC <= lC
+       }
+       static SmoothToRef(CC, DC, lC, oC, aC) {
+         let PC = 0 === oC ? 1 : lC / oC;
+         return PC = (0, KC.Clamp)(PC, 0, 1), QC.SlerpToRef(CC, DC, PC, aC), aC
+       }
+       static Zero() {
+         return new QC(0, 0, 0, 0)
+       }
+       static Inverse(CC) {
+ ... (109 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L123-L127` → after: `L1838-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1838-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L1838-L1932) · [Before (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L123-L127)

```diff
-       }, {
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: cX
+         return oC._x = PC * CC._x + aC * DC._x, oC._y = PC * CC._y + aC * DC._y, oC._z = PC * CC._z + aC * DC._z, oC._w = PC * CC._w + aC * DC._w, oC._isDirty = !0, oC
+       }
+       static Hermite(CC, DC, lC, oC, aC) {
+         const PC = aC * aC,
+           AC = aC * PC,
+           KC = 2 * AC - 3 * PC + 1,
+           LC = -2 * AC + 3 * PC,
+           vC = AC - 2 * PC + aC,
+           bC = AC - PC,
+           cC = CC._x * KC + lC._x * LC + DC._x * vC + oC._x * bC,
+           hC = CC._y * KC + lC._y * LC + DC._y * vC + oC._y * bC,
+           kC = CC._z * KC + lC._z * LC + DC._z * vC + oC._z * bC,
+           rC = CC._w * KC + lC._w * LC + DC._w * vC + oC._w * bC;
+         return new QC(cC, hC, kC, rC)
+       }
+       static Hermite1stDerivative(CC, DC, lC, oC, aC) {
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L129-L139` → after: `L1934-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1934-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L1934-L2252) · [Before (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L129-L139)

```diff
-       }, {
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...cX, {
-               name: "rle",
-               type: "bytes"
-             }]
-           }
+         return this._isIdentity
+       }
+       isIdentityAs3x2() {
+         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
+       }
+       determinant() {
+         if (!0 === this._isIdentity) return 1;
+         const CC = this._m,
+           DC = CC[0],
+           lC = CC[1],
+           oC = CC[2],
+           aC = CC[3],
+           PC = CC[4],
+           AC = CC[5],
+           KC = CC[6],
+           LC = CC[7],
+ ... (303 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L141-L179` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2254) · [Before (L141-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L141-L179)

```diff
-       }],
-       hX = aX().Type.forSchema({
-         type: "record",
-         fields: dX
-       }),
-       PX = aX().Type.forSchema({
-         type: "record",
-         fields: [...dX, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...cX, {
-                 name: "data",
-                 type: "bytes"
- ... (23 more removed lines; see GitHub link above)
+         return !0
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L181-L254` → after: `L2256-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2256-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2256-L2259) · [Before (L181-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L181-L254)

```diff
-     }
-     async function jX(XX, RX) {
-       var CX;
-       if (XX.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const fX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength).getUint32(0, !0);
-       if (fX > NX) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const aX = (fX >= GX ? PX : hX).decode(nX.bd.from(XX.subarray(4)), 0).value;
-       if (!aX) throw new Error("The file isn't a schematic.");
-       if (0 === aX.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const oX = null !== (CX = aX.pasteOffset) && void 0 !== CX ? CX : {
-           x: 0,
-           y: 0,
-           z: 0
-         },
-         iX = [oX.x, oX.y, oX.z].map((XX => Math.floor(XX / QX))),
-         LX = aX.chunkData.map((XX => ({
- ... (58 more removed lines; see GitHub link above)
+       getRow(CC) {
+         if (CC < 0 || CC > 3) return null;
+         const DC = 4 * CC;
+         return new kC(this._m[DC + 0], this._m[DC + 1], this._m[DC + 2], this._m[DC + 3])
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L256-L272` → after: `L2261-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2261-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2261-L2264) · [Before (L256-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L256-L272)

```diff
-     }
- 
-     function SX(XX) {
-       if (0 === XX) return !0;
-       const RX = iX.k[XX];
-       return void 0 === RX || RX.DP || RX.transTex || !1 === RX.solid
-     }
- 
-     function zX(XX) {
-       let RX = 1 / 0,
-         CX = -1 / 0,
-         fX = 1 / 0,
-         aX = -1 / 0;
-       for (const {
-           chunkX: GX,
-           chunkZ: NX,
- ... (1 more removed lines; see GitHub link above)
+       getRowToRef(CC, DC) {
+         if (CC >= 0 && CC <= 3) {
+           const lC = 4 * CC;
+           DC.x = this._m[lC + 0], DC.y = this._m[lC + 1], DC.z = this._m[lC + 2], DC.w = this._m[lC + 3]
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L274-L295` → after: `L2266-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2266-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2266-L2443) · [Before (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L274-L295)

```diff
-         of XX) eX.forEach(((XX, nX) => {
-         if (XX === TX) return;
-         const AX = GX * QX + nX % QX,
-           oX = NX * QX + Math.floor(nX / QX);
-         RX = Math.min(RX, AX), CX = Math.max(CX, AX), fX = Math.min(fX, oX), aX = Math.max(aX, oX)
-       }));
-       const nX = CX - RX + 1,
-         AX = aX - fX + 1,
-         oX = Math.max(1, Math.ceil(nX / bX), Math.ceil(AX / bX)),
-         iX = Math.ceil(nX / oX),
-         LX = Math.ceil(AX / oX),
-         cX = document.createElement("canvas");
-       cX.width = iX, cX.height = LX;
-       const dX = cX.getContext("2d");
-       if (!dX) throw new Error("Couldn't draw the schematic from above.");
-       const hX = dX.createImageData(iX, LX),
- ... (6 more removed lines; see GitHub link above)
+         return DC
+       }
+       setRow(CC, DC) {
+         return this.setRowFromFloats(CC, DC.x, DC.y, DC.z, DC.w)
+       }
+       transpose() {
+         const CC = new rC;
+         return rC.TransposeToRef(this, CC), CC
+       }
+       transposeToRef(CC) {
+         return rC.TransposeToRef(this, CC), CC
+       }
+       setRowFromFloats(CC, DC, lC, oC, aC) {
+         if (CC < 0 || CC > 3) return this;
+         const PC = 4 * CC;
+         return this._m[PC + 0] = DC, this._m[PC + 1] = lC, this._m[PC + 2] = oC, this._m[PC + 3] = aC, this.markAsUpdated(), this
+ ... (162 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L297-L308` → after: `L2445-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2445-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2445-L2733) · [Before (L297-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L297-L308)

```diff
-         of XX) eX.forEach(((XX, RX) => {
-         const aX = GX * QX + RX % QX,
-           nX = NX * QX + Math.floor(RX / QX),
-           AX = Math.floor((nX - fX) / oX) * iX + Math.floor((CX - aX) / oX);
-         XX === TX || XX <= PX[AX] || (PX[AX] = XX, hX.data.set(bX.subarray(3 * RX, 3 * RX + 3), 4 * AX), hX.data[4 * AX + 3] = 255)
-       }));
-       return dX.putImageData(hX, 0, 0), {
-         maxX: CX,
-         minZ: fX,
-         width: iX * oX,
-         depth: LX * oX,
-         canvas: cX
+         return AC[12] = 0, AC[13] = 0, AC[14] = 0, AC[15] = 1, lC.markAsUpdated(), lC
+       }
+       static RotationYawPitchRoll(CC, DC, lC) {
+         const oC = new rC;
+         return rC.RotationYawPitchRollToRef(CC, DC, lC, oC), oC
+       }
+       static RotationYawPitchRollToRef(CC, DC, lC, oC) {
+         return QC.RotationYawPitchRollToRef(CC, DC, lC, yC.Quaternion[0]), yC.Quaternion[0].toRotationMatrix(oC), oC
+       }
+       static Scaling(CC, DC, lC) {
+         const oC = new rC;
+         return rC.ScalingToRef(CC, DC, lC, oC), oC
+       }
+       static ScalingToRef(CC, DC, lC, oC) {
+         return rC.FromValuesToRef(CC, 0, 0, 0, 0, DC, 0, 0, 0, 0, lC, 0, 0, 0, 0, 1, oC), oC._updateIdentityStatus(1 === CC && 1 === DC && 1 === lC), oC
+       }
+ ... (273 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L313-L315` → after: `L2745-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2745-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2745-L2780) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L313-L315)

```diff
-       return new Promise((XX => {
-         setTimeout(XX, 0)
-       }))
+       RC || (RC = !0, Object.defineProperties(cC.prototype, {
+         dimension: {
+           value: [2]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(hC.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(kC.prototype, {
+         dimension: {
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L318` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2783) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L318)

```diff
-   41152: (XX, RX, CX) => {
+   39174: (CC, DC, lC) => {
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L322-L327` → after: `L2787-L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2787-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2787-L2810) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L322-L327)

```diff
-     var fX = CX(41156);
-     async function aX() {
-       const {
-         averageColors: XX
-       } = await CX.e(235).then((() => CX(35613)));
-       return new fX.c(XX)
+     const oC = "undefined" !== typeof WeakRef;
+     class aC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(CC, DC, lC, oC)
+       }
+       initialize(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = CC, this.skipNextObservers = DC, this.target = lC, this.currentTarget = oC, this
+       }
+     }
+     class PC {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L344-L359` → after: `L2826-L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2826-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2826-L2909) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L344-L359)

```diff
-         this.averages = XX, this.byId = new Map
-       }
-       get(XX) {
-         var RX, CX, AX, oX, iX;
-         const LX = this.byId.get(XX);
-         if (void 0 !== LX) return LX;
-         const cX = null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : "",
-           dX = cX.split("|")[0],
-           hX = null !== (AX = this.averages[cX]) && void 0 !== AX ? AX : this.averages[dX],
-           PX = null !== (oX = null !== (iX = null === hX || void 0 === hX ? void 0 : hX[0]) && void 0 !== iX ? iX : aX[dX]) && void 0 !== oX ? oX : 0 === (null === hX || void 0 === hX ? void 0 : hX.length) ? null : nX;
-         return this.byId.set(XX, PX), PX
-       }
-       getDrawnIds() {
-         const XX = new Uint8Array(65536);
-         for (let RX = 1; RX < 65536; RX++) void 0 !== fX.k[RX] && null !== this.get(RX) && (XX[RX] = 1);
-         return XX
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = DC, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aC(0), CC && (this._onObserverAdded = CC)
+       }
+       add(CC) {
+         let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           lC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!CC) return null;
+         const aC = new PC(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         aC.unregisterOnNextCall = lC, DC ? this._observers.unshift(aC) : this._observers.push(aC), this._onObserverAdded && this._onObserverAdded(aC), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aC, this._lastNotifiedValue);
+         const AC = oC ? new WeakRef(this) : {
+           deref: () => this
+         };
+         return aC._remove = function() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const DC = AC.deref();
+           DC && (CC ? DC.remove(aC) : DC._remove(aC))
+ ... (68 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L361-L367` → after: `L2911-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR2911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L2911-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/271.js#L2911-L2915) · [Before (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/271.js#L361-L367)

```diff
-       drawPixel(XX, RX, CX, fX, aX, nX) {
-         const oX = function(XX, RX, CX) {
-             const fX = XX - RX + (XX - CX);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * fX))
-           }(fX, aX === AX ? fX : aX, nX === AX ? fX : nX),
-           iX = this.get(CX);
-         XX[RX] = iX[0] * oX, XX[RX + 1] = iX[1] * oX, XX[RX + 2] = iX[2] * oX, XX[RX + 3] = 255
+       hasSpecificMask() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const DC of this._observers)
+           if (DC.mask & CC || DC.mask === CC) return !0;
+         return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L2)

```diff
- export const ids = [272, 273];
+ export const ids = [272];
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   42217: (XX, RX, CX) => {
+   39268: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L6-L7)

```diff
-       c: () => cX,
-       d: () => hX
+       e: () => cC,
+       f: () => hC,
+       g: () => rC,
+       j: () => kC
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L9-L92` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L11-L14) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L9-L92)

```diff
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(38547),
-       AX = CX(38664),
-       oX = CX(42222),
-       iX = CX(42184),
-       LX = CX(38593);
-     let cX = (() => {
-         var XX;
-         let RX, CX, iX = oX.b,
-           LX = [],
-           cX = [],
-           dX = [],
-           hX = [];
-         return XX = class extends iX {
-           constructor(XX, RX, CX, aX) {
- ... (68 more removed lines; see GitHub link above)
+     var oC = lC(39150),
+       aC = lC(39147),
+       PC = lC(39177),
+       AC = lC(39182);
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L94-L95` → after: `L16-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L16-L29) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L94-L95)

```diff
-     function hX() {
-       dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_3", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.HemisphericLight", cX))
+     function KC(CC) {
+       return Math.pow(CC, aC.i)
+     }
+ 
+     function LC(CC) {
+       return CC <= .04045 ? .0773993808 * CC : Math.pow(.947867299 * (CC + .055), 2.4)
+     }
+ 
+     function vC(CC) {
+       return Math.pow(CC, aC.e)
+     }
+ 
+     function bC(CC) {
+       return CC <= .0031308 ? 12.92 * CC : 1.055 * Math.pow(CC, .41666) - .055
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L104-L107` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L32-L36) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L104-L107)

```diff
-       static GetPlanes(XX) {
-         const RX = [];
-         for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
-         return aX.GetPlanesToRef(XX, RX), RX
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = CC, this.g = DC, this.b = lC
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L109-L111` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L38-L39) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L109-L111)

```diff
-       static GetNearPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L113-L115` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L41-L42) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L113-L115)

```diff
-       static GetFarPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
+       getClassName() {
+         return "Color3"
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L117-L119` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L44-L46) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
+       getHashCode() {
+         let CC = 255 * this.r | 0;
+         return CC = 397 * CC ^ 255 * this.g, CC = 397 * CC ^ 255 * this.b, CC
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L121-L123` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L48-L50) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L121-L123)

```diff
-       static GetRightPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] - CX[0], RX.normal.y = CX[7] - CX[4], RX.normal.z = CX[11] - CX[8], RX.d = CX[15] - CX[12], RX.normalize()
+       toArray(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return CC[DC] = this.r, CC[DC + 1] = this.g, CC[DC + 2] = this.b, this
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L125-L127` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L52-L54) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L125-L127)

```diff
-       static GetTopPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] - CX[1], RX.normal.y = CX[7] - CX[5], RX.normal.z = CX[11] - CX[9], RX.d = CX[15] - CX[13], RX.normalize()
+       Nb(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return cC.FromArrayToRef(CC, DC, this), this
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L129-L131` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L56-L58) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] + CX[1], RX.normal.y = CX[7] + CX[5], RX.normal.z = CX[11] + CX[9], RX.d = CX[15] + CX[13], RX.normalize()
+       toColor4() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new hC(this.r, this.g, this.b, CC)
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L133-L134` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L60-L61) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L133-L134)

```diff
-       static GetPlanesToRef(XX, RX) {
-         aX.GetNearPlaneToRef(XX, RX[0]), aX.GetFarPlaneToRef(XX, RX[1]), aX.GetLeftPlaneToRef(XX, RX[2]), aX.GetRightPlaneToRef(XX, RX[3]), aX.GetTopPlaneToRef(XX, RX[4]), aX.GetBottomPlaneToRef(XX, RX[5])
+       OaC() {
+         return [this.r, this.g, this.b]
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L136-L139` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L63-L64) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L136-L139)

```diff
-       static IsPointInFrustum(XX, RX) {
-         for (let CX = 0; CX < 6; CX++)
-           if (RX[CX].dotCoordinate(XX) < 0) return !1;
-         return !0
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L141-L150` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L66-L67) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L141-L150)

```diff
-     }
-   },
-   39263: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => aX
-     });
-     var fX = CX(38547);
-     class aX {
-       constructor(XX, RX, CX, aX) {
-         this.normal = new fX.r(XX, RX, CX), this.d = aX
+       multiply(CC) {
+         return new cC(this.r * CC.r, this.g * CC.g, this.b * CC.b)
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L152-L153` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L69-L70) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L152-L153)

```diff
-       CaX() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       multiplyToRef(CC, DC) {
+         return DC.r = this.r * CC.r, DC.g = this.g * CC.g, DC.b = this.b * CC.b, DC
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L155-L156` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L72-L73) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L155-L156)

```diff
-       clone() {
-         return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
+       multiplyInPlace(CC) {
+         return this.r *= CC.r, this.g *= CC.g, this.b *= CC.b, this
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L158-L159` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L75-L76) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L158-L159)

```diff
-       getClassName() {
-         return "Plane"
+       multiplyByFloats(CC, DC, lC) {
+         return new cC(this.r * CC, this.g * DC, this.b * lC)
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L161-L182` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L78-L79) · [Before (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L161-L182)

```diff
-       getHashCode() {
-         let XX = this.normal.getHashCode();
-         return XX = 397 * XX ^ this.d, XX
-       }
-       normalize() {
-         const XX = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let RX = 0;
-         return 0 !== XX && (RX = 1 / XX), this.normal.x *= RX, this.normal.y *= RX, this.normal.z *= RX, this.d *= RX, this
-       }
-       transform(XX) {
-         const RX = aX._TmpMatrix;
-         XX.invertToRef(RX);
-         const CX = RX.m,
-           fX = this.normal.x,
-           nX = this.normal.y,
-           AX = this.normal.z,
- ... (6 more removed lines; see GitHub link above)
+       divide(CC) {
+         throw new ReferenceError("Can not divide a color")
```

#### 20. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L184-L205` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L81-L82) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L184-L205)

```diff
-       dotCoordinate(XX) {
-         return this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z + this.d
-       }
-       copyFromPoints(XX, RX, CX) {
-         const fX = RX.x - XX.x,
-           aX = RX.y - XX.y,
-           nX = RX.z - XX.z,
-           AX = CX.x - XX.x,
-           oX = CX.y - XX.y,
-           iX = CX.z - XX.z,
-           LX = aX * iX - nX * oX,
-           cX = nX * AX - fX * iX,
-           dX = fX * oX - aX * AX,
-           hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
-         let PX;
-         return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
- ... (6 more removed lines; see GitHub link above)
+       divideToRef(CC, DC) {
+         throw new ReferenceError("Can not divide a color")
```

#### 21. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L207-L208` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L84-L85) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L207-L208)

```diff
-       static FromArray(XX) {
-         return new aX(XX[0], XX[1], XX[2], XX[3])
+       divideInPlace(CC) {
+         throw new ReferenceError("Can not divide a color")
```

#### 22. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L210-L212` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L87-L88) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L210-L212)

```diff
-       static FromPoints(XX, RX, CX) {
-         const fX = new aX(0, 0, 0, 0);
-         return fX.copyFromPoints(XX, RX, CX), fX
+       minimizeInPlace(CC) {
+         return this.minimizeInPlaceFromFloats(CC.r, CC.g, CC.b)
```

#### 23. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L214-L216` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L90-L91) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L214-L216)

```diff
-       static FromPositionAndNormal(XX, RX) {
-         const CX = new aX(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(XX, RX, CX)
+       maximizeInPlace(CC) {
+         return this.maximizeInPlaceFromFloats(CC.r, CC.g, CC.b)
```

#### 24. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L218-L219` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L93-L94) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(XX, RX, CX) {
-         return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
+       minimizeInPlaceFromFloats(CC, DC, lC) {
+         return this.r = Math.min(CC, this.r), this.g = Math.min(DC, this.g), this.b = Math.min(lC, this.b), this
```

#### 25. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L221-L223` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L96-L97) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(XX, RX, CX) {
-         const aX = -(RX.x * XX.x + RX.y * XX.y + RX.z * XX.z);
-         return fX.r.Dot(CX, RX) + aX
+       maximizeInPlaceFromFloats(CC, DC, lC) {
+         return this.r = Math.max(CC, this.r), this.g = Math.max(DC, this.g), this.b = Math.max(lC, this.b), this
```

#### 26. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L225-L234` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L99-L100) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L225-L234)

```diff
-     }
-     aX._TmpMatrix = fX.b.Identity()
-   },
-   39618: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => fX
-     });
-     class fX {
-       constructor(XX, RX, CX, fX) {
-         this.x = XX, this.y = RX, this.width = CX, this.height = fX
+       floorToRef(CC) {
+         throw new ReferenceError("Can not floor a color")
```

#### 27. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L236-L237` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L102-L103) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L236-L237)

```diff
-       toGlobal(XX, RX) {
-         return new fX(this.x * XX, this.y * RX, this.width * XX, this.height * RX)
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 28. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L239-L240` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L105-L106) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L239-L240)

```diff
-       toGlobalToRef(XX, RX, CX) {
-         return CX.x = this.x * XX, CX.y = this.y * RX, CX.width = this.width * XX, CX.height = this.height * RX, this
+       fractToRef(CC) {
+         throw new ReferenceError("Can not fract a color")
```

#### 29. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L242-L243` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L108-L109) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L242-L243)

```diff
-       clone() {
-         return new fX(this.x, this.y, this.width, this.height)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 30. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L245-L286` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L111-L112) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L245-L286)

```diff
-     }
-   },
-   40274: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX
-     });
-     var fX = CX(40278);
-     const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
-       ...XX
-     } : null : XX.clone(RX) : null;
-     class nX {
-       static DeepCopy(XX, RX, CX, nX) {
-         let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const oX = function(XX) {
-           const RX = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       equals(CC) {
+         return CC && this.r === CC.r && this.g === CC.g && this.b === CC.b
```

#### 31. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L288-L331` → after: `L114-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L114-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L114-L147) · [Before (L288-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L288-L331)

```diff
-     }
-   },
-   39424: (XX, RX, CX) => {
-     function fX() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
-         const RX = 16 * Math.random() | 0;
-         return ("x" === XX ? RX : 3 & RX | 8).toString(16)
-       }))
-     }
-     CX.d(RX, {
-       e: () => fX
-     })
-   },
-   40278: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX
- ... (28 more removed lines; see GitHub link above)
+       equalsFloats(CC, DC, lC) {
+         return this.ILC(CC, DC, lC)
+       }
+       ILC(CC, DC, lC) {
+         return this.r === CC && this.g === DC && this.b === lC
+       }
+       equalsWithEpsilon(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC.c;
+         return (0, PC.WithinEpsilon)(this.r, CC.r, DC) && (0, PC.WithinEpsilon)(this.g, CC.g, DC) && (0, PC.WithinEpsilon)(this.b, CC.b, DC)
+       }
+       gr() {
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L333-L355` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L149) · [Before (L333-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L333-L355)

```diff
-         const aX = Array.isArray(RX) ? RX[0] : RX;
-         if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
-         const nX = fX._FormatMessage(aX),
-           AX = this._Levels[XX],
-           oX = Array.isArray(RX) ? RX.slice(1) : [];
-         AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
-         const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
-         fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
-       }
-       static get LogCache() {
-         return fX._LogCache
-       }
-       static ClearLogCache() {
-         fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
-       }
-       static set LogLevels(XX) {
- ... (7 more removed lines; see GitHub link above)
+         return lC.r = (0, PC.Clamp)(this.r, CC, DC), lC.g = (0, PC.Clamp)(this.g, CC, DC), lC.b = (0, PC.Clamp)(this.b, CC, DC), lC
```

#### 33. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L357-L412` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L151-L152) · [Before (L357-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L357-L412)

```diff
-     }
-     fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
-   },
-   64774: (XX, RX, CX) => {
- ... (40 more removed lines; see GitHub link above)
+       add(CC) {
+         return new cC(this.r + CC.r, this.g + CC.g, this.b + CC.b)
```

#### 34. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L414-L416` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L154-L155) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L414-L416)

```diff
-       bind() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(XX), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       addInPlace(CC) {
+         return this.r += CC.r, this.g += CC.g, this.b += CC.b, this
```

#### 35. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L418-L445` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L157-L158) · [Before (L418-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L418-L445)

```diff
-     }
-     cX.VertexUrl = "fxaa", cX.FragmentUrl = "fxaa", cX.Uniforms = ["texelSize"];
-     class dX extends nX.b {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           aX = arguments.length > 3 ? arguments[3] : void 0,
-           nX = arguments.length > 4 ? arguments[4] : void 0,
-           AX = arguments.length > 5 ? arguments[5] : void 0,
-           oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const iX = {
-           uniforms: cX.Uniforms,
-           size: "number" === typeof RX ? RX : void 0,
-           camera: CX,
- ... (12 more removed lines; see GitHub link above)
+       addInPlaceFromFloats(CC, DC, lC) {
+         return this.r += CC, this.g += DC, this.b += lC, this
```

#### 36. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L447-L448` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L160-L161) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L447-L448)

```diff
-       static _Parse(XX, RX, CX, fX) {
-         return AX.d.Parse((() => new dX(XX.name, XX.options, RX, XX.renderTargetSamplingMode, CX.gG(), XX.reusable)), XX, CX, fX)
+       addToRef(CC, DC) {
+         return DC.r = this.r + CC.r, DC.g = this.g + CC.g, DC.b = this.b + CC.b, DC
```

#### 37. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L450-L459` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L163-L164) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L450-L459)

```diff
-     }
-     var hX = CX(40278),
-       PX = CX(42064),
-       GX = CX(54226),
-       NX = CX(54209),
-       eX = CX(41873);
-     const bX = 0;
-     class QX {
-       constructor(XX, RX, CX) {
-         this.name = XX, this._parentTask = RX, this._context = CX, this.disabled = !1
+       subtract(CC) {
+         return new cC(this.r - CC.r, this.g - CC.g, this.b - CC.b)
```

#### 38. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L461-L462` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L166-L167) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L461-L462)

```diff
-       setInitializeFunc(XX) {
-         this._initFunc = XX
+       subtractToRef(CC, DC) {
+         return DC.r = this.r - CC.r, DC.g = this.g - CC.g, DC.b = this.b - CC.b, DC
```

#### 39. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L464-L465` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L169-L170) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L464-L465)

```diff
-       setExecuteFunc(XX) {
-         this._executeFunc = XX
+       fKC(CC) {
+         return this.r -= CC.r, this.g -= CC.g, this.b -= CC.b, this
```

#### 40. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L467-L468` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L172-L173) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       subtractFromFloats(CC, DC, lC) {
+         return new cC(this.r - CC, this.g - DC, this.b - lC)
```

#### 41. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L470-L471` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L175-L176) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       subtractFromFloatsToRef(CC, DC, lC, oC) {
+         return oC.r = this.r - CC, oC.g = this.g - DC, oC.b = this.b - lC, oC
```

#### 42. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L473-L474` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L178-L179) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       clone() {
+         return new cC(this.r, this.g, this.b)
```

#### 43. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L476-L480` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L181-L182) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class TX extends QX {
-       static IsObjectListPass(XX) {
-         return void 0 !== XX.setObjectList
+       mF(CC) {
+         return this.r = CC.r, this.g = CC.g, this.b = CC.b, this
```

#### 44. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L482-L483` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L184-L185) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       ZDC(CC, DC, lC) {
+         return this.r = CC, this.g = DC, this.b = lC, this
```

#### 45. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L485-L486` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L187-L188) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L485-L486)

```diff
-       setObjectList(XX) {
-         this._objectList = XX
+       set(CC, DC, lC) {
+         return this.ZDC(CC, DC, lC)
```

#### 46. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L488-L489` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L190-L191) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L488-L489)

```diff
-       constructor(XX, RX, CX, fX) {
-         super(XX, RX, CX), this._engine = fX
+       pCC(CC) {
+         return this.r = this.g = this.b = CC, this
```

#### 47. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L491-L493` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L193-L197) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L491-L493)

```diff
-       _isValid() {
-         const XX = super._isValid();
-         return XX || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       toHexString() {
+         const CC = Math.round(255 * this.r),
+           DC = Math.round(255 * this.g),
+           lC = Math.round(255 * this.b);
+         return "#" + (0, PC.ToHex)(CC) + (0, PC.ToHex)(DC) + (0, PC.ToHex)(lC)
```

#### 48. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L495-L498` → after: `L199-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L199-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L199-L249) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L495-L498)

```diff
-     }
-     class uX extends QX {
-       static IsRenderPass(XX) {
-         return void 0 !== XX.setRenderTarget
+       fromHexString(CC) {
+         return "#" !== CC.substring(0, 1) || 7 !== CC.length || (this.r = parseInt(CC.substring(1, 3), 16) / 255, this.g = parseInt(CC.substring(3, 5), 16) / 255, this.b = parseInt(CC.substring(5, 7), 16) / 255), this
+       }
+       toHSV() {
+         return this.toHSVToRef(new cC)
+       }
+       toHSVToRef(CC) {
+         const DC = this.r,
+           lC = this.g,
+           oC = this.b,
+           aC = Math.max(DC, lC, oC),
+           PC = Math.min(DC, lC, oC);
+         let AC = 0,
+           KC = 0;
+         const LC = aC,
+           vC = aC - PC;
+ ... (35 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L500-L501` → after: `L251-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L251-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L251-L280) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       static FromArray(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new cC(CC[DC], CC[DC + 1], CC[DC + 2])
+       }
+       static FromArrayToRef(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         lC.r = CC[DC], lC.g = CC[DC + 1], lC.b = CC[DC + 2]
+       }
+       static FromInts(CC, DC, lC) {
+         return new cC(CC / 255, DC / 255, lC / 255)
+       }
+       static Lerp(CC, DC, lC) {
+         const oC = new cC(0, 0, 0);
+         return cC.LerpToRef(CC, DC, lC, oC), oC
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L503-L504` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L282-L284) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       static Hermite1stDerivative(CC, DC, lC, oC, aC) {
+         const PC = cC.Black();
+         return this.Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC), PC
```

#### 51. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L506-L507` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L286-L288) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       static Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC) {
+         const AC = aC * aC;
+         PC.r = 6 * (AC - aC) * CC.r + (3 * AC - 4 * aC + 1) * DC.r + 6 * (-AC + aC) * lC.r + (3 * AC - 2 * aC) * oC.r, PC.g = 6 * (AC - aC) * CC.g + (3 * AC - 4 * aC + 1) * DC.g + 6 * (-AC + aC) * lC.g + (3 * AC - 2 * aC) * oC.g, PC.b = 6 * (AC - aC) * CC.b + (3 * AC - 4 * aC + 1 … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L509-L510` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L290-L291) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L509-L510)

```diff
-       constructor(XX, RX, CX, fX) {
-         super(XX, RX, CX), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = fX
+       static Red() {
+         return new cC(1, 0, 0)
```

#### 53. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L512-L513` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L293-L294) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L512-L513)

```diff
-       setRenderTarget(XX) {
-         this._renderTarget = XX
+       static Green() {
+         return new cC(0, 1, 0)
```

#### 54. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L515-L516` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L296-L297) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L515-L516)

```diff
-       setRenderTargetDepth(XX) {
-         this._renderTargetDepth = XX
+       static Blue() {
+         return new cC(0, 0, 1)
```

#### 55. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L518-L522` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L299-L300) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L518-L522)

```diff
-       addDependencies(XX) {
-         if (void 0 !== XX)
-           if (Array.isArray(XX))
-             for (const RX of XX) this._dependencies.add(RX);
-           else this._dependencies.add(XX)
+       static Black() {
+         return new cC(0, 0, 0)
```

#### 56. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L524-L531` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L302-L303) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L524-L531)

```diff
-       collectDependencies(XX) {
-         const RX = this._dependencies.keys();
-         for (let CX = RX.next(); !0 !== CX.done; CX = RX.next()) XX.add(CX.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const CX of this._renderTarget) void 0 !== CX && XX.add(CX);
-           else XX.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && XX.add(this._renderTargetDepth)
+       static get BlackReadOnly() {
+         return cC._BlackReadOnly
```

#### 57. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L533-L536` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L305-L306) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(XX) {
-         const RX = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (RX)
-           for (const CX of XX) RX.setLayerAndFaceIndex(CX.targetIndex, CX.layerIndex, CX.faceIndex)
+       static White() {
+         return new cC(1, 1, 1)
```

#### 58. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L538-L539` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L308-L309) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       static Purple() {
+         return new cC(.5, 0, .5)
```

#### 59. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L541-L542` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L311-L312) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       static Magenta() {
+         return new cC(1, 0, 1)
```

#### 60. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L544-L546` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L314-L315) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L544-L546)

```diff
-       _isValid() {
-         const XX = super._isValid();
-         return XX || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       static Yellow() {
+         return new cC(1, 1, 0)
```

#### 61. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L548-L549` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L317-L324) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       static Gray() {
+         return new cC(.5, .5, .5)
+       }
+       static Teal() {
+         return new cC(0, 1, 1)
+       }
+       static Random() {
+         return new cC(Math.random(), Math.random(), Math.random())
```

#### 62. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L552` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L327) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L552)

```diff
-     var jX = CX(38580);
+     cC._V8PerformanceHack = new cC(.5, .5, .5), cC._BlackReadOnly = cC.Black();
```

#### 63. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L554-L555` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L329-L334) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L554-L555)

```diff
-       get name() {
-         return this._name
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = CC, this.g = DC, this.b = lC, this.a = oC
```

#### 64. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L557-L558` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L336-L337) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L557-L558)

```diff
-       set name(XX) {
-         this._name = XX
+       OaC() {
+         return [this.r, this.g, this.b, this.a]
```

#### 65. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L560-L561` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L339-L341) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       toArray(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return CC[DC] = this.r, CC[DC + 1] = this.g, CC[DC + 2] = this.b, CC[DC + 3] = this.a, this
```

#### 66. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L563-L564` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L343-L345) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L563-L564)

```diff
-       set disabled(XX) {
-         this._disabled = XX
+       Nb(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = CC[DC], this.g = CC[DC + 1], this.b = CC[DC + 2], this.a = CC[DC + 3], this
```

#### 67. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L566-L567` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L347-L348) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       equals(CC) {
+         return CC && this.r === CC.r && this.g === CC.g && this.b === CC.b && this.a === CC.a
```

#### 68. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L569-L570` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L350-L351) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       add(CC) {
+         return new hC(this.r + CC.r, this.g + CC.g, this.b + CC.b, this.a + CC.a)
```

#### 69. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L572-L632` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L353-L354) · [Before (L572-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L572-L632)

```diff
-       getClassName() {
-         return "FrameGraphTask"
-       }
-       initAsync() {
-         return Promise.resolve()
-       }
-       isReady() {
-         return !0
-       }
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
-       }
-       constructor(XX, RX) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new jX.d, this.onBeforeTaskExecute = new jX.d, this.onAfterTaskExecute = new jX.d, this.name = XX, this._frameGraph = RX, this._reset()
-       }
-       _reset() {
- ... (45 more removed lines; see GitHub link above)
+       addToRef(CC, DC) {
+         return DC.r = this.r + CC.r, DC.g = this.g + CC.g, DC.b = this.b + CC.b, DC.a = this.a + CC.a, DC
```

#### 70. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L634-L651` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L356-L357) · [Before (L634-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L634-L651)

```diff
-       _execute() {
-         const XX = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const RX of XX) RX._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const XX of this._passes) XX._initialize();
-           for (const XX of this._passesDisabled) XX._initialize()
-         } finally {
- ... (2 more removed lines; see GitHub link above)
+       addInPlace(CC) {
+         return this.r += CC.r, this.g += CC.g, this.b += CC.b, this.a += CC.a, this
```

#### 71. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L653-L658` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L359-L360) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L653-L658)

```diff
-       _checkSameRenderTarget(XX, RX) {
-         if (null === XX || null === RX) return XX === RX;
-         if (XX.length !== RX.length) return !1;
-         for (let CX = 0; CX < XX.length; CX++)
-           if (XX[CX] !== RX[CX]) return !1;
-         return !0
+       addInPlaceFromFloats(CC, DC, lC, oC) {
+         return this.r += CC, this.g += DC, this.b += lC, this.a += oC, this
```

#### 72. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L660-L663` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L362-L363) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L660-L663)

```diff
-     }
-     class zX extends SX {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       subtract(CC) {
+         return new hC(this.r - CC.r, this.g - CC.g, this.b - CC.b, this.a - CC.a)
```

#### 73. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L665-L666` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L365-L366) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L665-L666)

```diff
-       set alphaMode(XX) {
-         this.postProcess.alphaMode = XX
+       subtractToRef(CC, DC) {
+         return DC.r = this.r - CC.r, DC.g = this.g - CC.g, DC.b = this.b - CC.b, DC.a = this.a - CC.a, DC
```

#### 74. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L668-L669` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L368-L369) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       fKC(CC) {
+         return this.r -= CC.r, this.g -= CC.g, this.b -= CC.b, this.a -= CC.a, this
```

#### 75. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L671-L672` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L371-L372) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L671-L672)

```diff
-       constructor(XX, RX, CX) {
-         super(XX, RX), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = CX, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       subtractFromFloats(CC, DC, lC, oC) {
+         return new hC(this.r - CC, this.g - DC, this.b - lC, this.a - oC)
```

#### 76. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L674-L675` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L374-L375) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       subtractFromFloatsToRef(CC, DC, lC, oC, aC) {
+         return aC.r = this.r - CC, aC.g = this.g - DC, aC.b = this.b - lC, aC.a = this.a - oC, aC
```

#### 77. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L677-L678` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L377-L381) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L677-L678)

```diff
-       getClassName() {
-         return "FrameGraphPostProcessTask"
+       scale(CC) {
+         return new hC(this.r * CC, this.g * CC, this.b * CC, this.a * CC)
+       }
+       scaleInPlace(CC) {
+         return this.r *= CC, this.g *= CC, this.b *= CC, this.a *= CC, this
```

#### 78. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L680-L682` → after: `L383-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L383-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L383-L391) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L680-L682)

```diff
-       record() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           RX = arguments.length > 1 ? arguments[1] : void 0,
+       scaleToRef(CC, DC) {
+         return DC.r = this.r * CC, DC.g = this.g * CC, DC.b = this.b * CC, DC.a = this.a * CC, DC
+       }
+       scaleAndAddToRef(CC, DC) {
+         return DC.r += this.r * CC, DC.g += this.g * CC, DC.b += this.b * CC, DC.a += this.a * CC, DC
+       }
+       clampToRef() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
```

#### 79. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L684-L703` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L393) · [Before (L684-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L684-L703)

```diff
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const fX = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (fX && (fX.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, fX), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const XX = this._frameGraph.textureManager.getTextureAbsoluteDimensions(fX);
-           this._sourceWidth = XX.width, this._sourceHeight = XX.height
-         }
-         const aX = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = aX.size.width, this._outputHeight = aX.size.height;
-         const nX = this._frameGraph.addRenderPass(this.name);
-         if (nX.depthReadOnly = this.depthReadOnly, nX.stencilReadOnly = this.stencilReadOnly, nX.addDependencies(this.sourceTexture), nX.setRenderTarget(this.outputTexture), nX.setRenderTargetDepth(this.depthAttachmentTexture), nX.setExecuteFunc((XX => {
-             XX.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && XX.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), RX?.(XX), this.viewport && XX.setViewport(this.viewport), XX.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && XX.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), CX?.(XX), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), XX.restoreDefaultFramebuffer(), XX.popDebugGroup()
-           })), !XX) {
-           const XX = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           XX.depthReadOnly = this.depthReadOnly, XX.stencilReadOnly = this.stencilReadOnly, XX.addDependencies(this.sourceTexture), XX.setRenderTarget(this.outputTexture), XX.setRenderTargetDepth(this.depthAttachmentTexture), XX.setExecuteFunc((XX => {
- ... (4 more removed lines; see GitHub link above)
+         return lC.r = (0, PC.Clamp)(this.r, CC, DC), lC.g = (0, PC.Clamp)(this.g, CC, DC), lC.b = (0, PC.Clamp)(this.b, CC, DC), lC.a = (0, PC.Clamp)(this.a, CC, DC), lC
```

#### 80. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L705-L706` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L395-L396) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       multiply(CC) {
+         return new hC(this.r * CC.r, this.g * CC.g, this.b * CC.b, this.a * CC.a)
```

#### 81. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L708-L711` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L398-L399) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L708-L711)

```diff
-     }
-     class WX extends zX {
-       constructor(XX, RX, CX) {
-         super(XX, RX, CX || new cX(XX, RX.engine))
+       multiplyToRef(CC, DC) {
+         return DC.r = this.r * CC.r, DC.g = this.g * CC.g, DC.b = this.b * CC.b, DC.a = this.a * CC.a, DC
```

#### 82. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L713-L714` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L401-L402) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       multiplyInPlace(CC) {
+         return this.r *= CC.r, this.g *= CC.g, this.b *= CC.b, this.a *= CC.a, this
```

#### 83. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L716-L721` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L404-L405) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L716-L721)

```diff
-       record() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           RX = arguments.length > 1 ? arguments[1] : void 0,
-           CX = arguments.length > 2 ? arguments[2] : void 0;
-         const fX = super.record(XX, RX, CX);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, fX
+       multiplyByFloats(CC, DC, lC, oC) {
+         return new hC(this.r * CC, this.g * DC, this.b * lC, this.a * oC)
```

#### 84. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L723-L727` → after: `L407-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L407-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L407-L457) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L723-L727)

```diff
-     }
-     var ZX = CX(54223);
-     class JX extends zX {
-       constructor(XX, RX, CX) {
-         super(XX, RX, CX || new ZX.i(XX, RX.engine))
+       divide(CC) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideToRef(CC, DC) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideInPlace(CC) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       minimizeInPlace(CC) {
+         return this.r = Math.min(this.r, CC.r), this.g = Math.min(this.g, CC.g), this.b = Math.min(this.b, CC.b), this.a = Math.min(this.a, CC.a), this
+       }
+       maximizeInPlace(CC) {
+         return this.r = Math.max(this.r, CC.r), this.g = Math.max(this.g, CC.g), this.b = Math.max(this.b, CC.b), this.a = Math.max(this.a, CC.a), this
+       }
+       minimizeInPlaceFromFloats(CC, DC, lC, oC) {
+ ... (35 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L730` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L460) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L730)

```diff
-         return "FrameGraphPassTask"
+         return "Color4"
```

#### 86. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L732-L744` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L462-L464) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L732-L744)

```diff
-     }
-     var pX = CX(42062),
-       BX = CX(42147),
-       VX = CX(42108),
-       MX = CX(42217),
-       UX = CX(38664);
-     class FX {
-       getRenderCamera(XX) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let RX;
-           return RX = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, XX && RX && RX.isRigCamera ? RX.rigParent : RX
-         }
+       getHashCode() {
+         let CC = 255 * this.r | 0;
+         return CC = 397 * CC ^ 255 * this.g, CC = 397 * CC ^ 255 * this.b, CC = 397 * CC ^ 255 * this.a, CC
```

#### 87. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L746-L813` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L466-L470) · [Before (L746-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L746-L813)

```diff
-       setRenderCamera(XX) {
-         this._renderCamera = XX
-       }
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new MX.c("shared gizmo light", new LX.r(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = UX.b.Gray()), this._sharedGizmoLight
-       }
-       static get DefaultUtilityLayer() {
-         return null == FX._DefaultUtilityLayer ? FX._CreateDefaultUtilityLayerFromScene(iX.b.LastCreatedScene) : FX._DefaultUtilityLayer
-       }
-       static _CreateDefaultUtilityLayerFromScene(XX) {
-         return FX._DefaultUtilityLayer = new FX(XX), FX._DefaultUtilityLayer.originalScene.vx.addOnce((() => {
-           FX._DefaultUtilityLayer = null
-         })), FX._DefaultUtilityLayer
-       }
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == FX._DefaultKeepDepthUtilityLayer ? FX._CreateDefaultKeepUtilityLayerFromScene(iX.b.LastCreatedScene) : FX._DefaultKeepDepthUtilityLayer
- ... (52 more removed lines; see GitHub link above)
+       clone() {
+         return (new hC).mF(this)
+       }
+       mF(CC) {
+         return this.r = CC.r, this.g = CC.g, this.b = CC.b, this.a = CC.a, this
```

#### 88. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L815-L816` → after: `L472-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L472-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L472-L488) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.vx.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       ZDC(CC, DC, lC, oC) {
+         return this.r = CC, this.g = DC, this.b = lC, this.a = oC, this
+       }
+       set(CC, DC, lC, oC) {
+         return this.ZDC(CC, DC, lC, oC)
+       }
+       pCC(CC) {
+         return this.r = this.g = this.b = this.a = CC, this
+       }
+       toHexString() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DC = Math.round(255 * this.r),
+           lC = Math.round(255 * this.g),
+           oC = Math.round(255 * this.b);
+         if (CC) return "#" + (0, PC.ToHex)(DC) + (0, PC.ToHex)(lC) + (0, PC.ToHex)(oC);
+         const aC = Math.round(255 * this.a);
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L818-L819` → after: `L490-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L490-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L490-L564) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       fromHexString(CC) {
+         return "#" !== CC.substring(0, 1) || 9 !== CC.length && 7 !== CC.length || (this.r = parseInt(CC.substring(1, 3), 16) / 255, this.g = parseInt(CC.substring(3, 5), 16) / 255, this.b = parseInt(CC.substring(5, 7), 16) / 255, 9 === CC.length && (this.a = parseInt(CC.substrin … [truncated]
+       }
+       toLinearSpace() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DC = new hC;
+         return this.toLinearSpaceToRef(DC, CC), DC
+       }
+       toLinearSpaceToRef(CC) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (CC.r = LC(this.r), CC.g = LC(this.g), CC.b = LC(this.b)) : (CC.r = KC(this.r), CC.g = KC(this.g), CC.b = KC(this.b)), CC.a = this.a, this
+       }
+       toGammaSpace() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DC = new hC;
+         return this.toGammaSpaceToRef(DC, CC), DC
+       }
+ ... (59 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L822-L845` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L567-L570) · [Before (L822-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L822-L845)

```diff
-     FX._DefaultUtilityLayer = null, FX._DefaultKeepDepthUtilityLayer = null;
-     const xX = {
-       FindMainCamera: function(XX) {
-         return XX.findMainCamera()
-       },
-       FindMainObjectRenderer: function(XX) {
-         return XX.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(XX) {
-         let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const CX = XX.fe,
-           fX = new FX(CX, RX, !0);
-         fX.utilityLayerScene.activeCamera = CX.activeCamera;
-         let aX = xX.FindMainCamera(CX.frameGraph);
-         !aX && CX.cameras.length > 0 && (aX = CX.cameras[0]), aX && (fX.setRenderCamera(aX), fX.utilityLayerScene.activeCamera = aX);
-         const nX = CX.onAfterRenderObservable.add((() => {
- ... (8 more removed lines; see GitHub link above)
+     hC._V8PerformanceHack = new hC(.5, .5, .5, .5);
+     class kC {}
+     kC.Color3 = (0, oC.d)(3, cC.Black), kC.Color4 = (0, oC.d)(3, (() => new hC(0, 0, 0, 0)));
+     let QC = !1;
```

#### 91. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L847-L886` → after: `L572-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L572-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L572-L587) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L847-L886)

```diff
-     function kX(XX, RX, CX, fX) {
-       let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AX = arguments.length > 6 ? arguments[6] : void 0,
-         oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: LX,
-         width: cX
-       } = YX(XX, RX, CX);
-       if (!LX || !cX) return void hX.e.Error("Invalid 'size' parameter !");
-       const dX = RX.Bx();
-       let GX = dX.activeCamera !== RX;
-       if (dX.frameGraph) {
-         const XX = xX.FindMainObjectRenderer(dX.frameGraph);
-         XX && (GX = XX.camera !== RX)
- ... (24 more removed lines; see GitHub link above)
+     function rC() {
+       QC || (QC = !0, Object.defineProperties(cC.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(hC.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), (0, AC.f)("BABYLON.Color3", cC), (0, AC.f)("BABYLON.Color4", hC))
```

#### 92. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L888-L898` → after: `L589-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L589-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L589-L603) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L888-L898)

```diff
-     async function mX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         aX = arguments.length > 4 ? arguments[4] : void 0,
-         nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((iX, LX) => {
-         kX(XX, RX, CX, (XX => {
-           "undefined" !== typeof XX ? iX(XX) : LX(new Error("Data is undefined"))
-         }), fX, oX, aX, nX, AX)
-       }))
+   },
+   39147: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       e: () => oC,
+       i: () => aC
+     });
+     const oC = 1 / 2.2,
+       aC = 2.2;
+     Math.sqrt(5);
+     let PC = .001
+   },
+   39177: (CC, DC, lC) => {
+     function oC(CC) {
+       return parseInt(CC.toString().replace(/\W/g, ""))
```

#### 93. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L900-L911` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L605-L608) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L900-L911)

```diff
-     async function vX(XX, RX, CX, fX) {
-       let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         nX = arguments.length > 5 ? arguments[5] : void 0,
-         AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((oX => {
-         kX(XX, RX, {
-           width: CX,
-           height: fX
-         }, (() => {
-           oX()
-         }), aX, !0, nX, AX)
-       }))
+ 
+     function aC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(CC - DC) <= lC
```

#### 94. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L914-L986` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L611-L613) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L914-L986)

```diff
-     function KX(XX, RX, nX, AX) {
-       let oX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         iX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         LX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         cX = arguments.length > 7 ? arguments[7] : void 0,
-         PX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         bX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         QX = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         TX = arguments.length > 11 ? arguments[11] : void 0,
-         uX = arguments.length > 12 ? arguments[12] : void 0,
-         jX = arguments.length > 13 ? arguments[13] : void 0,
-         SX = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         zX = arguments.length > 15 ? arguments[15] : void 0;
-       const WX = RX.Bx();
-       if (WX.frameGraph) return void lX(WX.frameGraph, RX, nX, oX, iX, LX, cX, TX, jX, !AX).then((XX => {
-         AX && AX(XX)
- ... (57 more removed lines; see GitHub link above)
+     function PC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return CC < DC - oC || CC > lC + oC
```

#### 95. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L988-L1003` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L615-L617) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L988-L1003)

```diff
-     async function qX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AX = arguments.length > 6 ? arguments[6] : void 0,
-         oX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         LX = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         cX = arguments.length > 10 ? arguments[10] : void 0,
-         dX = arguments.length > 11 ? arguments[11] : void 0,
-         hX = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((PX, GX) => {
-         KX(XX, RX, CX, (XX => {
-           "undefined" !== typeof XX ? PX(XX) : GX(new Error("Data is undefined"))
-         }), fX, aX, nX, AX, oX, iX, LX, cX, dX, hX)
-       }))
+ 
+     function AC(CC, DC) {
+       return CC === DC ? CC : Math.random() * (DC - CC) + CC
```

#### 96. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1005-L1092` → after: `L619-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L619-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L619-L626) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L1005-L1092)

```diff
-     async function lX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AX = arguments.length > 6 ? arguments[6] : void 0,
-         oX = arguments.length > 7 ? arguments[7] : void 0,
-         iX = arguments.length > 8 ? arguments[8] : void 0,
-         LX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         cX = arguments.length > 10 ? arguments[10] : void 0;
-       const dX = XX.engine,
-         hX = XX.textureManager,
-         {
-           height: PX,
-           width: NX,
-           finalWidth: eX,
-           finalHeight: QX
- ... (72 more removed lines; see GitHub link above)
+ 
+     function KC(CC, DC, lC) {
+       return CC + (DC - CC) * lC
+     }
+ 
+     function LC(CC, DC, lC) {
+       let oC = yC(DC - CC, 360);
+       return oC > 180 && (oC -= 360), CC + oC * hC(lC)
```

#### 97. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1096-L1108` → after: `L630-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L630-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L630-L784) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L1096-L1108)

```diff
-       let fX = 0,
-         aX = 0,
-         nX = 0,
-         AX = 0;
-       if ("object" === typeof CX) {
-         const oX = CX.precision ? Math.abs(CX.precision) : 1;
-         CX.width && CX.height ? (fX = CX.height * oX, aX = CX.width * oX) : CX.width && !CX.height ? (aX = CX.width * oX, fX = Math.round(aX / XX.getAspectRatio(RX))) : CX.height && !CX.width ? (fX = CX.height * oX, aX = Math.round(fX * XX.getAspectRatio(RX))) : (aX = Math.round( … [truncated]
-       } else isNaN(CX) || (fX = CX, aX = CX, nX = CX, AX = CX);
-       return aX && (aX = Math.floor(aX)), fX && (fX = Math.floor(fX)), nX && (nX = Math.floor(nX)), AX && (AX = Math.floor(AX)), {
-         height: 0 | fX,
-         width: 0 | aX,
-         finalWidth: 0 | nX,
-         finalHeight: 0 | AX
+       let oC;
+       return oC = CC != DC ? hC((lC - CC) / (DC - CC)) : 0, oC
+     }
+ 
+     function bC(CC, DC, lC, oC, aC) {
+       const PC = aC * aC,
+         AC = aC * PC;
+       return CC * (2 * AC - 3 * PC + 1) + lC * (-2 * AC + 3 * PC) + DC * (AC - 2 * PC + aC) + oC * (AC - PC)
+     }
+ 
+     function cC(CC, DC, lC, oC, aC) {
+       const PC = aC * aC;
+       return 6 * (PC - aC) * CC + (3 * PC - 4 * aC + 1) * DC + 6 * (-PC + aC) * lC + (3 * PC - 2 * aC) * oC
+     }
+ 
+     function hC(CC) {
+ ... (139 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1111-L1119` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L787-L793) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L1111-L1119)

```diff
-     const DX = {
-       CreateScreenshot: kX,
-       CreateScreenshotAsync: mX,
-       CreateScreenshotWithResizeAsync: vX,
-       CreateScreenshotUsingRenderTarget: KX,
-       CreateScreenshotUsingRenderTargetAsync: qX,
-       CreateScreenshotForFrameGraphAsync: lX
-     };
-     let IX = !1;
+   },
+   39182: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC,
+       f: () => aC
+     });
+     const oC = {};
```

#### 99. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1121-L1124` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/272.js#L795-L800) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/272.js#L1121-L1124)

```diff
-     function wX() {
-       if (IX) return;
-       IX = !0;
-       PX.h.CreateScreenshot = kX, PX.h.CreateScreenshotAsync = mX, PX.h.CreateScreenshotUsingRenderTarget = KX, PX.h.CreateScreenshotUsingRenderTargetAsync = qX
+     function aC(CC, DC) {
+       oC[CC] = DC
+     }
+ 
+     function PC(CC) {
+       return oC[CC]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   39261: (XX, RX, CX) => {
+   39165: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC
+     });
+     var oC = lC(39174);
+     class aC {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
+   },
+   40806: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L138` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L23) · [Before (L8-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L8-L138)

```diff
-     var fX = CX(39263);
-     class aX {
-       static GetPlanes(XX) {
-         const RX = [];
-         for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
-         return aX.GetPlanesToRef(XX, RX), RX
-       }
-       static GetNearPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
-       }
-       static GetFarPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
-       }
-       static GetLeftPlaneToRef(XX, RX) {
- ... (115 more removed lines; see GitHub link above)
+     var oC = lC(40814);
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L171` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L56) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L171)

```diff
-             fX.e.Warn(iX.message)
+             oC.c.Warn(LC.message)
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L177` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L62) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L177)

```diff
-   39424: (XX, RX, CX) => {
+   40003: (CC, DC, lC) => {
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L181` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L66) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L181)

```diff
-         return ("x" === XX ? RX : 3 & RX | 8).toString(16)
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L188-L190` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L73-L75) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L188-L190)

```diff
-   40278: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX
+   40814: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L211` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L96) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L211)

```diff
-         const RX = XX => XX < 10 ? "0" + XX : "" + XX,
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L226` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/273.js#L111) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/273.js#L226)

```diff
-         const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [273, 274];
+ export const ids = [274];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L11` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L4-L8) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L4-L11)

```diff
-   64780: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       RegisterShaderMaterial: () => fX.e,
-       ShaderMaterial: () => fX.r,
-       ShaderMaterialCreateFromSnippetAsync: () => fX.f,
-       ShaderMaterialParse: () => fX.o,
-       ShaderMaterialParseFromFileAsync: () => fX.g,
-       ShaderMaterialParseFromSnippetAsync: () => fX.k
+   39213: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       g: () => AC,
+       k: () => aC
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L13-L14` → after: `L10-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L10-L70) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L13-L14)

```diff
-     var fX = CX(42445);
-     (0, fX.e)()
+     const oC = 1024,
+       aC = 16,
+       PC = 36e4;
+     class AC {
+       constructor(CC) {
+         this.boneCount = CC, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Array(3 * CC), this.scale = new Float64Array(3 * CC).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let CC = 0; CC < this.boneCount; CC++)
+           if (0 !== this.touched[CC])
+             for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) {
+               const CC = this.rotation[DC],
+                 lC = this.position[DC],
+                 AC = this.scale[DC];
+               CC >= -36e4 && CC <= PC || (this.rotation[DC] = LC(CC, PC)), lC >= -1024 && lC <= oC || (this.position[DC] = LC(lC, oC)), AC >= -aC && AC <= aC || (this.scale[DC] = LC(AC, aC, 1))
+             }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L16` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L72) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L16)

```diff
-   39261: (XX, RX, CX) => {
+   39204: (CC, DC, lC) => {
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L18` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L74-L75) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L18)

```diff
-       c: () => aX
+       d: () => LC,
+       g: () => KC
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L20` → after: `L77-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L77-L90) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L20)

```diff
-     var fX = CX(39263);
+     var oC = lC(39194),
+       aC = lC(382),
+       PC = lC(2178),
+       AC = lC(39213);
+ 
+     function KC(CC) {
+       if ("RP" in CC) return jC.createAnimationScript(CC);
+       return new bC(CC).createAnimationScript()
+     }
+ 
+     function LC(CC, DC, lC, aC) {
+       const PC = CC.RP <= 0 ? 1 : DC + lC * Math.max(0, aC) / CC.RP;
+       return CC.EP === oC.h.LoopOnLastFrame ? PC % 1 : CC.EP === oC.h.NoLoop && PC >= 1 ? null : Math.min(1, PC)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L22` → after: `L92-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L92-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L92-L135) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L22)

```diff
-       static GetPlanes(XX) {
+       createAnimationScript(CC) {
+         const {
+           RP: DC,
+           loop: lC,
+           xP: oC
+         } = CC;
+         return {
+           RP: Math.round(DC),
+           EP: this.createLoopMode(null !== lC && void 0 !== lC && lC),
+           xP: this.createNodeSkeletonAnimationScript(null !== oC && void 0 !== oC ? oC : null)
+         }
+       }
+       createLoopMode(CC) {
+         switch (CC) {
+           case !1:
+             return oC.h.NoLoop;
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L24-L59` → after: `L137-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L137-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L137-L370) · [Before (L24-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L24-L59)

```diff
-         for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
-         return aX.GetPlanesToRef(XX, RX), RX
-       }
-       static GetNearPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
-       }
-       static GetFarPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
-       }
-       static GetLeftPlaneToRef(XX, RX) {
-         const CX = XX.m;
-         RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
-       }
-       static GetRightPlaneToRef(XX, RX) {
- ... (20 more removed lines; see GitHub link above)
+         for (const vC of CC) {
+           const CC = vC[DC];
+           if (CC) {
+             const DC = this.createAnimationFrameWithoutPrecomputes(vC.timeFraction, CC, oC);
+             cC(DC) && aC.push(DC)
+           }
+         }
+         const PC = [];
+         for (let vC = 0; vC < aC.length; vC++) {
+           var AC, KC, LC;
+           const CC = aC[vC],
+             DC = null !== (AC = aC[vC - 1]) && void 0 !== AC ? AC : CC,
+             oC = null !== (KC = aC[vC + 1]) && void 0 !== KC ? KC : CC,
+             bC = null !== (LC = aC[vC + 2]) && void 0 !== LC ? LC : oC;
+           PC.push({
+             ...CC,
+ ... (218 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L61` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L372) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L61)

```diff
-   39263: (XX, RX, CX) => {
+   39194: (CC, DC, lC) => {
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L63` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L374-L377) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L63)

```diff
-       b: () => aX
+       c: () => AC,
+       d: () => PC,
+       f: () => oC,
+       h: () => aC
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L65-L269` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/274.js#L379-L390) · [Before (L65-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/274.js#L65-L269)

```diff
-     var fX = CX(38547);
-     class aX {
-       constructor(XX, RX, CX, aX) {
-         this.normal = new fX.r(XX, RX, CX), this.d = aX
-       }
-       CaX() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let XX = this.normal.getHashCode();
- ... (189 more removed lines; see GitHub link above)
+     let oC = function(CC) {
+         return CC[CC.Linear = 0] = "Linear", CC[CC.CatmullRomSpline = 1] = "CatmullRomSpline", CC
+       }({}),
+       aC = function(CC) {
+         return CC[CC.NoLoop = 0] = "NoLoop", CC[CC.LoopOnLastFrame = 1] = "LoopOnLastFrame", CC[CC.HoldOnLastFrame = 2] = "HoldOnLastFrame", CC
+       }({}),
+       PC = function(CC) {
+         return CC[CC.Movement = 0] = "Movement", CC[CC.Action = 1] = "Action", CC[CC.Emote = 2] = "Emote", CC[CC.Custom = 3] = "Custom", CC
+       }({}),
+       AC = function(CC) {
+         return CC[CC.Start = 0] = "Start", CC[CC.Stop = 1] = "Stop", CC
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/275.js#L4)

```diff
-   40032: (XX, RX, CX) => {
+   39266: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/275.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/275.js#L6)

```diff
-       e: () => AX
+       Color3: () => oC.e,
+       e: () => oC.f
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L17838` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/275.js#L9-L10) · [Before (L8-L17838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/275.js#L8-L17838)

```diff
-     var fX = CX(40039);
-     const aX = [0, 0, 0];
-     class nX {
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX;
-         this.pool = XX, this.origin = RX, this.count = 0, this.free = []
-       }
-       take() {
-         var XX;
-         const RX = null !== (XX = this.free.pop()) && void 0 !== XX ? XX : this.count++;
-         return RX >= this.pool.dh && this.pool.grow(Math.max(2 * this.pool.dh, RX + 1)), this.hide(RX), RX
-       }
-       release(XX) {
-         this.hide(XX), this.free.push(XX)
-       }
-       write(XX, RX, CX, aX) {
- ... (17815 more removed lines; see GitHub link above)
+     var oC = lC(39268);
+     (0, oC.g)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   53706: (XX, RX, CX) => {
+   65058: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       PostMatchPodium: () => QX
+       DEVTOOLS_SHADERS: () => PC,
+       registerDevtoolsShader: () => AC
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L72` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L9-L32) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L8-L72)

```diff
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX),
-       AX = CX(35535),
-       oX = CX(53709),
-       iX = CX(53711),
-       LX = CX(2188),
-       cX = CX(2113),
-       dX = CX(1275),
-       hX = CX(38130),
-       PX = CX(1373);
-     const GX = [1, 0, 2],
-       NX = [.26, .17, .1],
-       eX = [.78, .7, .7];
- 
-     function bX(XX) {
- ... (49 more removed lines; see GitHub link above)
+     var oC = lC(42376),
+       aC = lC(39279);
+     const PC = {
+       devtoolsNormal: function(CC) {
+         return {
+           vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.h)(CC,"normal","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\t\t\t${(0,aC.zb)(CC,"world","mat4")}\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t\n\t\t\t\t${(0,aC.C)(CC,"vec3","normalColor",`abs(${(0,aC.T)(CC,"vNormal")})`)}\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(CC) {
+         return {
+           vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${(0,aC.m)(CC)} = ${(0,aC.Bb)(CC,"worldViewProjection")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsDepth: function(CC) {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L74-L104` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L34-L37) · [Before (L74-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L74-L104)

```diff
-         t: AX
-       } = (0, dX.E)(), oX = (0, hX.h)(CX, fX);
-       return (0, PX.jsx)("div", {
-         className: nX()("PostMatchPodiumStep", `Place-${aX+1}`, {
-           IsLocal: fX.isLocal
-         }),
-         style: {
-           "--stepHeight": .151 + NX[aX],
-           "--teamColour": null !== (RX = fX.colour) && void 0 !== RX ? RX : void 0
-         },
-         children: (0, PX.jsxs)("div", {
-           className: "PostMatchPodiumBlock",
-           children: [(0, PX.jsx)("span", {
-             className: "PostMatchPodiumPlace FullyFancyText",
-             children: aX + 1
-           }), (0, PX.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+         vertex: lC,
+         fragment: aC
+       } = PC[CC](DC), AC = oC.d.GetShadersStore(DC);
+       AC[`${CC}VertexShader`] = lC, AC[`${CC}FragmentShader`] = aC
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L107` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L40) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L107)

```diff
-   53711: (XX, RX, CX) => {
+   39279: (CC, DC, lC) => {
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L109` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L42-L78) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L109)

```diff
-       e: () => nX
+       A: () => kC,
+       B: () => cC,
+       Bb: () => ZC,
+       C: () => bC,
+       D: () => uC,
+       Eb: () => yC,
+       F: () => TC,
+       Ib: () => RC,
+       J: () => PC,
+       Kb: () => SC,
+       M: () => IC,
+       O: () => MC,
+       Ob: () => BC,
+       R: () => EC,
+       T: () => sC,
+       X: () => UC,
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L111-L129` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L80-L262) · [Before (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L111-L129)

```diff
-     var fX = CX(58),
-       aX = CX(3886);
- 
-     function nX(XX, RX, CX) {
-       const nX = (0, fX.useRef)(null),
-         {
-           width: AX,
-           height: oX
-         } = (0, aX.c)(XX);
-       (0, fX.useEffect)((() => {
-         const CX = RX(XX.current);
-         return nX.current = CX, () => {
-           CX.close(), nX.current = null
-         }
-       }), [XX, RX]), (0, fX.useEffect)((() => {
-         AX <= 0 || oX <= 0 || nX.current.resize(AX, oX)
- ... (3 more removed lines; see GitHub link above)
+     const oC = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function aC(CC) {
+       return CC === oC.WGSL
+     }
+ 
+     function PC(CC, DC, lC) {
+       return aC(CC) ? lC : DC
+     }
+     const AC = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (167 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L132` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L265) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L132)

```diff
-   53709: (XX, RX, CX) => {
+   42376: (CC, DC, lC) => {
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L134-L136` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L267) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L134-L136)

```diff
-       e: () => hX,
-       g: () => dX,
-       h: () => iX
+       d: () => oC
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L138-L205` → after: `L269-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/276.js#L269-L280) · [Before (L138-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/276.js#L138-L205)

```diff
-     var fX = CX(38622),
-       aX = CX(40226);
- 
-     function nX(XX, RX) {
-       let [CX, fX, aX] = XX;
-       return [0, .5, 1].map((XX => ({
-         timeFraction: XX,
-         rotation: {
-           zC: "catmull-rom-spline",
-           point: [CX, fX, aX + (.5 === XX ? RX : 0)]
-         }
-       })))
-     }
- 
-     function AX(XX, RX, CX) {
-       return {
- ... (52 more removed lines; see GitHub link above)
+     class oC {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
+       }
+     }
+     oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L73` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L4-L73)

```diff
-   41338: (XX, RX, CX) => {
-     XX.exports = aX;
-     var fX = CX(408);
- 
-     function aX(XX, RX) {
-       if (!(this instanceof aX)) return new aX(XX, RX);
-       var CX = fX.create();
-       fX.add(CX, XX, RX), this.base = fX.min(fX.create(), XX, CX), this.vec = fX.clone(RX), this.max = fX.max(fX.create(), XX, CX), this.mag = fX.length(this.vec)
-     }
-     var nX = aX.prototype;
-     nX.width = function() {
-       return this.vec[0]
-     }, nX.height = function() {
-       return this.vec[1]
-     }, nX.depth = function() {
-       return this.vec[2]
- ... (54 more removed lines; see GitHub link above)
+   43395: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L75-L76` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L6) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L75-L76)

```diff
-       d: () => oX,
-       f: () => nX
+       noaDevTools: () => cC
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L78-L79` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L8-L12) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L78-L79)

```diff
-     var fX = CX(2868);
-     let aX = null;
+     var oC = lC(39540),
+       aC = lC(39524),
+       PC = lC(2551),
+       AC = lC(2004),
+       KC = lC(43324);
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L82-L143` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L15-L19) · [Before (L82-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L82-L143)

```diff
-       return null !== aX && XX === aX
-     }
- 
-     function AX() {
-       this.rY = !1, this.stopPropagation = !1, this.RD = !1, this.disabled = !1
-     }
-     class oX {
-       constructor(XX, RX) {
-         this.version = "0.7.0";
-         var CX = Object.assign({}, new AX, RX || {});
-         this.element = XX || document, this.rY = !!CX.rY, this.stopPropagation = !!CX.stopPropagation, this.RD = !!CX.RD, this.disabled = !!CX.disabled, this.filterEvents = (XX, RX) => !0, this.ignoreEvent = XX => !1, this.down = new fX.EventEmitter, this.up = new fX.EventEmitter … [truncated]
-           dx: 0,
-           dy: 0,
-           jRX: 0,
-           SRX: 0,
-           zRX: 0
- ... (46 more removed lines; see GitHub link above)
+       const {
+         wc: DC
+       } = CC, lC = DC.engine, oC = {
+         width: lC.getRenderWidth(),
+         height: lC.getRenderHeight()
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L145-L165` → after: `L21-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L21-L38) · [Before (L145-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L145-L165)

```diff
-       XX.element.addEventListener("touchstart", PX.bind(void 0, XX), {
-         passive: !1
-       }), XX.element.addEventListener("touchend", NX.bind(void 0, XX), RX), XX.element.addEventListener("mousedown", bX.bind(null, XX, !0), RX), window.document.addEventListener("mouseup", bX.bind(null, XX, !1), RX), XX.element.addEventListener("touchmove", QX.bind(null, XX), RX) … [truncated]
-     }
-     var cX = 0,
-       dX = 0,
-       hX = null;
- 
-     function PX(XX, RX) {
-       RX.preventDefault(), GX(RX)
-     }
- 
-     function GX(XX) {
-       let RX = !1;
-       for (let CX = 0; CX < XX.touches.length; ++CX)
-         if (XX.touches[CX].identifier === hX) {
- ... (5 more removed lines; see GitHub link above)
+       return {
+         canvas: lC.getRenderingCanvas(),
+         maxTextureSize: lC.getCaps().maxTextureSize,
+         Rc: () => !CC.uc,
+         resize: (CC, DC) => {
+           lC.setSize(CC, DC)
+         },
+         restoreSize: () => {
+           lC.setSize(oC.width, oC.height), DC.resize()
+         },
+         onFrameDrawn: lC => {
+           const oC = () => {
+             DC.HZ && lC()
+           };
+           return CC.on("afterRender", oC), () => {
+             CC.off("afterRender", oC)
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L170-L179` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L44-L72) · [Before (L170-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L170-L179)

```diff
-       for (var CX = RX.changedTouches, fX = 0; fX < CX.length; ++fX) CX[fX].identifier === hX && (hX = null)
-     }
- 
-     function eX(XX, RX, CX) {
-       if (!XX.ignoreEvent(CX)) try {
-         WX(XX, CX), RX && CX.isTrusted && !CX.repeat && XX._keyStates[CX.code] && ZX(XX, CX.code)
-       } finally {
-         JX(CX.code, RX, XX, CX)
-       }
-     }
+       let {
+         width: vC,
+         height: bC,
+         colouring: cC
+       } = DC;
+       const hC = "normals" === cC,
+         kC = "depth" === cC;
+       return new Promise((DC => {
+         try {
+           const QC = (0, PC.e)();
+           if (QC.wc.ar) return "screenshot" !== CC || null !== cC ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void DC()) : void(0, KC.f)(LC(QC), vC, bC).finally(DC);
+           const rC = QC.wc.engine,
+             yC = QC.wc.YV(),
+             iC = vC,
+             XC = bC;
+           Promise.all([Promise.all([lC.e(296), lC.e(297), lC.e(273)]).then((() => lC(65022))), Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(298), lC.e(301), lC.e(635), lC.e(278)]).then((() => lC(65028))), Promise.all([lC.e(272), lC.e(271), lC.e(296), l … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L181-L186` → after: `L74-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L74-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L74-L80) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L181-L186)

```diff
-     function bX(XX, RX, CX) {
-       if (!XX.ignoreEvent(CX)) try {
-         WX(XX, CX)
-       } finally {
-         ! function(XX, RX, CX) {
-           if ("pointerId" in CX)
+             function wC() {
+               var CC;
+               xC && (xC = !1, (0, oC.e)(yC.meshes, !1)), null === (CC = nC) || void 0 === CC || CC(), nC = null, EC.forEach((CC => {
+                 const DC = RC.get(CC);
+                 DC && (CC.material = DC)
+               }))
+             }
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L188-L189` → after: `L82-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L82-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L82-L145) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L188-L189)

```diff
-               if (null !== XX._touches.currID) return;
-               XX._touches.currID = CX.pointerId
+               const CC = [],
+                 DC = [];
+               EC.forEach((lC => {
+                 const oC = lC.name.toLowerCase(),
+                   aC = lC.cW().boundingBox.center,
+                   PC = yC.activeCamera.position.subtract(aC).length();
+                 oC.includes("sky") || oC.includes("background") || oC.includes("environment") || PC > 1e3 ? DC.push(lC) : CC.push(lC)
+               })), cC("devtoolsNormal", QC);
+               const lC = new LC("normalMaterial", yC, "devtoolsNormal", {
+                 attributes: ["position", "normal"],
+                 uniforms: ["worldViewProjection", "world"],
+                 shaderLanguage: QC
+               });
+               cC("devtoolsWhite", QC);
+               const oC = new LC("whiteMaterial", yC, "devtoolsWhite", {
+                 attributes: ["position"],
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L191-L196` → after: `L147-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L147-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L147-L229) · [Before (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L191-L196)

```diff
-               if (XX._touches.currID !== CX.pointerId) return;
-               XX._touches.currID = null
-             } var fX = "button" in CX ? CX.button + 1 : 1;
-           JX("Mouse" + fX, RX, XX, CX)
-         }(XX, RX, CX)
-       }
+               let CC = "mr";
+               hC ? CC = "scene-normals" : kC && (CC = "scene-depth"), hC || kC ? setTimeout((() => {
+                 (async function() {
+                   const {
+                     StandardMaterial: CC
+                   } = await Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(303), lC.e(279)]).then((() => lC(42810))), {
+                     Color3: DC
+                   } = await Promise.all([lC.e(272), lC.e(275)]).then((() => lC(39266))), oC = [], aC = [];
+                   if (EC.forEach((CC => {
+                       const DC = CC.name.toLowerCase(),
+                         lC = CC.cW().boundingBox.center,
+                         PC = yC.activeCamera.position.subtract(lC).length();
+                       DC.includes("sky") || DC.includes("background") || DC.includes("environment") || PC > 1e3 ? aC.push(CC) : oC.push(CC)
+                     })), hC) oC.forEach(((lC, oC) => {
+                     const aC = lC.getVerticesData("normal");
+                     if (aC) {
+ ... (67 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L198-L212` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L231-L233) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L198-L212)

```diff
- 
-     function QX(XX, RX) {
-       var CX = RX.movementX || RX.mozMovementX || 0,
-         fX = RX.movementY || RX.mozMovementY || 0;
-       if (RX.touches && 0 === (CX | fX)) {
-         var aX = function(XX) {
-           GX(XX);
-           for (let RX = 0; RX < XX.changedTouches.length; ++RX)
-             if (XX.changedTouches[RX].identifier == hX) {
-               const CX = XX.changedTouches[RX],
-                 fX = [CX.clientX - cX, CX.clientY - dX];
-               return cX = CX.clientX, dX = CX.clientY, fX
-             } return console.error(`Did not find touch id ${hX}`), [0, 0]
-         }(RX);
-         CX = aX[0], fX = aX[1]
+     const cC = new class {
+       constructor() {
+         this.tools = vC.ALL_DEV_TOOLS
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L214-L228` → after: `L235-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L235-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L235-L250) · [Before (L214-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L214-L228)

```diff
-       XX.nD.dx += CX, XX.nD.dy += fX
-     }
- 
-     function TX(XX, RX) {
-       WX(XX, RX);
-       var CX = 1;
-       switch (RX.deltaMode) {
-         case 0:
-           CX = 1;
-           break;
-         case 1:
-           CX = 12;
-           break;
-         case 2:
-           CX = XX.element.clientHeight || window.innerHeight
+       downloadScene(CC, DC) {
+         return bC(CC, DC)
+       }
+       async setAmbientLightIntensity(CC) {
+         const {
+           Color3: DC
+         } = await Promise.all([lC.e(272), lC.e(275)]).then((() => lC(39266)));
+         (0, PC.e)().wc.YV().ambientColor = DC.FromArray([CC, CC, CC])
+       }
+       capturePhoto(CC, DC, lC) {
+         return function(CC, DC, lC, oC) {
+           return (0, KC.c)(LC(CC), DC, lC, oC)
+         }((0, PC.e)(), CC, DC, lC)
+       }
+       snapshotNextFrame() {
+         return (0, KC.g)(LC((0, PC.e)()))
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L251-L253` → after: `L265-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L265-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L265-L286) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L251-L253)

```diff
-     function zX(XX, RX) {
-       for (var CX in XX._modifiersHeldThroughBlur = {}, jX) XX._keyStates[CX] && (XX._modifiersHeldThroughBlur[CX] = !0);
-       RX && RX.isTrusted && function() {
+     function KC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: KC = 1,
+         type: LC = "image/png",
+         quality: vC
+       } = oC;
+       return CC.Rc() ? AC ? Promise.reject(new Error("A screenshot is already being taken")) : (AC = !0, new Promise(((oC, bC) => {
+         let cC, hC = 2,
+           kC = null;
+         const QC = () => {
+           var DC;
+           AC = !1, null === (DC = kC) || void 0 === DC || DC(), clearTimeout(cC);
+           try {
+             CC.restoreSize()
+           } catch (lC) {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L255` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L288-L297) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L255)

```diff
-           return window.self !== window.top
+           const oC = function(CC, DC, lC) {
+             const oC = Math.max(1, CC),
+               PC = Math.max(1, DC),
+               AC = Math.min(1, lC / Math.max(oC, PC), Math.sqrt(aC / (oC * PC)));
+             return {
+               width: Math.max(1, Math.floor(oC * AC)),
+               height: Math.max(1, Math.floor(PC * AC))
+             }
+           }(DC, lC, CC.maxTextureSize);
+           CC.resize(oC.width, oC.height, KC * oC.width / Math.max(1, DC))
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L257` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L299) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L257)

```diff
-           return !0
+           return QC(), void bC(rC)
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L259-L268` → after: `L301-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L301-L330) · [Before (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L259-L268)

```diff
-       }() && (clearTimeout(XX._blurRelease), XX._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var RX in XX._modifiersHeldThroughBlur = {}, XX._keyStates) XX._keyStates[RX] && !/^Mouse\d/.test(RX) && ZX(XX, RX)
-       }), 0))
-     }
- 
-     function WX(XX, RX) {
-       var CX = XX._modifiersHeldThroughBlur;
-       if (CX && RX.isTrusted && document.hasFocus())
-         for (var fX in CX) delete CX[fX], XX._keyStates[fX] && fX !== RX.code && (SX(RX, fX) || ZX(XX, fX))
+         kC = CC.onFrameDrawn((() => {
+           if (hC--, hC > 0) return;
+           const {
+             canvas: DC
+           } = CC, lC = {
+             width: DC.width,
+             height: DC.height
+           };
+           try {
+             "toBlob" in DC ? DC.toBlob((CC => {
+               CC ? oC({
+                 blob: CC,
+                 ...lC
+               }) : bC(new Error("The canvas gave no image"))
+             }), LC, vC) : DC.convertToBlob({
+               type: LC,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L271-L278` → after: `L333-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L333-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L333-L344) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L271-L278)

```diff
-     function ZX(XX, RX) {
-       const CX = {
-           code: RX,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         fX = aX;
-       aX = CX;
+     function LC(CC) {
+       return CC.Rc() ? new Promise(((DC, lC) => {
+         let oC;
+         const aC = CC.onFrameDrawn((() => {
+           aC(), clearTimeout(oC), createImageBitmap(CC.canvas).then(DC, lC)
+         }));
+         oC = setTimeout((() => {
+           aC(), lC(new Error("No frame was drawn to take"))
+         }), PC)
+       })) : Promise.reject(new Error("No game is drawing"))
+     }
+     async function vC(CC, DC, lC) {
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L280-L282` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L346-L349) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L280-L282)

```diff
-         JX(RX, !1, XX, CX)
-       } finally {
-         aX = fX
+         const aC = await KC(CC, DC, lC);
+         (0, oC.d)(aC.blob, `bloxd-screenshot-${aC.width}x${aC.height}-${Date.now()}.png`)
+       } catch (aC) {
+         console.error("Error taking screenshot:", aC)
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L309` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L353) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L309)

```diff
-   41319: (XX, RX, CX) => {
+   39540: (CC, DC, lC) => {
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L311` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L355-L357) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L311)

```diff
-       e: () => fX
+       d: () => vC,
+       e: () => KC,
+       f: () => AC
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L313-L384` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L359-L361) · [Before (L313-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L313-L384)

```diff
-     class fX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.Jm = !1, this.Km = !1, this.mF = 30, this.Qm = 0, this.qm = 100, this.Lb = !1, this.fullscreen = !1, this.fW = function(XX) {}, this.Im = function(XX, RX, CX) {}, this.sd = function() {}, this.kS = function() {}, this.Av = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(XX) {
-             if ("loading" === document.readyState) {
-               var RX = () => {
-                 document.removeEventListener("readystatechange", RX), XX()
-               };
-               document.addEventListener("readystatechange", RX)
-             } else setTimeout(XX, 0)
-           }((() => {
-             ! function(XX) {
-               var RX = XX._data,
-                 CX = RX.nowObject.now();
- ... (56 more removed lines; see GitHub link above)
+     var oC = lC(39537),
+       aC = lC(39547);
+     let PC = 0;
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L386-L388` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L363-L367) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L386-L388)

```diff
-     function aX() {
-       let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = XX, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
+     function AC(CC, DC) {
+       const lC = CC;
+       lC._noaFaceGroups = null !== DC && void 0 !== DC ? DC : null, lC._noaFaceEpoch = -1, lC._noaFaceMask = -1, lC._noaFaceCount = -1, lC._noaFaceMaterial = null;
+       const oC = CC.PU;
+       oC && 1 === oC.length && (oC[0].indexStart = 0, oC[0].indexCount = CC.getTotalIndices())
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L393-L445` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L370-L372) · [Before (L393-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L393-L445)

```diff
-     function oX(XX) {
-       for (var RX = XX._data, CX = 1e3 / XX.mF, fX = RX.nowObject.now() + AX, aX = 0; RX.nowObject.now() >= RX.lastTickStarted + CX && RX.nowObject.now() < fX && ++aX <= nX;) XX.fW(CX), RX.lastTickStarted += CX;
-       var oX = 5 * (CX + 5),
-         iX = RX.nowObject.now();
-       if (iX - RX.lastTickStarted > oX)
-         for (; iX >= RX.lastTickStarted + CX;) RX.lastTickStarted += CX
-     }
-   },
-   40589: (XX, RX, CX) => {
-     function fX(XX, RX, CX, fX, aX) {
-       var nX = {};
-       return Object.keys(fX).forEach((function(XX) {
-         nX[XX] = fX[XX]
-       })), nX.enumerable = !!nX.enumerable, nX.configurable = !!nX.configurable, ("value" in nX || nX.initializer) && (nX.writable = !0), nX = CX.slice().reverse().reduce((function(CX, fX) {
-         return fX(XX, RX, CX) || CX
-       }), nX), aX && void 0 !== nX.initializer && (nX.value = nX.initializer ? nX.initializer.call(aX) : void 0, nX.initializer = void 0), void 0 === nX.initializer && (Object.defineProperty(XX, RX, nX), nX = null), nX
- ... (37 more removed lines; see GitHub link above)
+     function KC(CC, DC) {
+       if (DC) {
+         PC++;
```

#### 23. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L447-L465` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L374-L375) · [Before (L447-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L447-L465)

```diff
-           if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
-           if (LX.endsWith("Observable")) continue;
-           if (CX && -1 !== CX.indexOf(LX)) continue;
-           const oX = XX[LX],
-             cX = typeof oX;
-           if ("function" !== cX) try {
-             if ("object" === cX)
-               if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
-               else if (oX instanceof Array) {
-               if (RX[LX] = [], oX.length > 0)
-                 if ("object" == typeof oX[0])
-                   for (let XX = 0; XX < oX.length; XX++) {
-                     const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
-                   } else RX[LX] = oX.slice(0)
-             } else RX[LX] = aX(oX, RX, AX);
-             else RX[LX] = oX
- ... (3 more removed lines; see GitHub link above)
+           const CC = DC._noaFaceGroups;
+           CC && AC(DC, CC)
```

#### 24. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L467` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L377) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L467)

```diff
-       }
+       } else PC = Math.max(0, PC - 1)
```

#### 25. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L469-L483` → after: `L379-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L379-L386) · [Before (L469-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L469-L483)

```diff
-   },
-   40311: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX,
-       f: () => nX,
-       i: () => AX,
-       j: () => oX
-     });
-     var fX = CX(38664);
-     class aX {
-       constructor(XX, RX, CX) {
-         this.gradient = XX, this.color1 = RX, this.color2 = CX
-       }
-       getColorToRef(XX) {
-         this.color2 ? fX.d.LerpToRef(this.color1, this.color2, Math.random(), XX) : XX.YV(this.color1)
+ 
+     function LC(CC, DC, lC) {
+       let aC = -1,
+         PC = 0;
+       for (let AC = 0; AC < oC.e; AC++) {
+         const lC = CC[AC],
+           KC = CC[AC + 1];
+         KC > lC && DC & 1 << oC.d[AC] && (aC < 0 && (aC = lC), PC = KC)
```

#### 26. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L488-L502` → after: `L392-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L392-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L392-L409) · [Before (L488-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L488-L502)

```diff
-         this.gradient = XX, this.color = RX
-       }
-     }
-     class AX {
-       constructor(XX, RX, CX) {
-         this.gradient = XX, this.factor1 = RX, this.factor2 = CX
-       }
-       getFactor() {
-         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
-       }
-     }
-     class oX {
-       static GetCurrentGradient(XX, RX, CX) {
-         if (RX[0].gradient > XX) return void CX(RX[0], RX[0], 1);
-         for (let aX = 0; aX < RX.length - 1; aX++) {
+         this.kc = CC, this.engine = DC, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(CC, DC) {
+         if (!DC) return;
+         const lC = DC.getProjectionMatrix().m,
+           AC = 0 === PC && 0 === lC[15],
+           KC = DC.globalPosition,
+           {
+             engine: vC
+           } = this,
+           bC = AC ? (0, aC.d)(lC, vC.getRenderWidth(), vC.getRenderHeight()) : 0;
+         KC.x === this.eyeX && KC.y === this.eyeY && KC.z === this.eyeZ && bC === this.focalPx && AC === this.culling || (this.epoch++, this.eyeX = KC.x, this.eyeY = KC.y, this.eyeZ = KC.z, this.focalPx = bC, this.culling = AC);
+         const {
+           epoch: cC,
+           range: hC
+         } = this, kC = this.kc / 2, QC = kC * Math.sqrt(3), rC = CC.data, yC = CC.length;
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L504-L506` → after: `L411-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L411-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L411-L432) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L504-L506)

```diff
-             nX = RX[aX + 1];
-           if (XX >= fX.gradient && XX <= nX.gradient) {
-             return void CX(fX, nX, (XX - fX.gradient) / (nX.gradient - fX.gradient))
+             DC = CC._noaFaceGroups;
+           if (DC && (CC._noaFaceEpoch !== cC || CC._noaFaceMaterial !== CC.material)) {
+             CC._noaFaceEpoch = cC, CC._noaFaceMaterial = CC.material;
+             const lC = CC.PU,
+               PC = lC && 1 === lC.length ? lC[0] : null;
+             let vC = -1;
+             if (AC && PC && (0, oC.o)(CC.material)) {
+               const lC = CC.position,
+                 oC = KC.x - lC.x,
+                 PC = KC.y - lC.y,
+                 AC = KC.z - lC.z,
+                 LC = oC - kC,
+                 cC = PC - kC,
+                 hC = AC - kC,
+                 rC = Math.sqrt(LC * LC + cC * cC + hC * hC) + QC;
+               vC = (0, aC.k)(DC, oC, PC, AC, (0, aC.f)(rC, bC))
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L509-L510` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L436) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L509-L510)

```diff
-         const fX = RX.length - 1;
-         CX(RX[fX], RX[fX], 1)
+         CC.length = iC
```

#### 29. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L514` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L440) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L514)

```diff
-   40278: (XX, RX, CX) => {
+   39524: (CC, DC, lC) => {
```

#### 30. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L518-L567` → after: `L445-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L445-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L445-L468) · [Before (L518-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L518-L567)

```diff
-     class fX {
-       static _CheckLimit(XX, RX) {
-         let CX = fX._LogLimitOutputs[XX];
-         return CX ? CX.current++ : (CX = {
-           limit: RX,
-           current: 1
-         }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
-       }
-       static _GenerateLimitMessage(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const CX = fX._LogLimitOutputs[XX];
-         if (!CX || !fX.MessageLimitReached) return;
-         const aX = this._Levels[RX];
-         CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
-       }
-       static _AddLogEntry(XX) {
- ... (34 more removed lines; see GitHub link above)
+     const oC = new WeakSet;
+     let aC = 0;
+     const PC = new Set;
+ 
+     function AC(CC, DC) {
+       CC._data = DC
+     }
+ 
+     function KC(CC) {
+       var DC, lC;
+       (null !== (DC = null === (lC = CC.getBuffer()) || void 0 === lC ? void 0 : lC.mc) && void 0 !== DC ? DC : 0) > 0 && (oC.add(CC), 0 === aC ? AC(CC, null) : PC.add(CC))
+     }
+ 
+     function LC(CC) {
+       aC++;
+       for (const lC of function(CC) {
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L571-L583` → after: `L480-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L480-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L480-L487) · [Before (L571-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L571-L583)

```diff
-     fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
+ 
+     function vC(CC) {
+       const DC = CC.getBuffer();
+       if (!DC || !(DC.mc > 0)) return;
+       const lC = CC._engine,
+         oC = new Uint8Array(DC.mc);
+       lC.bindArrayBuffer(DC), lC._gl.getBufferSubData(lC._gl.ARRAY_BUFFER, 0, oC), lC._resetVertexBufferBinding(), AC(CC, oC)
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L585` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L489) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L585)

```diff
-   40317: (XX, RX, CX) => {
+   39537: (CC, DC, lC) => {
```

#### 33. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L587` → after: `L491-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L491-L497) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L587)

```diff
-       e: () => AX
+       d: () => AC,
+       e: () => PC,
+       g: () => LC,
+       i: () => oC,
+       k: () => KC,
+       l: () => aC,
+       o: () => vC
```

#### 34. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L589-L632` → after: `L499-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L499-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L499-L513) · [Before (L589-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L589-L632)

```diff
-     var fX = CX(38547),
-       aX = CX(38584),
-       nX = CX(40274);
-     class AX {
-       constructor() {
-         this.direction1 = new fX.r(0, 1, 0), this.direction2 = new fX.r(0, 1, 0), this.minEmitBox = new fX.r(-.5, -.5, -.5), this.maxEmitBox = new fX.r(.5, .5, .5)
-       }
-       startDirectionFunction(XX, RX, CX, nX) {
-         const AX = (0, aX.RandomRange)(this.direction1.x, this.direction2.x),
-           oX = (0, aX.RandomRange)(this.direction1.y, this.direction2.y),
-           iX = (0, aX.RandomRange)(this.direction1.z, this.direction2.z);
-         if (nX) return RX.x = AX, RX.y = oX, void(RX.z = iX);
-         fX.r.TransformNormalFromFloatsToRef(AX, oX, iX, XX, RX)
-       }
-       startPositionFunction(XX, RX, CX, nX) {
-         const AX = (0, aX.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
- ... (28 more removed lines; see GitHub link above)
+     const oC = 6,
+       aC = [0, 2, 4, 1, 3, 5, 0, 2],
+       PC = 6,
+       AC = [1, 0, 3, 2, 5, 4];
+     for (let bC = PC; bC < aC.length; bC++)
+       if (aC[bC] !== aC[bC - PC]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const KC = aC.length + 1,
+       LC = (() => {
+         const CC = [];
+         for (let DC = 0; DC < PC; DC++) CC[aC[DC]] = DC;
+         return CC
+       })();
+ 
+     function vC(CC) {
+       return !!CC && CC.backFaceCulling && (0 === CC.transparencyMode || 1 === CC.transparencyMode)
```

#### 35. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L635` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/277.js#L516) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/277.js#L635)

```diff
-   40269: (XX, RX, CX) => {
+   39547: (CC, DC, lC) => {
```
