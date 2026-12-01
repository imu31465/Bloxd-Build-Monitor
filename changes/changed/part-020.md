# Changed — Bundle Modifications Report (Part 020 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `20 / 73` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L248-L252` → after: `L211-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L211-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L211-L330) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L248-L252)

```diff
-       replace(xx, Hx) {
-         const Ox = this.qKx(xx);
-         if (Ox) {
-           const xx = this.nodeMetaMap.get(Ox);
-           xx && this.nodeMetaMap.set(Hx, xx)
+       get defaultElevation() {
+         return this._defaultElevation
+       }
+       set elevationReturnTime(ee) {
+         this._elevationReturnTime = ee
+       }
+       get elevationReturnTime() {
+         return this._elevationReturnTime
+       }
+       set elevationReturnWaitTime(ee) {
+         this._elevationReturnWaitTime = ee
+       }
+       get elevationReturnWaitTime() {
+         return this._elevationReturnWaitTime
+       }
+       set zoomStopsAnimation(ee) {
+ ... (104 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L256-L257` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L333-L334) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L256-L257)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       _clearAnimationLocks() {
+         this._betaIsAnimating = !1
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L259-L293` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L336-L343) · [Before (L259-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L259-L293)

```diff
-     }
- 
-     function ux() {
-       return new Fx
-     }
- 
-     function dx(xx) {
-       let {
-         element: Hx,
-         maskInputOptions: Ox,
-         tagName: rx,
-         type: Kx,
-         value: hx,
-         maskInputFn: cx
-       } = xx, Jx = hx || "";
-       const tx = Kx && Gx(Kx);
- ... (19 more removed lines; see GitHub link above)
+       _applyUserInteraction() {
+         this.isUserIsMoving && (this._lastInteractionTime = Ke.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+       }
+       stopAllAnimations() {
+         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
+       }
+       get isUserIsMoving() {
+         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L327-L331` → after: `L346-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L346-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L346-L361) · [Before (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L327-L331)

```diff
- 
-     function qx(xx, Hx) {
-       return function(xx, Hx) {
-         let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const rx = Array.from(Hx.childNodes),
+     Re.EasingFunction = new class extends de {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = ee
+       }
+       easeInCore(ee) {
+         return this.exponent <= 0 ? ee : (Math.exp(this.exponent * ee) - 1) / (Math.exp(this.exponent) - 1)
+       }
+     }, Re.EasingMode = de.EASINGMODE_EASEINOUT, Re.IgnoreBoundsSizeMode = 0, Re.FitFrustumSidesMode = 1;
+     var ue = Pe(43218),
+       Ze = Pe(43212),
+       Se = Pe(43251),
+       re = Pe(43104);
+     let Ie = (() => {
+         var ee;
+         let Me, Pe = [],
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L333-L369` → after: `L363-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L363-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L363-L404) · [Before (L333-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L333-L369)

```diff
-         let hx = 0;
-         if (rx.length > 1 && xx && "string" === typeof xx) {
-           let Hx = Ux(xx, Ox);
-           const cx = Hx.length / xx.length;
-           for (let Jx = 1; Jx < rx.length; Jx++)
-             if (rx[Jx].textContent && "string" === typeof rx[Jx].textContent) {
-               const tx = Ux(rx[Jx].textContent, Ox),
-                 Sx = 100;
-               let Dx = 3;
-               for (; Dx < tx.length && (tx[Dx].match(/[a-zA-Z0-9]/) || -1 !== tx.indexOf(tx.substring(0, Dx), 1)); Dx++);
-               for (; Dx < tx.length; Dx++) {
-                 let ox = tx.substring(0, Dx),
-                   ix = Hx.split(ox),
-                   Xx = -1;
-                 if (2 === ix.length) Xx = ix[0].length;
-                 else if (ix.length > 2 && "" === ix[0] && "" !== rx[Jx - 1].textContent) Xx = Hx.indexOf(ox, 1);
- ... (21 more removed lines; see GitHub link above)
+         return ee = class {
+           constructor() {
+             this._currentMousePointerIdDown = -1, this.buttons = (0, Be.m)(this, Pe, [0, 1, 2]), this._pointerInput = (0, Be.m)(this, Ee)
+           }
+           attachControl(ee) {
+             ee = re.f.BackCompatCameraNoPreventDefault(arguments);
+             const Me = this.camera.xd(),
+               Pe = Me.getInputElement();
+             let Be = 0,
+               fe = null;
+             this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = Ee => {
+               const Ne = Ee.event,
+                 Qe = "touch" === Ne.pointerType;
+               if (Ee.type !== Ue.c.POINTERMOVE && -1 === this.buttons.indexOf(Ne.button)) return;
+               const Fe = Ne.target;
+               if (this._altKey = Ne.altKey, this._ctrlKey = Ne.ctrlKey, this._metaKey = Ne.metaKey, this._shiftKey = Ne.shiftKey, this._buttonsPressed = Ne.buttons, Me.isPointerLock) {
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L371` → after: `L406-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L406-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L406-L431) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L371)

```diff
-                   break
+                 } else {
+                   try {
+                     Fe?.releasePointerCapture(Ne.pointerId)
+                   } catch (ge) {}
+                   Qe || (this._pointB = null), Me._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == Ne.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId ==  … [truncated]
+                 } else {
+                   try {
+                     Fe?.setPointerCapture(Ne.pointerId)
+                   } catch (ge) {}
+                   if (null === this._pointA) this._pointA = {
+                     x: Ne.clientX,
+                     y: Ne.clientY,
+                     pointerId: Ne.pointerId,
+                     type: Ne.pointerType,
+                     button: Ne.button
+                   };
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L374-L428` → after: `L434-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L434-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L434-L486) · [Before (L374-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L374-L428)

```diff
-             }
-         }
-         return Kx.push(xx), Kx
-       }(xx, Hx).join("/* rr_split */")
-     }
-     let Lx = 1;
-     const Vx = new RegExp("[^a-z0-9-_:]");
- 
-     function wx() {
-       return Lx++
-     }
-     let Bx, Zx;
-     const gx = /^[^ \t\n\r\u000c]+/,
-       Cx = /^[, \t\n\r\u000c]+/;
-     const kx = new WeakMap;
- 
- ... (39 more removed lines; see GitHub link above)
+             }, this._observer = this.camera.oW()._inputManager._addCameraPointerObserver(this._pointerInput, Ue.c.POINTERDOWN | Ue.c.POINTERUP | Ue.c.POINTERMOVE | Ue.c.POINTERDOUBLETAP), this._onLostFocus = () => {
+               this._pointA = this._pointB = null, Be = 0, fe = null, this.onLostFocus()
+             }, this._contextMenuBind = ee => this.onContextMenu(ee), Pe && Pe.addEventListener("contextmenu", this._contextMenuBind, !1);
+             const Ee = this.camera.oW().xd().getHostWindow();
+             Ee && re.f.RegisterTopRootEvents(Ee, [{
+               name: "blur",
+               handler: this._onLostFocus
+             }])
+           }
+           detachControl() {
+             if (this._onLostFocus) {
+               const ee = this.camera.oW().xd().getHostWindow();
+               ee && re.f.UnregisterTopRootEvents(ee, [{
+                 name: "blur",
+                 handler: this._onLostFocus
+               }])
+ ... (37 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L430-L436` → after: `L488-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L488-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L488-L797) · [Before (L430-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L430-L436)

```diff
-               if (cx) ")" === xx && (cx = !1);
-               else {
-                 if ("," === xx) {
-                   Ox += 1, Kx.push((hx + rx).trim());
-                   break
-                 }
-                 "(" === xx && (cx = !0)
+             },
+             metadata: Ne
+           }, Pe, Ee), Ne && Object.defineProperty(ee, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: Ne
+           })
+         })(), ee
+       })(),
+       De = (() => {
+         var ee;
+         let Me, Pe, Ee, Ne = Ie,
+           Qe = [],
+           Fe = [],
+           ge = [],
+ ... (294 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L438` → after: `L799-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L799-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L799-L820) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L438)

```diff
-               rx += xx, Ox += 1
+             });
+           !this._useAltToZoom && Me ? ee.inputMap.splice(ee.inputMap.indexOf(Me), 1) : this._useAltToZoom && !Me && ee.addEntry({
+             source: "keyboard",
+             modifiers: {
+               alt: !0
+             },
+             interaction: "zoom"
+           })
+         }
+         attachControl(ee) {
+           ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.oW(), this._engine = this._scene.xd(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Me => {
+             const Pe = Me.event;
+             if (!Pe.metaKey)
+               if (Me.type === ve.d.KEYDOWN) {
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L440` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L822) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L440)

```diff
-           }
+           })))
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L442-L554` → after: `L824-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L824-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L824-L877) · [Before (L442-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L442-L554)

```diff
-         return Kx.join(", ")
-       }(xx, rx) : "style" === Ox ? ex(rx, xH(xx)) : "object" === Hx && "data" === Ox ? yx(xx, rx) : rx : rx
-     }
- 
-     function OH(xx, Hx, Ox) {
-       return ["video", "audio"].includes(xx) && "autoplay" === Gx(Hx)
-     }
- 
-     function rH(xx, Hx, Ox) {
-       if (!xx) return !1;
-       if (xx.nodeType !== xx.ELEMENT_NODE) return !!Ox && rH(Tx.parentNode(xx), Hx, Ox);
-       for (let rx = xx.classList.length; rx--;) {
-         const Ox = xx.classList[rx];
-         if (Hx.test(Ox)) return !0
-       }
-       return !!Ox && rH(Tx.parentNode(xx), Hx, Ox)
- ... (97 more removed lines; see GitHub link above)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const ee = this.camera,
+               Me = ee.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const Pe = this._rotateDirection.set(0, 0),
+               Be = this._panDirection.set(0, 0);
+             let fe = 0,
+               Ee = 0;
+             for (let Ne = 0; Ne < this._keys.length; Ne++) {
+               const Qe = this._keys[Ne];
+               if (this._keyboardConditions.key = Qe, -1 === this.keysReset.indexOf(Qe)) {
+                 const ee = Me.resolveInteraction("keyboard", this._keyboardConditions);
+ ... (38 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L556-L559` → after: `L879-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L879-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L879-L890) · [Before (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L556-L559)

```diff
-             if ("link" === Nx && hx) {
-               const Hx = Array.from(Ox.styleSheets).find((Hx => Hx.href === xx.href));
-               let rx = null;
-               Hx && (rx = Wx(Hx)), rx && (delete Ax.rel, delete Ax.href, Ax._cssText = rx)
+           },
+           metadata: Ne
+         }, Oe, Re), (0, Be.j)(null, null, Pe, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysDown" in ee,
+             get: ee => ee.keysDown,
+             set: (ee, Me) => {
+               ee.keysDown = Me
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L561-L563` → after: `L892-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L892-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L892-L903) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L561-L563)

```diff
-             if ("style" === Nx && xx.sheet) {
-               let Hx = Wx(xx.sheet);
-               Hx && (xx.childNodes.length > 1 && (Hx = qx(Hx, xx)), Ax._cssText = Hx)
+           },
+           metadata: Ne
+         }, ue, Ze), (0, Be.j)(null, null, Ee, {
+           kind: "field",
+           name: "keysLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysLeft" in ee,
+             get: ee => ee.keysLeft,
+             set: (ee, Me) => {
+               ee.keysLeft = Me
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L565-L575` → after: `L905-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L905-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L905-L916) · [Before (L565-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L565-L575)

```diff
-             if (["input", "textarea", "select"].includes(Nx)) {
-               const Hx = xx.value,
-                 Ox = xx.checked;
-               "radio" !== Ax.type && "checkbox" !== Ax.type && "submit" !== Ax.type && "button" !== Ax.type && Hx ? Ax.value = dx({
-                 element: xx,
-                 type: Mx(xx),
-                 tagName: Nx,
-                 value: Hx,
-                 maskInputOptions: cx,
-                 maskInputFn: Jx
-               }) : Ox && (Ax.checked = Ox)
+           },
+           metadata: Ne
+         }, Se, Ie), (0, Be.j)(null, null, Qe, {
+           kind: "field",
+           name: "keysRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysRight" in ee,
+             get: ee => ee.keysRight,
+             set: (ee, Me) => {
+               ee.keysRight = Me
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L577-L595` → after: `L918-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L918-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L918-L929) · [Before (L577-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L577-L595)

```diff
-             "option" === Nx && (xx.selected && !cx.select ? Ax.selected = !0 : delete Ax.selected);
-             "dialog" === Nx && xx.open && (Ax.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal");
-             if ("canvas" === Nx && ox)
-               if ("2d" === xx.__context)(function(xx) {
-                 const Hx = xx.getContext("2d");
-                 if (!Hx) return !0;
-                 for (let Ox = 0; Ox < xx.width; Ox += 50)
-                   for (let rx = 0; rx < xx.height; rx += 50) {
-                     const Kx = Hx.getImageData,
-                       hx = bx in Kx ? Kx[bx] : Kx;
-                     if (new Uint32Array(hx.call(Hx, Ox, rx, Math.min(50, xx.width - Ox), Math.min(50, xx.height - rx)).data.buffer).some((xx => 0 !== xx))) return !1
-                   }
-                 return !0
-               })(xx) || (Ax.rr_dataURL = xx.toDataURL(Sx.type, Sx.quality));
-               else if (!("__context" in xx)) {
-               const Hx = xx.toDataURL(Sx.type, Sx.quality),
- ... (3 more removed lines; see GitHub link above)
+           },
+           metadata: Ne
+         }, De, be), (0, Be.j)(null, null, Fe, {
+           kind: "field",
+           name: "keysReset",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysReset" in ee,
+             get: ee => ee.keysReset,
+             set: (ee, Me) => {
+               ee.keysReset = Me
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L597-L612` → after: `L931-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L931-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L931-L942) · [Before (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L597-L612)

```diff
-             if ("img" === Nx && Dx) {
-               Bx || (Bx = Ox.createElement("canvas"), Zx = Bx.getContext("2d"));
-               const Hx = xx,
-                 rx = Hx.currentSrc || Hx.getAttribute("src") || "<unknown-src>",
-                 Kx = Hx.crossOrigin,
-                 hx = () => {
-                   Hx.removeEventListener("load", hx);
-                   try {
-                     Bx.width = Hx.naturalWidth, Bx.height = Hx.naturalHeight, Zx.drawImage(Hx, 0, 0), Ax.rr_dataURL = Bx.toDataURL(Sx.type, Sx.quality)
-                   } catch (xx) {
-                     if ("anonymous" !== Hx.crossOrigin) return Hx.crossOrigin = "anonymous", void(Hx.complete && 0 !== Hx.naturalWidth ? hx() : Hx.addEventListener("load", hx));
-                     console.warn(`Cannot inline img src=${rx}! Error: ${xx}`)
-                   }
-                   "anonymous" === Hx.crossOrigin && (Kx ? Ax.crossOrigin = Kx : Hx.removeAttribute("crossorigin"))
-                 };
-               Hx.complete && 0 !== Hx.naturalWidth ? hx() : Hx.addEventListener("load", hx)
+           },
+           metadata: Ne
+         }, ne, Ae), (0, Be.j)(null, null, ge, {
+           kind: "field",
+           name: "keysZoomIn",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysZoomIn" in ee,
+             get: ee => ee.keysZoomIn,
+             set: (ee, Me) => {
+               ee.keysZoomIn = Me
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L614-L616` → after: `L944-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L944-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L944-L955) · [Before (L614-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L614-L616)

```diff
-             if (["audio", "video"].includes(Nx)) {
-               const Hx = Ax;
-               Hx.rr_mediaState = xx.paused ? "paused" : "played", Hx.rr_mediaCurrentTime = xx.currentTime, Hx.rr_mediaPlaybackRate = xx.playbackRate, Hx.rr_mediaMuted = xx.muted, Hx.rr_mediaLoop = xx.loop, Hx.rr_mediaVolume = xx.volume
+           },
+           metadata: Ne
+         }, ae, oe), (0, Be.j)(null, null, Ue, {
+           kind: "field",
+           name: "keysZoomOut",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysZoomOut" in ee,
+             get: ee => ee.keysZoomOut,
+             set: (ee, Me) => {
+               ee.keysZoomOut = Me
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L618-L628` → after: `L957-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L957-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L957-L968) · [Before (L618-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L618-L628)

```diff
-             Xx || (xx.scrollLeft && (Ax.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (Ax.rr_scrollTop = xx.scrollTop));
-             if (jx) {
-               const {
-                 width: Hx,
-                 height: Ox
-               } = xx.getBoundingClientRect();
-               Ax = {
-                 class: Ax.class,
-                 rr_width: `${Hx}px`,
-                 rr_height: `${Ox}px`
-               }
+           },
+           metadata: Ne
+         }, we, Je), (0, Be.j)(null, null, Ke, {
+           kind: "field",
+           name: "panningSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "panningSensibility" in ee,
+             get: ee => ee.panningSensibility,
+             set: (ee, Me) => {
+               ee.panningSensibility = Me
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L630-L643` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L970-L981) · [Before (L630-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L630-L643)

```diff
-             "iframe" !== Nx || ix(Ax.src) || (xx.contentDocument || (Ax.rr_src = Ax.src), delete Ax.src);
-             let Tx;
-             try {
-               customElements.get(Nx) && (Tx = !0)
-             } catch (ax) {}
-             return {
-               type: tx.Element,
-               tagName: Nx,
-               attributes: Ax,
-               childNodes: [],
-               isSVG: vx(xx) || void 0,
-               needBlock: jx,
-               rootId: Ix,
-               isCustom: Tx
+           },
+           metadata: Ne
+         }, Xe, le), (0, Be.j)(null, null, ke, {
+           kind: "field",
+           name: "zoomingSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "zoomingSensibility" in ee,
+             get: ee => ee.zoomingSensibility,
+             set: (ee, Me) => {
+               ee.zoomingSensibility = Me
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L645-L675` → after: `L983-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L983-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L983-L994) · [Before (L645-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L645-L675)

```diff
-           }(xx, {
-             doc: Ox,
-             blockClass: Kx,
-             blockSelector: hx,
-             inlineStylesheet: Jx,
-             maskInputOptions: Sx,
-             maskInputFn: ox,
-             dataURLOptions: ix,
-             inlineImages: Xx,
-             recordCanvas: Ix,
-             keepIframeSrcFn: jx,
-             newlyAddedElement: Nx,
-             rootId: fx
-           });
-         case xx.TEXT_NODE:
-           return function(xx, Hx) {
- ... (15 more removed lines; see GitHub link above)
+           },
+           metadata: Ne
+         }, Ge, Ve), (0, Be.j)(null, null, ie, {
+           kind: "field",
+           name: "angularSpeed",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "angularSpeed" in ee,
+             get: ee => ee.angularSpeed,
+             set: (ee, Me) => {
+               ee.angularSpeed = Me
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L677-L782` → after: `L996-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L996-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L996-L1019) · [Before (L677-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L677-L782)

```diff
-           }(xx, {
-             doc: Ox,
-             needsMask: cx,
-             maskTextFn: Dx,
-             rootId: fx,
-             cssCaptured: Ax
-           });
-         case xx.CDATA_SECTION_NODE:
-           return {
-             type: tx.CDATA, textContent: "", rootId: fx
-           };
-         case xx.COMMENT_NODE:
-           return {
-             type: tx.Comment, textContent: Tx.textContent(xx) || "", rootId: fx
-           };
-         default:
- ... (90 more removed lines; see GitHub link above)
+           },
+           metadata: Ne
+         }, ye, Le), Ne && Object.defineProperty(ee, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Ne
+         })
+       })(), ee
+     })();
+     Se.c.ArcRotateCameraKeyboardMoveInput = ne;
+     var Ae = Pe(40253),
+       ae = Pe(43185);
+     let oe = (() => {
+       var ee;
+       let Me, Pe, Ee, Fe = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L784-L831` → after: `L1021-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1021-L1024) · [Before (L784-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L784-L831)

```diff
-         return !1
-       }(sx, Ix) || !mx && sx.type === tx.Text && !sx.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : wx();
-       const lx = Object.assign(sx, {
-         id: nx
-       });
-       if (rx.add(xx, lx), -2 === nx) return null;
-       fx && fx(xx);
-       let ex = !Sx;
-       if (lx.type === tx.Element) {
-         ex = ex && !lx.needBlock, delete lx.needBlock;
-         const Hx = Tx.shadowRoot(xx);
-         Hx && zx(Hx) && (lx.isShadowHost = !0)
-       }
-       if ((lx.type === tx.Document || lx.type === tx.Element) && ex) {
-         Ix.headWhitespace && lx.type === tx.Element && "head" === lx.tagName && (mx = !1);
-         const Hx = {
- ... (32 more removed lines; see GitHub link above)
+         _computeDeltaFromMouseWheelLegacyEvent(ee, Me) {
+           let Pe;
+           const Be = .01 * ee * this.wheelDeltaPercentage * Me;
+           return Pe = ee > 0 ? Be / (1 + this.wheelDeltaPercentage) : Be * (1 + this.wheelDeltaPercentage), Pe
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L833-L837` → after: `L1026-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1026-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1026-L1058) · [Before (L833-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L833-L837)

```diff
-         let Px = null;
-         if (ax(xx) && (Px = Tx.shadowRoot(xx)))
-           for (const xx of Array.from(Tx.childNodes(Px))) {
-             const Ox = tH(xx, Hx);
-             Ox && (zx(Px) && (Ox.isShadow = !0), lx.childNodes.push(Ox))
+         attachControl(ee) {
+           ee = re.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = Me => {
+             if (Me.type !== Ue.c.POINTERWHEEL) return;
+             const Pe = Me.event;
+             let Be;
+             const fe = Pe.deltaMode === ae.e.DOM_DELTA_LINE ? 40 : 1,
+               Ee = -Pe.deltaY * fe;
+             if (this.customComputeDeltaFromMouseWheel) Be = this.customComputeDeltaFromMouseWheel(Ee, this, Pe);
+             else if (this.wheelDeltaPercentage) {
+               if (Be = this._computeDeltaFromMouseWheelLegacyEvent(Ee, this.camera.radius), Be > 0) {
+                 const ee = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let Me = this.camera.radius,
+                   Pe = ee + Be;
+                 for (let Be = 0; Be < 20 && !(Me <= Pe) && !(Math.abs(Pe * this.camera.inertia) < .001); Be++) Me -= Pe, Pe *= this.camera.inertia;
+                 Me = (0, Qe.Clamp)(Me, 0, Number.MAX_VALUE), Be = this._computeDeltaFromMouseWheelLegacyEvent(Ee, Me)
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L850-L856` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1061-L1062) · [Before (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L850-L856)

```diff
-         if ("complete" !== Kx) {
-           const rx = setTimeout((() => {
-             hx || (Hx(), hx = !0)
-           }), Ox);
-           return void xx.addEventListener("load", (() => {
-             clearTimeout(rx), hx = !0, Hx()
-           }))
+         getClassName() {
+           return "ArcRotateCameraMouseWheelInput"
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L858-L889` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1064-L1065) · [Before (L858-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L858-L889)

```diff
-         const cx = "about:blank";
-         if (rx.location.href !== cx || xx.src === cx || "" === xx.src) return setTimeout(Hx, 0), xx.addEventListener("load", Hx);
-         xx.addEventListener("load", Hx)
-       }(xx, (() => {
-         const Hx = xx.contentDocument;
-         if (Hx && Wx) {
-           const Ox = tH(Hx, {
-             doc: Hx,
-             mirror: rx,
-             blockClass: Kx,
-             blockSelector: hx,
-             needsMask: Mx,
-             maskTextClass: cx,
-             maskTextSelector: Jx,
-             skipChild: !1,
-             inlineStylesheet: Dx,
- ... (16 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "mousewheel"
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L891-L896` → after: `L1067-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1067-L1070) · [Before (L891-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L891-L896)

```diff
-       }), Yx), lx.type === tx.Element && "link" === lx.tagName && "string" === typeof lx.attributes.rel && ("stylesheet" === lx.attributes.rel || "preload" === lx.attributes.rel && "string" === typeof lx.attributes.href && "css" === Qx(lx.attributes.href)) && function(xx, Hx, Ox) … [truncated]
-         let rx, Kx = !1;
-         try {
-           rx = xx.sheet
-         } catch (cx) {
-           return
+         _updateHitPlane() {
+           const ee = this.camera,
+             Me = ee.target.subtract(ee.position);
+           this._hitPlane = Ae.d.FromPositionAndNormal(ee.target, Me)
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L898-L954` → after: `L1072-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1072-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1072-L1111) · [Before (L898-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L898-L954)

```diff
-         if (rx) return;
-         const hx = setTimeout((() => {
-           Kx || (Hx(), Kx = !0)
-         }), Ox);
-         xx.addEventListener("load", (() => {
-           clearTimeout(hx), Kx = !0, Hx()
-         }))
-       }(xx, (() => {
-         if (Fx) {
-           const Hx = tH(xx, {
-             doc: Ox,
-             mirror: rx,
-             blockClass: Kx,
-             blockSelector: hx,
-             needsMask: Mx,
-             maskTextClass: cx,
- ... (41 more removed lines; see GitHub link above)
+         _getPosition() {
+           const ee = this.camera,
+             Me = ee.oW(),
+             Pe = Me.createPickingRay(Me.pointerX, Me.pointerY, Ne.e.Identity(), ee, !1);
+           0 === ee.targetScreenOffset.x && 0 === ee.targetScreenOffset.y || (this._viewOffset.set(ee.targetScreenOffset.x, ee.targetScreenOffset.y, 0), ee.getViewMatrix().invertToRef(ee._cameraTransformMatrix), this._globalOffset = Ne.v.TransformNormal(this._viewOffset, ee._camer … [truncated]
+           let Be = 0;
+           return this._hitPlane && (Be = Pe.intersectsPlane(this._hitPlane) ?? 0), Pe.origin.addInPlace(Pe.direction.scaleInPlace(Be))
+         }
+         _zoomToMouse(ee) {
+           const Me = this.camera,
+             Pe = 1 - Me.inertia,
+             Be = Me.movement.getFrameIndependentInputScale(Me.inertia);
+           if (Me.lowerRadiusLimit) {
+             const fe = Me.lowerRadiusLimit ?? 0;
+             Me.radius - (this._zoomToMouseRadiusOffset + ee * Be) / Pe < fe && (ee = ((Me.radius - fe) * Pe - this._zoomToMouseRadiusOffset) / Be)
+           }
+ ... (24 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L956-L977` → after: `L1113-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1113-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1113-L1141) · [Before (L956-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L956-L977)

```diff
-           }
-         }
-       };
- 
-     function iH(xx) {
-       return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
-     }
- 
-     function XH(xx) {
-       if (xx.__esModule) return xx;
-       var Hx = xx.default;
-       if ("function" == typeof Hx) {
-         var Ox = function xx() {
-           return this instanceof xx ? Reflect.construct(Hx, arguments, this.constructor) : Hx.apply(this, arguments)
-         };
-         Ox.prototype = Hx.prototype
- ... (6 more removed lines; see GitHub link above)
+           },
+           metadata: Ne
+         }, Fe, ge), (0, Be.j)(null, null, Pe, {
+           kind: "field",
+           name: "zoomToMouseLocation",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "zoomToMouseLocation" in ee,
+             get: ee => ee.zoomToMouseLocation,
+             set: (ee, Me) => {
+               ee.zoomToMouseLocation = Me
+             }
+           },
+           metadata: Ne
+         }, Ke, ie), (0, Be.j)(null, null, Ee, {
+ ... (13 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L979-L981` → after: `L1143-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1143-L1145) · [Before (L979-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L979-L981)

```diff
-           get: function() {
-             return xx[Hx]
-           }
+           configurable: !0,
+           writable: !0,
+           value: Ne
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L983-L1020` → after: `L1147-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1147-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1147-L1178) · [Before (L983-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L983-L1020)

```diff
-       })), Ox
-     }
-     var IH, jH = {
-       exports: {}
-     };
- 
-     function NH() {
-       if (IH) return jH.exports;
-       IH = 1;
-       var xx = String,
-         Hx = function() {
-           return {
-             isColorSupported: !1,
-             reset: xx,
-             bold: xx,
-             dim: xx,
- ... (22 more removed lines; see GitHub link above)
+       })(), ee
+     })();
+     Se.c.ArcRotateCameraMouseWheelInput = oe;
+     var we, Je, Xe = Pe(42895);
+     class le extends Se.e {
+       constructor(ee) {
+         super(ee)
+       }
+       addMouseWheel() {
+         return this.add(new oe), this
+       }
+       addPointers() {
+         return this.add(new be), this
+       }
+       addKeyboard() {
+         return this.add(new ne), this
+ ... (16 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1022-L1074` → after: `L1180-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1180-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1180-L1220) · [Before (L1022-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1022-L1074)

```diff
-         };
-       return jH.exports = Hx(), jH.exports.createColors = Hx, jH.exports
-     }
-     const AH = XH(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var fH, TH;
- 
-     function aH() {
-       if (TH) return fH;
-       TH = 1;
-       let xx = NH(),
-         Hx = AH;
- ... (37 more removed lines; see GitHub link above)
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           button: 0,
+           modifiers: {
+             ctrl: !0
+           },
+           interaction: "pan"
+         }, {
+           source: "pointer",
+           button: 0,
+           interaction: "rotate"
+         }, {
+           source: "pointer",
+ ... (25 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1080-L1081` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1224-L1225) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1080-L1081)

```diff
-     function WO() {
-       return PH || (PH = 1, zO.isClean = Symbol("isClean"), zO.my = Symbol("my")), zO
+     function Ce(ee, Me) {
+       return isNaN(ee) ? Me : ee
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1083-L1111` → after: `L1227-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1227-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1227-L1279) · [Before (L1083-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1083-L1111)

```diff
- 
-     function YO() {
-       if (WH) return zH;
-       WH = 1;
-       const xx = {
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
- ... (13 more removed lines; see GitHub link above)
+     let We = (() => {
+         var ee;
+         let Me, Pe, Fe, Ue, Ke, de, me, Se, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, Ge, Ve, ye, We, Ye, Te, xe, He, qe, ze = Ze.c,
+           pe = [],
+           ce = [],
+           je = [],
+           se = [],
+           he = [],
+           te = [],
+           eM = [],
+           MM = [],
+           PM = [],
+           BM = [],
+           fM = [],
+           EM = [],
+           NM = [],
+ ... (37 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1113-L1123` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1281-L1282) · [Before (L1113-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1113-L1123)

```diff
-         }
-         beforeAfter(xx, Hx) {
-           let Ox;
-           Ox = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === Hx ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
-           let rx = xx.parent,
-             Kx = 0;
-           for (; rx && "root" !== rx.type;) Kx += 1, rx = rx.parent;
-           if (Ox.includes("\n")) {
-             let Hx = this.raw(xx, null, "indent");
-             if (Hx.length)
-               for (let xx = 0; xx < Kx; xx++) Ox += Hx
+           set target(ee) {
+             this.setTarget(ee)
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1125-L1138` → after: `L1284-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1284-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1284-L1285) · [Before (L1125-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1125-L1138)

```diff
-           return Ox
-         }
-         block(xx, Hx) {
-           let Ox, rx = this.raw(xx, "between", "beforeOpen");
-           this.builder(Hx + rx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), Ox = this.raw(xx, "after")) : Ox = this.raw(xx, "after", "emptyBody"), Ox && this.builder(Ox), this.builder("}", xx, "end")
-         }
-         body(xx) {
-           let Hx = xx.nodes.length - 1;
-           for (; Hx > 0 && "comment" === xx.nodes[Hx].type;) Hx -= 1;
-           let Ox = this.raw(xx, "semicolon");
-           for (let rx = 0; rx < xx.nodes.length; rx++) {
-             let Kx = xx.nodes[rx],
-               hx = this.raw(Kx, "before");
-             hx && this.builder(hx), this.stringify(Kx, Hx !== rx || Ox)
+           get targetHost() {
+             return this._targetHost
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1140-L1160` → after: `L1287-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1287-L1288) · [Before (L1140-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1140-L1160)

```diff
-         }
-         comment(xx) {
-           let Hx = this.raw(xx, "left", "commentLeft"),
-             Ox = this.raw(xx, "right", "commentRight");
-           this.builder("/*" + Hx + xx.text + Ox + "*/", xx)
-         }
-         decl(xx, Hx) {
-           let Ox = this.raw(xx, "between", "colon"),
-             rx = xx.prop + Ox + this.rawValue(xx, "value");
-           xx.important && (rx += xx.raws.important || " !important"), Hx && (rx += ";"), this.builder(rx, xx)
-         }
-         document(xx) {
-           this.body(xx)
-         }
-         raw(Hx, Ox, rx) {
-           let Kx;
- ... (5 more removed lines; see GitHub link above)
+           set targetHost(ee) {
+             ee && this.setTarget(ee)
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1162-L1170` → after: `L1290-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1290-L1291) · [Before (L1162-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1162-L1170)

```diff
-           if (!hx) return xx[rx];
-           let cx = Hx.root();
-           if (cx.rawCache || (cx.rawCache = {}), "undefined" !== typeof cx.rawCache[rx]) return cx.rawCache[rx];
-           if ("before" === rx || "after" === rx) return this.beforeAfter(Hx, rx);
-           {
-             let xx = "raw" + ((Jx = rx)[0].toUpperCase() + Jx.slice(1));
-             this[xx] ? Kx = this[xx](cx, Hx) : cx.walk((xx => {
-               if (Kx = xx.raws[Ox], "undefined" !== typeof Kx) return !1
-             }))
+           getTarget() {
+             return this.target
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1172-L1296` → after: `L1293-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1293-L1294) · [Before (L1172-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1172-L1296)

```diff
-           var Jx;
-           return "undefined" === typeof Kx && (Kx = xx[rx]), cx.rawCache[rx] = Kx, Kx
-         }
-         rawBeforeClose(xx) {
-           let Hx;
-           return xx.walk((xx => {
-             if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return Hx = xx.raws.after, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
-           })), Hx && (Hx = Hx.replace(/\S/g, "")), Hx
-         }
-         rawBeforeComment(xx, Hx) {
-           let Ox;
-           return xx.walkComments((xx => {
-             if ("undefined" !== typeof xx.raws.before) return Ox = xx.raws.before, Ox.includes("\n") && (Ox = Ox.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Ox ? Ox = this.raw(Hx, null, "beforeDecl") : Ox && (Ox = Ox.replace(/\S/g, "")), Ox
-         }
-         rawBeforeDecl(xx, Hx) {
- ... (109 more removed lines; see GitHub link above)
+           get position() {
+             return this._position
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1298-L1343` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1296-L1297) · [Before (L1298-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1298-L1343)

```diff
-           return xx
-         }
-         after(xx) {
-           return this.parent.insertAfter(this, xx), this
-         }
-         assign() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let Hx in xx) this[Hx] = xx[Hx];
-           return this
-         }
-         before(xx) {
-           return this.parent.insertBefore(this, xx), this
-         }
-         cleanRaws(xx) {
-           delete this.raws.before, delete this.raws.after, xx || delete this.raws.between
-         }
- ... (30 more removed lines; see GitHub link above)
+           set position(ee) {
+             this.setPosition(ee)
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1345-L1350` → after: `L1299-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1299-L1300) · [Before (L1345-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1345-L1350)

```diff
-           return new Ox(xx)
-         }
-         getProxyProcessor() {
-           return {
-             get: (xx, Hx) => "proxyOf" === Hx ? xx : "root" === Hx ? () => xx.root().toProxy() : xx[Hx],
-             set: (xx, Hx, Ox) => (xx[Hx] === Ox || (xx[Hx] = Ox, "prop" !== Hx && "value" !== Hx && "name" !== Hx && "params" !== Hx && "important" !== Hx && "text" !== Hx || xx.markDirty()), !0)
+           set upVector(ee) {
+             this._upToYMatrix || (this._yToUpMatrix = new Ne.e, this._upToYMatrix = new Ne.e, this._upVector = Ne.v.Zero()), ee.normalize(), this._upVector.tV(ee), this.setMatUp()
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1352-L1357` → after: `L1302-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1302-L1303) · [Before (L1352-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1352-L1357)

```diff
-         }
-         markDirty() {
-           if (this[xx]) {
-             this[xx] = !1;
-             let Hx = this;
-             for (; Hx = Hx.parent;) Hx[xx] = !1
+           get upVector() {
+             return this._upVector
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1359-L1369` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1305-L1306) · [Before (L1359-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1359-L1369)

```diff
-         }
-         next() {
-           if (!this.parent) return;
-           let xx = this.parent.index(this);
-           return this.parent.nodes[xx + 1]
-         }
-         positionBy(xx, Hx) {
-           let Ox = this.source.start;
-           if (xx.index) Ox = this.positionInside(xx.index, Hx);
-           else if (xx.word) {
-             let rx = (Hx = this.toString()).indexOf(xx.word); - 1 !== rx && (Ox = this.positionInside(rx, Hx))
+           setMatUp() {
+             Ne.e.RotationAlignToRef(Ne.v.UpReadOnly, this._upVector, this._yToUpMatrix), Ne.e.RotationAlignToRef(this._upVector, Ne.v.UpReadOnly, this._upToYMatrix)
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1371-L1380` → after: `L1308-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1308-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1308-L1312) · [Before (L1371-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1371-L1380)

```diff
-           return Ox
-         }
-         positionInside(xx, Hx) {
-           let Ox = Hx || this.toString(),
-             rx = this.source.start.column,
-             Kx = this.source.start.line;
-           for (let hx = 0; hx < xx; hx++) "\n" === Ox[hx] ? (rx = 1, Kx += 1) : rx += 1;
-           return {
-             column: rx,
-             line: Kx
+           get inertialAlphaOffset() {
+             if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
+             const ee = this.movement.rotationDeltaCurrentFrame.x;
+             return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1382-L1415` → after: `L1314-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1314-L1315) · [Before (L1382-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1382-L1415)

```diff
-         }
-         prev() {
-           if (!this.parent) return;
-           let xx = this.parent.index(this);
-           return this.parent.nodes[xx - 1]
-         }
-         rangeBy(xx) {
-           let Hx = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             Ox = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: Hx.column + 1,
- ... (18 more removed lines; see GitHub link above)
+           set inertialAlphaOffset(ee) {
+             this._inertialAlphaOffset = ee, 0 === ee && this.movement.resetRotationVelocity()
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1417-L1430` → after: `L1317-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1317-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1317-L1321) · [Before (L1417-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1417-L1430)

```diff
-         }
-         raw(xx, Hx) {
-           return (new rx).raw(this, xx, Hx)
-         }
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
-         }
-         replaceWith() {
-           if (this.parent) {
-             let rx = this,
-               Kx = !1;
-             for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-             for (let xx of Hx) xx === this ? Kx = !0 : Kx ? (this.parent.insertAfter(rx, xx), rx = xx) : this.parent.insertBefore(rx, xx);
-             Kx || this.remove()
+           get inertialBetaOffset() {
+             if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
+             const ee = this.movement.rotationDeltaCurrentFrame.y;
+             return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
```

#### 61. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1432-L1457` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1323-L1324) · [Before (L1432-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1432-L1457)

```diff
-           return this
-         }
-         root() {
-           let xx = this;
-           for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
-           return xx
-         }
-         toJSON(xx, Hx) {
-           let Ox = {},
-             rx = null == Hx;
-           Hx = Hx || new Map;
-           let Kx = 0;
-           for (let hx in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, hx)) continue;
-             if ("parent" === hx || "proxyCache" === hx) continue;
-             let xx = this[hx];
- ... (10 more removed lines; see GitHub link above)
+           set inertialBetaOffset(ee) {
+             this._inertialBetaOffset = ee, 0 === ee && this.movement.resetRotationVelocity()
```

#### 62. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1459-L1520` → after: `L1326-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1326-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1326-L1330) · [Before (L1459-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1459-L1520)

```diff
-           return rx && (Ox.inputs = [...Hx.keys()].map((xx => xx.toJSON()))), Ox
-         }
-         toProxy() {
-           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
-         }
-         toString() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx;
-           xx.stringify && (xx = xx.stringify);
-           let Hx = "";
-           return xx(this, (xx => {
-             Hx += xx
-           })), Hx
-         }
-         warn(xx, Hx, Ox) {
-           let rx = {
-             node: this
- ... (46 more removed lines; see GitHub link above)
+           get inertialRadiusOffset() {
+             if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
+             if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
+             const ee = this.movement.zoomDeltaCurrentFrame;
+             return Math.abs(ee) < this._rotationEpsilon ? 0 : ee
```

#### 63. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1522-L1595` → after: `L1332-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1332-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1332-L1333) · [Before (L1522-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1522-L1595)

```diff
-         }
-       }, MH
-     }
- 
-     function bO() {
-       if (sH) return mH;
-       sH = 1;
-       let {
-         SourceMapConsumer: xx,
-         SourceMapGenerator: Hx
-       } = AH, {
-         existsSync: Ox,
-         readFileSync: rx
-       } = AH, {
-         dirname: Kx,
-         join: hx
- ... (58 more removed lines; see GitHub link above)
+           set inertialRadiusOffset(ee) {
+             this._inertialRadiusOffset = ee, 0 === ee && this.movement.resetZoomVelocity()
```

#### 64. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1597-L1633` → after: `L1335-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1335-L1336) · [Before (L1597-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1597-L1633)

```diff
-         }
-         startWith(xx, Hx) {
-           return !!xx && xx.substr(0, Hx.length) === Hx
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
-         }
-       }
-       return mH = cx, cx.default = cx, mH
-     }
- 
-     function MO() {
-       if (lH) return nH;
-       lH = 1;
-       let {
-         SourceMapConsumer: xx,
- ... (21 more removed lines; see GitHub link above)
+           get panningInertia() {
+             return this._panningInertia
```

#### 65. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1635-L1652` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1338-L1339) · [Before (L1635-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1635-L1652)

```diff
-           this.file || (this.id = "<input css " + cx(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(xx, Hx, Ox) {
-           let Kx, hx, cx, Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (Hx && "object" === typeof Hx) {
-             let xx = Hx,
-               rx = Ox;
-             if ("number" === typeof xx.offset) {
-               let rx = this.fromOffset(xx.offset);
-               Hx = rx.line, Ox = rx.col
-             } else Hx = xx.line, Ox = xx.column;
-             if ("number" === typeof rx.offset) {
-               let xx = this.fromOffset(rx.offset);
-               hx = xx.line, cx = xx.col
-             } else hx = rx.line, cx = rx.column
-           } else if (!Ox) {
- ... (2 more removed lines; see GitHub link above)
+           set panningInertia(ee) {
+             this._panningInertia = ee, this.movement && (this.movement.panInertia = ee)
```

#### 66. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1654-L1683` → after: `L1341-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1341-L1342) · [Before (L1654-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1654-L1683)

```diff
-           let Sx = this.origin(Hx, Ox, hx, cx);
-           return Kx = Sx ? new tx(xx, void 0 === Sx.endLine ? Sx.line : {
-             column: Sx.column,
-             line: Sx.line
-           }, void 0 === Sx.endLine ? Sx.column : {
-             column: Sx.endColumn,
-             line: Sx.endLine
-           }, Sx.source, Sx.file, Jx.plugin) : new tx(xx, void 0 === hx ? Hx : {
-             column: Ox,
-             line: Hx
-           }, void 0 === hx ? Ox : {
-             column: cx,
-             line: hx
-           }, this.css, this.file, Jx.plugin), Kx.input = {
-             column: Ox,
-             endColumn: cx,
- ... (14 more removed lines; see GitHub link above)
+           get inertia() {
+             return this._inertia
```

#### 67. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1685-L1698` → after: `L1344-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1344-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1344-L1345) · [Before (L1685-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1685-L1698)

```diff
-           Hx = Ox[Ox.length - 1];
-           let rx = 0;
-           if (xx >= Hx) rx = Ox.length - 1;
-           else {
-             let Hx, Kx = Ox.length - 2;
-             for (; rx < Kx;)
-               if (Hx = rx + (Kx - rx >> 1), xx < Ox[Hx]) Kx = Hx - 1;
-               else {
-                 if (!(xx >= Ox[Hx + 1])) {
-                   rx = Hx;
-                   break
-                 }
-                 rx = Hx + 1
-               }
+           set inertia(ee) {
+             this._inertia = ee, this.movement && (this.movement.rotationInertia = ee, this.movement.zoomInertia = ee)
```

#### 68. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1700-L1702` → after: `L1347-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1347-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1347-L1349) · [Before (L1700-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1700-L1702)

```diff
-           return {
-             col: xx - Ox[rx] + 1,
-             line: rx + 1
+           get angularSensibilityX() {
+             const ee = this.inputs.attached.pointers;
+             return ee ? ee.angularSensibilityX : 0
```

#### 69. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1704-L1729` → after: `L1351-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1351-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1351-L1353) · [Before (L1704-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1704-L1729)

```diff
-         }
-         mapResolve(xx) {
-           return /^\w+:\/\//.test(xx) ? xx : hx(this.map.consumer().sourceRoot || this.map.root || ".", xx)
-         }
-         origin(xx, Hx, hx, cx) {
-           if (!this.map) return !1;
-           let Jx, tx, Sx = this.map.consumer(),
-             Dx = Sx.originalPositionFor({
-               column: Hx,
-               line: xx
-             });
-           if (!Dx.source) return !1;
-           "number" === typeof hx && (Jx = Sx.originalPositionFor({
-             column: cx,
-             line: hx
-           })), tx = Kx(Dx.source) ? rx(Dx.source) : new URL(Dx.source, this.map.consumer().sourceRoot || rx(this.map.mapFile));
- ... (10 more removed lines; see GitHub link above)
+           set angularSensibilityX(ee) {
+             const Me = this.inputs.attached.pointers;
+             Me && (Me.angularSensibilityX = ee)
```

#### 70. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1731-L1776` → after: `L1355-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1355-L1357) · [Before (L1731-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1731-L1776)

```diff
-           let ix = Sx.sourceContentFor(Dx.source);
-           return ix && (ox.source = ix), ox
-         }
-         toJSON() {
-           let xx = {};
-           for (let Hx of ["hasBOM", "css", "file", "id"]) null != this[Hx] && (xx[Hx] = this[Hx]);
-           return this.map && (xx.map = {
-             ...this.map
-           }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
-         }
-         get from() {
-           return this.file || this.id
-         }
-       }
-       return nH = Xx, Xx.default = Xx, Jx && Jx.registerInput && Jx.registerInput(Xx), nH
-     }
- ... (30 more removed lines; see GitHub link above)
+           get angularSensibilityY() {
+             const ee = this.inputs.attached.pointers;
+             return ee ? ee.angularSensibilityY : 0
```

#### 71. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1778-L1792` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1359-L1361) · [Before (L1778-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1778-L1792)

```diff
-         }
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let xx;
-               for (let Hx = this.root.nodes.length - 1; Hx >= 0; Hx--) xx = this.root.nodes[Hx], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hx)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), Sx && tx && this.isMap()) return this.generateMap();
-           {
-             let xx = "";
-             return this.stringify(this.root, (Hx => {
-               xx += Hx
-             })), [xx]
+           set angularSensibilityY(ee) {
+             const Me = this.inputs.attached.pointers;
+             Me && (Me.angularSensibilityY = ee)
```

#### 72. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1794-L1901` → after: `L1363-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1363-L1365) · [Before (L1794-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1794-L1901)

```diff
-         }
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let xx = this.previous()[0].consumer();
-             xx.file = this.outputFile(), this.map = Hx.fromSourceMap(xx, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new Hx({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
- ... (92 more removed lines; see GitHub link above)
+           get pinchPrecision() {
+             const ee = this.inputs.attached.pointers;
+             return ee ? ee.pinchPrecision : 0
```

#### 73. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1903-L1915` → after: `L1367-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1367-L1369) · [Before (L1903-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1903-L1915)

```diff
-         }
-         sourcePath(xx) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(xx.source.input.from) : this.toUrl(this.path(xx.source.input.from))
-         }
-         toBase64(xx) {
-           return Buffer ? Buffer.from(xx).toString("base64") : window.btoa(unescape(encodeURIComponent(xx)))
-         }
-         toFileUrl(xx) {
-           let Hx = this.memoizedFileURLs.get(xx);
-           if (Hx) return Hx;
-           if (cx) {
-             let Hx = cx(xx).toString();
-             return this.memoizedFileURLs.set(xx, Hx), Hx
+           set pinchPrecision(ee) {
+             const Me = this.inputs.attached.pointers;
+             Me && (Me.pinchPrecision = ee)
```

#### 74. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1917-L10142` → after: `L1371-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1371-L1373) · [Before (L1917-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L1917-L10142)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
-         }
-         toUrl(xx) {
-           let Hx = this.memoizedURLs.get(xx);
-           if (Hx) return Hx;
-           "\\" === hx && (xx = xx.replace(/\\/g, "/"));
-           let Ox = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(xx, Ox), Ox
-         }
-       }
-     }
- 
-     function mO() {
-       if (RH) return EH;
-       RH = 1;
-       let xx = uO();
- ... (8210 more removed lines; see GitHub link above)
+           get pinchDeltaPercentage() {
+             const ee = this.inputs.attached.pointers;
+             return ee ? ee.pinchDeltaPercentage : 0
```

#### 75. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10144-L10230` → after: `L1375-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1375-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1375-L1459) · [Before (L10144-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10144-L10230)

```diff
-         }
-       },
-       Kt = "[replayer]",
-       ht = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function ct(xx) {
-       return xx.type == dc.IncrementalSnapshot && (xx.data.source == Gc.TouchMove || xx.data.source == Gc.MouseInteraction && xx.data.type == bc.TouchStart)
-     }
-     class Jt {
-       constructor(xx, Hx) {
-         var Ox = this;
- ... (71 more removed lines; see GitHub link above)
+           set pinchDeltaPercentage(ee) {
+             const Me = this.inputs.attached.pointers;
+             Me && (Me.pinchDeltaPercentage = ee)
+           }
+           get useNaturalPinchZoom() {
+             const ee = this.inputs.attached.pointers;
+             return !!ee && ee.useNaturalPinchZoom
+           }
+           set useNaturalPinchZoom(ee) {
+             const Me = this.inputs.attached.pointers;
+             Me && (Me.useNaturalPinchZoom = ee)
+           }
+           get panningSensibility() {
+             const ee = this.inputs.attached.pointers;
+             return ee ? ee.panningSensibility : 0
+           }
+ ... (69 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10233-L10284` → after: `L1462-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1462-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1462-L1465) · [Before (L10233-L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10233-L10284)

```diff
-               const Kx = Ox.service.state.context.events.length - 1;
-               if (!Ox.config.liveMode && xx === Ox.service.state.context.events[Kx]) {
-                 const Hx = () => {
-                   Kx < Ox.service.state.context.events.length - 1 || (Ox.backToNormal(), Ox.service.send("END"), Ox.emitter.emit(sc.Finish))
-                 };
-                 let rx = 50;
-                 xx.type === dc.IncrementalSnapshot && xx.data.source === Gc.MouseMove && xx.data.positions.length && (rx += Math.max(0, -xx.data.positions[0].timeOffset)), setTimeout(Hx, rx)
-               }
-               Ox.emitter.emit(sc.EventCast, xx)
-             }
-           })), !(null == Hx ? void 0 : Hx.liveMode) && xx.length < 2) throw new Error("Replayer need at least 2 events.");
-         const rx = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
- ... (36 more removed lines; see GitHub link above)
+             !ee && Pe ? Me.inputMap.splice(Me.inputMap.indexOf(Pe), 1) : ee && !Pe && Me.addEntry({
+               source: "keyboard",
+               modifiers: {
+                 ctrl: !0
```

#### 77. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10286-L10304` → after: `L1467-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1467-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1467-L1471) · [Before (L10286-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10286-L10304)

```diff
-               afterAppend: (xx, Hx) => {
-                 for (const Ox of this.config.plugins || []) Ox.onBuild && Ox.onBuild(xx, {
-                   id: Hx,
-                   replayer: this
-                 })
-               }
-             };
-             if (this.iframe.contentDocument) try {
-               Ah(this.iframe.contentDocument, this.virtualDom, Ox, this.virtualDom.mirror)
-             } catch (xx) {
-               this.warn(xx)
-             }
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const xx in this.legacy_missingNodeRetryMap) try {
-                 const Hx = this.legacy_missingNodeRetryMap[xx],
-                   rx = Th(Hx.node, this.mirror, this.virtualDom.mirror);
- ... (3 more removed lines; see GitHub link above)
+               interaction: "pan"
+             });
+             const Be = Me.getEntry("pointer", "pan", {
+               modifiers: {
+                 ctrl: !0
```

#### 78. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10306-L10310` → after: `L1473-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1473-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1473-L1481) · [Before (L10306-L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10306-L10310)

```diff
-             this.constructedStyleMutations.forEach((xx => {
-               this.applyStyleSheetMutation(xx)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((xx => {
-               this.applyAdoptedStyleSheet(xx)
-             })), this.adoptedStyleSheets = []
+             });
+             !ee && Be ? Me.inputMap.splice(Me.inputMap.indexOf(Be), 1) : ee && !Be && Me.addEntry({
+               source: "pointer",
+               button: 0,
+               modifiers: {
+                 ctrl: !0
+               },
+               interaction: "pan"
+             })
```

#### 79. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10312-L10314` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1483-L1484) · [Before (L10312-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10312-L10314)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [xx, Hx] = this.lastMouseDownEvent;
-             xx.dispatchEvent(Hx)
+           get _panningMouseButton() {
+             return this._panningMouseButtonInternal
```

#### 80. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10316-L10368` → after: `L1486-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1486-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1486-L1491) · [Before (L10316-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10316-L10368)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(sc.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const Kx = new bJ([], {
-           speed: this.config.speed
-         });
-         this.service = BJ({
-           events: xx.map((xx => Hx && Hx.unpackFn ? Hx.unpackFn(xx) : xx)).sort(((xx, Hx) => xx.timestamp - Hx.timestamp)),
-           timer: Kx,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (37 more removed lines; see GitHub link above)
+           set _panningMouseButton(ee) {
+             this._panningMouseButtonInternal = ee;
+             const Me = this.movement.input.getEntry("pointer", "pan", {
+               modifiers: {}
+             });
+             Me && (Me.button = ee)
```

#### 81. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10370-L10380` → after: `L1493-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1493-L1494) · [Before (L10370-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10370-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (xx, Hx) => {
-               "payload" in Hx && xx.timer.setSpeed(Hx.payload.speed)
-             },
-             recordSpeed: eJ({
-               normalSpeed: xx => xx.timer.speed
-             }),
-             restoreSpeed: xx => {
-               xx.timer.setSpeed(xx.normalSpeed)
-             }
+           get isInterpolating() {
+             return this._isInterpolating
```

#### 82. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10382-L10427` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1496-L1497) · [Before (L10382-L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10382-L10427)

```diff
-         })), this.speedService.start(), this.speedService.subscribe((xx => {
-           this.emitter.emit(sc.StateChange, {
-             speed: xx
-           })
-         })), this.mediaManager = new xt({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
-           getCurrentTime: this.getCurrentTime.bind(this)
-         });
-         const cx = this.service.state.context.events.find((xx => xx.type === dc.Meta)),
-           Jx = this.service.state.context.events.find((xx => xx.type === dc.FullSnapshot));
-         if (cx) {
-           const {
-             width: xx,
- ... (30 more removed lines; see GitHub link above)
+           get bouncingBehavior() {
+             return this._bouncingBehavior
```

#### 83. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10429-L10461` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1499-L1500) · [Before (L10429-L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10429-L10461)

```diff
-         }), "undefined" !== typeof xx.mouseTail && (!1 === xx.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
-       }
-       getMetaData() {
-         const xx = this.service.state.context.events[0],
-           Hx = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: xx.timestamp,
-           endTime: Hx.timestamp,
-           totalTime: Hx.timestamp - xx.timestamp
-         }
-       }
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
-       }
-       getTimeOffset() {
-         const {
- ... (17 more removed lines; see GitHub link above)
+           get useBouncingBehavior() {
+             return null != this._bouncingBehavior
```

#### 84. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10463-L10484` → after: `L1502-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1502-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1502-L1503) · [Before (L10463-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10463-L10484)

```diff
-         }), null == (Ox = null == (Hx = this.iframe.contentDocument) ? void 0 : Hx.getElementsByTagName("html")[0]) || Ox.classList.remove("rrweb-paused"), this.emitter.emit(sc.Start)
-       }
-       pause(xx) {
-         var Hx, Ox;
-         void 0 === xx && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof xx && (this.play(xx), this.service.send({
-           type: "PAUSE"
-         })), null == (Ox = null == (Hx = this.iframe.contentDocument) ? void 0 : Hx.getElementsByTagName("html")[0]) || Ox.classList.add("rrweb-paused"), this.emitter.emit(sc.Pause)
-       }
-       resume() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(xx), this.emitter.emit(sc.Resume)
-       }
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(sc.Destroy)
- ... (6 more removed lines; see GitHub link above)
+           set useBouncingBehavior(ee) {
+             ee !== this.useBouncingBehavior && (ee ? (this._bouncingBehavior = new Oe, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
```

#### 85. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10486-L10493` → after: `L1505-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1505-L1506) · [Before (L10486-L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10486-L10493)

```diff
-         })
-       }
-       addEvent(xx) {
-         const Hx = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
-         ct(Hx) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: Hx
+           get framingBehavior() {
+             return this._framingBehavior
```

#### 86. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10495-L10547` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1508-L1509) · [Before (L10495-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10495-L10547)

```diff
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
-       resetCache() {
-         this.cache = kO()
-       }
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var Hx;
-           if (!xx.root.isConnected) throw new Error(yO);
-           const Ox = xx.root.ownerDocument.createElement("iframe");
- ... (37 more removed lines; see GitHub link above)
+           get useFramingBehavior() {
+             return null != this._framingBehavior
```

#### 87. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10549-L10573` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1511-L1512) · [Before (L10549-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10549-L10573)

```diff
-           of Ox) this.attachDocumentToIframe(Jx, tx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== Jx));
-         const {
-           documentElement: hx,
-           head: cx
-         } = this.iframe.contentDocument;
-         this.insertStyleRules(hx, cx), rx.forEach((xx => Ht(xx))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(sc.FullsnapshotRebuilded, xx), Hx || this.waitForStylesheetLoad … [truncated]
-       }
-       insertStyleRules(xx, Hx) {
-         var Ox;
-         const rx = (Kx = this.config.blockClass, [`.${Kx} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var Kx;
-         if (this.config.pauseAnimation && rx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), rx.length)
-           if (this.usingVirtualDom) {
-             const Ox = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(Ox, eh(Ox, this.virtualDom.unserializedId)), xx.insertBefore(Ox, Hx), Ox.rules.push({
-               source: Gc.StyleSheetRule,
- ... (9 more removed lines; see GitHub link above)
+           set useFramingBehavior(ee) {
+             ee !== this.useFramingBehavior && (ee ? (this._framingBehavior = new Re, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
```

#### 88. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10575-L10606` → after: `L1514-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1514-L1515) · [Before (L10575-L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10575-L10606)

```diff
-       }
-       attachDocumentToIframe(xx, Hx) {
-         const Ox = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           rx = [],
-           Kx = new Set,
-           hx = (xx, hx) => {
-             "DIALOG" === xx.nodeName && Kx.add(xx), this.collectIframeAndAttachDocument(rx, xx);
-             const cx = Ox.getMeta(xx);
-             if ((null == cx ? void 0 : cx.type) === nc.Element && "HTML" === (null == cx ? void 0 : cx.tagName.toUpperCase())) {
-               const {
-                 documentElement: xx,
-                 head: Ox
-               } = Hx.contentDocument;
-               this.insertStyleRules(xx, Ox)
-             }
-             if (!this.usingVirtualDom)
- ... (16 more removed lines; see GitHub link above)
+           get autoRotationBehavior() {
+             return this._autoRotationBehavior
```

#### 89. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10608-L10672` → after: `L1517-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1517-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1517-L1607) · [Before (L10608-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10608-L10672)

```diff
-           of rx) this.attachDocumentToIframe(cx, Jx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== cx));
-         Kx.forEach((xx => Ht(xx)))
-       }
-       collectIframeAndAttachDocument(xx, Hx) {
-         if (jc(Hx, this.mirror)) {
-           const Ox = this.newDocumentQueue.find((xx => xx.parentId === this.mirror.getId(Hx)));
-           Ox && xx.push({
-             mutationInQueue: Ox,
-             builtNode: Hx
-           })
-         }
-       }
-       waitForStylesheetLoad() {
-         var xx;
-         const Hx = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
-         if (Hx) {
- ... (49 more removed lines; see GitHub link above)
+           get useAutoRotationBehavior() {
+             return null != this._autoRotationBehavior
+           }
+           set useAutoRotationBehavior(ee) {
+             ee !== this.useAutoRotationBehavior && (ee ? (this._autoRotationBehavior = new ie, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
+           }
+           constructor(ee, Me, Pe, fe, Qe, Fe) {
+             var ge;
+             let Ue = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+             super(ee, Ne.v.Zero(), Fe, Ue), ge = this, this.alpha = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, void 0)), this.beta = ((0, Be.m)(this, je), (0, Be.m)(this, se, void 0)), this.radius = ((0, Be.m)(this, he), (0, Be.m)(this, te, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
+               let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               Pe ? (ge.setPosition(Me), ge.Ak && ge.Ak(Pe)) : ge._previousPosition.tV(ge._position);
+               const Be = Math.cos(ge.alpha),
+                 fe = Math.sin(ge.alpha),
+                 Ee = Math.cos(ge.beta);
+               let Ne = Math.sin(ge.beta);
+ ... (75 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10686-L10698` → after: `L1610-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1610-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1610-L1722) · [Before (L10686-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10686-L10698)

```diff
-         }
-       }
-       applyIncremental(xx, Hx) {
-         var Ox, rx, Kx;
-         const {
-           data: hx
-         } = xx;
-         switch (hx.source) {
-           case Gc.Mutation:
-             try {
-               this.applyMutation(hx, Hx)
-             } catch (cx) {
-               this.warn(`Exception in mutation ${cx.message||cx}`, hx)
+           _checkInputs() {
+             if (this._collisionTriggered) return;
+             this.inputs.checkInputs();
+             let ee = !1;
+             this.movement.computeCurrentFrameDeltas();
+             const Me = this.movement.rotationDeltaCurrentFrame,
+               Pe = this.movement.zoomDeltaCurrentFrame,
+               Be = this.movement.panDeltaCurrentFrame;
+             if (0 === Me.x && 0 === Me.y && 0 === Pe && 0 === Be.x && 0 === Be.y || (ee = !0, 0 === Me.x && 0 === Me.y && 0 === Pe || this._applyRotationAndZoomDelta(Me.x, Me.y, Pe), 0 === Be.x && 0 === Be.y || this._applyPanDelta(Be.x, Be.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
+               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
+               const Me = this._panningEpsilon;
+               Math.abs(this.inertialPanningX) < Me && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Me && (this.inertialPanningY = 0), ee = !0
+             }
+             if (ee) this.stopInterpolation();
+             else if (this._isInterpolating) {
+               let ee = !1;
+ ... (97 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10700-L10756` → after: `L1724-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1724-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1724-L1734) · [Before (L10700-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10700-L10756)

```diff
-             break;
-           case Gc.Drag:
-           case Gc.TouchMove:
-           case Gc.MouseMove:
-             if (Hx) {
-               const xx = hx.positions[hx.positions.length - 1];
-               this.mousePos = {
-                 x: xx.x,
-                 y: xx.y,
-                 id: xx.id,
-                 debugData: hx
-               }
-             } else hx.positions.forEach((Ox => {
-               const rx = {
-                 doAction: () => {
-                   this.moveAndHover(Ox.x, Ox.y, Ox.id, Hx, hx)
- ... (41 more removed lines; see GitHub link above)
+             this.DK = ge.c.Center(Me), Be || (this.maxZ = 2 * Pe)
+           }
+           createRigCamera(Me, Pe) {
+             let Be = 0;
+             switch (this.cameraRigMode) {
+               case ue.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case ue.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case ue.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case ue.d.RIG_MODE_VR:
+                 Be = this._cameraRigParams.stereoHalfAngle * (0 === Pe ? 1 : -1);
```

#### 92. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10758-L10759` → after: `L1736-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1736-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1736-L1751) · [Before (L10758-L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10758-L10759)

```diff
-               case bc.TouchCancel:
-                 Hx ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
+               case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 Be = this._cameraRigParams.stereoHalfAngle * (0 === Pe ? -1 : 1)
+             }
+             const fe = new ee(Me, this.alpha + Be, this.beta, this.radius, this.DK, this.oW());
+             return fe._cameraRigParams = {}, fe.isRigCamera = !0, fe.rigParent = this, fe.upVector = this.upVector, fe.mode = this.mode, fe.orthoLeft = this.orthoLeft, fe.orthoRight = this.orthoRight, fe.orthoBottom = this.orthoBottom, fe.orthoTop = this.orthoTop, fe
+           }
+           _updateRigCameras() {
+             const ee = this._rigCameras[0],
+               Me = this._rigCameras[1];
+             switch (ee.beta = Me.beta = this.beta, this.cameraRigMode) {
+               case ue.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case ue.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case ue.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case ue.d.RIG_MODE_VR:
+                 ee.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, Me.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
```

#### 93. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10761-L10764` → after: `L1753-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1753-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L1753-L2165) · [Before (L10761-L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10761-L10764)

```diff
-               default:
-                 Ox.dispatchEvent(xx)
-             }
-             break
+               case ue.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 ee.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, Me.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
+             }
+             super._updateRigCameras()
+           }
+           _calculateLowerRadiusFromModelBoundingSphere(ee, Me) {
+             let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             const Be = Ne.v.Distance(ee, Me),
+               fe = this.oW().xd().getAspectRatio(this),
+               Ee = Math.tan(this.fov / 2),
+               Qe = Ee * fe,
+               Fe = .5 * Be * Pe,
+               ge = Fe * Math.sqrt(1 + 1 / (Qe * Qe)),
+               Ue = Fe * Math.sqrt(1 + 1 / (Ee * Ee));
+             return Math.max(ge, Ue)
+           }
+ ... (397 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10766-L10804` → after: `L2167-L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2167-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2167-L2168) · [Before (L10766-L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10766-L10804)

```diff
-           case Gc.Scroll:
-             if (-1 === hx.id) break;
-             if (this.usingVirtualDom) {
-               const xx = this.virtualDom.mirror.qKx(hx.id);
-               if (!xx) return this.debugNodeNotFound(hx, hx.id);
-               xx.scrollData = hx;
-               break
-             }
-             this.applyScroll(hx, Hx);
-             break;
-           case Gc.ViewportResize:
-             this.emitter.emit(sc.Resize, {
-               width: hx.width,
-               height: hx.height
-             });
-             break;
- ... (23 more removed lines; see GitHub link above)
+           _buildUniformLayout() {
+             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniform … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10806-L10858` → after: `L2170-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2170-L2171) · [Before (L10806-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10806-L10858)

```diff
-           case Gc.StyleSheetRule:
-           case Gc.StyleDeclaration:
-             this.usingVirtualDom ? hx.styleId ? this.constructedStyleMutations.push(hx) : hx.id && (null == (rx = this.virtualDom.mirror.qKx(hx.id)) || rx.rules.push(hx)) : this.applyStyleSheetMutation(hx);
-             break;
-           case Gc.CanvasMutation:
-             if (!this.config.UNSAFE_replayCanvas) return;
-             if (this.usingVirtualDom) {
-               const Hx = this.virtualDom.mirror.qKx(hx.id);
-               if (!Hx) return this.debugNodeNotFound(hx, hx.id);
-               Hx.canvasMutations.push({
-                 event: xx,
-                 mutation: hx
-               })
-             } else {
-               const Hx = this.mirror.qKx(hx.id);
-               if (!Hx) return this.debugNodeNotFound(hx, hx.id);
- ... (37 more removed lines; see GitHub link above)
+           getClassName() {
+             return "HemisphericLight"
```

#### 96. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10860-L10871` → after: `L2173-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2173-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2173-L2174) · [Before (L10860-L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10860-L10871)

```diff
-         const Ox = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         xx.removes = xx.removes.filter((Hx => !!Ox.qKx(Hx.id) || (this.warnNodeNotFound(xx, Hx.id), !1))), xx.removes.forEach((Hx => {
-           var rx;
-           const Kx = Ox.qKx(Hx.id);
-           if (!Kx) return;
-           let hx = Ox.qKx(Hx.parentId);
-           if (!hx) return this.warnNodeNotFound(xx, Hx.parentId);
-           if (Hx.isShadow && fc(hx) && (hx = hx.shadowRoot), Ox.removeNodeFromMap(Kx), hx) try {
-             hx.removeChild(Kx), this.usingVirtualDom && "#text" === Kx.nodeName && "STYLE" === hx.nodeName && (null == (rx = hx.rules) ? void 0 : rx.length) > 0 && (hx.rules = [])
-           } catch (Jx) {
-             if (!(Jx instanceof DOMException)) throw Jx;
-             this.warn("parent could not remove child in mutation", hx, Kx, xx)
+           setDirectionToTarget(ee) {
+             return this.direction = Ee.v.Normalize(ee.subtract(Ee.v.Zero())), this.direction
```

#### 97. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10873-L10941` → after: `L2176-L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2176-L2177) · [Before (L10873-L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10873-L10941)

```diff
-         }));
-         const rx = {
-             ...this.legacy_missingNodeRetryMap
-           },
-           Kx = [],
-           hx = xx => {
-             var Hx, hx;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let cx = Ox.qKx(xx.parentId);
-             if (!cx) return xx.node.type === nc.Document ? this.newDocumentQueue.push(xx) : Kx.push(xx);
-             xx.node.isShadow && (fc(cx) || cx.attachShadow({
-               mode: "open"
-             }), cx = cx.shadowRoot);
-             let Jx = null,
-               tx = null;
-             if (xx.previousId && (Jx = Ox.qKx(xx.previousId)), xx.nextId && (tx = Ox.qKx(xx.nextId)), (xx => {
- ... (53 more removed lines; see GitHub link above)
+           getShadowGenerator() {
+             return null
```

#### 98. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10943-L10946` → after: `L2179-L2181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2179-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2179-L2181) · [Before (L10943-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10943-L10946)

```diff
-           for (const Hx of xx) {
-             Ox.qKx(Hx.value.parentId) ? Ic(Hx, (xx => {
-               hx(xx)
-             })) : this.debug("Drop resolve tree since there is no parent for the root node.", Hx)
+           transferToEffect(ee, Me) {
+             const Pe = Ee.v.Normalize(this.direction);
+             return this._uniformBuffer.updateFloat4("vLightData", Pe.x, Pe.y, Pe.z, 0, Me), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Me), this
```

#### 99. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10948-L10954` → after: `L2183-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2183-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2183-L2185) · [Before (L10948-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10948-L10954)

```diff
-         }
-         Object.keys(rx).length && Object.assign(this.legacy_missingNodeRetryMap, rx), Pc(xx.texts).forEach((Hx => {
-           var rx;
-           const Kx = Ox.qKx(Hx.id);
-           if (!Kx) {
-             if (xx.removes.find((xx => xx.id === Hx.id))) return;
-             return this.warnNodeNotFound(xx, Hx.id)
+           transferToNodeMaterialEffect(ee, Me) {
+             const Pe = Ee.v.Normalize(this.direction);
+             return ee.setFloat3(Me, Pe.x, Pe.y, Pe.z), this
```

#### 100. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10956-L10959` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2187-L2188) · [Before (L10956-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10956-L10959)

```diff
-           const hx = Kx.parentElement;
-           if (Hx.value && hx && "STYLE" === hx.tagName ? Kx.textContent = CO(Hx.value, this.cache) : Kx.textContent = Hx.value, this.usingVirtualDom) {
-             const xx = Kx.parentNode;
-             (null == (rx = null == xx ? void 0 : xx.rules) ? void 0 : rx.length) > 0 && (xx.rules = [])
+           computeWorldMatrix() {
+             return this._worldMatrix || (this._worldMatrix = Ee.e.Identity()), this._worldMatrix
```

#### 101. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10961-L10966` → after: `L2190-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2190-L2191) · [Before (L10961-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10961-L10966)

```diff
-         })), xx.attributes.forEach((Hx => {
-           var rx;
-           const Kx = Ox.qKx(Hx.id);
-           if (!Kx) {
-             if (xx.removes.find((xx => xx.id === Hx.id))) return;
-             return this.warnNodeNotFound(xx, Hx.id)
+           getTypeID() {
+             return Qe.e.LIGHTTYPEID_HEMISPHERICLIGHT
```

#### 102. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L10968-L11070` → after: `L2193-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2193-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2193-L2207) · [Before (L10968-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L10968-L11070)

```diff
-           for (const xx in Hx.attributes)
-             if ("string" === typeof xx) {
-               const cx = Hx.attributes[xx];
-               if (null === cx) Kx.removeAttribute(xx), "open" === xx && Ot(Kx, Hx);
-               else if ("string" === typeof cx) try {
-                 if ("_cssText" === xx && ("LINK" === Kx.nodeName || "STYLE" === Kx.nodeName)) try {
-                   const xx = Ox.getMeta(Kx),
-                     rx = rr({
-                       ...xx,
-                       attributes: {
-                         ...xx.attributes,
-                         ...Hx.attributes
-                       }
-                     }, {
-                       doc: Kx.ownerDocument,
-                       mirror: Ox,
- ... (87 more removed lines; see GitHub link above)
+           prepareLightSpecificDefines(ee, Me) {
+             ee["HEMILIGHT" + Me] = !0
+           }
+         }, (() => {
+           const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
+           Me = [(0, fe.l)()], Pe = [(0, fe.H)()], (0, Be.j)(null, null, Me, {
+             kind: "field",
+             name: "groundColor",
+             static: !1,
+             private: !1,
+             access: {
+               has: ee => "groundColor" in ee,
+               get: ee => ee.groundColor,
+               set: (ee, Me) => {
+                 ee.groundColor = Me
```

#### 103. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L11072-L11100` → after: `L2209-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2209-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2209-L2220) · [Before (L11072-L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L11072-L11100)

```diff
-             }));
-           Hx.forEach((xx => xx.removeAllRanges())), Ox.forEach((xx => {
-             var Hx;
-             return xx && (null == (Hx = xx.selection) ? void 0 : Hx.addRange(xx.range))
-           }))
-         } catch (Hx) {}
-       }
-       applyStyleSheetMutation(xx) {
-         var Hx;
-         let Ox = null;
-         xx.styleId ? Ox = this.styleMirror.getStyle(xx.styleId) : xx.id && (Ox = (null == (Hx = this.mirror.qKx(xx.id)) ? void 0 : Hx.sheet) || null), Ox && (xx.source === Gc.StyleSheetRule ? this.applyStyleSheetRule(xx, Ox) : xx.source === Gc.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(xx, Hx) {
-         var Ox, rx, Kx, hx;
-         if (null == (Ox = xx.adds) || Ox.forEach((xx => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+             },
+             metadata: Ee
+           }, ge, Ue), (0, Be.j)(null, null, Pe, {
+             kind: "field",
+             name: "direction",
+             static: !1,
+             private: !1,
+             access: {
+               has: ee => "direction" in ee,
+               get: ee => ee.direction,
+               set: (ee, Me) => {
+                 ee.direction = Me
```

#### 104. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L11102-L11240` → after: `L2222-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2222-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L2222-L2235) · [Before (L11102-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L11102-L11240)

```diff
-             } catch (Kx) {}
-           })), null == (rx = xx.removes) || rx.forEach((xx => {
-             let {
-               index: Ox
-             } = xx;
-             try {
-               if (Array.isArray(Ox)) {
-                 const {
-                   positions: xx,
-                   index: rx
-                 } = ac(Ox), Kx = Tc(Hx.cssRules, xx);
-                 null == Kx || Kx.deleteRule(rx || 0)
-               } else null == Hx || Hx.deleteRule(Ox)
-             } catch (rx) {}
-           })), "string" === typeof xx.replace) try {
-           null == (Kx = Hx.replace) || Kx.call(Hx, xx.replace)
- ... (123 more removed lines; see GitHub link above)
+             },
+             metadata: Ee
+           }, Ke, ke), Ee && Object.defineProperty(ee, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: Ee
+           })
+         })(), ee
+       })(),
+       Ke = !1;
+ 
+     function ke() {
+       Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_3", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.HemisphericLight", Ue))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L5-L27` → after: `L4-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/309.js#L4-L2730) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/309.js#L5-L27)

```diff
-   43257: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       FirebaseError: () => rx.d,
-       SDK_VERSION: () => rx.g,
-       _DEFAULT_ENTRY_NAME: () => rx.h,
-       gKx: () => rx.l,
-       _addOrOverwriteComponent: () => rx.m,
-       _apps: () => rx.q,
-       _clearComponents: () => rx.r,
-       _components: () => rx.v,
-       _getProvider: () => rx.x,
-       _registerComponent: () => rx.y,
-       _removeServiceInstance: () => rx.z,
-       deleteApp: () => rx.C,
-       getApp: () => rx.H,
-       getApps: () => rx.D,
- ... (7 more removed lines; see GitHub link above)
+   43397: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => fe
+     });
+     var Be = Pe(43023);
+ 
+     function fe(ee) {
+       return class extends ee {
+         constructor() {
+           super(...arguments);
+           const ee = new.target;
+           if (!ee[Symbol.metadata]) {
+             const Me = Object.getPrototypeOf(ee)?.[Symbol.metadata];
+             ee[Symbol.metadata] = Me ? Object.create(Me) : {}
+           }
+           const Me = (0, Be.b)(ee[Symbol.metadata]);
+ ... (2711 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L5)

```diff
-   43268: (xx, Hx, Ox) => {
+   43304: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L7-L30` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L6) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L7-L30)

```diff
-       $: () => Gx,
-       B: () => Mx,
-       E: () => ox,
-       F: () => Dx,
-       G: () => ix,
-       I: () => Rx,
-       K: () => Ix,
-       M: () => Nx,
-       N: () => Fx,
-       O: () => fx,
-       R: () => Tx,
-       U: () => jx,
-       W: () => Ax,
-       Z: () => bx,
-       b: () => Xx,
-       bb: () => ax,
- ... (8 more removed lines; see GitHub link above)
+       c: () => Be
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L32-L37` → after: `L8-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L8-L65) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L32-L37)

```diff
-     const rx = function(xx) {
-         const Hx = [];
-         let Ox = 0;
-         for (let rx = 0; rx < xx.length; rx++) {
-           let Kx = xx.charCodeAt(rx);
-           Kx < 128 ? Hx[Ox++] = Kx : Kx < 2048 ? (Hx[Ox++] = Kx >> 6 | 192, Hx[Ox++] = 63 & Kx | 128) : 55296 === (64512 & Kx) && rx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(rx + 1)) ? (Kx = 65536 + ((1023 & Kx) << 10) + (1023 & xx.charCodeAt(++rx)), Hx[Ox++] = Kx >> 1 … [truncated]
+     class Be {
+       constructor(ee, Me, Pe) {
+         this.bu = ee, this.bv = Me, this.distance = Pe, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   43311: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(39564),
+       fe = Pe(39549),
+       Ee = Pe(39558);
+     class Ne {
+       constructor(ee, Me, Pe) {
+         this.vectors = (0, Be.c)(8, fe.v.Zero), this.center = fe.v.Zero(), this.centerWorld = fe.v.Zero(), this.extendSize = fe.v.Zero(), this.extendSizeWorld = fe.v.Zero(), this.directions = (0, Be.c)(3, fe.v.Zero), this.vectorsWorld = (0, Be.c)(8, fe.v.Zero), this.minimumWorld  … [truncated]
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L39` → after: `L67-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L67-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L67-L213) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L39)

```diff
-         return Hx
+         fe.v.FromArrayToRef(ee.m, 0, Be[0]), fe.v.FromArrayToRef(ee.m, 4, Be[1]), fe.v.FromArrayToRef(ee.m, 8, Be[2]), this._worldMatrix = ee
+       }
+       isInFrustum(ee) {
+         return Ne.IsInFrustum(this.vectorsWorld, ee)
+       }
+       isCompletelyInFrustum(ee) {
+         return Ne.IsCompletelyInFrustum(this.vectorsWorld, ee)
+       }
+       intersectsPoint(ee) {
+         const Me = this.minimumWorld,
+           Pe = this.maximumWorld,
+           Be = Me.x,
+           fe = Me.y,
+           Ne = Me.z,
+           Qe = Pe.x,
+           Fe = Pe.y,
+ ... (131 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L42-L69` → after: `L216-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L216-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L216-L972) · [Before (L42-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L42-L69)

```diff
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(xx, Hx) {
-           if (!Array.isArray(xx)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const Ox = Hx ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
- ... (12 more removed lines; see GitHub link above)
+         min: 0,
+         max: 0
+       },
+       ge = (ee, Me, Pe) => {
+         const Be = fe.v.Dot(Me.centerWorld, ee),
+           Ee = Math.abs(fe.v.Dot(Me.directions[0], ee)) * Me.extendSize.x + Math.abs(fe.v.Dot(Me.directions[1], ee)) * Me.extendSize.y + Math.abs(fe.v.Dot(Me.directions[2], ee)) * Me.extendSize.z;
+         Pe.min = Be - Ee, Pe.max = Be + Ee
+       },
+       Ue = (ee, Me, Pe) => (ge(ee, Me, Qe), ge(ee, Pe, Fe), !(Qe.min > Fe.max || Fe.min > Qe.max));
+     class Ke {
+       constructor(ee, Me, Pe) {
+         this._isLocked = !1, this.boundingBox = new Ee.e(ee, Me, Pe), this.GFe = new Ne(ee, Me, Pe)
+       }
+       reConstruct(ee, Me, Pe) {
+         this.boundingBox.reConstruct(ee, Me, Pe), this.GFe.reConstruct(ee, Me, Pe)
+       }
+ ... (741 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L71-L77` → after: `L974-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L974-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L974-L999) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L71-L77)

```diff
-           return rx.join("")
-         },
-         encodeString(xx, Hx) {
-           return this.HAS_NATIVE_SUPPORT && !Hx ? btoa(xx) : this.encodeByteArray(rx(xx), Hx)
-         },
-         decodeString(xx, Hx) {
-           return this.HAS_NATIVE_SUPPORT && !Hx ? atob(xx) : function(xx) {
+           if (this.disableColorWrite) {
+             this._scene.xd().setColorWrite(this._cachedColorWriteState)
+           }
+         }
+         getAnimatables() {
+           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
+         }
+         getActiveTextures() {
+           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
+         }
+         hasTexture(ee) {
+           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = ee, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
+         }
+         clone(ee) {
+           return null
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L79-L94` → after: `L1001-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1001-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1001-L1003) · [Before (L79-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L79-L94)

```diff
-             let Ox = 0,
-               rx = 0;
-             for (; Ox < xx.length;) {
-               const Kx = xx[Ox++];
-               if (Kx < 128) Hx[rx++] = String.fromCharCode(Kx);
-               else if (Kx > 191 && Kx < 224) {
-                 const hx = xx[Ox++];
-                 Hx[rx++] = String.fromCharCode((31 & Kx) << 6 | 63 & hx)
-               } else if (Kx > 239 && Kx < 365) {
-                 const hx = ((7 & Kx) << 18 | (63 & xx[Ox++]) << 12 | (63 & xx[Ox++]) << 6 | 63 & xx[Ox++]) - 65536;
-                 Hx[rx++] = String.fromCharCode(55296 + (hx >> 10)), Hx[rx++] = String.fromCharCode(56320 + (1023 & hx))
-               } else {
-                 const hx = xx[Ox++],
-                   cx = xx[Ox++];
-                 Hx[rx++] = String.fromCharCode((15 & Kx) << 12 | (63 & hx) << 6 | 63 & cx)
-               }
+             for (const Me in this.meshMap) {
+               const Pe = this.meshMap[Me];
+               Pe && ee.push(Pe)
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L96-L116` → after: `L1005-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1005-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1005-L1026) · [Before (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L96-L116)

```diff
-             return Hx.join("")
-           }(this.decodeStringToByteArray(xx, Hx))
-         },
-         decodeStringToByteArray(xx, Hx) {
-           this.init_();
-           const Ox = Hx ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             rx = [];
-           for (let Kx = 0; Kx < xx.length;) {
-             const Hx = Ox[xx.charAt(Kx++)],
-               cx = Kx < xx.length ? Ox[xx.charAt(Kx)] : 0;
-             ++Kx;
-             const Jx = Kx < xx.length ? Ox[xx.charAt(Kx)] : 64;
-             ++Kx;
-             const tx = Kx < xx.length ? Ox[xx.charAt(Kx)] : 64;
-             if (++Kx, null == Hx || null == cx || null == Jx || null == tx) throw new hx;
-             const Sx = Hx << 2 | cx >> 4;
- ... (5 more removed lines; see GitHub link above)
+             return ee
+           }
+           return this._scene.meshes.filter((ee => ee.material === this))
+         }
+         forceCompilation(ee, Me, Pe, Be) {
+           const fe = {
+               clipPlane: !1,
+               useInstances: !1,
+               ...Pe
+             },
+             Ee = this.oW(),
+             Ne = this.allowShaderHotSwapping;
+           this.allowShaderHotSwapping = !1;
+           const Qe = () => {
+             if (!this._scene || !this._scene.xd()) return;
+             const Pe = Ee.clipPlane;
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L118` → after: `L1028-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1028-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1028-L1106) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L118)

```diff
-             }
+               Pe && (this.allowShaderHotSwapping = Ne, Ee && Be && Be(Ee), Me && Me(this))
+             } else this.isReady() ? (this.allowShaderHotSwapping = Ne, Me && Me(this)) : setTimeout(Qe, 16);
+             fe.clipPlane && (Ee.clipPlane = Pe)
+           };
+           Qe()
+         }
+         async forceCompilationAsync(ee, Me) {
+           return await new Promise(((Pe, Be) => {
+             this.forceCompilation(ee, (() => {
+               Pe()
+             }), Me, (ee => {
+               Be(ee)
+             }))
+           }))
+         }
+         jBe(Me) {
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L120-L125` → after: `L1108-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1108-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1108-L1116) · [Before (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L120-L125)

```diff
-           return rx
-         },
-         init_() {
-           if (!this.byteToCharMap_) {
-             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
-             for (let xx = 0; xx < this.ENCODED_VALS.length; xx++) this.byteToCharMap_[xx] = this.ENCODED_VALS.charAt(xx), this.charToByteMap_[this.byteToCharMap_[xx]] = xx, this.byteToCharMapWebSafe_[xx] = this.ENCODED_VALS_WEBSAFE.charAt(xx), this.charToByteMapWebSafe_[this.byte … [truncated]
+         }
+         setPrePassRenderer(ee) {
+           return !1
+         }
+         dispose(ee, Me, Pe) {
+           const Be = this.oW();
+           if (Be.stopAnimation(this), Be.freeProcessedMaterials(), Be.removeMaterial(this), this._eventInfo.forceDisposeTextures = Me, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
+             const ee = this._parentContainer.materials.indexOf(this);
+             ee > -1 && this._parentContainer.materials.splice(ee, 1), this._parentContainer = null
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L128-L144` → after: `L1129-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1129-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1129-L1144) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L128-L144)

```diff
-       };
-     class hx extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const cx = function(xx) {
-         return function(xx) {
-           const Hx = rx(xx);
-           return Kx.encodeByteArray(Hx, !0)
-         }(xx).replace(/\./g, "")
-       },
-       Jx = function(xx) {
-         try {
-           return Kx.decodeString(xx, !0)
-         } catch (Hx) {
- ... (1 more removed lines; see GitHub link above)
+         _disposeMeshResources(ee) {
+           if (!ee) return;
+           const Me = ee.geometry,
+             Pe = ee._internalAbstractMeshDataInfo._materialForRenderPass;
+           if (this._storeEffectOnSubMeshes) {
+             if (ee.aJ && Pe)
+               for (const Be of ee.aJ) {
+                 const ee = Be._drawWrappers;
+                 for (let fe = 0; fe < ee.length; fe++) {
+                   const Ee = ee[fe]?.effect;
+                   if (!Ee) continue;
+                   Pe[fe] === this && (Me?._releaseVertexArrayObject(Ee), Be._removeDrawWrapper(fe, !0, !0))
+                 }
+               }
+           } else Me?._releaseVertexArrayObject(this._drawWrapper.effect);
+           ee.material !== this || ee.Bge || (ee.material = null)
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L146-L164` → after: `L1146-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1146-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1146-L1173) · [Before (L146-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L146-L164)

```diff
-         return null
-       };
-     const tx = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof Ox.g) return Ox.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       Sx = () => {
-         try {
-           return tx() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let xx;
-             try {
- ... (3 more removed lines; see GitHub link above)
+         serialize() {
+           const ee = ie.e.Serialize(this);
+           return ee.stencil = this.stencil.serialize(), ee.uniqueId = this.uniqueId, this._serializePlugins(ee), ee
+         }
+         _serializePlugins(ee) {
+           if (ee.plugins = {}, this.pluginManager)
+             for (const Me of this.pluginManager._plugins) Me.doNotSerialize || (ee.plugins[Me.getClassName()] = Me.serialize())
+         }
+         static ParseAlphaMode(ee, Me) {
+           void 0 !== ee._alphaMode ? Me._alphaMode = Array.isArray(ee._alphaMode) ? [...ee._alphaMode] : [ee._alphaMode] : void 0 !== ee.alphaMode ? Me._alphaMode = Array.isArray(ee.alphaMode) ? [...ee.alphaMode] : [ee.alphaMode] : Me._alphaMode = [2]
+         }
+         static Parse(Me, Pe, Be) {
+           if (Me.customType) {
+             if ("BABYLON.PBRMaterial" === Me.customType && Me.overloadedAlbedo && (Me.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Ue.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+           } else Me.customType = "BABYLON.StandardMaterial";
+           const fe = Ee.f.Instantiate(Me.customType).Parse(Me, Pe, Be);
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L172-L184` → after: `L1176-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1176-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1176-L1563) · [Before (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L172-L184)

```diff
-       },
-       Dx = xx => {
-         var Hx, Ox;
-         return null === (Ox = null === (Hx = Sx()) || void 0 === Hx ? void 0 : Hx.emulatorHosts) || void 0 === Ox ? void 0 : Ox[xx]
-       },
-       ox = () => {
-         var xx;
-         return null === (xx = Sx()) || void 0 === xx ? void 0 : xx.config
-       },
-       ix = xx => {
-         var Hx;
-         return null === (Hx = Sx()) || void 0 === Hx ? void 0 : Hx[`_${xx}`]
-       };
+       }, (() => {
+         const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Re = [(0, fe.L)()], ue = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)("alpha")], De = [(0, fe.L)("backFaceCulling")], be = [(0, fe.L)("textureRepetitionMode")], ve = [(0, fe.L)("textureR … [truncated]
+           kind: "getter",
+           name: "pointsCloud",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "pointsCloud" in ee,
+             get: ee => ee.pointsCloud
+           },
+           metadata: Ee
+         }, null, qe), (0, Be.j)(ee, null, Ye, {
+           kind: "getter",
+           name: "fillMode",
+           static: !1,
+ ... (372 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L186-L189` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1565-L1566) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L186-L189)

```diff
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((xx, Hx) => {
-           this.resolve = xx, this.reject = Hx
-         }))
+       static get DiffuseTextureEnabled() {
+         return this._DiffuseTextureEnabled
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L191-L194` → after: `L1568-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1568-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1568-L1713) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L191-L194)

```diff
-       wrapCallback(xx) {
-         return (Hx, Ox) => {
-           Hx ? this.reject(Hx) : this.resolve(Ox), "function" === typeof xx && (this.promise.catch((() => {})), 1 === xx.length ? xx(Hx) : xx(Hx, Ox))
-         }
+       static set DiffuseTextureEnabled(ee) {
+         this._DiffuseTextureEnabled !== ee && (this._DiffuseTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseWeightTextureEnabled() {
+         return this._BaseWeightTextureEnabled
+       }
+       static set BaseWeightTextureEnabled(ee) {
+         this._BaseWeightTextureEnabled !== ee && (this._BaseWeightTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseDiffuseRoughnessTextureEnabled() {
+         return this._BaseDiffuseRoughnessTextureEnabled
+       }
+       static set BaseDiffuseRoughnessTextureEnabled(ee) {
+         this._BaseDiffuseRoughnessTextureEnabled !== ee && (this._BaseDiffuseRoughnessTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
+       }
+       static get DetailTextureEnabled() {
+ ... (130 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L198-L199` → after: `L1776-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1776-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1776-L1800) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L198-L199)

```diff
-     function Ix() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function Ke(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       Pe && ee.fogEnabled && (!Me || Me.applyFog) && 0 !== ee.fogMode && (Pe.setFloat4("vFogInfos", ee.fogMode, ee.fogStart, ee.fogEnd, ee.fogDensity), Be ? (ee.fogColor.toLinearSpaceToRef(ge, ee.xd().useExactSrgbConversions), Pe.setColor3("vFogColor", ge)) : Pe.setColor3("vFogCo … [truncated]
+     }
+ 
+     function ke(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
+       const Ke = ee.numMaxInfluencers || ee.numInfluencers;
+       return Ke <= 0 ? 0 : (Me.push("#define MORPHTARGETS"), ee.hasPositions && Me.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ee.hasNormals && Me.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ee.hasTangents && Me.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ee.hasUVs && … [truncated]
+     }
+ 
+     function ie(ee, Me, Pe) {
+       let Ee = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const Ne = Pe.NUM_MORPH_INFLUENCERS;
+       if (Ne > 0 && fe.c.LastCreatedEngine) {
+         const Qe = fe.c.LastCreatedEngine.getCaps().maxVertexAttribs,
+           Fe = Me.morphTargetManager;
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L202-L203` → after: `L1803-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1803-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1803-L1805) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L202-L203)

```diff
-     function jx() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ix())
+     function de(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       ee.push("world0"), ee.push("world1"), ee.push("world2"), ee.push("world3"), Me && (ee.push("previousWorld0"), ee.push("previousWorld1"), ee.push("previousWorld2"), ee.push("previousWorld3"))
```

#### 18. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L206-L208` → after: `L1808-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1808-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1808-L1810) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L206-L208)

```diff
-     function Nx() {
-       const xx = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof xx && void 0 !== xx.id
+     function me(ee, Me) {
+       const Pe = ee.morphTargetManager;
+       ee && Pe && Me.setFloatArray("morphTargetInfluences", Pe.influences)
```

#### 19. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L211-L212` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1813-L1814) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L211-L212)

```diff
-     function Ax() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function Oe(ee, Me) {
+       Me.bindToEffect(ee, "Scene")
```

#### 20. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L215-L217` → after: `L1817-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1817-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1817-L1845) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L215-L217)

```diff
-     function fx() {
-       const xx = Ix();
-       return xx.indexOf("MSIE ") >= 0 || xx.indexOf("Trident/") >= 0
+     function Re(ee, Me, Pe, Be) {
+       let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         ge = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         Ue = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         Ke = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         ke = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (ee.texturesEnabled && fe && Qe.e.ReflectionTextureEnabled) {
+         if (Pe.pMe("reflectionMatrix", fe.getReflectionTextureMatrix()), Pe.updateFloat2("vReflectionInfos", fe.level * ee.iblIntensity, ke), Fe && fe.boundingBoxSize) {
+           const ee = fe;
+           Pe.updateVector3("vReflectionPosition", ee.boundingBoxPosition), Pe.updateVector3("vReflectionSize", ee.boundingBoxSize)
+         }
+         if (Ee) {
+           const ee = fe.getSize().width;
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L220-L224` → after: `L1848-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1848-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1848-L1854) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L220-L224)

```diff
-     function Tx() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (xx) {
-         return !1
+     function ue(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (Be && Qe.e.ReflectionTextureEnabled) {
+         Me.LODBASEDMICROSFURACE ? Pe.setTexture("reflectionSampler", Be) : (Pe.setTexture("reflectionSampler", Be._lodTextureMid || Be), Pe.setTexture("reflectionSamplerLow", Be._lodTextureLow || Be), Pe.setTexture("reflectionSamplerHigh", Be._lodTextureHigh || Be)), Me.USEIRRADI … [truncated]
+         const Ee = ee.iblCdfGenerator;
+         fe && Ee && Pe.setTexture("icdfSampler", Ee.getIcdfTexture())
```

#### 22. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L228-L245` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1858-L1859) · [Before (L228-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L228-L245)

```diff
-     function ax() {
-       return new Promise(((xx, Hx) => {
-         try {
-           let Ox = !0;
-           const rx = "validate-browser-context-for-indexeddb-analytics-module",
-             Kx = self.indexedDB.open(rx);
-           Kx.onsuccess = () => {
-             Kx.result.close(), Ox || self.indexedDB.deleteDatabase(rx), xx(!0)
-           }, Kx.onupgradeneeded = () => {
-             Ox = !1
-           }, Kx.onerror = () => {
-             var xx;
-             Hx((null === (xx = Kx.error) || void 0 === xx ? void 0 : xx.message) || "")
-           }
-         } catch (Ox) {
-           Hx(Ox)
- ... (2 more removed lines; see GitHub link above)
+     function Ze(ee, Me, Pe) {
+       Me._needUVs = !0, Me[Pe] = !0, ee.optimizeUVAllocation && ee.getTextureMatrix().isIdentityAs3x2() ? (Me[Pe + "DIRECTUV"] = ee.coordinatesIndex + 1, Me["MAINUV" + (ee.coordinatesIndex + 1)] = !0) : Me[Pe + "DIRECTUV"] = 0
```

#### 23. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L248-L272` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1862-L1864) · [Before (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L248-L272)

```diff
-     function Px() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class zx extends Error {
-       constructor(xx, Hx, Ox) {
-         super(Hx), this.code = xx, this.customData = Ox, this.name = "FirebaseError", Object.setPrototypeOf(this, zx.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Wx.prototype.create)
-       }
-     }
-     class Wx {
-       constructor(xx, Hx, Ox) {
-         this.service = xx, this.serviceName = Hx, this.errors = Ox
-       }
-       create(xx) {
-         const Hx = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           Ox = `${this.service}/${xx}`,
-           rx = this.errors[xx],
- ... (9 more removed lines; see GitHub link above)
+     function Se(ee, Me, Pe) {
+       const Be = ee.getTextureMatrix();
+       Me.pMe(Pe + "Matrix", Be)
```

#### 24. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L276-L279` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1867-L1868) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L276-L279)

```diff
-     function Fx(xx) {
-       for (const Hx in xx)
-         if (Object.prototype.hasOwnProperty.call(xx, Hx)) return !1;
-       return !0
+     function re(ee, Me, Pe) {
+       Pe.BAKED_VERTEX_ANIMATION_TEXTURE && Pe.INSTANCES && ee.push("bakedVertexAnimationSettingsInstanced")
```

#### 25. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L282-L296` → after: `L1871-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1871-L1882) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L282-L296)

```diff
-     function ux(xx, Hx) {
-       if (xx === Hx) return !0;
-       const Ox = Object.keys(xx),
-         rx = Object.keys(Hx);
-       for (const Kx of Ox) {
-         if (!rx.includes(Kx)) return !1;
-         const Ox = xx[Kx],
-           hx = Hx[Kx];
-         if (dx(Ox) && dx(hx)) {
-           if (!ux(Ox, hx)) return !1
-         } else if (Ox !== hx) return !1
-       }
-       for (const Kx of rx)
-         if (!Ox.includes(Kx)) return !1;
-       return !0
+     function Ie(ee, Me, Pe) {
+       var Be;
+       if (Me && ee && (ee.computeBonesUsingShaders && Me._bonesComputationForcedToCPU && (ee.computeBonesUsingShaders = !1), ee.useBones && ee.computeBonesUsingShaders && ee.skeleton)) {
+         const fe = ee.skeleton;
+         if (fe.isUsingTextureForMatrices && Me.getUniformIndex("boneTextureInfo") > -1) {
+           const Pe = fe.getTransformMatrixTexture(ee);
+           Me.setTexture("boneSampler", Pe), Me.setFloat2("boneTextureInfo", fe._textureWidth, fe._textureHeight)
+         } else {
+           const Ee = fe.getTransformMatrices(ee);
+           Ee && (Me.setMatrices("mBones", Ee), Pe && ee.oW().prePassRenderer && ee.oW().prePassRenderer.getIndex(2) && (Pe.previousBones[ee.uniqueId] || (Pe.previousBones[ee.uniqueId] = Ee.slice()), Me.setMatrices("mPreviousBones", Pe.previousBones[ee.uniqueId]), Be = Ee, Pe.prev … [truncated]
+         }
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L299-L300` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1885-L1887) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L299-L300)

```diff
-     function dx(xx) {
-       return null !== xx && "object" === typeof xx
+     function De(ee, Me, Pe, Be, fe) {
+       let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       ee._bindLight(Me, Pe, Be, fe, Ee)
```

#### 27. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L303-L308` → after: `L1892-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1892-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1892-L1897) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L303-L308)

```diff
-     function Gx(xx) {
-       const Hx = [];
-       for (const [Ox, rx] of Object.entries(xx)) Array.isArray(rx) ? rx.forEach((xx => {
-         Hx.push(encodeURIComponent(Ox) + "=" + encodeURIComponent(xx))
-       })) : Hx.push(encodeURIComponent(Ox) + "=" + encodeURIComponent(rx));
-       return Hx.length ? "&" + Hx.join("&") : ""
+     function ne(ee, Me, Pe, Be) {
+       let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const Ee = Math.min(Me.lightSources.length, fe);
+       for (let Ne = 0; Ne < Ee; Ne++) {
+         De(Me.lightSources[Ne], Ne, ee, Pe, "boolean" === typeof Be ? Be : Be.SPECULARTERM, Me.receiveShadows)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L311-L318` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1900-L1901) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L311-L318)

```diff
-     function bx(xx) {
-       const Hx = {};
-       return xx.replace(/^\?/, "").split("&").forEach((xx => {
-         if (xx) {
-           const [Ox, rx] = xx.split("=");
-           Hx[decodeURIComponent(Ox)] = decodeURIComponent(rx)
-         }
-       })), Hx
+     function Ae(ee, Me, Pe, Be) {
+       Pe.NUM_BONE_INFLUENCERS > 0 && (Be.addCPUSkinningFallback(0, Me), ee.push("matricesIndices"), ee.push("matricesWeights"), Pe.NUM_BONE_INFLUENCERS > 4 && (ee.push("matricesIndicesExtra"), ee.push("matricesWeightsExtra")))
```

#### 29. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L321-L325` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1904-L1905) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L321-L325)

```diff
-     function Mx(xx) {
-       const Hx = xx.indexOf("?");
-       if (!Hx) return "";
-       const Ox = xx.indexOf("#", Hx);
-       return xx.substring(Hx, Ox > 0 ? Ox : void 0)
+     function ae(ee, Me) {
+       (Me.INSTANCES || Me.THIN_INSTANCES) && de(ee, !!Me.PREPASS_VELOCITY), Me.INSTANCESCOLOR && ee.push("instanceColor")
```

#### 30. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L329-L330` → after: `L1909-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1909-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1909-L1913) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L329-L330)

```diff
-       const Ox = new mx(xx, Hx);
-       return Ox.subscribe.bind(Ox)
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         fe = 0;
+       for (let Ee = 0; Ee < Pe && ee["LIGHT" + Ee]; Ee++) Ee > 0 && (fe = Be + Ee, Me.addFallback(fe, "LIGHT" + Ee)), ee.SHADOWS || (ee["SHADOW" + Ee] && Me.addFallback(Be, "SHADOW" + Ee), ee["SHADOWPCF" + Ee] && Me.addFallback(Be, "SHADOWPCF" + Ee), ee["SHADOWPCSS" + Ee] && Me.a … [truncated]
+       return fe
```

#### 31. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L332-L394` → after: `L1915-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1915-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1915-L1927) · [Before (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L332-L394)

```diff
-     class mx {
-       constructor(xx, Hx) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Hx, this.task.then((() => {
-           xx(this)
-         })).catch((xx => {
-           this.error(xx)
-         }))
-       }
-       next(xx) {
-         this.forEachObserver((Hx => {
-           Hx.next(xx)
-         }))
-       }
-       error(xx) {
-         this.forEachObserver((Hx => {
-           Hx.error(xx)
- ... (47 more removed lines; see GitHub link above)
+ 
+     function we(ee, Me, Pe, Be, fe, Ee, Ne) {
+       let Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         ge = arguments.length > 9 ? arguments[9] : void 0,
+         Ue = arguments.length > 10 ? arguments[10] : void 0;
+       if (Ne._areMiscDirty) {
+         Ne.LOGARITHMICDEPTH = Pe, Ne.POINTSIZE = Be, Ne.FOG = fe && function(ee, Me) {
+           return Me.fogEnabled && ee.applyFog && 0 !== Me.fogMode
+         }(ee, Me), Ne.NONUNIFORMSCALING = ee.nonUniformScaling, Ne.ALPHATEST = Ee, Ne.DECAL_AFTER_DETAIL = Qe, Ne.USE_VERTEX_PULLING = Fe, Ne.RIGHT_HANDED = Me.useRightHandedSystem;
+         const Ke = Fe ? ge?.geometry?.getIndexBuffer() : null,
+           ke = !!ge && ge.isUnIndexed;
+         Ne.VERTEX_PULLING_USE_INDEX_BUFFER = !!Ke && !ke, Ne.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Ke || ke) && Ke.is32Bits, Ne.VERTEXOUTPUT_INVARIANT = !!Ue
```

#### 32. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L398-L402` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1931-L1939) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L398-L402)

```diff
-     function sx() {}
-     const nx = 1e3,
-       lx = 2,
-       ex = 144e5,
-       px = .5;
+     function Je(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!ee.lightsEnabled || Be) return !0;
+       const fe = Me.lightSources,
+         Ee = Math.min(fe.length, Pe);
+       for (let Ne = 0; Ne < Ee; Ne++)
+         if (!fe[Ne].areLightTexturesReady()) return !1;
+       return !0
+     }
```

#### 33. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L404-L408` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1941-L1973) · [Before (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L404-L408)

```diff
-     function Ex(xx) {
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lx;
-       const Ox = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nx) * Math.pow(Hx, xx),
-         rx = Math.round(px * Ox * (Math.random() - .5) * 2);
-       return Math.min(ex, Ox + rx)
+     function Xe(ee, Me, Pe, fe) {
+       let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!Pe._areLightsDirty) return Pe._needNormals;
+       const Qe = Ee;
+       Ee = function(ee, Me) {
+         const Pe = ee.xd().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == Pe) return Me;
+         const Be = Math.max(Pe - be, 1);
+         return Math.min(Me, Be)
+       }(ee, Ee);
+       let Fe = 0;
+       const ge = {
+         needNormals: Pe._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L411-L412` → after: `L1976-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L1976-L2014) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L411-L412)

```diff
-     function Rx(xx) {
-       return xx && xx._delegate ? xx._delegate : xx
+     function le(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (Me && Qe.e.ReflectionTextureEnabled) {
+         if (!Me.isReadyOrNotBlocking()) return !1;
+         Pe._needNormals = !0, Pe.REFLECTION = !0, Pe.GAMMAREFLECTION = Me.gammaSpace, Pe.RGBDREFLECTION = Me.isRGBD, Pe.LODINREFLECTIONALPHA = Me.lodLevelInAlpha, Pe.LINEARSPECULARREFLECTION = Me.linearSpecularLOD, Pe.USEIRRADIANCEMAP = !1, Pe.LODBASEDMICROSFURACE = ee.xd().getCa … [truncated]
+         const Ne = ee.xd();
+         switch (Be && fe > 0 ? (Pe.NUM_SAMPLES = "" + fe, Ne._features.needTypeSuffixInShaderConstants && (Pe.NUM_SAMPLES = Pe.NUM_SAMPLES + "u"), Pe.REALTIME_FILTERING = !0, ee.iblCdfGenerator && (Pe.IBL_CDF_FILTERING = !0)) : Pe.REALTIME_FILTERING = !1, Pe.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             Pe.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             Pe.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+ ... (23 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L458-L468` → after: `L2017-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2017-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2017-L2033) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L458-L468)

```diff
-     function Ix(xx) {
-       return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Jx || (Jx = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
-         for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
-         return xx.apply(Ax(this), Ox), Nx(tx.get(this))
-       } : function() {
-         for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
-         return Nx(xx.apply(Ax(this), Ox))
-       } : function(Hx) {
-         for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
-         const hx = xx.call(Ax(this), Hx, ...rx);
-         return Dx.set(hx, Hx.sort ? Hx.sort() : [Hx]), Nx(hx)
+     function Ge(ee, Me, Pe, Be, fe, Ne, Qe) {
+       switch (Qe.needNormals = !0, void 0 === fe["LIGHT" + Be] && (Qe.needRebuild = !0), fe["LIGHT" + Be] = !0, fe["SPOTLIGHT" + Be] = !1, fe["HEMILIGHT" + Be] = !1, fe["POINTLIGHT" + Be] = !1, fe["DIRLIGHT" + Be] = !1, fe["AREALIGHT" + Be] = !1, fe["CLUSTLIGHT" + Be] = !1, Pe.pr … [truncated]
+         case Ee.e.FALLOFF_GLTF:
+           fe["LIGHT_FALLOFF_GLTF" + Be] = !0;
+           break;
+         case Ee.e.FALLOFF_PHYSICAL:
+           fe["LIGHT_FALLOFF_PHYSICAL" + Be] = !0;
+           break;
+         case Ee.e.FALLOFF_STANDARD:
+           fe["LIGHT_FALLOFF_STANDARD" + Be] = !0
+       }
+       if (Ne && !Pe.specular.equalsFloats(0, 0, 0) && (Qe.specularEnabled = !0), fe["SHADOW" + Be] = !1, fe["SHADOWCSM" + Be] = !1, fe["SHADOWCSMDEBUG" + Be] = !1, fe["SHADOWCSMNUM_CASCADES" + Be] = !1, fe["SHADOWCSMUSESHADOWMAXZ" + Be] = !1, fe["SHADOWCSMNOBLEND" + Be] = !1, fe[ … [truncated]
+         const Me = Pe.getShadowGenerator(ee.activeCamera) ?? Pe.getShadowGenerator();
+         if (Me) {
+           const ee = Me.getShadowMap();
+           ee && ee.renderList && ee.renderList.length > 0 && (Qe.shadowEnabled = !0, Me.prepareDefines(fe, Be))
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L472-L489` → after: `L2038-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2038-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2038-L2052) · [Before (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L472-L489)

```diff
-     function jx(xx) {
-       return "function" === typeof xx ? Ix(xx) : (xx instanceof IDBTransaction && function(xx) {
-         if (Sx.has(xx)) return;
-         const Hx = new Promise(((Hx, Ox) => {
-           const rx = () => {
-               xx.removeEventListener("complete", Kx), xx.removeEventListener("error", hx), xx.removeEventListener("abort", hx)
-             },
-             Kx = () => {
-               Hx(), rx()
-             },
-             hx = () => {
-               Ox(xx.error || new DOMException("AbortError", "AbortError")), rx()
-             };
-           xx.addEventListener("complete", Kx), xx.addEventListener("error", hx), xx.addEventListener("abort", hx)
-         }));
-         Sx.set(xx, Hx)
- ... (2 more removed lines; see GitHub link above)
+     function Ve(ee, Me, Pe, Be, fe) {
+       let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Fe = function(ee, Me) {
+           let Pe = !1;
+           if (ee.activeCamera) {
+             const Be = Me.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               fe = Me.CAMERA_PERSPECTIVE ? 1 : 0,
+               Ee = 1 === ee.activeCamera.mode ? 1 : 0,
+               Ne = 0 === ee.activeCamera.mode ? 1 : 0;
+             (Be ^ Ee || fe ^ Ne) && (Me.CAMERA_ORTHOGRAPHIC = 1 === Ee, Me.CAMERA_PERSPECTIVE = 1 === Ne, Pe = !0)
+           }
+           return Pe
+         }(ee, Be);
+       !1 !== Ee && (Fe = (0, Ne.g)(Pe, ee, Be)), Be.DEPTHPREPASS !== !Me.getColorWrite() && (Be.DEPTHPREPASS = !Be.DEPTHPREPASS, Fe = !0), Be.INSTANCES !== fe && (Be.INSTANCES = fe, Fe = !0), Be.THIN_INSTANCES !== Qe && (Be.THIN_INSTANCES = Qe, Fe = !0), Fe && Be.markAsUnprocesse … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L492-L512` → after: `L2059-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2059-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2059-L2103) · [Before (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L492-L512)

```diff
-     function Nx(xx) {
-       if (xx instanceof IDBRequest) return function(xx) {
-         const Hx = new Promise(((Hx, Ox) => {
-           const rx = () => {
-               xx.removeEventListener("success", Kx), xx.removeEventListener("error", hx)
-             },
-             Kx = () => {
-               Hx(Nx(xx.result)), rx()
-             },
-             hx = () => {
-               Ox(xx.error), rx()
-             };
-           xx.addEventListener("success", Kx), xx.addEventListener("error", hx)
-         }));
-         return Hx.then((Hx => {
-           Hx instanceof IDBCursor && tx.set(Hx, xx)
- ... (5 more removed lines; see GitHub link above)
+     function Ye(ee, Me, Pe, fe) {
+       let Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!Me._areAttributesDirty && Me._needNormals === Me._normals && Me._needUVs === Me._uvs) return !1;
+       Me._normals = Me._needNormals, Me._uvs = Me._needUVs, Me.NORMAL = Me._needNormals && ee.isVerticesDataPresent("normal"), Me._needNormals && ee.isVerticesDataPresent("tangent") && (Me.TANGENT = !0);
+       for (let Be = 1; Be <= 6; ++Be) Me["UV" + Be] = !!Me._needUVs && ee.isVerticesDataPresent(`uv${1===Be?"":Be}`);
+       if (Pe) {
+         const Pe = ee.useVertexColors && ee.isVerticesDataPresent("color");
+         Me.VERTEXCOLOR = Pe, Me.VERTEXALPHA = ee.hasVertexAlpha && Pe && Ne
+       }
+       return ee.isVerticesDataPresent("instanceColor") && (ee.Pge || ee.hasThinInstances) && (Me.INSTANCESCOLOR = !0), fe && function(ee, Me) {
+         if (ee.useBones && ee.computeBonesUsingShaders && ee.skeleton) {
+           Me.NUM_BONE_INFLUENCERS = ee.numBoneInfluencers;
+           const Pe = void 0 !== Me.BONETEXTURE;
+           if (ee.skeleton.isUsingTextureForMatrices && Pe) Me.BONETEXTURE = !0;
+ ... (29 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L520-L553` → after: `L2107-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2107-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2107-L2109) · [Before (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L520-L553)

```diff
-       if (!(xx instanceof IDBDatabase) || Hx in xx || "string" !== typeof Hx) return;
-       if (ax.get(Hx)) return ax.get(Hx);
-       const Ox = Hx.replace(/FromIndex$/, ""),
-         rx = Hx !== Ox,
-         Kx = Tx.includes(Ox);
-       if (!(Ox in (rx ? IDBIndex : IDBObjectStore).prototype) || !Kx && !fx.includes(Ox)) return;
-       const hx = async function(xx) {
-         const Hx = this.transaction(xx, Kx ? "readwrite" : "readonly");
-         let hx = Hx.store;
-         for (var cx = arguments.length, Jx = new Array(cx > 1 ? cx - 1 : 0), tx = 1; tx < cx; tx++) Jx[tx - 1] = arguments[tx];
-         return rx && (hx = hx.index(Jx.shift())), (await Promise.all([hx[Ox](...Jx), Kx && Hx.done]))[0]
-       };
-       return ax.set(Hx, hx), hx
-     }
-     Xx = (xx => ({
-       ...xx,
- ... (18 more removed lines; see GitHub link above)
+       if (ee.activeCamera) {
+         const Pe = Me.MULTIVIEW;
+         Me.MULTIVIEW = null !== ee.activeCamera.outputRenderTarget && ee.activeCamera.outputRenderTarget.getViewCount() > 1, Me.MULTIVIEW != Pe && Me.markAsUnprocessed()
```

#### 39. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L615-L620` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2113-L2116) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L615-L620)

```diff
-     function OH(xx, Hx) {
-       try {
-         xx.container.YV(Hx)
-       } catch (Ox) {
-         Fx.debug(`Component ${Hx.name} failed to register with FirebaseApp ${xx.name}`, Ox)
-       }
+     function xe(ee, Me, Pe) {
+       const Be = Me.ORDER_INDEPENDENT_TRANSPARENCY,
+         fe = Me.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       Me.ORDER_INDEPENDENT_TRANSPARENCY = ee.useOrderIndependentTransparency && Pe, Me.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ee.xd().getCaps().textureFloatLinearFiltering, Be === Me.ORDER_INDEPENDENT_TRANSPARENCY && fe === Me.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Me.markAsU … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L623-L624` → after: `L2119-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2119-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2119-L2180) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L623-L624)

```diff
-     function rH(xx, Hx) {
-       xx.container.addOrOverwriteComponent(Hx)
+     function He(ee, Me, Pe) {
+       const Be = Me.PREPASS;
+       if (!Me._arePrePassDirty) return;
+       const fe = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+       }, {
+ ... (46 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L627-L632` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2183-L2190) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L627-L632)

```diff
-     function KH(xx) {
-       const Hx = xx.name;
-       if (HH.has(Hx)) return Fx.debug(`There were multiple attempts to register component ${Hx}.`), !1;
-       HH.set(Hx, xx);
-       for (const Ox of xH.values()) OH(Ox, xx);
-       return !0
+     function qe(ee, Me, Pe, Be) {
+       let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         ge = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       fe && fe.push("Light" + ee), Ee || (Me.push("vLightData" + ee, "vLightDiffuse" + ee, "vLightSpecular" + ee, "vLightDirection" + ee, "vLightWidth" + ee, "vLightHeight" + ee, "vLightFalloff" + ee, "vLightGround" + ee, "vSliceData" + ee, "vSliceRanges" + ee, "lightMatrix" + ee … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L635-L639` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2193-L2196) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L635-L639)

```diff
-     function hH(xx, Hx) {
-       const Ox = xx.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return Ox && Ox.triggerHeartbeat(), xx.container.getProvider(Hx)
+     function ze(ee, Me, Pe) {
+       const Be = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       Pe && Be.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       Me.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 43. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L642-L644` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2199-L2207) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L642-L644)

```diff
-     function cH(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yx;
-       hH(xx, Hx).clearInstance(Ox)
+     function pe(ee, Me, Pe) {
+       let Be, fe, Ee = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         Ne = null;
+       if (ee.uniformsNames) {
+         const Qe = ee;
+         Be = Qe.uniformsNames, fe = Qe.uniformBuffersNames, Me = Qe.samplers, Pe = Qe.defines, Ee = Qe.maxSimultaneousLights || 0, Ne = Qe.shaderLanguage ?? null
+       } else Be = ee, Me || (Me = []);
+       for (let Qe = 0; Qe < Ee && Pe["LIGHT" + Qe]; Qe++) qe(Qe, Be, Me, Pe["PROJECTEDLIGHTTEXTURE" + Qe], fe, !1, Pe["IESLIGHTTEXTURE" + Qe], Pe["CLUSTLIGHT" + Qe], Pe["RECTAREALIGHTEMISSIONTEXTURE" + Qe], 1 === Ne);
+       Pe.NUM_MORPH_INFLUENCERS && (Be.push("morphTargetInfluences"), Be.push("morphTargetCount")), Pe.BAKED_VERTEX_ANIMATION_TEXTURE && (Be.push("bakedVertexAnimationSettings"), Be.push("bakedVertexAnimationTextureSizeInverted"), Be.push("bakedVertexAnimationTime"), Me.push("bake … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L647-L648` → after: `L2210-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2210-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2210-L2216) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L647-L648)

```diff
-     function JH() {
-       HH.clear()
+     function ce(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       ee.addUniform("vReflectionInfos", 2), ee.addUniform("reflectionMatrix", 16), Me && ee.addUniform("vReflectionMicrosurfaceInfos", 3), Pe && (ee.addUniform("vReflectionPosition", 3), ee.addUniform("vReflectionSize", 3)), Be && (ee.addUniform("vReflectionFilteringInfo", 2), ee … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L650-L666` → after: `L2218-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2218-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2218-L2228) · [Before (L650-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L650-L666)

```diff
-     const tH = {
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
-       SH = new hx.f("app", "Firebase", tH);
-     class DH {
-       constructor(xx, Hx, Ox) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   43356: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ee
+     });
+     var Be = Pe(39549),
+       fe = Pe(43297);
+     class Ee extends fe.b {
+       constructor(ee, Me) {
+         let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super(ee, Me, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Be.e, this._storeEffectOnSubMeshes = Pe
```

#### 46. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L668-L669` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2230-L2231) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 47. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L671-L672` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2233-L2234) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(xx) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = xx
+       isReady(ee, Me) {
+         return !!ee && (!this._storeEffectOnSubMeshes || (!ee.aJ || 0 === ee.aJ.length || this.isReadyForSubMesh(ee, ee.aJ[0], Me)))
```

#### 48. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L674-L675` → after: `L2236-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2236-L2238) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       _isReadyForSubMesh(ee) {
+         const Me = ee.materialDefines;
+         return !(this.checkReadyOnEveryCall || !ee.effect || !Me || Me._renderId !== this.oW().getRenderId())
```

#### 49. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L677-L678` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2240-L2241) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       bindOnlyWorldMatrix(ee) {
+         this._activeEffect.setMatrix("world", ee)
```

#### 50. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L680-L681` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2243-L2244) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       bindOnlyNormalMatrix(ee) {
+         this._activeEffect.setMatrix("normalMatrix", ee)
```

#### 51. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L683-L684` → after: `L2246-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2246-L2247) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       bind(ee, Me) {
+         Me && this.bindForSubMesh(ee, Me, Me.aJ[0])
```

#### 52. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L686-L687` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2249-L2252) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _afterBind(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Pe = arguments.length > 2 ? arguments[2] : void 0;
+         super._afterBind(ee, Me, Pe), this.oW()._cachedEffect = Me, Pe ? Pe._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 53. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L689-L690` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2254-L2256) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L689-L690)

```diff
-       set isDeleted(xx) {
-         this._isDeleted = xx
+       _mustRebind(ee, Me, Pe) {
+         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         return Pe._drawWrapper._forceRebindOnNextCall || ee.isCachedMaterialInvalid(this, Me, Be)
```

#### 54. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L692-L695` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2258-L2259) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw SH.create("app-deleted", {
-           appName: this._name
-         })
+       dispose(ee, Me, Pe) {
+         this._activeEffect = void 0, super.dispose(ee, Me, Pe)
```

#### 55. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L698` → after: `L2262-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2262-L2268) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L698)

```diff
-     const oH = "9.23.0";
+   },
+   43371: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ee,
+       c: () => fe
+     });
+     const Be = new WeakMap;
```

#### 56. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L701-L717` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2271-L2273) · [Before (L701-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L701-L717)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Ox = xx;
-       if ("object" !== typeof Hx) {
-         Hx = {
-           name: Hx
-         }
-       }
-       const Kx = Object.assign({
-           name: yx,
-           automaticDataCollectionEnabled: !1
-         }, Hx),
-         cx = Kx.name;
-       if ("string" !== typeof cx || !cx) throw SH.create("bad-app-name", {
-         appName: String(cx)
-       });
-       if (Ox || (Ox = (0, hx.E)()), !Ox) throw SH.create("no-options");
- ... (1 more removed lines; see GitHub link above)
+       const Me = ee.getVertexBuffers();
+       if (!Me) return null;
+       let Pe = Be.get(ee);
```

#### 57. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L719-L722` → after: `L2275-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2275-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2275-L2295) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L719-L722)

```diff
-         if ((0, hx.y)(Ox, Jx.options) && (0, hx.y)(Kx, Jx.config)) return Jx;
-         throw SH.create("duplicate-app", {
-           appName: cx
-         })
+         let ee = !1;
+         for (const Be in Me)
+           if (!Pe.has(Be)) {
+             ee = !0;
+             break
+           } if (!ee) return Pe
+       } else Pe = new Map, Be.set(ee, Pe);
+       for (const Be in Me) {
+         const ee = Me[Be];
+         if (ee) {
+           const Me = ee.byteOffset,
+             fe = ee.byteStride,
+             Ee = ee.type,
+             Ne = ee.normalized;
+           Pe.set(Be, {
+             offset: Me,
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L765-L876` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2301-L2304) · [Before (L765-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L765-L876)

```diff
-       if (null !== xx && "function" !== typeof xx) throw SH.create("invalid-log-argument");
-       (0, Kx.i)(xx, Hx)
-     }
- 
-     function fH(xx) {
-       (0, Kx.g)(xx)
-     }
-     const TH = "firebase-heartbeat-store";
-     let aH = null;
- 
-     function PH() {
-       return aH || (aH = function(xx, Hx) {
-         let {
-           blocked: Ox,
-           upgrade: rx,
-           blocking: Kx,
- ... (96 more removed lines; see GitHub link above)
+       Me.forEach(((Me, Pe) => {
+         const Be = `vp_${Pe}_info`;
+         ee.setFloat4(Be, Me.offset, Me.stride, Me.type, Me.normalized ? 1 : 0)
+       }))
```

#### 59. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L878-L901` → after: `L2306-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2306-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2306-L2325) · [Before (L878-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L878-L901)

```diff
-     class uH {
-       constructor(xx) {
-         this.app = xx, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, hx.R)() && (0, hx.bb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(xx) {
-             try {
-               const Hx = await PH();
-               return await Hx.transaction(TH).objectStore(TH).get(WH(xx))
-             } catch (Hx) {
-               if (Hx instanceof hx.h) Fx.warn(Hx.message);
-               else {
- ... (8 more removed lines; see GitHub link above)
+   },
+   43319: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Qe,
+       f: () => Fe
+     });
+     var Be = Pe(43010),
+       fe = Pe(39549),
+       Ee = Pe(43017);
+     let Ne = (() => {
+       var ee;
+       let Me, Pe, fe = [];
+       return ee = class {
+         static extractMinAndMaxIndexed(ee, Me, Pe, Be, fe, Ee) {
+           for (let Ne = Pe; Ne < Pe + Be; Ne++) {
+             const Pe = 3 * Me[Ne],
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L904-L925` → after: `L2328-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2328-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2328-L2334) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L904-L925)

```diff
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(xx) {
-         var Hx;
-         if (await this._canUseIndexedDBPromise) {
-           const Ox = await this.read();
-           return zH(this.app, {
-             lastSentHeartbeatDate: null !== (Hx = xx.lastSentHeartbeatDate) && void 0 !== Hx ? Hx : Ox.lastSentHeartbeatDate,
-             heartbeats: xx.heartbeats
-           })
-         }
-       }
-       async add(xx) {
-         var Hx;
- ... (6 more removed lines; see GitHub link above)
+         static extractMinAndMax(ee, Me, Pe, Be, fe, Ee) {
+           for (let Ne = Me, Qe = Me * Be; Ne < Me + Pe; Ne++, Qe += Be) {
+             const Me = ee[Qe],
+               Pe = ee[Qe + 1],
+               Be = ee[Qe + 2];
+             fe.minimizeInPlaceFromFloats(Me, Pe, Be), Ee.maximizeInPlaceFromFloats(Me, Pe, Be)
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L930-L934` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2381-L2389) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L930-L934)

```diff
-     function dH(xx) {
-       return (0, hx.o)(JSON.stringify({
-         version: 2,
-         heartbeats: xx
-       })).length
+     function Fe(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         Ee = arguments.length > 4 ? arguments[4] : void 0;
+       const Qe = new fe.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         Fe = new fe.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return Ee || (Ee = 3), Ne.extractMinAndMax(ee, Me, Pe, Ee, Qe, Fe), Be && (Qe.x -= Qe.x * Be.x + Be.y, Qe.y -= Qe.y * Be.x + Be.y, Qe.z -= Qe.z * Be.x + Be.y, Fe.x += Fe.x * Be.x + Be.y, Fe.y += Fe.y * Be.x + Be.y, Fe.z += Fe.z * Be.x + Be.y), {
+         minimum: Qe,
+         maximum: Fe
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L939` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2392) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L939)

```diff
-   43265: (xx, Hx, Ox) => {
+   43302: (ee, Me, Pe) => {
```

#### 63. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L941-L942` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2394) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L941-L942)

```diff
-       e: () => Jx,
-       g: () => Kx
+       e: () => Ue
```

#### 64. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L944` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2396-L2401) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L944)

```diff
-     var rx = Ox(43268);
+     var Be, fe = Pe(43146),
+       Ee = Pe(43304),
+       Ne = Pe(43307),
+       Qe = Pe(43319),
+       Fe = Pe(43322),
+       ge = Pe(42895);
```

#### 65. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L946-L950` → after: `L2403-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2403-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2403-L2445) · [Before (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L946-L950)

```diff
-       constructor(xx, Hx, Ox) {
-         this.name = xx, this.instanceFactory = Hx, this.type = Ox, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(xx) {
-         return this.instantiationMode = xx, this
+       get materialDefines() {
+         const ee = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof ee ? null : ee
+       }
+       set materialDefines(ee) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ee
+       }
+       _getDrawWrapper(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         ee = ee ?? this._engine.currentRenderPassId;
+         let Pe = this._drawWrappers[ee];
+         return !Pe && Me && (this._drawWrappers[ee] = Pe = new Fe.b(this._mesh.oW().xd())), Pe
+       }
+       _removeDrawWrapper(ee) {
+         let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ee]?.dispose(Me), this._drawWrappers[ee] = void 0
+ ... (27 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L952-L953` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2447-L2448) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L952-L953)

```diff
-       setMultipleInstances(xx) {
-         return this.multipleInstances = xx, this
+       static AddToMesh(ee, Me, Pe, Be, fe, Ee, Ne) {
+         return new Ue(ee, Me, Pe, Be, fe, Ee, Ne, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
```

#### 67. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L955-L956` → after: `L2450-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2450-L2453) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L955-L956)

```diff
-       setServiceProps(xx) {
-         return this.serviceProps = xx, this
+       constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
+         let Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           Fe = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = ee, this.verticesStart = Me, this.verticesCount = Pe, this.indexStart = Be, this.indexCount = fe, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L958-L959` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2455-L2456) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L958-L959)

```diff
-       setInstanceCreatedCallback(xx) {
-         return this.onInstanceCreated = xx, this
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
```

#### 69. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L961-L1020` → after: `L2458-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2458-L2459) · [Before (L961-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L961-L1020)

```diff
-     }
-     const hx = "[DEFAULT]";
-     class cx {
-       constructor(xx, Hx) {
-         this.name = xx, this.container = Hx, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(xx) {
-         const Hx = this.normalizeInstanceIdentifier(xx);
-         if (!this.instancesDeferred.has(Hx)) {
-           const xx = new rx.b;
-           if (this.instancesDeferred.set(Hx, xx), this.isInitialized(Hx) || this.shouldAutoInitialize()) try {
-             const Ox = this.getOrInitializeService({
-               instanceIdentifier: Hx
-             });
-             Ox && xx.resolve(Ox)
-           } catch (Ox) {}
- ... (44 more removed lines; see GitHub link above)
+       TY() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.TY() : this._boundingInfo
```

#### 70. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1022-L1024` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2461-L2462) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1022-L1024)

```diff
-       clearInstance() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hx;
-         this.instancesDeferred.delete(xx), this.instancesOptions.delete(xx), this.instances.delete(xx)
+       setBoundingInfo(ee) {
+         return this._boundingInfo = ee, this
```

#### 71. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1026-L1028` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2464-L2465) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1026-L1028)

```diff
-       async delete() {
-         const xx = Array.from(this.instances.values());
-         await Promise.all([...xx.filter((xx => "INTERNAL" in xx)).map((xx => xx.INTERNAL.delete())), ...xx.filter((xx => "_delete" in xx)).map((xx => xx._delete()))])
+       getMesh() {
+         return this._mesh
```

#### 72. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1030-L1031` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2467-L2468) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getRenderingMesh() {
+         return this._renderingMesh
```

#### 73. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1033-L1035` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2470-L2471) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1033-L1035)

```diff
-       isInitialized() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hx;
-         return this.instances.has(xx)
+       getReplacementMesh() {
+         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
```

#### 74. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1037-L1039` → after: `L2473-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2473-L2475) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1037-L1039)

```diff
-       getOptions() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hx;
-         return this.instancesOptions.get(xx) || {}
+       getEffectiveMesh() {
+         const ee = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
+         return ee || this._renderingMesh
```

#### 75. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1041-L1053` → after: `L2477-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2477-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2477-L2483) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1041-L1053)

```diff
-       initialize() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: Hx = {}
-         } = xx, Ox = this.normalizeInstanceIdentifier(xx.instanceIdentifier);
-         if (this.isInitialized(Ox)) throw Error(`${this.name}(${Ox}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const rx = this.getOrInitializeService({
-           instanceIdentifier: Ox,
-           options: Hx
-         });
-         for (const [Kx, hx] of this.instancesDeferred.entries()) {
-           Ox === this.normalizeInstanceIdentifier(Kx) && hx.resolve(rx)
+       jd() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         const Me = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
+         if (!Me) return ee && this._mesh.oW()._hasDefaultMaterial ? this._mesh.oW().defaultMaterial : null;
+         if (this._isMultiMaterial(Me)) {
+           const ee = Me.getSubMaterial(this.materialIndex);
+           return this._currentMaterial !== ee && (this._currentMaterial = ee, this.resetDrawCache()), ee
```

#### 76. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1057-L1169` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2487-L2488) · [Before (L1057-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1057-L1169)

```diff
-       ri(xx, Hx) {
-         var Ox;
-         const rx = this.normalizeInstanceIdentifier(Hx),
-           Kx = null !== (Ox = this.onInitCallbacks.get(rx)) && void 0 !== Ox ? Ox : new Set;
-         Kx.add(xx), this.onInitCallbacks.set(rx, Kx);
-         const hx = this.instances.get(rx);
-         return hx && xx(hx, rx), () => {
-           Kx.delete(xx)
-         }
-       }
-       invokeOnInitCallbacks(xx, Hx) {
-         const Ox = this.onInitCallbacks.get(Hx);
-         if (Ox)
-           for (const Kx of Ox) try {
-             Kx(xx, Hx)
-           } catch (rx) {}
- ... (97 more removed lines; see GitHub link above)
+       _isMultiMaterial(ee) {
+         return void 0 !== ee.getSubMaterial
```

#### 77. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1171-L1176` → after: `L2490-L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2490-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2490-L2554) · [Before (L1171-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1171-L1176)

```diff
-       set logHandler(xx) {
-         if ("function" !== typeof xx) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = xx
-       }
-       get userLogHandler() {
-         return this._userLogHandler
+       refreshBoundingInfo() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (ee || (ee = this._renderingMesh.getVerticesData(fe.k.PositionKind)), !ee) return this._boundingInfo = this._mesh.TY(), this;
+         const Me = this._renderingMesh.VEe();
+         let Pe;
+         if (0 === this.indexStart && this.indexCount === Me.length) {
+           const ee = this._renderingMesh.TY();
+           Pe = {
+             minimum: ee.minimum.clone(),
+             maximum: ee.maximum.clone()
+           }
+         } else Pe = (0, Qe.c)(ee, Me, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(Pe.minimum, Pe.maximum) : this._boundingInfo = new Ne.d(Pe.minimum, Pe.maximum), this
+       }
+       _checkCollision(ee) {
+ ... (49 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1178-L1179` → after: `L2556-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2556-L2564) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1178-L1179)

```diff
-       set userLogHandler(xx) {
-         this._userLogHandler = xx
+       _intersectLines(ee, Me, Pe, Be, fe) {
+         let Ne = null;
+         for (let Qe = this.indexStart; Qe < this.indexStart + this.indexCount; Qe += 2) {
+           const Fe = Me[Pe[Qe]],
+             ge = Me[Pe[Qe + 1]],
+             Ue = ee.intersectionSegment(Fe, ge, Be);
+           if (!(Ue < 0) && ((fe || !Ne || Ue < Ne.distance) && (Ne = new Ee.c(null, null, Ue), Ne.faceId = Qe / 2, fe))) break
+         }
+         return Ne
```

#### 79. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1181-L1183` → after: `L2566-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2566-L2574) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1181-L1183)

```diff
-       debug() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         this._userLogHandler && this._userLogHandler(this, Kx.DEBUG, ...Hx), this._logHandler(this, Kx.DEBUG, ...Hx)
+       _intersectUnIndexedLines(ee, Me, Pe, Be, fe) {
+         let Ne = null;
+         for (let Qe = this.verticesStart; Qe < this.verticesStart + this.verticesCount; Qe += 2) {
+           const Pe = Me[Qe],
+             Fe = Me[Qe + 1],
+             ge = ee.intersectionSegment(Pe, Fe, Be);
+           if (!(ge < 0) && ((fe || !Ne || ge < Ne.distance) && (Ne = new Ee.c(null, null, ge), Ne.faceId = Qe / 2, fe))) break
+         }
+         return Ne
```

#### 80. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1185-L1187` → after: `L2576-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2576-L2599) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1185-L1187)

```diff
-       log() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         this._userLogHandler && this._userLogHandler(this, Kx.VERBOSE, ...Hx), this._logHandler(this, Kx.VERBOSE, ...Hx)
+       _intersectTriangles(ee, Me, Pe, Be, fe, Ee, Ne) {
+         let Qe = null,
+           Fe = -1;
+         for (let ge = this.indexStart; ge < this.indexStart + this.indexCount - (3 - Be); ge += Be) {
+           Fe++;
+           const Be = Pe[ge],
+             Ue = Pe[ge + 1],
+             Ke = Pe[ge + 2];
+           if (fe && 4294967295 === Ke) {
+             ge += 2;
+             continue
+           }
+           const ke = Me[Be],
+             ie = Me[Ue],
+             de = Me[Ke];
+           if (!ke || !ie || !de) continue;
+ ... (8 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1189-L1191` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2601-L2614) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1189-L1191)

```diff
-       info() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         this._userLogHandler && this._userLogHandler(this, Kx.INFO, ...Hx), this._logHandler(this, Kx.INFO, ...Hx)
+       _intersectUnIndexedTriangles(ee, Me, Pe, Be, fe) {
+         let Ee = null;
+         for (let Ne = this.verticesStart; Ne < this.verticesStart + this.verticesCount; Ne += 3) {
+           const Pe = Me[Ne],
+             Qe = Me[Ne + 1],
+             Fe = Me[Ne + 2];
+           if (fe && !fe(Pe, Qe, Fe, ee, -1, -1, -1)) continue;
+           const ge = ee.intersectsTriangle(Pe, Qe, Fe);
+           if (ge) {
+             if (ge.distance < 0) continue;
+             if ((Be || !Ee || ge.distance < Ee.distance) && (Ee = ge, Ee.faceId = Ne / 3, Be)) break
+           }
+         }
+         return Ee
```

#### 82. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1193-L1195` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2616-L2617) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1193-L1195)

```diff
-       warn() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         this._userLogHandler && this._userLogHandler(this, Kx.WARN, ...Hx), this._logHandler(this, Kx.WARN, ...Hx)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 83. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1197-L1199` → after: `L2619-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2619-L2626) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1197-L1199)

```diff
-       error() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         this._userLogHandler && this._userLogHandler(this, Kx.ERROR, ...Hx), this._logHandler(this, Kx.ERROR, ...Hx)
+       clone(ee, Me) {
+         const Pe = new Ue(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ee, Me, !1);
+         if (!this.IsGlobal) {
+           const ee = this.TY();
+           if (!ee) return Pe;
+           Pe._boundingInfo = new Ne.d(ee.minimum, ee.maximum)
+         }
+         return Pe
```

#### 84. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1201-L1230` → after: `L2628-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2628-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2628-L2644) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1201-L1230)

```diff
-     }
- 
-     function Dx(xx) {
-       rx.forEach((Hx => {
-         Hx.setLogLevel(xx)
-       }))
-     }
- 
-     function ox(xx, Hx) {
-       for (const Ox of rx) {
-         let rx = null;
-         Hx && Hx.level && (rx = hx[Hx.level]), Ox.userLogHandler = null === xx ? null : function(Hx, Ox) {
-           for (var hx = arguments.length, cx = new Array(hx > 2 ? hx - 2 : 0), Jx = 2; Jx < hx; Jx++) cx[Jx - 2] = arguments[Jx];
-           const tx = cx.map((xx => {
-             if (null == xx) return null;
-             if ("string" === typeof xx) return xx;
- ... (14 more removed lines; see GitHub link above)
+       dispose() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.oW().xd()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const Me = this._mesh.aJ.indexOf(this);
+         this._mesh.aJ.splice(Me, 1), this.resetDrawCache(void 0, ee)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(ee, Me, Pe, Be, fe) {
+         let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           Ne = Number.MAX_VALUE,
+           Qe = -Number.MAX_VALUE;
+         const Fe = (fe || Be).VEe();
+         for (let ge = Me; ge < Me + Pe; ge++) {
+           const ee = Fe[ge];
+ ... (1 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1233` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/310.js#L2648) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/310.js#L1233)

```diff
-     }
+     }(Be = Ue.prototype).projectToRef ?? (Be.projectToRef = (0, ge.g)("SubMesh", "projectToRef"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L5-L18)

```diff
-   43276: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       getAnalytics: () => BH,
-       getGoogleAnalyticsClientId: () => kH,
-       initializeAnalytics: () => ZH,
-       isSupported: () => gH,
-       logEvent: () => OO,
-       setAnalyticsCollectionEnabled: () => xO,
-       setConsent: () => rO,
-       setCurrentScreen: () => CH,
-       setDefaultEventParameters: () => HO,
-       setUserId: () => yH,
-       setUserProperties: () => vH,
-       settings: () => VH
+   55261: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Be
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L20-L21` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L8-L17) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L20-L21)

```diff
-     var rx = Ox(43260),
-       Kx = Ox(43273),
+     class Be {}
+     Be.AUTOSAMPLERSUFFIX = "Sampler", Be.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Be.ALPHA_DISABLE = 0, Be.ALPHA_ADD = 1, Be.ALPHA_COMBINE = 2, Be.ALPHA_SUBTRACT = 3, Be.ALPHA_MULTIPLY = 4, Be.ALPHA_MAXIMIZED = 5, Be.ALPHA_ONEONE = 6, Be.ALPHA_PREMULTIPLIED = 7, Be.ALPH … [truncated]
+   },
+   55237: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Fe
+     });
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39549),
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L23-L35` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L19-L26) · [Before (L23-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L23-L35)

```diff
-       cx = Ox(43265);
-     let Jx, tx;
-     const Sx = new WeakMap,
-       Dx = new WeakMap,
-       ox = new WeakMap,
-       ix = new WeakMap,
-       Xx = new WeakMap;
-     let Ix = {
-       get(xx, Hx, Ox) {
-         if (xx instanceof IDBTransaction) {
-           if ("done" === Hx) return Dx.get(xx);
-           if ("objectStoreNames" === Hx) return xx.objectStoreNames || ox.get(xx);
-           if ("store" === Hx) return Ox.objectStoreNames[1] ? void 0 : Ox.objectStore(Ox.objectStoreNames[0])
+       Qe = Pe(43232);
+     let Fe = (() => {
+       var ee;
+       let Me, Pe, Fe, ge, Ue = Ne.e,
+         Ke = [];
+       return ee = class extends Ue {
+         constructor() {
+           super(...arguments), this._position = (0, Be.m)(this, Ke), this._needProjectionMatrixCompute = !0, this._viewMatrix = Ee.e.Identity(), this._projectionMatrix = Ee.e.Identity()
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L37-L53` → after: `L28-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L28-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L28-L185) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L37-L53)

```diff
-         return Ax(xx[Hx])
-       },
-       set: (xx, Hx, Ox) => (xx[Hx] = Ox, !0),
-       has: (xx, Hx) => xx instanceof IDBTransaction && ("done" === Hx || "store" === Hx) || Hx in xx
-     };
- 
-     function jx(xx) {
-       return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (tx || (tx = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
-         for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
-         return xx.apply(fx(this), Ox), Ax(Sx.get(this))
-       } : function() {
-         for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
-         return Ax(xx.apply(fx(this), Ox))
-       } : function(Hx) {
-         for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
-         const hx = xx.call(fx(this), Hx, ...rx);
- ... (1 more removed lines; see GitHub link above)
+         _setPosition(ee) {
+           this._position = ee
+         }
+         get position() {
+           return this._position
+         }
+         set position(ee) {
+           this._setPosition(ee)
+         }
+         _setDirection(ee) {
+           this._direction = ee
+         }
+         get direction() {
+           return this._direction
+         }
+         set direction(ee) {
+ ... (142 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L55-L213` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L187-L188) · [Before (L55-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L55-L213)

```diff
-     }
- 
-     function Nx(xx) {
-       return "function" === typeof xx ? jx(xx) : (xx instanceof IDBTransaction && function(xx) {
-         if (Dx.has(xx)) return;
-         const Hx = new Promise(((Hx, Ox) => {
-           const rx = () => {
-               xx.removeEventListener("complete", Kx), xx.removeEventListener("error", hx), xx.removeEventListener("abort", hx)
-             },
-             Kx = () => {
-               Hx(), rx()
-             },
-             hx = () => {
-               Ox(xx.error || new DOMException("AbortError", "AbortError")), rx()
-             };
-           xx.addEventListener("complete", Kx), xx.addEventListener("error", hx), xx.addEventListener("abort", hx)
- ... (143 more removed lines; see GitHub link above)
+       update(ee) {
+         this.updateMipLevel(ee, 0)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L215-L385` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L190-L191) · [Before (L215-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L215-L385)

```diff
-     }
- 
-     function qx(xx) {
-       return `${xx.appName}!${xx.appId}`
-     }
-     const Lx = new Map;
- 
-     function Vx(xx, Hx) {
-       const Ox = qx(xx);
-       wx(Ox, Hx),
-         function(xx, Hx) {
-           const Ox = Zx();
-           Ox && Ox.postMessage({
-             key: xx,
-             fid: Hx
-           });
- ... (155 more removed lines; see GitHub link above)
+       updateMipLevel(ee, Me) {
+         this._getEngine().updateRawTexture(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Me), this._waitingForData = !1
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L387-L396` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L193-L196) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L387-L396)

```diff
-     }
-     async function rH(xx) {
-       let Hx = await KH(xx.appConfig);
-       for (; 1 === Hx.registrationStatus;) await Ex(100), Hx = await KH(xx.appConfig);
-       if (0 === Hx.registrationStatus) {
-         const {
-           installationEntry: Hx,
-           registrationPromise: Ox
-         } = await OH(xx);
-         return Ox || Hx
+       clone() {
+         if (!this._texture) return super.clone();
+         const ee = new fe(null, this.getSize().width, this.getSize().height, this.format, this.oW(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return ee._texture = this._texture, this._texture.incrementReferences(), ee
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L398-L432` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L198-L199) · [Before (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L398-L432)

```diff
-       return Hx
-     }
- 
-     function KH(xx) {
-       return HH(xx, (xx => {
-         if (!xx) throw Mx.create("installation-not-found");
-         return hH(xx)
-       }))
-     }
- 
-     function hH(xx) {
-       return 1 === (Hx = xx).registrationStatus && Hx.registrationTime + Fx < Date.now() ? {
-         fid: xx.fid,
-         registrationStatus: 0
-       } : xx;
-       var Hx
- ... (19 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L434-L447` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L201-L202) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L434-L447)

```diff
-       const Jx = {
-           installation: {
-             sdkVersion: ux,
-             appId: Ox.appId
-           }
-         },
-         tx = {
-           method: "POST",
-           headers: hx,
-           body: JSON.stringify(Jx)
-         },
-         Sx = await px((() => fetch(Kx, tx)));
-       if (Sx.ok) {
-         return sx(await Sx.json())
+       static CreateLuminanceTexture(ee, Me, Pe, Be) {
+         return new fe(ee, Me, Pe, 1, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L449-L599` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L204-L205) · [Before (L449-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L449-L599)

```diff
-       throw await nx("Generate Auth Token", Sx)
-     }
-     async function JH(xx) {
-       let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const rx = await HH(xx.appConfig, (rx => {
-         if (!SH(rx)) throw Mx.create("not-registered");
-         const Kx = rx.authToken;
-         if (!Ox && function(xx) {
-             return 2 === xx.requestStatus && ! function(xx) {
-               const Hx = Date.now();
-               return Hx < xx.creationTime || xx.creationTime + xx.expiresIn < Hx + Gx
-             }(xx)
-           }(Kx)) return rx;
-         if (1 === Kx.requestStatus) return Hx = async function(xx, Hx) {
-           let Ox = await tH(xx.appConfig);
-           for (; 1 === Ox.authToken.requestStatus;) await Ex(100), Ox = await tH(xx.appConfig);
- ... (135 more removed lines; see GitHub link above)
+       static CreateLuminanceAlphaTexture(ee, Me, Pe, Be) {
+         return new fe(ee, Me, Pe, 2, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L601-L675` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L207-L208) · [Before (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L601-L675)

```diff
-       return xx
-     }
- 
-     function PH(xx) {
-       return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
-     }
- 
-     function zH(xx, Hx) {
-       const Ox = function(xx, Hx) {
-           let Ox;
-           return window.trustedTypes && (Ox = window.trustedTypes.createPolicy(xx, Hx)), Ox
-         }("firebase-js-sdk-policy", {
-           createScriptURL: aH
-         }),
-         rx = document.createElement("script"),
-         Kx = `${NH}?l=${xx}&id=${Hx}`;
- ... (59 more removed lines; see GitHub link above)
+       static CreateAlphaTexture(ee, Me, Pe, Be) {
+         return new fe(ee, Me, Pe, 0, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L677-L682` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L210-L211) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L677-L682)

```diff
-     }
-     const YH = new class {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = xx, this.intervalMillis = Hx
+       static CreateRGBTexture(ee, Me, Pe, Be) {
+         return new fe(ee, Me, Pe, 4, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L684-L685` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L213-L214) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L684-L685)

```diff
-       getThrottleMetadata(xx) {
-         return this.throttleMetadata[xx]
+       static CreateRGBATexture(ee, Me, Pe, Be) {
+         return new fe(ee, Me, Pe, 5, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L687-L688` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L216-L217) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L687-L688)

```diff
-       setThrottleMetadata(xx, Hx) {
-         this.throttleMetadata[xx] = Hx
+       static CreateRGBAStorageTexture(ee, Me, Pe, Be) {
+         return new fe(ee, Me, Pe, 5, Be, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L690-L691` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L219-L223) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L690-L691)

```diff
-       deleteThrottleMetadata(xx) {
-         delete this.throttleMetadata[xx]
+       static CreateRTexture(ee, Me, Pe, Ee) {
+         let Ne = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Fe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Be.d.TRILINEAR_SAMPLINGMODE;
+         return new fe(ee, Me, Pe, 6, Ee, Ne, Qe, Fe, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L693-L715` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L225-L229) · [Before (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L693-L715)

```diff
-     };
- 
-     function FH(xx) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": xx
-       })
-     }
-     async function uH(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YH,
-         Ox = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: rx,
-         apiKey: Kx,
-         measurementId: hx
-       } = xx.options;
- ... (7 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(ee, Me, Pe, Ee) {
+         let Ne = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Fe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Be.d.TRILINEAR_SAMPLINGMODE;
+         return new fe(ee, Me, Pe, 6, Ee, Ne, Qe, Fe, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L730-L758` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L232-L261) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L730-L758)

```diff
-     async function dH(xx, Hx, Ox) {
-       let {
-         throttleEndTimeMillis: rx,
-         backoffCount: Kx
-       } = Hx, cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YH;
-       var Jx;
-       const {
-         appId: tx,
-         measurementId: Sx
-       } = xx;
-       try {
-         await
-         function(xx, Hx) {
-           return new Promise(((Ox, rx) => {
-             const Kx = Math.max(Hx - Date.now(), 0),
-               hx = setTimeout(Ox, Kx);
- ... (13 more removed lines; see GitHub link above)
+   },
+   55300: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Be.c
+     });
+     var Be = Pe(43445);
+     (0, Be.d)()
+   },
+   55242: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Be.c
+     });
+     var Be = Pe(43465);
+     (0, Be.e)()
+   },
+   43465: (ee, Me, Pe) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L760-L793` → after: `L263-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L263-L280) · [Before (L760-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L760-L793)

```diff
-       try {
-         const Hx = await async function(xx) {
-           var Hx;
-           const {
-             appId: Ox,
-             apiKey: rx
-           } = xx, Kx = {
-             method: "GET",
-             headers: FH(rx)
-           }, hx = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ox), cx = await fetch(hx, Kx);
-           if (200 !== cx.status && 304 !== cx.status) {
-             let xx = "";
-             try {
-               const Ox = await cx.json();
-               (null === (Hx = Ox.error) || void 0 === Hx ? void 0 : Hx.message) && (xx = Ox.error.message)
-             } catch (Jx) {}
- ... (18 more removed lines; see GitHub link above)
+       constructor(ee) {
+         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Be = arguments.length > 5 ? arguments[5] : void 0,
+           fe = arguments.length > 6 ? arguments[6] : void 0,
+           Qe = arguments.length > 7 ? arguments[7] : void 0;
+         super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Me, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Be, this.useVertexAlpha = fe, this.color = new  … [truncated]
+         const Fe = {
+           attributes: [Ne.k.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? Fe.defines.push("#define VERTEXALPHA") : Fe.needAlphaBlending = !1, this.useVertexColor ? (Fe.defines.push("#define VERTEXCOLOR"), Fe.attributes.push(Ne.k.ColorKind)) : (Fe.uniforms.push("color"), this._color4 = new Ee.c), Qe) this.material = Qe;
+         else {
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L795` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L282-L283) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L795)

```diff
-           throw Dx
+           const ee = new Ue.l("colorShader", this.oW(), "color", Fe, !1);
+           ee.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ee)
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L804-L807` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L286-L287) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L804-L807)

```diff
-     }
-     class GH {
-       constructor() {
-         this.listeners = []
+       getClassName() {
+         return "LinesMesh"
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L809-L810` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L289-L290) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L809-L810)

```diff
-       addEventListener(xx) {
-         this.listeners.push(xx)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L812-L813` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L292-L296) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((xx => xx()))
+       set material(ee) {
+         const Me = this.material;
+         if (Me === ee) return;
+         const Pe = Me && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(ee), Pe && Me?.dispose()
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L815-L855` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L298-L299) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L815-L855)

```diff
-     }
-     let bH, MH;
- 
-     function QH(xx) {
-       MH = xx
-     }
- 
-     function mH(xx) {
-       bH = xx
-     }
-     async function sH(xx, Hx, Ox, rx, Kx, cx, Jx) {
-       var tx;
-       const Sx = uH(xx);
-       Sx.then((Hx => {
-         Ox[Hx.measurementId] = Hx.appId, xx.options.measurementId && Hx.measurementId !== xx.options.measurementId && AH.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${Hx.measurement … [truncated]
-       })).catch((xx => AH.error(xx))), Hx.push(Sx);
- ... (25 more removed lines; see GitHub link above)
+       _setInternalMaterial(ee) {
+         this._setMaterial(ee), this.material && (this.material.fillMode = ge.b.LineListDrawMode, this.material.disableLighting = !0)
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L857-L858` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L301-L302) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L857-L858)

```diff
-       _delete() {
-         return delete lH[this.app.options.appId], Promise.resolve()
+       get checkCollisions() {
+         return !1
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L860-L881` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L304-L314) · [Before (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L860-L881)

```diff
-     }
-     let lH = {},
-       eH = [];
-     const pH = {};
-     let EH, RH, UH = "dataLayer",
-       qH = "gtag",
-       LH = !1;
- 
-     function VH(xx) {
-       if (LH) throw TH.create("already-initialized");
-       xx.dataLayerName && (UH = xx.dataLayerName), xx.gtagName && (qH = xx.gtagName)
-     }
- 
-     function wH(xx, Hx, Ox) {
-       ! function() {
-         const xx = [];
- ... (6 more removed lines; see GitHub link above)
+       set checkCollisions(ee) {}
+       _bind(ee, Me) {
+         if (!this._geometry) return this;
+         const Pe = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Me, Pe) : this._geometry._bind(Me, Pe, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: ee,
+             g: Me,
+             b: Pe
+           } = this.color;
+           this._color4.set(ee, Me, Pe, this.alpha), this.material.setColor4("color", this._color4)
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L883-L888` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L316) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L883-L888)

```diff
-       }();
-       const rx = xx.options.appId;
-       if (!rx) throw TH.create("no-app-id");
-       if (!xx.options.apiKey) {
-         if (!xx.options.measurementId) throw TH.create("no-api-key");
-         AH.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${xx.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return this
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L890-L911` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L318-L321) · [Before (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L890-L911)

```diff
-       if (null != lH[rx]) throw TH.create("already-exists", {
-         id: rx
-       });
-       if (!LH) {
-         ! function(xx) {
-           let Hx = [];
-           Array.isArray(window[xx]) ? Hx = window[xx] : window[xx] = Hx
-         }(UH);
-         const {
-           wrappedGtag: xx,
-           gtagCore: Hx
-         } = function(xx, Hx, Ox, rx, Kx) {
-           let hx = function() {
-             for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-             window[rx].push(arguments)
-           };
- ... (6 more removed lines; see GitHub link above)
+       _draw(ee, Me, Pe) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const Be = this.oW().xd();
+         return this._unIndexed ? Be.drawArraysType(ge.b.LineListDrawMode, ee.verticesStart, ee.verticesCount, Pe) : Be.drawElementsType(ge.b.LineListDrawMode, ee.indexStart, ee.indexCount, Pe), this
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L913-L930` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L323-L325) · [Before (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L913-L930)

```diff
-       lH[rx] = sH(xx, eH, pH, Hx, EH, UH, Ox);
-       return new nH(xx)
-     }
- 
-     function BH() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.H)();
-       xx = (0, hx.I)(xx);
-       const Hx = (0, rx.x)(xx, jH);
-       return Hx.isInitialized() ? Hx.getImmediate() : ZH(xx)
-     }
- 
-     function ZH(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Ox = (0, rx.x)(xx, jH);
-       if (Ox.isInitialized()) {
-         const xx = Ox.getImmediate();
- ... (2 more removed lines; see GitHub link above)
+       dispose(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Me) && this.material?.dispose(!1, !1, !0), super.dispose(ee)
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L932-L943` → after: `L327-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L327-L334) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L932-L943)

```diff
-       return Ox.initialize({
-         options: Hx
-       })
-     }
-     async function gH() {
-       if ((0, hx.M)()) return !1;
-       if (!(0, hx.k)()) return !1;
-       if (!(0, hx.R)()) return !1;
-       try {
-         return await (0, hx.bb)()
-       } catch (xx) {
-         return !1
+       clone(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Pe = arguments.length > 2 ? arguments[2] : void 0;
+         if (Me && void 0 === Me._addToSceneRootNodes) {
+           const Pe = Me;
+           return Pe.source = this, new ke(ee, this.oW(), Pe.parent, Pe.source, Pe.doNotCloneChildren)
+         }
+         return new ke(ee, this.oW(), Me, this, Pe)
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L945-L986` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L336-L340) · [Before (L945-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L945-L986)

```diff
-     }
- 
-     function CH(xx, Hx, Ox) {
-       xx = (0, hx.I)(xx), async function(xx, Hx, Ox, rx) {
-         if (rx && rx.global) return xx("set", {
-           screen_name: Ox
-         }), Promise.resolve();
-         xx("config", await Hx, {
-           update: !0,
-           screen_name: Ox
-         })
-       }(RH, lH[xx.app.options.appId], Hx, Ox).catch((xx => AH.error(xx)))
-     }
-     async function kH(xx) {
-       return xx = (0, hx.I)(xx), async function(xx, Hx) {
-         const Ox = await Hx;
- ... (26 more removed lines; see GitHub link above)
+       createInstance(ee) {
+         const Me = new ie(ee, this);
+         if (this.VY) {
+           Me.VY = {};
+           for (const ee in this.VY) Me.VY[ee] = this.VY[ee]
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L988-L1003` → after: `L342-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L342-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L342-L350) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L988-L1003)

```diff
-         xx("config", await Hx, {
-           update: !0,
-           user_properties: Ox
-         })
-       }(RH, lH[xx.app.options.appId], Hx, Ox).catch((xx => AH.error(xx)))
-     }
- 
-     function xO(xx, Hx) {
-       xx = (0, hx.I)(xx), async function(xx, Hx) {
-         const Ox = await xx;
-         window[`ga-disable-${Ox}`] = !Hx
-       }(lH[xx.app.options.appId], Hx).catch((xx => AH.error(xx)))
-     }
- 
-     function HO(xx) {
-       RH ? RH("set", xx) : mH(xx)
+         return Me
+       }
+       serialize(ee) {
+         super.serialize(ee), ee.color = this.color.GEe(), ee.alpha = this.alpha
+       }
+       static Parse(ee, Me) {
+         const Pe = new ke(ee.name, Me);
+         return Pe.color = Ee.b.FromArray(ee.color), Pe.alpha = ee.alpha, Pe
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1005-L1015` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L352-L359) · [Before (L1005-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L1005-L1015)

```diff
- 
-     function OO(xx, Hx, Ox, rx) {
-       xx = (0, hx.I)(xx), async function(xx, Hx, Ox, rx, Kx) {
-         if (Kx && Kx.global) xx("event", Ox, rx);
-         else {
-           const Kx = await Hx;
-           xx("event", Ox, Object.assign(Object.assign({}, rx), {
-             send_to: Kx
-           }))
-         }
-       }(RH, lH[xx.app.options.appId], Hx, Ox, rx).catch((xx => AH.error(xx)))
+     ke.ForceGLSL = !1;
+     class ie extends Fe.d {
+       constructor(ee, Me) {
+         super(ee, Me), this.intersectionThreshold = Me.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1018-L1039` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/311.js#L363-L365) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/311.js#L1018-L1039)

```diff
-     function rO(xx) {
-       RH ? RH("consent", "update", xx) : QH(xx)
-     }
-     const KO = "@firebase/analytics",
-       hO = "0.10.0";
-     (0, rx.y)(new cx.g(jH, ((xx, Hx) => {
-       let {
-         options: Ox
-       } = Hx;
-       return wH(xx.getProvider("app").getImmediate(), xx.getProvider("installations-internal").getImmediate(), Ox)
-     }), "PUBLIC")), (0, rx.y)(new cx.g("analytics-internal", (function(xx) {
-       try {
-         const Hx = xx.getProvider(jH).getImmediate();
-         return {
-           logEvent: (xx, Ox, rx) => OO(Hx, xx, Ox, rx)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function me() {
+       de || (de = !0, Qe.c._LinesMeshParser = (ee, Me) => ke.Parse(ee, Me))
+     }(Be = ke.prototype).enableEdgesRendering ?? (Be.enableEdgesRendering = (0, Ke.g)("LinesMesh", "enableEdgesRendering")), (fe = ie.prototype).enableEdgesRendering ?? (fe.enableEdgesRendering = (0, Ke.g)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5-L3926` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/312.js#L4-L239) · [Before (L5-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/312.js#L5-L3926)

```diff
-     43278: (xx, Hx, Ox) => {
-         Ox.r(Hx), Ox.d(Hx, {
-           ActionCodeOperation: () => ix,
-           ActionCodeURL: () => kH,
-           AuthCredential: () => pH,
-           AuthErrorCodes: () => Ax,
-           EmailAuthCredential: () => wH,
-           EmailAuthProvider: () => vH,
-           FacebookAuthProvider: () => rO,
-           FactorId: () => tx,
-           GithubAuthProvider: () => hO,
-           GoogleAuthProvider: () => KO,
-           OAuthCredential: () => ZH,
-           OAuthProvider: () => OO,
-           OperationType: () => ox,
-           PhoneAuthCredential: () => CH,
- ... (3906 more removed lines; see GitHub link above)
+   43480: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => De,
+       d: () => re,
+       g: () => Ze,
+       h: () => Se,
+       j: () => ue,
+       l: () => Re
+     });
+     var Be = Pe(43032),
+       fe = Pe(43100),
+       Ee = Pe(39549),
+       Ne = Pe(43146),
+       Qe = Pe(43489),
+       Fe = Pe(43360),
+       ge = Pe(43062),
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3928-L3952` → after: `L241-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L241-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/312.js#L241-L354) · [Before (L3928-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/312.js#L3928-L3952)

```diff
-           RK = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function UK(xx) {
-           const Hx = xx.config;
-           Fx(Hx.authDomain, xx, "auth-domain-config-required");
-           const Ox = Hx.emulator ? mx(Hx, "emulator/auth/iframe") : `https://${xx.config.authDomain}/__/auth/iframe`,
-             hx = {
-               apiKey: Hx.apiKey,
-               appName: xx.name,
-               v: Kx.g
-             },
-             cx = RK.get(xx.config.apiHost);
- ... (9 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, Qe), Be ? Pe.setEffect(Ae, ne, this._materialContext) : De && De.setEffect(Ae, ne), this._onEffectCreatedObservable && (Oe.effect = Ae, Oe.subMesh = Pe ?? ee?.aJ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Oe))), De._wasPreviouslyUsingInstances = !!Me,  … [truncated]
+       }
+       bindOnlyWorldMatrix(ee, Me) {
+         const Pe = Me ?? this.getEffect();
+         if (!Pe) return;
+         const Be = this._options.uniforms; - 1 !== Be.indexOf("world") && Pe.setMatrix("world", ee);
+         const fe = this.oW(); - 1 !== Be.indexOf("worldView") && (ee.multiplyToRef(fe.getViewMatrix(), this._cachedWorldViewMatrix), Pe.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Be.indexOf("worldViewProjection") && (ee.multiplyToRef(fe.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(ee, Me, Pe) {
+         this.bind(ee, Me, Pe._drawWrapperOverride?.effect, Pe)
+       }
+       bind(ee, Me, Pe, Be) {
+         const fe = Be && this._storeEffectOnSubMeshes,
+           Ee = Pe ?? (fe ? Be.effect : this.getEffect());
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3954-L4026` → after: `L356-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L356-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/312.js#L356-L573) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/312.js#L3954-L4026)

```diff
-         class LK {
-           constructor(xx) {
-             this.window = xx, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (xx) {}
-           }
-         }
- 
-         function VK(xx, Hx, Ox) {
-           let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const cx = Math.max((window.screen.availHeight - hx) / 2, 0).toString(),
-             Jx = Math.max((window.screen.availWidth - Kx) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         const Pe = Object.keys(this._options);
+         for (const Be of Pe) {
+           const ee = this._options[Be];
+           Array.isArray(ee) && (this._options[Be] = ee.slice(0))
+         }
+         this.stencil.copyTo(Me.stencil);
+         for (const Be in this._textures) Me.setTexture(Be, this._textures[Be]);
+         for (const Be in this._internalTextures) Me.setInternalTexture(Be, this._internalTextures[Be]);
+         for (const Be in this._textureArrays) Me.setTextureArray(Be, this._textureArrays[Be]);
+         for (const Be in this._externalTextures) Me.setExternalTexture(Be, this._externalTextures[Be]);
+         for (const Be in this._ints) Me.setInt(Be, this._ints[Be]);
+         for (const Be in this._uints) Me.setUInt(Be, this._uints[Be]);
+         for (const Be in this._floats) Me.setFloat(Be, this._floats[Be]);
+         for (const Be in this._floatsArrays) Me.setFloats(Be, this._floatsArrays[Be]);
+         for (const Be in this._colors3) Me.setColor3(Be, this._colors3[Be]);
+         for (const Be in this._colors3Arrays) Me._colors3Arrays[Be] = this._colors3Arrays[Be];
+ ... (202 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L143` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L4-L143)

```diff
-   43324: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       $b: () => kx,
-       $c: () => Fx,
-       A: () => BH,
-       Ae: () => XO,
-       Af: () => vO,
-       Bb: () => HO,
-       Bd: () => lx,
-       Be: () => ZO,
-       Cd: () => nx,
-       Dc: () => wx,
-       Df: () => Hr,
-       E: () => ix,
-       Eb: () => XH,
-       Fd: () => IH,
- ... (124 more removed lines; see GitHub link above)
+   43502: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => wP
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L145-L799` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L8-L12) · [Before (L145-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L145-L799)

```diff
-     const rx = -2147483648,
-       Kx = 12,
-       hx = 12,
-       cx = 4095,
-       Jx = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       tx = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (639 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe);
+     const Ne = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       Qe = 3e3;
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L801-L855` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L14-L23) · [Before (L801-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L801-L855)

```diff
-     function tO(xx, Hx, Ox, rx, Kx) {
-       var hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx;
-       switch (xx) {
-         case 32:
-           return 4 === rx && (null === (hx = Kx.tickEnd) || void 0 === hx || hx.call(Kx, AH.xi(Hx, Ox)), !0);
-         case 33:
-           return 12 === rx && (null === (cx = Kx.entitySpawned) || void 0 === cx || cx.call(Kx, fH.serverId(Hx, Ox), fH.index(Hx, Ox), fH.kind(Hx, Ox)), !0);
-         case 34:
-           return 12 === rx && (null === (Jx = Kx.entityDespawned) || void 0 === Jx || Jx.call(Kx, fH.serverId(Hx, Ox), fH.index(Hx, Ox), fH.kind(Hx, Ox)), !0);
-         case 39:
-           return !(rx < 20) && (null === (tx = Kx.changeBlockFail) || void 0 === tx || tx.call(Kx, TH.pos(Hx, Ox, 0), TH.pos(Hx, Ox, 1), TH.pos(Hx, Ox, 2), TH.actual(Hx, Ox), TH.dataLen(Hx, Ox), Ox + 20, rx - 20), !0);
-         case 46:
-           return 0 === rx && (null === (Sx = Kx.changeBlockFailEnd) || void 0 === Sx || Sx.call(Kx), !0);
-         case 48:
-           return 20 === rx && (null === (Dx = Kx.inventoryEvent) || void 0 === Dx || Dx.call(Kx, aH.what(Hx, Ox), aH.value(Hx, Ox), aH.pos(Hx, Ox, 0), aH.pos(Hx, Ox, 1), aH.pos(Hx, Ox, 2), aH.block(Hx, Ox)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function Fe(ee) {
+       return ee.down && ee.inPlay && !ee.bound
+     }
+ 
+     function ge(ee, Me) {
+       let Pe = 0,
+         Be = ee.length;
+       for (; Pe < Be;) {
+         const fe = Pe + Be >> 1;
+         ee[fe].atMs <= Me ? Pe = fe + 1 : Be = fe
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L915` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L29-L33) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L915)

```diff
-       return DO.buffer !== xx.buffer && (DO = new Uint8Array(xx.buffer)), DO
+       let {
+         code: Me,
+         unbound: Pe
+       } = ee;
+       return `${Me}:${Pe}`
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L918-L921` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L36-L37) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L918-L921)

```diff
-     function iO(xx, Hx, Ox) {
-       const rx = xx.qo(66, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint8(rx + 0, Ox), !0
+     function Ke(ee, Me) {
+       return Me[1] - ee[1] || (ee[0] < Me[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L924-L927` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L74-L79) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L924-L927)

```diff
-     function XO(xx, Hx, Ox) {
-       const rx = xx.qo(67, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+     function ie(ee) {
+       var Me;
+       const Pe = ke[ee];
+       if (void 0 !== Pe) return Pe;
+       const Be = null !== (Me = /^(?:Key|Digit)(.)$/.exec(ee)) && void 0 !== Me ? Me : /^Numpad(.+)$/.exec(ee);
+       return null !== Be ? ee.startsWith("Numpad") ? `Num ${Be[1]}` : Be[1] : ee
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L930-L933` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L86-L91) · [Before (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L930-L933)

```diff
-     function IO(xx, Hx, Ox) {
-       const rx = xx.qo(68, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint8(rx + 0, Ox), !0
+     function ue(ee) {
+       const Me = Math.max(0, Math.floor(ee / 1e3)),
+         Pe = Math.floor(Me / 3600),
+         Be = Math.floor(Me % 3600 / 60),
+         fe = String(Me % 60).padStart(2, "0");
+       return Pe > 0 ? `${Pe}:${String(Be).padStart(2,"0")}:${fe}` : `${Be}:${fe}`
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L936-L940` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L94-L95) · [Before (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L936-L940)

```diff
-     function jO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(69, Hx, 4 + rx.length);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setUint8(Kx + 0, Ox), oO(hx).set(rx, hx.byteOffset + Kx + 4), !0
+     function Ze(ee, Me) {
+       return getComputedStyle(ee).getPropertyValue(Me).trim()
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L943-L947` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L98-L106) · [Before (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L943-L947)

```diff
-     function NO(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(128, Hx, 4 + Kx.length);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       return cx.setUint8(hx + 0, Ox), cx.setUint16(hx + 2, rx, !0), oO(cx).set(Kx, cx.byteOffset + hx + 4), !0
+     function Se(ee, Me) {
+       switch (ee.kind) {
+         case "note":
+           return ee.label;
+         case "hidden":
+           return Me.tabHidden;
+         default:
+           return Me[ee.kind]
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L950-L953` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L109-L127) · [Before (L950-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L950-L953)

```diff
-     function AO(xx, Hx, Ox) {
-       const rx = xx.qo(131, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setInt32(rx + 0, Ox, !0), !0
+     function re(ee) {
+       let {
+         draw: Me,
+         className: Pe
+       } = ee;
+       const fe = (0, Be.useRef)(null);
+       return (0, Be.useEffect)((() => {
+         const ee = fe.current,
+           Pe = ee.getContext("2d");
+         if (null === Me || null === Pe) return;
+         const {
+           clientWidth: Be,
+           clientHeight: Ee
+         } = ee, Ne = window.devicePixelRatio;
+         ee.width = Math.round(Be * Ne), ee.height = Math.round(Ee * Ne), Pe.setTransform(Ne, 0, 0, Ne, 0, 0), Me(Pe, Be, Ee, ee)
+       }), [Me]), (0, Oe.jsx)("canvas", {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L956-L959` → after: `L130-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L130-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L130-L350) · [Before (L956-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L956-L959)

```diff
-     function fO(xx, Hx, Ox) {
-       const rx = xx.qo(132, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+     function Ie(ee) {
+       let {
+         controller: Me,
+         frames: Pe,
+         input: fe,
+         markers: Ee,
+         inactiveRanges: Ne,
+         videoGaps: ge,
+         labels: Ue
+       } = ee;
+       const {
+         timeline: ke
+       } = Me, Ie = (0, Be.useRef)(null), [De, be] = (0, Be.useState)(0), [ve, ne] = (0, Be.useState)(null), Ae = (0, Be.useRef)(null), ae = Math.max(1, ke.durationMs);
+       ! function(ee, Me, Pe) {
+         (0, Be.useEffect)((() => {
+           let Be = 0,
+ ... (205 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L962-L965` → after: `L364-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L364-L373) · [Before (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L962-L965)

```diff
-     function TO(xx, Hx, Ox) {
-       const rx = xx.qo(133, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+     function Ge(ee) {
+       const Me = ee.filter((ee => ee.endMs > ee.startMs)).sort(((ee, Me) => ee.startMs - Me.startMs)),
+         Pe = [];
+       for (const Be of Me) {
+         const ee = Pe.at(-1);
+         void 0 !== ee && Be.startMs <= ee.endMs ? ee.endMs = Math.max(ee.endMs, Be.endMs) : Pe.push({
+           ...Be
+         })
+       }
+       return Pe
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L967-L971` → after: `L375-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L375-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L375-L412) · [Before (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L967-L971)

```diff
- 
-     function aO(xx, Hx, Ox) {
-       const rx = xx.qo(144, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint8(rx + 0, Ox), !0
+     class Ve {
+       constructor(ee) {
+         this.OO = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.OO = Ge(ee), this.positionStarts = [];
+         let Me = 0;
+         for (const Pe of this.OO) this.positionStarts.push(Me), Me += Pe.endMs - Pe.startMs;
+         this.durationMs = Me
+       }
+       get startMs() {
+         var ee, Me;
+         return null !== (ee = null === (Me = this.OO[0]) || void 0 === Me ? void 0 : Me.startMs) && void 0 !== ee ? ee : 0
+       }
+       get endMs() {
+         var ee, Me;
+         return null !== (ee = null === (Me = this.OO.at(-1)) || void 0 === Me ? void 0 : Me.endMs) && void 0 !== ee ? ee : 0
+       }
+       toPosition(ee) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L974-L978` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L415-L416) · [Before (L974-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L974-L978)

```diff
-     function PO(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(145, Hx, 12);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       return cx.setInt32(hx + 0, Ox, !0), cx.setInt32(hx + 4, rx, !0), cx.setInt32(hx + 8, Kx, !0), !0
+     function ye(ee) {
+       return [...ee].sort(((ee, Me) => ee.startMs - Me.startMs))
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L981-L985` → after: `L419-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L419-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L419-L466) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L981-L985)

```diff
-     function zO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(256, Hx, 4 + rx.length);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setUint16(Kx + 0, Ox, !0), oO(hx).set(rx, hx.byteOffset + Kx + 4), !0
+     function Le(ee, Me) {
+       let Pe = 1 / 0,
+         Be = -1 / 0;
+       const fe = ee => {
+         Pe = Math.min(Pe, ee), Be = Math.max(Be, ee)
+       };
+       for (const Ee of [...ee.videoSegments, ...ee.telemetryChunks]) fe(Ee.startMs), fe(Ee.endMs);
+       for (const Ee of ee.domEvents) fe(Me.toEpoch(Ee.timestamp));
+       return Pe < Be ? {
+         startMs: Pe,
+         endMs: Be
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L989-L991` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L511-L535) · [Before (L989-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L989-L991)

```diff
-       const rx = xx.qo(258, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint8(rx + 0, Ox), !0
+       return function(ee, Me) {
+         const Pe = [];
+         for (const Be of ee) {
+           let ee = Be.startMs;
+           for (const fe of Me) fe.endMs <= ee || fe.startMs >= Be.endMs || (fe.startMs > ee && Pe.push({
+             startMs: ee,
+             endMs: fe.startMs
+           }), ee = Math.max(ee, fe.endMs));
+           ee < Be.endMs && Pe.push({
+             startMs: ee,
+             endMs: Be.endMs
+           })
+         }
+         return Pe
+       }(function(ee) {
+         const Me = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L994-L1001` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L538-L540) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L994-L1001)

```diff
-     function YO(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-       const Sx = xx.qo(320, Hx, 48 + tx.length);
-       if (Sx < 0) return !1;
-       const Dx = xx.view;
-       Dx.setUint32(Sx + 0, Ox, !0), Dx.setUint16(Sx + 4, rx, !0), Dx.setUint16(Sx + 6, Kx, !0), Dx.setUint32(Sx + 8, hx, !0);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat64(Sx + 12 + 8 * ox, cx[ox], !0);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat32(Sx + 36 + 4 * ox, Jx[ox], !0);
-       return oO(Dx).set(tx, Dx.byteOffset + Sx + 48), !0
+     function ce(ee) {
+       var Me, Pe, Be;
+       return ee.type === le.c.IncrementalSnapshot ? Te.has(null !== (Pe = null === (Be = ee.data) || void 0 === Be ? void 0 : Be.source) && void 0 !== Pe ? Pe : -1) : ee.type === le.c.Custom && (null === (Me = ee.data) || void 0 === Me ? void 0 : Me.tag) === xe
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1004-L1011` → after: `L543-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L543-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L543-L562) · [Before (L1004-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1004-L1011)

```diff
-     function FO(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-       const Sx = xx.qo(321, Hx, 48 + tx.length);
-       if (Sx < 0) return !1;
-       const Dx = xx.view;
-       Dx.setUint32(Sx + 0, Ox, !0), Dx.setInt32(Sx + 4, rx, !0), Dx.setUint16(Sx + 8, Kx, !0), Dx.setUint16(Sx + 10, hx, !0);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat64(Sx + 12 + 8 * ox, cx[ox], !0);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat32(Sx + 36 + 4 * ox, Jx[ox], !0);
-       return oO(Dx).set(tx, Dx.byteOffset + Sx + 48), !0
+     function je(ee, Me) {
+       const Pe = [];
+       for (const Ne of ee)
+         if (Ne.type === le.c.Custom) {
+           var Be;
+           const ee = null === (Be = Ne.data) || void 0 === Be ? void 0 : Be.tag,
+             fe = void 0 === ee ? void 0 : ze[ee];
+           void 0 !== fe && Pe.push({
+             kind: fe,
+             atMs: Me.toEpoch(Ne.timestamp)
+           })
+         } else if (Ne.type === le.c.Plugin) {
+         var fe, Ee;
+         const ee = Ne.data;
+         "rrweb/console@1" !== (null === ee || void 0 === ee ? void 0 : ee.plugin) || "error" !== (null === (fe = ee.payload) || void 0 === fe ? void 0 : fe.level) && "assert" !== (null === (Ee = ee.payload) || void 0 === Ee ? void 0 : Ee.level) || Pe.push({
+           kind: "error",
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1013-L1021` → after: `L564-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L564-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L564-L597) · [Before (L1013-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1013-L1021)

```diff
- 
-     function uO(xx, Hx, Ox, rx, Kx, hx, cx) {
-       const Jx = xx.qo(322, Hx, 44 + cx.length);
-       if (Jx < 0) return !1;
-       const tx = xx.view;
-       tx.setUint32(Jx + 0, Ox, !0), tx.setUint32(Jx + 4, rx, !0);
-       for (let Sx = 0; Sx < 3; Sx++) tx.setFloat64(Jx + 8 + 8 * Sx, Kx[Sx], !0);
-       for (let Sx = 0; Sx < 3; Sx++) tx.setFloat32(Jx + 32 + 4 * Sx, hx[Sx], !0);
-       return oO(tx).set(cx, tx.byteOffset + Jx + 44), !0
+     const se = 3e6;
+     class he {
+       constructor(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : se;
+         this.fetchUrls = ee, this.onUrls = Me, this.wallNowMs = Pe, this.refreshableAfterMs = Be, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Pe()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const ee = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         ee > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1023-L1027` → after: `L599-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L599-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L599-L759) · [Before (L1023-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1023-L1027)

```diff
- 
-     function dO(xx, Hx, Ox) {
-       const rx = xx.qo(323, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+     class te {
+       constructor(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : se;
+         this.source = ee, this.description = Me, this.wallNowMs = Pe, this.refreshableAfterMs = Be, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(ee) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const Me = this.wallNowMs();
+         for (const Pe of ee) this.entries.set(Pe.sequence, {
+           urls: Pe,
+           fetchedAtWallMs: Me
+         })
+       }
+       get(ee) {
+         const Me = this.getFresh(ee);
+ ... (145 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1030-L1036` → after: `L762-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L762-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L762-L770) · [Before (L1030-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1030-L1036)

```diff
-     function GO(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.qo(324, Hx, 32 + hx.length);
-       if (cx < 0) return !1;
-       const Jx = xx.view;
-       Jx.setUint32(cx + 0, Ox, !0), Jx.setUint32(cx + 4, rx, !0);
-       for (let tx = 0; tx < 3; tx++) Jx.setFloat64(cx + 8 + 8 * tx, Kx[tx], !0);
-       return oO(Jx).set(hx, Jx.byteOffset + cx + 32), !0
+     function MM(ee) {
+       return {
+         inputRecorded: ee.some((ee => ee.keys.length > 0)),
+         frames: ee.flatMap((ee => ee.frames)),
+         states: ee.flatMap((ee => ee.states)),
+         events: ee.flatMap((ee => ee.events)),
+         actions: ee.flatMap((ee => ee.actions)),
+         keys: ee.flatMap((ee => ee.keys))
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1040` → after: `L774-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L774-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L774-L783) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1040)

```diff
-       return !(xx.qo(325, Hx, 0) < 0)
+       const {
+         actions: Pe
+       } = ee;
+       return !ee.inputRecorded || Pe.length > 0 && Pe[0].atMs <= Me.startMs + 1 ? ee : {
+         ...ee,
+         actions: [{
+           atMs: Me.startMs,
+           bits: 0
+         }, ...Pe]
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1043-L1047` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L786-L796) · [Before (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1043-L1047)

```diff
-     function MO(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.qo(384, Hx, 16);
-       if (cx < 0) return !1;
-       const Jx = xx.view;
-       return Jx.setUint32(cx + 0, Ox, !0), Jx.setUint32(cx + 4, rx, !0), Jx.setFloat32(cx + 8, Kx, !0), Jx.setFloat32(cx + 12, hx, !0), !0
+     function BM(ee) {
+       return ee.flatMap((ee => {
+         let {
+           sequence: Me,
+           url: Pe
+         } = ee;
+         return void 0 === Me || void 0 === Pe ? [] : [{
+           sequence: Me,
+           url: Pe
+         }]
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1050-L1056` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L799-L800) · [Before (L1050-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1050-L1056)

```diff
-     function QO(xx, Hx, Ox, rx, Kx, hx, cx) {
-       const Jx = xx.qo(385, Hx, 36 + cx.length);
-       if (Jx < 0) return !1;
-       const tx = xx.view;
-       tx.setUint32(Jx + 0, Ox, !0), tx.setUint32(Jx + 4, rx, !0);
-       for (let Sx = 0; Sx < 3; Sx++) tx.setFloat64(Jx + 8 + 8 * Sx, Kx[Sx], !0);
-       return tx.setUint32(Jx + 32, hx, !0), oO(tx).set(cx, tx.byteOffset + Jx + 36), !0
+     function fM(ee, Me) {
+       return ee < Me.startMs ? Me.startMs - ee : ee > Me.endMs ? 2 * (ee - Me.endMs) : 0
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1058-L1066` → after: `L802-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L802-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L802-L890) · [Before (L1058-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1058-L1066)

```diff
- 
-     function mO(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-       const Sx = xx.qo(386, Hx, 56 + tx.length);
-       if (Sx < 0) return !1;
-       const Dx = xx.view;
-       Dx.setUint32(Sx + 0, Ox, !0), Dx.setUint8(Sx + 4, rx);
-       for (let ox = 0; ox < 4; ox++) Dx.setFloat32(Sx + 8 + 4 * ox, Kx[ox], !0);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat64(Sx + 24 + 8 * ox, hx[ox], !0);
-       return Dx.setUint32(Sx + 48, cx, !0), Dx.setUint32(Sx + 52, Jx, !0), oO(Dx).set(tx, Dx.byteOffset + Sx + 56), !0
+     class EM {
+       constructor(ee, Me, Pe, Be) {
+         this.data = ee, this.domClock = Me, this.timeline = Pe, this.options = Be, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(ee, Me) {
+           return ee.filter(ce).map((ee => Me.toEpoch(ee.timestamp)))
+         }(ee.domEvents, Me), this.telemetry = new eM(ee.telemetryChunks, Be.loadTelemetryChunk, (() => {
+           this.rebuild()
+         }), Be.onTelemetryFailed, Be.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+         return this.videoGapRanges
+ ... (73 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1069-L1078` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L893-L894) · [Before (L1069-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1069-L1078)

```diff
-     function sO(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-       const Sx = xx.qo(387, Hx, 56);
-       if (Sx < 0) return !1;
-       const Dx = xx.view;
-       Dx.setUint32(Sx + 0, Ox, !0), Dx.setUint16(Sx + 4, rx, !0), Dx.setUint8(Sx + 6, Kx);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat64(Sx + 8 + 8 * ox, hx[ox], !0);
-       for (let ox = 0; ox < 2; ox++) Dx.setFloat32(Sx + 32 + 4 * ox, cx[ox], !0);
-       Dx.setFloat32(Sx + 40, Jx, !0);
-       for (let ox = 0; ox < 3; ox++) Dx.setFloat32(Sx + 44 + 4 * ox, tx[ox], !0);
-       return !0
+     function NM(ee) {
+       return Me => ee >= Me.startMs && ee < Me.endMs
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1080-L1084` → after: `L896-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L896-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L896-L935) · [Before (L1080-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1080-L1084)

```diff
- 
-     function nO(xx, Hx, Ox) {
-       const rx = xx.qo(388, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+     class QM {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (ee, Me, Pe) => {
+             let {
+               replayer: Be
+             } = Pe;
+             this.record(ee), Me && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Be)
+             })))
+           }
+         }
+       }
+       settle(ee) {
+         const Me = ee.iframe.contentDocument;
+         if (null === Me || void 0 === Me || !Me.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1087-L1091` → after: `L949-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L949-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L949-L962) · [Before (L1087-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1087-L1091)

```diff
-     function lO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(389, Hx, 8);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setInt32(Kx + 0, Ox, !0), hx.setFloat32(Kx + 4, rx, !0), !0
+     function ZM(ee, Me) {
+       let {
+         hosts: Pe
+       } = Me, Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const fe = ee.trim();
+       if (/[\\\u0000-\u001f]/.test(fe)) return !1;
+       if (!OM.test(fe)) return !0;
+       let Ee;
+       try {
+         Ee = new URL(fe.startsWith("//") ? `https:${fe}` : fe)
+       } catch {
+         return !1
+       }
+       return "data:" === Ee.protocol ? Be ? "text/css" !== fe.slice(5).split(/[,;]/)[0].trim().toLowerCase() : RM.test(fe) : "blob:" === Ee.protocol || ("http:" === Ee.protocol || "https:" === Ee.protocol) && Pe.some((ee => Ee.hostname === ee || Ee.hostname.endsWith(`.${ee}`)))
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1094-L1098` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L965-L971) · [Before (L1094-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1094-L1098)

```diff
-     function eO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(390, Hx, 8);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setInt32(Kx + 0, Ox, !0), hx.setFloat32(Kx + 4, rx, !0), !0
+     function SM(ee, Me) {
+       return ee.replace(kM, (function(ee) {
+         for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
+         if (ZM(Be.slice(0, 7).find((ee => "string" === typeof ee)), Me, !0)) return ee;
+         const Ee = ee.slice(0, 4).toLowerCase();
+         return "url(" === Ee ? `url("${uM}")` : "@imp" === Ee ? `@import "${uM}"` : `"${uM}"`
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1101-L1105` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L974-L975) · [Before (L1101-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1101-L1105)

```diff
-     function pO(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.qo(391, Hx, 12);
-       if (cx < 0) return !1;
-       const Jx = xx.view;
-       return Jx.setFloat32(cx + 0, Ox, !0), Jx.setFloat32(cx + 4, rx, !0), Jx.setUint8(cx + 8, Kx), Jx.setUint8(cx + 9, hx), !0
+     function rM(ee) {
+       return mM.test(ee.replace(kM, '""'))
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1108-L1111` → after: `L978-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L978-L991) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1108-L1111)

```diff
-     function EO(xx, Hx, Ox) {
-       const rx = xx.qo(392, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+     function IM(ee) {
+       let Me = "between";
+       for (let Pe = 0; Pe < ee.length; Pe++) {
+         const Be = ee[Pe];
+         if ("/" === Be && "*" === ee[Pe + 1]) {
+           if (Pe = ee.indexOf("*/", Pe + 2), -1 === Pe) return "open";
+           Pe++, Me = "between"
+         } else if ('"' === Be || "'" === Be) {
+           for (Pe++; Pe < ee.length && ee[Pe] !== Be && !/[\n\r\f]/.test(ee[Pe]); Pe++) "\\" === ee[Pe] && Pe++;
+           if (Pe >= ee.length) return "open";
+           Me = "token"
+         } else "\\" === Be ? (Pe++, Me = "token") : ";" === Be || "{" === Be || "}" === Be ? Me = "between" : /\s/.test(Be) || (Me = "token")
+       }
+       return Me
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1114-L1118` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L994-L1001) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1114-L1118)

```diff
-     function RO(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(393, Hx, 12);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       return cx.setUint32(hx + 0, Ox, !0), cx.setUint16(hx + 4, rx, !0), cx.setFloat32(hx + 8, Kx, !0), !0
+     function DM(ee, Me) {
+       const Pe = SM(ee, Me);
+       if (rM(Pe) || "open" === IM(Pe)) return "";
+       if (!Pe.includes("\\")) return Pe;
+       const Be = function(ee) {
+         return ee.replace(dM, ((ee, Me, Pe) => void 0 !== Me ? String.fromCodePoint(Math.min(parseInt(Me, 16), 1114111)) : null !== Pe && void 0 !== Pe ? Pe : ""))
+       }(Pe);
+       return SM(Be, Me) !== Be || rM(Be) ? "" : Pe
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1121-L1129` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1004-L1006) · [Before (L1121-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1121-L1129)

```diff
-     function UO(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox) {
-       const ix = xx.qo(394, Hx, 56 + ox.length);
-       if (ix < 0) return !1;
-       const Xx = xx.view;
-       Xx.setUint32(ix + 0, Ox, !0), Xx.setUint16(ix + 4, rx, !0), Xx.setUint8(ix + 6, Kx), Xx.setUint8(ix + 7, hx);
-       for (let Ix = 0; Ix < 3; Ix++) Xx.setFloat64(ix + 8 + 8 * Ix, cx[Ix], !0);
-       Xx.setFloat32(ix + 32, Jx, !0), Xx.setInt32(ix + 36, tx, !0);
-       for (let Ix = 0; Ix < 3; Ix++) Xx.setFloat32(ix + 40 + 4 * Ix, Sx[Ix], !0);
-       return Xx.setFloat32(ix + 52, Dx, !0), oO(Xx).set(ox, Xx.byteOffset + ix + 56), !0
+     function bM(ee, Me) {
+       const Pe = iM.test(ee) ? DM(ee, Me) : ee;
+       return Pe.split("/* rr_split */").every((ee => "between" === IM(ee))) ? Pe : ""
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1133-L1135` → after: `L1010-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1010-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1010-L1039) · [Before (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1133-L1135)

```diff
-       const rx = xx.qo(398, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setUint32(rx + 0, Ox, !0), !0
+       if ("string" === typeof Me) {
+         const Be = ee.toLowerCase();
+         if (KM.has(Be)) return null;
+         if (gM.has(Be)) return function(ee, Me) {
+           return ee.split(",").every((ee => {
+             const Pe = ee.trim().split(/\s+/)[0];
+             return void 0 === Pe || "" === Pe || ZM(Pe, Me)
+           }))
+         }(Me, Pe) ? Me : null;
+         if (UM.has(Be)) {
+           return Me.split(";").every((ee => ZM(ee, Pe))) ? vM("", Me, Pe) : null
+         }
+         return FM.has(Be) ? ZM(Me, Pe) ? Me : null : "_csstext" === Be ? bM(Me, Pe) : iM.test(Me) ? DM(Me, Pe) : Me
+       }
+       if (Array.isArray(Me)) return Me.map((ee => vM("", ee, Pe)));
+       if (null !== Me && "object" === typeof Me) {
+ ... (14 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1138-L1142` → after: `L1042-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1042-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1042-L1054) · [Before (L1138-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1138-L1142)

```diff
-     function LO(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(399, Hx, 12);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       return cx.setUint32(hx + 0, Ox, !0), cx.setUint32(hx + 4, rx, !0), cx.setFloat32(hx + 8, Kx, !0), !0
+     function nM(ee, Me) {
+       const Pe = (ee, Be) => {
+         if (null === ee || "object" !== typeof ee) return;
+         const fe = ee;
+         if (Me(fe, Be), Array.isArray(fe.childNodes))
+           for (const Me of fe.childNodes) Pe(Me, fe.id)
+       };
+       for (const Be of ee) {
+         const ee = Be.data;
+         if (Be.type === le.c.FullSnapshot) Pe(null === ee || void 0 === ee ? void 0 : ee.node, null);
+         else if (Be.type === le.c.IncrementalSnapshot && Array.isArray(null === ee || void 0 === ee ? void 0 : ee.adds))
+           for (const Me of ee.adds) Pe(null === Me || void 0 === Me ? void 0 : Me.node, null === Me || void 0 === Me ? void 0 : Me.parentId)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1145-L1148` → after: `L1057-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1057-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1057-L1076) · [Before (L1145-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1145-L1148)

```diff
-     function VO(xx, Hx, Ox) {
-       const rx = xx.qo(448, Hx, 4);
-       if (rx < 0) return !1;
-       return xx.view.setFloat32(rx + 0, Ox, !0), !0
+     function AM(ee) {
+       const Me = new Set,
+         Pe = [];
+       nM(ee, ((ee, Be) => {
+         let {
+           id: fe,
+           tagName: Ee
+         } = ee;
+         "number" === typeof fe && ("string" === typeof Ee && "style" === Ee.toLowerCase() && Me.add(fe), Pe.push({
+           id: fe,
+           parentId: Be
+         }))
+       }));
+       const Be = new Set;
+       for (const {
+           id: fe,
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1151-L1156` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1105-L1109) · [Before (L1151-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1151-L1156)

```diff
-     function wO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(450, Hx, 12);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       for (let cx = 0; cx < 2; cx++) hx.setFloat32(Kx + 0 + 4 * cx, Ox[cx], !0);
-       return hx.setUint8(Kx + 8, rx), !0
+     function yM(ee) {
+       const Me = ee.attributes,
+         Pe = null === Me || void 0 === Me ? void 0 : Me.rel,
+         Be = null === Me || void 0 === Me ? void 0 : Me.href;
+       return "link" === ee.tagName && "string" === typeof Pe && Pe.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Be ? Be : null
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1159-L1163` → after: `L1112-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1112-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1112-L1129) · [Before (L1159-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1159-L1163)

```diff
-     function BO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(452, Hx, 8);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setFloat32(Kx + 0, Ox, !0), hx.setUint8(Kx + 4, rx), !0
+     function LM(ee) {
+       const Me = new Map;
+       nM(ee, (ee => {
+         const Pe = yM(ee);
+         null !== Pe && Me.set(ee.id, Pe)
+       }));
+       const Pe = new Map;
+       for (const fe of ee) {
+         const ee = fe.data;
+         if (fe.type === le.c.IncrementalSnapshot && (null === ee || void 0 === ee ? void 0 : ee.source) === le.d.Mutation)
+           for (const fe of null !== (Be = ee.attributes) && void 0 !== Be ? Be : []) {
+             var Be;
+             const ee = fe.attributes._cssText,
+               Ee = Me.get(fe.id);
+             "string" !== typeof ee || void 0 === Ee || Pe.has(Ee) || Pe.set(Ee, ee)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1166-L1170` → after: `L1132-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1132-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1132-L1181) · [Before (L1166-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1166-L1170)

```diff
-     function ZO(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(454, Hx, 4);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       return cx.setUint8(hx + 0, Ox), cx.setUint8(hx + 1, rx), cx.setUint8(hx + 2, Kx), !0
+     function CM(ee, Me, Pe) {
+       var Be;
+       if ("string" === typeof ee) {
+         if (!Me) return ee;
+         const Be = function(ee) {
+           return ee.replace(GM, "$1-webkit-mask-clip: $3; $2")
+         }(ee);
+         return null === Pe.pointer ? Be : function(ee, Me) {
+           return ee.replace(XM, (ee => ee.replace(lM, ((ee, Pe, Be) => {
+             const fe = Pe.toLowerCase(),
+               Ee = aM[Me][fe];
+             if (void 0 === Be) return "none" === Ee ? JM : wM;
+             const Ne = Be.toLowerCase();
+             return oM[fe].includes(Ne) ? Ne === Ee ? wM : JM : ee
+           }))))
+         }(Be, Pe.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1172-L1178` → after: `L1183-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1183-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1183-L1276) · [Before (L1172-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1172-L1178)

```diff
- 
-     function gO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(455, Hx, 40);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       for (let cx = 0; cx < 9; cx++) hx.setInt32(Kx + 0 + 4 * cx, Ox[cx], !0);
-       return hx.setUint32(Kx + 36, rx, !0), !0
+     const WM = "brv-styles",
+       YM = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       TM = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class xM {
+       static create(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
+         if (!Me.some((ee => ee.type === le.c.FullSnapshot))) return null;
+         const Fe = function(ee, Me) {
+           const Pe = {
+             sheets: LM(ee),
+             styleTextIds: AM(ee),
+             pointer: Me
+           };
+           return ee.map((ee => {
+             if (ee.type !== le.c.FullSnapshot && ee.type !== le.c.IncrementalSnapshot) return ee;
+             const Me = CM(ee.data, !1, Pe);
+             return Me === ee.data ? ee : {
+ ... (78 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1180-L1185` → after: `L1278-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1278-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1278-L1303) · [Before (L1180-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1180-L1185)

```diff
- 
-     function CO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(456, Hx, 8);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setFloat32(Kx + 0, Ox, !0), hx.setUint8(Kx + 4, rx), !0
+     const HM = {
+       width: 1280,
+       height: 720
+     };
+     class qM {
+       constructor(ee, Me) {
+         this.root = ee, this.onViewportChanged = Me, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ee.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(ee)
+       }
+       setViewport(ee) {
+         var Me;
+         null === ee || ee.width <= 0 || ee.height <= 0 || ee.width === (null === (Me = this.viewport) || void 0 === Me ? void 0 : Me.width) && ee.height === this.viewport.height || (this.viewport = ee, this.element.style.width = `${ee.width}px`, this.element.style.height = `${ee. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1187-L1194` → after: `L1305-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1305-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1305-L1335) · [Before (L1187-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1187-L1194)

```diff
- 
-     function kO(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(457, Hx, 16);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       for (let Jx = 0; Jx < 3; Jx++) cx.setInt32(hx + 0 + 4 * Jx, Ox[Jx], !0);
-       for (let Jx = 0; Jx < 3; Jx++) cx.setInt8(hx + 12 + 1 * Jx, rx[Jx]);
-       return cx.setUint8(hx + 15, Kx), !0
+     class zM {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : se;
+         this.urls = void 0, this.urls = new te(ee, "video URLs", Me, Pe)
+       }
+       reset(ee) {
+         this.urls.reset(ee.flatMap((ee => {
+           var Me;
+           return null !== (Me = function(ee) {
+             return "url" in ee ? null === ee.url ? null : {
+               sequence: ee.sequence,
+               url: ee.url
+             } : void 0 === ee.partUrls ? null : {
+               sequence: ee.sequence,
+               partUrls: ee.partUrls
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1196-L1202` → after: `L1337-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1337-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1337-L1353) · [Before (L1196-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1196-L1202)

```diff
- 
-     function yO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(458, Hx, 16);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       for (let cx = 0; cx < 3; cx++) hx.setFloat32(Kx + 0 + 4 * cx, Ox[cx], !0);
-       return hx.setFloat32(Kx + 12, rx, !0), !0
+     async function pM(ee, Me, Pe) {
+       const Be = [];
+       let fe = ee.length,
+         Ee = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, ee.length)
+       }, (() => (async () => {
+         for (; Ee < fe;) {
+           const Qe = Ee++;
+           try {
+             Be[Qe] = await Me(ee[Qe], Pe)
+           } catch (Ne) {
+             if (Pe.aborted) throw Ne;
+             console.warn(`Replay video part ${Qe} failed to load; playing the parts before it.`, Ne), fe = Math.min(fe, Qe)
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1205-L1209` → after: `L1356-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1356-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1356-L1381) · [Before (L1205-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1205-L1209)

```diff
-     function vO(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(530, Hx, 4 + rx.length);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setUint8(Kx + 0, Ox), oO(hx).set(rx, hx.byteOffset + Kx + 4), !0
+     function cM(ee) {
+       const Me = [];
+       let Pe = 0;
+       for (const Ue of ee) Me.push(Pe), Pe += Ue.byteLength;
+       let Be = 0;
+       const fe = Pe => {
+           for (; Me[Be] > Pe;) Be--;
+           for (; Be + 1 < Me.length && Me[Be + 1] <= Pe;) Be++;
+           return ee[Be][Pe - Me[Be]]
+         },
+         Ee = ee => fe(ee) * 2 ** 24 + 65536 * fe(ee + 1) + 256 * fe(ee + 2) + fe(ee + 3);
+       let Ne = 0,
+         Qe = !1,
+         Fe = !1,
+         ge = 0;
+       for (; Ne + 8 <= Pe;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1211-L1216` → after: `L1383-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1383-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1383-L1422) · [Before (L1211-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1211-L1216)

```diff
- 
-     function xr(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.qo(531, Hx, 12 + hx.length);
-       if (cx < 0) return !1;
-       const Jx = xx.view;
-       return Jx.setFloat32(cx + 0, Ox, !0), Jx.setFloat32(cx + 4, rx, !0), Jx.setUint32(cx + 8, Kx, !0), oO(Jx).set(hx, Jx.byteOffset + cx + 12), !0
+     async function jM(ee, Me) {
+       const Pe = await fetch(ee, {
+         signal: Me
+       });
+       if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
+       return Pe.arrayBuffer()
+     }
+     class sM {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jM,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         this.fetchPart = ee, this.TK = Me, this.blobs = new Map
+       }
+       get(ee, Me) {
+         const Pe = hM(ee, Me),
+           Be = this.blobs.get(Pe);
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1219-L1223` → after: `L1425-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1425-L1426) · [Before (L1219-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1219-L1223)

```diff
-     function Hr(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.qo(532, Hx, 12 + hx.length);
-       if (cx < 0) return !1;
-       const Jx = xx.view;
-       return Jx.setInt32(cx + 0, Ox, !0), Jx.setInt32(cx + 4, rx, !0), Jx.setUint32(cx + 8, Kx, !0), oO(Jx).set(hx, Jx.byteOffset + cx + 12), !0
+     function hM(ee, Me) {
+       return `${ee}/${Me}`
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1226-L1230` → after: `L1429-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1429-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1429-L1439) · [Before (L1226-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1226-L1230)

```diff
-     function Or(xx, Hx, Ox, rx, Kx) {
-       const hx = xx.qo(533, Hx, 8 + Kx.length);
-       if (hx < 0) return !1;
-       const cx = xx.view;
-       return cx.setInt32(hx + 0, Ox, !0), cx.setInt32(hx + 4, rx, !0), oO(cx).set(Kx, cx.byteOffset + hx + 8), !0
+     function tM(ee) {
+       const Me = function(ee) {
+         return ee.map(((Me, Pe) => {
+           const Be = ee[Pe + 1];
+           return void 0 === Be ? Me.endMs : Math.min(Me.endMs, Be.startMs)
+         }))
+       }(ee);
+       return ee.map(((ee, Pe) => ({
+         ...ee,
+         endMs: Me[Pe]
+       }))).filter((ee => ee.endMs > ee.startMs))
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1234` → after: `L1443-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1443-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1443-L1454) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1234)

```diff
-       return !(xx.qo(576, Hx, 0) < 0)
+       let Pe = 0,
+         Be = ee.length - 1;
+       for (; Pe <= Be;) {
+         const fe = Pe + Be >> 1,
+           Ee = ee[fe];
+         if (Me < Ee.startMs) Be = fe - 1;
+         else {
+           if (!(Me >= Ee.endMs)) return Ee;
+           Pe = fe + 1
+         }
+       }
+       return null
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1237-L1244` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1457-L1458) · [Before (L1237-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1237-L1244)

```diff
-     function Kr(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.qo(577, Hx, 36 + hx.length);
-       if (cx < 0) return !1;
-       const Jx = xx.view;
-       Jx.setUint8(cx + 0, Ox);
-       for (let tx = 0; tx < 16; tx++) Jx.setUint8(cx + 4 + 1 * tx, rx[tx]);
-       for (let tx = 0; tx < 16; tx++) Jx.setUint8(cx + 20 + 1 * tx, Kx[tx]);
-       return oO(Jx).set(hx, Jx.byteOffset + cx + 36), !0
+     function MP(ee, Me) {
+       return (Me - ee.startMs) / 1e3
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1247-L1251` → after: `L1461-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1461-L1462) · [Before (L1247-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1247-L1251)

```diff
-     function hr(xx, Hx, Ox, rx) {
-       const Kx = xx.qo(578, Hx, 4 + rx.length);
-       if (Kx < 0) return !1;
-       const hx = xx.view;
-       return hx.setUint8(Kx + 0, Ox), oO(hx).set(rx, hx.byteOffset + Kx + 4), !0
+     function PP(ee) {
+       return Math.max(.4, .1 * ee)
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1254-L1258` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1465-L1466) · [Before (L1254-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1254-L1258)

```diff
-     function cr(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
-       const tx = xx.qo(579, Hx, 36);
-       if (tx < 0) return !1;
-       const Sx = xx.view;
-       return Sx.setFloat64(tx + 0, Ox, !0), Sx.setFloat64(tx + 8, rx, !0), Sx.setFloat64(tx + 16, Kx, !0), Sx.setFloat64(tx + 24, hx, !0), Sx.setUint16(tx + 32, cx, !0), Sx.setUint8(tx + 34, Jx), !0
+     function BP(ee) {
+       return Math.max(.0625, Math.min(16, ee))
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1261-L1262` → after: `L1469-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1469-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1469-L1551) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1261-L1262)

```diff
-       constructor(xx, Hx) {
-         this.core = xx, this.afterCall = Hx
+       constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
+         this.still = Me, this.clock = Pe, this.frameDurationS = Be, this.wallNowMs = fe, this.onLoadFailed = Ne, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new sM, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = tM(ee), this.segmentUrls = new zM(Ee), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(ee) {
+         var Me, Pe;
+ ... (67 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1264-L1266` → after: `L1553-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1553-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1553-L1603) · [Before (L1264-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1264-L1266)

```diff
-       canModify(xx, Hx, Ox) {
-         const rx = this.core.Yhx(xx, Hx, Ox);
-         return this.afterCall(), rx
+       sync(ee, Me) {
+         const {
+           video: Pe
+         } = ee;
+         if (Pe.seeking) return;
+         const {
+           playing: Be,
+           speed: fe
+         } = this.clock, Ee = Be && fe < 16, Ne = function(ee) {
+           let {
+             targetS: Me,
+             currentS: Pe,
+             playing: Be,
+             speed: fe,
+             frameDurationS: Ee
+           } = ee;
+ ... (35 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1268-L1270` → after: `L1605-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1605-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1605-L1630) · [Before (L1268-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1268-L1270)

```diff
-       terrainBlocked(xx, Hx, Ox, rx, Kx) {
-         const hx = this.core.wcx(xx, Hx, Ox, rx, Kx);
-         return this.afterCall(), hx
+       getSlot(ee) {
+         const Me = this.slots.get(ee.sequence);
+         if (void 0 !== Me) return Me;
+         const Pe = "parts" in ee ? this.blobs.get(ee.sequence, ee.parts) : null,
+           Be = null === Pe ? this.segmentUrls.get(ee.sequence) : null;
+         if ("pending" === Be) return null;
+         if ("failed" === Be) return this.failed.has(ee.sequence) || (console.error(`Replay video segment ${ee.sequence} has no URLs to load.`), this.markFailed(ee)), null;
+         const fe = document.createElement("video");
+         fe.className = "brv-video", fe.muted = !0, fe.playsInline = !0, fe.preload = "auto", fe.disablePictureInPicture = !0;
+         const Ee = {
+           segment: ee,
+           video: fe,
+           seekStartedWallMs: null,
+           objectUrl: null,
+           abort: new AbortController
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1272-L1274` → after: `L1632-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1632-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1632-L1637) · [Before (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1272-L1274)

```diff
-       rA(xx, Hx, Ox, rx) {
-         const Kx = this.core.VX(xx, Hx, Ox, rx);
-         return this.afterCall(), Kx
+       loadParts(ee, Me) {
+         this.blobs.load(ee.segment.sequence, Me, ee.abort.signal).then((Me => {
+           if (this.slots.get(ee.segment.sequence) === ee) return null === Me ? (console.error(`Replay video segment ${ee.segment.sequence} has no playable parts.`), void this.markFailed(ee.segment)) : void this.playBlob(ee, Me)
+         }), (Me => {
+           this.slots.get(ee.segment.sequence) === ee && (console.error(`Replay video segment ${ee.segment.sequence} failed to load.`, Me), this.markFailed(ee.segment))
+         }))
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1276-L1278` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1639-L1640) · [Before (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1276-L1278)

```diff
-       blockData(xx, Hx, Ox) {
-         const rx = this.core.Phx(xx, Hx, Ox);
-         return this.afterCall(), rx
+       playBlob(ee, Me) {
+         ee.objectUrl = URL.createObjectURL(Me), ee.video.src = ee.objectUrl
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1280-L1282` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1642-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1642-L1643) · [Before (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1280-L1282)

```diff
-       cameraSweep(xx, Hx, Ox, rx, Kx, hx, cx) {
-         const Jx = this.core.Whx(xx, Hx, Ox, rx, Kx, hx, cx);
-         return this.afterCall(), Jx
+       markFailed(ee) {
+         this.failed.add(ee.sequence), this.onLoadFailed()
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1284-L1286` → after: `L1645-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1645-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1645-L1649) · [Before (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1284-L1286)

```diff
-       hasServerTarget(xx) {
-         const Hx = this.core.whx(xx);
-         return this.afterCall(), Hx
+       showStill(ee) {
+         const Me = null !== ee && ee.url !== this.failedStillUrl ? ee : null;
+         null !== Me && this.stillImage.getAttribute("src") !== Me.url && (this.stillImage.src = Me.url);
+         const Pe = null !== Me && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         Pe !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Pe), this.stillShown = Pe)
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1288-L1290` → after: `L1651-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1651-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1651-L1653) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1288-L1290)

```diff
-       entityInteractable(xx) {
-         const Hx = this.core.Ehx(xx);
-         return this.afterCall(), Hx
+       show(ee) {
+         var Me;
+         this.shown !== ee && (null === (Me = this.shown) || void 0 === Me || Me.video.classList.remove("brv-video-shown"), null === ee || void 0 === ee || ee.video.classList.add("brv-video-shown"), this.shown = ee)
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1292-L1294` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1655-L1656) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1292-L1294)

```diff
-       entityCrouching(xx) {
-         const Hx = this.core.lhx(xx);
-         return this.afterCall(), Hx
+       evictExcept(ee) {
+         for (const [Me, Pe] of this.slots) ee.includes(Pe.segment) || (this.release(Pe), this.slots.delete(Me))
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1296-L1298` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/313.js#L1658-L1659) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/313.js#L1296-L1298)

```diff
-       entityDrawn(xx) {
-         const Hx = this.core.ehx(xx);
-         return this.afterCall(), Hx
+       release(ee) {
+         this.shown === ee && (this.shown = null), ee.abort.abort(), ee.video.pause(), ee.video.removeAttribute("src"), ee.video.load(), ee.video.remove(), null !== ee.objectUrl && URL.revokeObjectURL(ee.objectUrl)
```
