# Changed — Bundle Modifications Report (Part 007 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `7 / 90` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L378-L669` → after: `L53-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L53-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L53-L145) · [Before (L378-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L378-L669)

```diff
-         },
-         fade: function(UU, oU, yU, qU) {
-           var RU = this;
-           if ("loaded" !== RU._state || RU._playLock) return RU._queue.push({
-             event: "fade",
-             action: function() {
-               RU.fade(UU, oU, yU, qU)
-             }
-           }), RU;
-           UU = Math.min(Math.max(0, parseFloat(UU)), 1), oU = Math.min(Math.max(0, parseFloat(oU)), 1), yU = parseFloat(yU), RU.volume(UU, qU);
-           for (var VU = RU._getSoundIds(qU), kU = 0; kU < VU.length; kU++) {
-             var MU = RU._soundById(VU[kU]);
-             if (MU) {
-               if (qU || RU._stopFade(VU[kU]), RU._webAudio && !MU._muted) {
-                 var ZU = DU.ctx.currentTime,
-                   nU = ZU + yU / 1e3;
- ... (276 more removed lines; see GitHub link above)
+         };
+         if (!uU) return FU(UU, AU, aU);
+         const oU = FU(UU).then(AU);
+         return oU.catch((UU => {
+           null === aU || void 0 === aU || aU(UU)
+         })), oU
+       }
+     }(0, tU.e)(WU);
+     const xU = aU.Howl.prototype,
+       LU = xU.init;
+     xU.init = function(UU) {
+       return aU.Howler.volume(), gU.ctx && KU(gU.ctx), LU.call(this, UU)
+     };
+     const eU = xU.unload;
+     xU.unload = function() {
+       const UU = this._src,
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L671-L728` → after: `L147-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L147-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L147-L175) · [Before (L671-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L671-L728)

```diff
-       };
-       var MU = {},
-         ZU = function(UU) {
-           var oU = UU._src;
-           if (MU[oU]) return UU._duration = MU[oU].duration, void hU(UU);
-           if (/^data:[^;]+;base64,/.test(oU)) {
-             for (var yU = atob(oU.split(",")[1]), qU = new Uint8Array(yU.length), RU = 0; RU < yU.length; ++RU) qU[RU] = yU.charCodeAt(RU);
-             TU(qU.buffer, UU)
-           } else {
-             var DU = new XMLHttpRequest;
-             DU.open(UU._xhr.method, oU, !0), DU.withCredentials = UU._xhr.withCredentials, DU.responseType = "arraybuffer", UU._xhr.headers && Object.keys(UU._xhr.headers).forEach((function(oU) {
-               DU.setRequestHeader(oU, UU._xhr.headers[oU])
-             })), DU.onload = function() {
-               var oU = (DU.status + "")[0];
-               "0" === oU || "2" === oU || "3" === oU ? TU(DU.response, UU) : UU._emit("loaderror", null, "Failed loading audio file with status: " + DU.status + ".")
-             }, DU.onerror = function() {
- ... (42 more removed lines; see GitHub link above)
+       }
+     }, (0, pU.f)() && (nU._unlockAudio = () => {
+       const UU = nU.ctx;
+       if (nU._audioUnlocked || !UU) return;
+       nU.autoUnlock = !1;
+       const uU = UU.createBuffer(1, 1, 22050);
+       nU._scratchBuffer = uU;
+       const FU = new AbortController;
+       let tU = "afterPaint";
+       const aU = () => {
+           var tU;
+           if (nU._audioUnlocked) return;
+           null === (tU = nU._autoResume) || void 0 === tU || tU.call(nU);
+           const aU = UU.createBufferSource();
+           aU.buffer = uU, aU.connect(UU.destination), aU.start(0), UU.resume().catch((() => {})), aU.onended = () => {
+             aU.disconnect(0), nU._audioUnlocked = !0, FU.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L730-L733` → after: `L177-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L177-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L177-L204) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L730-L733)

```diff
-       void 0 === (qU = function() {
-         return {
-           Howler: DU,
-           Howl: VU
+       for (const gU of ["touchstart", "touchend"]) document.addEventListener(gU, NU, {
+         capture: !0,
+         signal: FU.signal
+       });
+       for (const gU of pU.b) document.addEventListener(gU, dU, {
+         capture: !0,
+         signal: FU.signal
+       })
+     });
+     let bU = 0;
+     const qU = null === (tU = nU._autoSuspend) || void 0 === tU ? void 0 : tU.bind(aU.Howler);
+ 
+     function CU() {
+       vU();
+       const {
+         ctx: UU,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L735-L737` → after: `L206-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L206-L209) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L735-L737)

```diff
-       }.apply(oU, [])) || (UU.exports = qU), oU.Howler = DU, oU.Howl = VU, "undefined" !== typeof yU.g ? (yU.g.HowlerGlobal = RU, yU.g.Howler = DU, yU.g.Howl = VU, yU.g.Sound = kU) : "undefined" !== typeof window && (window.HowlerGlobal = RU, window.Howler = DU, window.Howl = VU, … [truncated]
-     }(),
-     function() {
+       } : null
+     }
+ 
+     function vU() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L739-L893` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L211-L213) · [Before (L739-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L739-L893)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(UU) {
-         var oU = this;
-         if (!oU.ctx || !oU.ctx.listener) return oU;
-         for (var yU = oU._howls.length - 1; yU >= 0; yU--) oU._howls[yU].stereo(UU);
-         return oU
-       }, HowlerGlobal.prototype.pos = function(UU, oU, yU) {
-         var qU = this;
-         return qU.ctx && qU.ctx.listener ? (oU = "number" !== typeof oU ? qU._pos[1] : oU, yU = "number" !== typeof yU ? qU._pos[2] : yU, "number" !== typeof UU ? qU._pos : (qU._pos = [UU, oU, yU], "undefined" !== typeof qU.ctx.listener.positionX ? (qU.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(UU, oU, yU, qU, RU, DU) {
-         var VU = this;
-         if (!VU.ctx || !VU.ctx.listener) return VU;
-         var kU = VU._orientation;
-         return oU = "number" !== typeof oU ? kU[1] : oU, yU = "number" !== typeof yU ? kU[2] : yU, qU = "number" !== typeof qU ? kU[3] : qU, RU = "number" !== typeof RU ? kU[4] : RU, DU = "number" !== typeof DU ? kU[5] : DU, "number" !== typeof UU ? kU : (VU._orientation = [UU, o … [truncated]
-       }, Howl.prototype.init = (UU = Howl.prototype.init, function(oU) {
-         var yU = this;
-         return yU._orientation = oU.orientation || [1, 0, 0], yU._stereo = oU.stereo || null, yU._pos = oU.pos || null, yU._pannerAttr = {
- ... (139 more removed lines; see GitHub link above)
+       (nU.volume(), nU.ctx && nU.autoUnlock) && (null === (UU = nU._unlockAudio) || void 0 === UU || UU.call(nU))
+     }
+     qU && (nU._autoSuspend = () => bU > 0 ? aU.Howler : qU())
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/122.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/122.js#L2)

```diff
- export const ids = [122];
+ export const ids = [120, 121, 122];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   6365: (UU, oU, yU) => {
+   39659: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L39` → after: `L6-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L6-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L244) · [Before (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L39)

```diff
-       default: () => eU
-     });
-     var qU = yU(1877),
-       RU = yU(68),
-       DU = yU(1440),
-       VU = yU(1369),
-       kU = yU(1361),
-       MU = yU(2570),
-       ZU = yU(1870),
-       nU = yU(1812),
-       TU = yU(1356),
-       hU = yU(21),
-       PU = yU(1799),
-       pU = yU(1721),
-       mU = yU(4082),
-       CU = yU(1889),
- ... (18 more removed lines; see GitHub link above)
+       countDecodesAs: () => oU,
+       decodedAudio: () => WU
+     });
+     var tU = FU(4820),
+       aU = FU(6491);
+     const gU = aU.Howler,
+       pU = new Map;
+     let nU = 0;
+     const NU = {
+         song: 0,
+         sound: 0
+       },
+       dU = new WeakMap,
+       AU = new WeakSet;
+ 
+     function oU(UU, uU) {
+ ... (223 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L41-L42` → after: `L246-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L246-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/122.js#L246-L404) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/122.js#L41-L42)

```diff
- 
-     function eU() {
+       nU(0)
+     }
+     FU.d(uU, {
+       c: () => tU
+     })
+   },
+   39676: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
+   },
+   39706: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU,
+       g: () => nU,
+ ... (143 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L44-L111` → after: `L406-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L406-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/122.js#L406-L535) · [Before (L44-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/122.js#L44-L111)

```diff
-         t: UU
-       } = (0, DU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), {
-         isUserContextUpdating: eU
-       } = (0, VU.c)(), lU = (0, MU.b)("studio"), sU = (0, kU.e)(), rU = (aU = yU.pathname).startsWith(CU.A) ? null : aU.startsWith(FU.docs) ? "docs" : aU.startsWith(FU.leaderboard) ? "leaderboard" : "myGames";
-       var aU;
-       const OU = function(UU) {
-         return UU.startsWith(CU.A) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: FU.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         }
-       }(yU.pathname);
- ... (52 more removed lines; see GitHub link above)
+         ctx: uU,
+         masterGain: FU
+       } = aU.Howler;
+       if (!uU || !FU) return WU = !1, void((0, tU.q)("audio") && (0, tU.l)("audio", `water: no audio output yet, not muffled (${UU?"under":"out"})`));
+       WU = UU, null !== KU && (clearTimeout(KU), KU = null), AU && AU.context === uU && oU || (AU = uU.createBiquadFilter(), AU.type = "lowpass", AU.Q.value = pU, oU = !1);
+       const eU = AU.frequency,
+         bU = uU.currentTime;
+       if (eU.cancelScheduledValues(bU), UU) return oU ? eU.setValueAtTime(eU.value, bU) : (eU.setValueAtTime(LU(uU), bU), AU.connect(uU.destination), FU.connect(AU), CU(FU, uU.destination), oU = !0, (0, tU.q)("audio") && (0, tU.l)("audio", `water: low-pass in the graph (context $ … [truncated]
+       eU.setValueAtTime(eU.value, bU), eU.exponentialRampToValueAtTime(LU(uU), bU + NU), KU = setTimeout(qU, 1e3 * NU + dU)
+     }
+ 
+     function bU() {
+       xU = !1, WU = !1, null !== KU && (clearTimeout(KU), KU = null), qU()
+     }
+ 
+     function qU() {
+ ... (114 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L116` → after: `L5-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/123.js#L5-L27) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/123.js#L4-L116)

```diff
-   6381: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1721),
-       VU = yU(1812),
-       kU = yU(5414),
-       MU = yU(142),
-       ZU = yU(4347),
-       nU = yU(5430),
-       TU = yU(1548);
- 
-     function hU(UU) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+   6493: (UU, uU, FU) => {
+     var tU;
+     ! function() {
+       var aU = function() {
+         this.init()
+       };
+       aU.prototype = {
+         init: function() {
+           var UU = this || gU;
+           return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, U … [truncated]
+         },
+         volume: function(UU) {
+           var uU = this || gU;
+           if (UU = parseFloat(UU), uU.ctx || KU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
+             if (uU._volume = UU, uU._muted) return uU;
+             uU.usingWebAudio && uU.masterGain.gain.setValueAtTime(UU, gU.ctx.currentTime);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L118-L229` → after: `L29-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L29-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/123.js#L29-L830) · [Before (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/123.js#L118-L229)

```diff
-         })]
-       })
-     }
- 
-     function OU() {
-       const {
-         t: UU
-       } = (0, ZU.J)(), oU = (0, CU.useNavigatePreserveSearch)(), {
-         userContext: yU,
-         isUserContextUpdating: RU
-       } = (0, nU.c)(), {
-         isCreating: FU,
-         create: eU
-       } = (0, wU.g)(), [OU, JU] = (0, qU.useState)(null), [GU, YU] = (0, qU.useState)(null), [QU, AU] = (0, qU.useState)(!1);
-       (0, qU.useEffect)((() => {
-         RU || (AU(!1), TU.b.getPublishedGamePreviews(yU, {
- ... (96 more removed lines; see GitHub link above)
+           return uU._volume
+         },
+         mute: function(UU) {
+           var uU = this || gU;
+           uU.ctx || KU(), uU._muted = UU, uU.usingWebAudio && uU.masterGain.gain.setValueAtTime(UU ? 0 : uU._volume, gU.ctx.currentTime);
+           for (var FU = 0; FU < uU._howls.length; FU++)
+             if (!uU._howls[FU]._webAudio)
+               for (var tU = uU._howls[FU]._getSoundIds(), aU = 0; aU < tU.length; aU++) {
+                 var pU = uU._howls[FU]._soundById(tU[aU]);
+                 pU && pU._node && (pU._node.muted = !!UU || pU._muted)
+               }
+           return uU
+         },
+         stop: function() {
+           for (var UU = this || gU, uU = 0; uU < UU._howls.length; uU++) UU._howls[uU].stop();
+           return UU
+ ... (786 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L231-L294` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/123.js#L832-L858) · [Before (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/123.js#L231-L294)

```diff
-         }), NU && (0, rU.jsx)(aU, {})]
-       })
-     }
-   },
-   6392: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => VU,
-       c: () => DU
-     });
-     var qU = yU(1889),
-       RU = yU(1548);
- 
-     function DU(UU) {
-       let {
-         thumbnail: oU,
-         name: yU
- ... (48 more removed lines; see GitHub link above)
+         }
+         return gU
+       }, Howl.prototype.pannerAttr = function() {
+         var UU, FU, tU, aU = this,
+           gU = arguments;
+         if (!aU._webAudio) return aU;
+         if (0 === gU.length) return aU._pannerAttr;
+         if (1 === gU.length) {
+           if ("object" !== typeof gU[0]) return (tU = aU._soundById(parseInt(gU[0], 10))) ? tU._pannerAttr : aU._pannerAttr;
+           UU = gU[0], "undefined" === typeof FU && (UU.pannerAttr || (UU.pannerAttr = {
+             coneInnerAngle: UU.coneInnerAngle,
+             coneOuterAngle: UU.coneOuterAngle,
+             coneOuterGain: UU.coneOuterGain,
+             distanceModel: UU.distanceModel,
+             maxDistance: UU.maxDistance,
+             refDistance: UU.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L296-L304` → after: `L860-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/123.js#L860-L894) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/123.js#L296-L304)

```diff
-         }), (0, VU.jsx)("tbody", {
-           children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
-             children: kU(UU, oU)
-           }, RU(UU))))
-         })]
-       })
-     }
-   },
-   6377: () => {}
+         } else 2 === gU.length && (UU = gU[0], FU = parseInt(gU[1], 10));
+         for (var pU = aU._getSoundIds(FU), nU = 0; nU < pU.length; nU++)
+           if (tU = aU._soundById(pU[nU])) {
+             var NU = tU._pannerAttr;
+             NU = {
+               coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : NU.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : NU.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : NU.coneOuterGain,
+               distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : NU.distanceModel,
+               maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : NU.maxDistance,
+               refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : NU.refDistance,
+               rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : NU.rolloffFactor,
+               panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : NU.panningModel
+             };
+             var dU = tU._panner;
+             dU ? (dU.coneInnerAngle = NU.coneInnerAngle, dU.coneOuterAngle = NU.coneOuterAngle, dU.coneOuterGain = NU.coneOuterGain, dU.distanceModel = NU.distanceModel, dU.maxDistance = NU.maxDistance, dU.refDistance = NU.refDistance, dU.rolloffFactor = NU.rolloffFactor, dU.pann … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L6)

```diff
-   6381: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU
+   6506: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => vU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L8-L15` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/124.js#L8-L21) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/124.js#L8-L15)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1721),
-       VU = yU(1812),
-       kU = yU(5414),
-       MU = yU(142),
-       ZU = yU(4347),
-       nU = yU(5430),
+     var tU = FU(1872),
+       aU = FU(55),
+       gU = FU(1424),
+       pU = FU(1342),
+       nU = FU(1338),
+       NU = FU(2624),
+       dU = FU(1862),
+       AU = FU(1811),
+       oU = FU(1336),
+       WU = FU(22),
+       KU = FU(1796),
+       xU = FU(1712),
+       LU = FU(4191),
+       eU = FU(1887),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L18-L42` → after: `L42-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L42-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/124.js#L42-L108) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/124.js#L18-L42)

```diff
-     function hU(UU) {
-       let {
-         game: oU
-       } = UU;
-       const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         qU = (0, ZU.e)(oU, yU),
-         hU = (0, kU.f)(qU),
-         PU = void 0 !== hU.blurhash;
-       return (0, TU.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
-           loaderType: "Secondary"
-         }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
-           className: RU()("SchematicImage", nU.i, {
-             SchematicImageFadeIn: hU.fadeIn && !PU
-           }),
- ... (9 more removed lines; see GitHub link above)
+     function vU() {
+       const {
+         t: UU
+       } = (0, gU.C)(), uU = (0, dU.useNavigatePreserveSearch)(), FU = (0, tU.u)(), {
+         isUserContextUpdating: vU
+       } = (0, pU.b)(), iU = (0, NU.e)("studio"), sU = (0, nU.g)(), GU = (PU = FU.pathname).startsWith(eU.t) ? null : PU.startsWith(CU.docs) ? "docs" : PU.startsWith(CU.leaderboard) ? "leaderboard" : "myGames";
+       var PU;
+       const hU = function(UU) {
+         return UU.startsWith(eU.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: CU.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   6381: (UU, oU, yU) => {
+   6513: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L6)

```diff
-       d: () => hU
+       b: () => WU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L8)

```diff
-     var qU = yU(1350),
+     var tU = FU(1331),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L10-L15` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L10-L15) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L10-L15)

```diff
-       DU = yU(1721),
-       VU = yU(1812),
-       kU = yU(5414),
-       MU = yU(142),
-       ZU = yU(4347),
-       nU = yU(5430),
+       gU = FU(1712),
+       pU = FU(1811),
+       nU = FU(5548),
+       NU = FU(147),
+       dU = FU(4473),
+       AU = FU(5575),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L23-L24)

```diff
-         qU = (0, ZU.e)(oU, yU),
-         hU = (0, kU.f)(qU),
+         tU = (0, dU.f)(uU, FU),
+         WU = (0, nU.g)(tU),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L28)

```diff
-         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
+         children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L31)

```diff
-           className: RU()("SchematicImage", nU.i, {
+           className: aU()("SchematicImage", AU.f, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L34-L35)

```diff
-           style: (0, nU.h)(hU),
-           children: (0, TU.jsx)(nU.e, {
+           style: (0, AU.d)(WU),
+           children: (0, oU.jsx)(AU.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L47` → after: `L47-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L47-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L47-L235) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L47)

```diff
-   6517: (UU, oU, yU) => {
+   6508: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => hU
+     });
+     FU(6510);
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(371),
+       nU = FU(1314),
+       NU = FU(1471),
+       dU = FU(1424),
+       AU = FU(1342),
+       oU = FU(1849),
+       WU = FU(6513),
+       KU = FU(1796),
+ ... (173 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L49` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L237-L238) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L49)

```diff
-       b: () => CU
+       c: () => pU,
+       d: () => gU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L51-L62` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L240) · [Before (L51-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L51-L62)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(6440),
-       kU = yU(1812),
-       MU = yU(1440),
-       ZU = yU(5004),
-       nU = yU(5142),
-       TU = yU(1721),
-       hU = yU(5013),
-       PU = yU(6519),
-       pU = yU(6527),
+     var tU = FU(1887),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L67-L71` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L245-L246) · [Before (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L67-L71)

```diff
-         folderName: oU,
-         onTexturePackUpdated: RU,
-         disabled: CU = !1,
-         maxFileSizeMb: wU,
-         packOwner: KU
+         thumbnail: uU,
+         name: FU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L127-L140` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L249-L251) · [Before (L127-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L127-L140)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, mU.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [FU("settingsMenu:customTextureWarning"), ".", (0, mU.jsx)("br", {}), FU("settingsMenu:viewDocumentation"), ":", " ", (0, mU.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), sU && (0, mU.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [FU("general:error"), ": ", sU]
-         }), aU && (0, mU.jsx)("div", {
-           className: "CustomTextureError",
+         className: "StudioTableGameCell",
+         children: [(0, aU.jsx)("div", {
+           className: "StudioTableThumbnail",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L142-L182` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L253-L255) · [Before (L142-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L142-L182)

```diff
-         }), (0, mU.jsxs)("div", {
-           ...YU({
-             className: DU()("CustomTextureFolderUpload", {
-               ActiveDrag: AU,
-               Disabled: CU
-             })
-           }),
-           children: [(0, mU.jsx)("input", {
-             ...QU({
-               webkitdirectory: "true"
-             })
-           }), eU && (0, mU.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, mU.jsx)(kU.b, {})
-           }), !eU && !AU && oU && (0, mU.jsxs)(mU.Fragment, {
-             children: [(0, mU.jsx)("div", {
- ... (25 more removed lines; see GitHub link above)
+         }), (0, aU.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L187` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L271) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L187)

```diff
-   6527: (UU, oU, yU) => {
+   6522: (UU, uU, FU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L192-L196` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L275-L277) · [Before (L192-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L192-L196)

```diff
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
-       kU = yU(4972),
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L207` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L282-L286) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L205-L207)

```diff
-         disabled: oU,
-         openFolderPicker: yU,
-         onFiles: VU
+         columns: uU,
+         rows: FU,
+         getRowKey: aU,
+         renderRow: nU,
+         className: NU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L209-L233` → after: `L288-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L288-L299) · [Before (L209-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L209-L233)

```diff
-       const {
-         t: nU
-       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
-       return (0, MU.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, MU.jsx)("input", {
-           ref: TU,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(UU) {
-             const oU = Array.from(UU.target.files);
-             UU.target.value = "", VU(oU)
-           }
-         }), ZU() && (0, MU.jsx)(RU.e, {
- ... (9 more removed lines; see GitHub link above)
+       return (0, pU.jsxs)("table", {
+         className: gU()("Table", NU),
+         children: [(0, pU.jsx)("thead", {
+           children: (0, pU.jsx)("tr", {
+             children: uU.map((UU => (0, pU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
+           })
+         }), (0, pU.jsx)("tbody", {
+           children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
+             children: nU(UU, uU)
+           }, aU(UU))))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L238-L803` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/125.js#L304) · [Before (L238-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/125.js#L238-L803)

```diff
-   6486: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => pU,
-       e: () => eU,
-       g: () => mU,
-       k: () => FU
-     });
-     var qU = yU(68),
-       RU = yU(6488),
-       DU = yU(5675),
-       VU = yU(1695),
-       kU = yU(4802),
-       MU = yU(1350),
-       ZU = yU.n(MU),
-       nU = yU(1687),
-       TU = yU(2105),
- ... (550 more removed lines; see GitHub link above)
+   6510: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L4)

```diff
-   6401: (UU, oU, yU) => {
+   6513: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L8)

```diff
-       c: () => TU,
-       d: () => nU,
-       g: () => hU
+       b: () => WU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L10-L12)

```diff
-     yU(6409);
-     var qU = yU(1440),
-       RU = yU(1350),
+     var tU = FU(1331),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L14-L16` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L10-L15) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L14-L16)

```diff
-       VU = yU(1695),
-       kU = (yU(68), yU(5675)),
-       MU = yU(1721),
+       gU = FU(1712),
+       pU = FU(1811),
+       nU = FU(5548),
+       NU = FU(147),
+       dU = FU(4473),
+       AU = FU(5575),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L21-L26)

```diff
-         children: oU,
-         label: yU,
-         className: RU,
-         circleInfoText: kU,
-         disabled: nU,
-         onLabelClick: TU
+         game: uU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L28-L38` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L22-L25) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L28-L38)

```diff
-       const {
-         t: hU
-       } = (0, qU.J)(), PU = (0, ZU.jsxs)("div", {
-         className: DU()("Label", {
-           ClickableLabel: void 0 !== TU
-         }),
-         onClick: TU,
-         children: [hU(yU), kU && (0, ZU.jsx)(MU.c, {
-           name: "circle-info"
-         })]
-       });
+       const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         tU = (0, dU.f)(uU, FU),
+         WU = (0, nU.g)(tU),
+         KU = void 0 !== WU.blurhash;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L40-L47` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L27-L32) · [Before (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L40-L47)

```diff
-         className: DU()("LabeledInput", {
-           [RU]: RU,
-           DisabledLabelInput: nU
-         }),
-         children: [kU && (0, ZU.jsx)(VU.h, {
-           tooltipInner: (0, ZU.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: hU(kU)
+         className: "SchematicImageContainer",
+         children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
+           loaderType: "Secondary"
+         }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
+           className: aU()("SchematicImage", AU.f, {
+             SchematicImageFadeIn: WU.fadeIn && !KU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L49-L166` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L34-L36) · [Before (L49-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L49-L166)

```diff
-           children: PU
-         }), !kU && PU, oU]
-       })
-     }
- 
-     function TU(UU) {
-       let {
-         checked: oU,
-         setChecked: yU,
-         disabled: qU = !1
-       } = UU;
-       return (0, ZU.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": qU || void 0,
-         onClick: UU => {
- ... (102 more removed lines; see GitHub link above)
+           style: (0, AU.d)(WU),
+           children: (0, oU.jsx)(AU.c, {
+             image: WU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L168-L366` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L38-L41) · [Before (L168-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L168-L366)

```diff
-         }), (0, kU.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, kU.jsx)("div", {
-             className: "PluginCardTitle",
-             children: MU(TU[oU])
-           }), (0, kU.jsx)("div", {
-             className: "PluginCardDescription",
-             children: MU(hU[oU])
-           })]
-         }), (0, kU.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: MU(ZU ? "general:on" : "general:off")
-         })]
-       })
-     }
-     const TU = {
- ... (183 more removed lines; see GitHub link above)
+         }), WU.failed && (0, oU.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, oU.jsx)(gU.c, {
+             name: "face-dizzy"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L372-L377` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L47-L49) · [Before (L372-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L372-L377)

```diff
-   6397: (UU, oU, yU) => {
-     yU.d(oU, {
-       k: () => To,
-       e: () => no,
-       i: () => Zo,
-       l: () => ho
+   8198: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => kU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L379-L388` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L51-L53) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L379-L388)

```diff
-     var qU = yU(68),
-       RU = yU(1687),
-       DU = yU(1799),
-       VU = yU(2028),
-       kU = yU(1440),
-       MU = yU(1812),
-       ZU = yU(1695),
-       nU = yU(1721),
-       TU = yU(1477),
-       hU = yU(1350),
+     FU(6510);
+     var tU = FU(55),
+       aU = FU(1331),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L390-L395` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L55-L74) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L390-L395)

```diff
-       pU = yU(390),
-       mU = yU(5995),
-       CU = yU(1493),
-       wU = yU(6401),
-       KU = yU(4961),
-       FU = yU(6412),
+       pU = FU(371),
+       nU = FU(1314),
+       NU = FU(1471),
+       dU = FU(1295),
+       AU = FU(1424),
+       oU = FU(1849),
+       WU = FU(5598),
+       KU = FU(1342),
+       xU = FU(6513),
+       LU = FU(4206),
+       eU = FU(1796),
+       bU = FU(6080),
+       qU = FU(6522),
+       CU = FU(1811),
+       vU = FU(1862),
+       iU = FU(6072),
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L397-L514` → after: `L76-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L76-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L76-L94) · [Before (L397-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L397-L514)

```diff
- 
-     function lU(UU) {
-       let {
-         icon: oU,
-         title: yU,
-         disabled: qU,
-         children: RU
-       } = UU;
-       return (0, eU.jsxs)("div", {
-         className: PU()("ManageCard", {
-           ManageCardDisabled: qU
-         }),
-         children: [(0, eU.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, eU.jsx)("div", {
-             className: "ManageCardIcon",
- ... (102 more removed lines; see GitHub link above)
+     const yU = [{
+         scope: "customGames",
+         title: "studio:leaderboardCustomGames"
+       }, {
+         scope: "allGames",
+         title: "studio:leaderboardAllGames"
+       }, {
+         scope: "dormantGames",
+         title: "studio:leaderboardDormantGames"
+       }],
+       cU = 25,
+       zU = "scope",
+       JU = "category",
+       SU = "customGames";
+     const ZU = 7,
+       jU = {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L711-L714` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L99) · [Before (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L711-L714)

```diff
-         schematicId: yU,
-         hasReadUploadPolicy: RU,
-         onPolicyValidationError: MU,
-         onThumbnailReady: ZU
+         position: uU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L716-L900` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L101-L105) · [Before (L716-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L716-L900)

```diff
-       const {
-         t: hU
-       } = (0, kU.J)(), [pU, mU] = (0, qU.useState)(null), [CU, wU] = (0, qU.useState)(""), [KU, FU] = (0, qU.useState)(""), [lU, sU] = (0, qU.useState)(!0), [rU, aU] = (0, qU.useState)(!1), OU = (0, qU.useRef)(!1), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(!1 … [truncated]
-         getRootProps: NU,
-         getInputProps: zU,
-         isDragActive: vU
-       } = (0, HU.e)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
-         },
-         multiple: !1,
-         onDrop: async UU => {
-           if (0 === UU.length) return;
-           const oU = UU[0],
-             yU = ++xU.current;
-           GU(null), QU(!1), mU(null), wU(oU.name);
- ... (169 more removed lines; see GitHub link above)
+       const FU = PU.e[uU];
+       return (0, EU.jsxs)("td", {
+         className: gU()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== FU,
+           [`StudioLeaderboardTopPosition${uU}`]: void 0 !== FU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L902-L1003` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L107-L111) · [Before (L902-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L902-L1003)

```diff
-         children: [hU && (0, eU.jsxs)("div", {
-           className: "ThumbnailUploadSuccessOverlay",
-           children: [(0, eU.jsxs)("div", {
-             className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
-             children: [(0, eU.jsx)(nU.c, {
-               name: "check"
-             }), (0, eU.jsx)(bU.c, {})]
-           }), (0, eU.jsx)("div", {
-             className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
-             children: VU("thumbnail:thumbnailUploaded")
-           })]
-         }), (0, eU.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: VU("thumbnail:uploadThumbnail")
-         }), (0, eU.jsxs)("div", {
-           className: "ThumbnailUploaderBody",
- ... (86 more removed lines; see GitHub link above)
+         children: [void 0 !== FU && (0, EU.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: FU,
+           alt: ""
+         }), uU]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1048-L1050` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L117) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1048-L1050)

```diff
-         rejectedThumbnails: oU,
-         isAcknowledging: yU,
-         onAcknowledge: qU
+         discoverability: uU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1053-L1066` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L120-L130) · [Before (L1053-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1053-L1066)

```diff
-         t: RU
-       } = (0, kU.J)();
-       return (0, eU.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, eU.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: RU("thumbnail:rejectedByModerators")
-         }), oU.map((UU => (0, eU.jsx)(WU, {
-           rejected: UU
-         }, UU.thumbnail.id))), (0, eU.jsx)(DU.l, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: qU,
-           disabled: yU,
-           children: yU ? (0, eU.jsx)(MU.b, {}) : RU("thumbnail:gotIt")
+         playsPerDay: FU,
+         avgPlaytimeMinutes: aU,
+         retention: gU
+       } = null === uU ? jU : (0, WU.l)(uU);
+       return (0, EU.jsxs)(tU.Fragment, {
+         children: [(0, EU.jsx)("td", {
+           children: null !== FU ? (0, WU.e)(FU) : "-"
+         }), (0, EU.jsx)("td", {
+           children: null !== aU ? (0, WU.f)(aU) : "-"
+         }), (0, EU.jsx)("td", {
+           children: null !== gU ? (0, WU.i)(gU) : "-"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1074-L1077` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L137) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1074-L1077)

```diff
-         rejected: {
-           thumbnail: yU,
-           rejection: qU
-         }
+         discoverability: uU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1079-L1118` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L139-L141) · [Before (L1079-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1079-L1118)

```diff
-       const {
-         t: RU
-       } = (0, kU.J)(), DU = null !== (oU = (0, dU.e)(XU, qU.policyId)) && void 0 !== oU ? oU : XU["custom-game-bad-thumbnail"], VU = new Date(qU.at).toLocaleDateString();
-       return (0, eU.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, eU.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== yU.preview && (0, eU.jsx)("img", {
-             src: yU.preview,
-             alt: yU.name
-           }), null === yU.preview && (0, eU.jsx)(nU.c, {
-             name: "image-slash"
-           })]
-         }), (0, eU.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, eU.jsx)("div", {
- ... (24 more removed lines; see GitHub link above)
+       return (0, EU.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === uU || void 0 === uU ? void 0 : uU.engagementScore) ? (0, NU.P)(Math.round(uU.engagementScore)) : "-"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1127-L1135` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L145) · [Before (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1127-L1135)

```diff
-     function fU(UU) {
-       return null !== UU.pendingKey ? {
-         pendingKey: UU.pendingKey
-       } : {
-         thumbnailId: UU.id
-       }
-     }
- 
-     function Uo(UU) {
+     function kU() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1145` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L149) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1145)

```diff
-       } = (0, kU.J)(), {
+       } = (0, AU.C)(), aU = (0, vU.useNavigatePreserveSearch)(), {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1148` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L152-L159) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1148)

```diff
-       } = (0, QU.c)(), wU = (0, YU.e)(), [KU, FU] = (0, qU.useState)([]), [lU, sU] = (0, qU.useState)([]), [rU, aU] = (0, qU.useState)(!0), [OU, JU] = (0, qU.useState)(!1), [HU, bU] = (0, qU.useState)(null !== (oU = VU.customThumbnailId) && void 0 !== oU ? oU : null), [xU, NU] =  … [truncated]
+       } = (0, KU.b)(), jU = (0, sU.p)(), [kU, BU] = (0, iU.p)(), MU = (XU = kU.get(zU), yU.some((UU => UU.scope === XU)) ? XU : SU);
+       var XU;
+       const RU = function(UU) {
+           return pU.hb.includes(UU) ? UU : null
+         }(kU.get(JU)),
+         fU = (0, iU.f)(kU.get(iU.b)),
+         [lU, OU] = (0, tU.useState)(null),
+         [TU, HU] = (0, tU.useState)(!1);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1150-L1181` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L161-L163) · [Before (L1150-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1150-L1181)

```diff
-       function BU(UU, oU) {
-         LU.current && (clearTimeout(LU.current), LU.current = null), NU(UU), null !== UU && oU && (LU.current = setTimeout((() => {
-           NU(null), LU.current = null
-         }), 5e3))
-       }(0, qU.useEffect)((() => () => {
-         clearTimeout(gU.current), clearTimeout(LU.current)
-       }), []);
-       const dU = (0, qU.useCallback)((() => {
-         aU(!0), GU.b.getOwnedThumbnails(mU).then((UU => {
-           const oU = [],
-             yU = [];
-           for (const qU of UU.thumbnails) qU.rejection ? oU.push({
-             thumbnail: qU,
-             rejection: qU.rejection
-           }) : yU.push(qU);
-           oU.sort(((UU, oU) => oU.rejection.at - UU.rejection.at)), yU.sort(((UU, oU) => {
- ... (16 more removed lines; see GitHub link above)
+       function mU(UU) {
+         BU((uU => {
+           (0, iU.i)(uU, zU, UU.scope === SU ? null : UU.scope), (0, iU.i)(uU, JU, UU.category), (0, iU.m)(uU, UU.page)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1184-L1195` → after: `L166-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L166-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L166-L187) · [Before (L1184-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1184-L1195)

```diff
- 
-       function XU() {
-         vU.current = Date.now(), gU.current = null;
-         const UU = tU.current;
-         tU.current = null, BU({
-           text: pU("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), GU.b.setSchematicThumbnail(mU, VU.schematicId, UU).then((() => {
-           wU.current && (BU({
-             text: pU("thumbnail:thumbnailUpdated"),
-             type: "success"
-           }, !0), zU.current = UU, ZU("customThumbnailId", UU), ZU("customThumbnailBlurhash", void 0), ZU("customThumbnailVariants", void 0))
+       const wU = !PU && gU.playerHasRank("developer"),
+         YU = wU && "allGames" === MU,
+         VU = wU && "dormantGames" === MU;
+       (0, tU.useEffect)((() => {
+         if (PU) return;
+         let UU = !1;
+         return OU(null), HU(!1), oU.e.getPublishedGamePreviews(gU, {
+           searchQuery: null,
+           pageNumber: fU,
+           pageSize: cU,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== RU ? [RU] : [],
+           upAndComing: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1197-L1243` → after: `L189-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L189-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L189-L205) · [Before (L1197-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1197-L1243)

```diff
-           wU.current && (BU({
-             text: UU.errorMessageForUser ? pU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : pU("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), bU(zU.current))
-         }))
-       }
- 
-       function WU(UU) {
-         bU(UU), tU.current = UU;
-         const oU = Date.now() - vU.current;
-         oU >= 1e3 ? XU() : (BU({
-           text: pU("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), gU.current || (gU.current = setTimeout((() => {
-           XU()
-         }), 1e3 - oU)))
- ... (31 more removed lines; see GitHub link above)
+           console.error("Failed to load the studio leaderboard", uU), UU || HU(!0)
+         })), () => {
+           UU = !0
+         }
+       }), [PU, YU, VU, RU, fU, gU]);
+       const DU = null !== (UU = null === lU || void 0 === lU ? void 0 : lU.results) && void 0 !== UU ? UU : null,
+         Uu = function(UU, uU, FU) {
+           const [aU, gU] = (0, tU.useState)({}), pU = FU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, nU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", NU = (0, tU.useMemo)((() => "" === pU ? [] : pU.split(",")), [pU]);
+           return (0, tU.useEffect)((() => {
+             if (0 === NU.length) return void gU({});
+             let UU = !1;
+             return oU.e.getGamesByAnalyticsIds(uU, NU).then((uU => {
+               UU || gU(uU)
+             })).catch((UU => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", UU)
+             })), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1245-L1267` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L207-L219) · [Before (L1245-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1245-L1267)

```diff
-           }), (0, eU.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, eU.jsxs)("div", {
-               className: PU()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === HU
-               }),
-               onClick: () => WU(null),
-               children: [(0, eU.jsx)(AU.d, {
-                 game: {
-                   schematicId: VU.schematicId,
-                   imageBlurhash: VU.imageBlurhash
-                 }
-               }), (0, eU.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
-                 children: pU("general:default")
-               })]
- ... (7 more removed lines; see GitHub link above)
+           }), [NU, uU]), aU
+         }(DU, gU, wU),
+         uu = null !== DU ? function(UU, uU, FU, tU, aU) {
+           return UU.map(((UU, gU) => {
+             var pU;
+             const NU = tU + gU + 1;
+             if ("customGame" === UU.type) {
+               const uU = UU.preview;
+               return {
+                 key: uU.schematicId,
+                 position: NU,
+                 thumbnail: (0, EU.jsx)(xU.b, {
+                   game: uU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1269-L1324` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L221-L236) · [Before (L1269-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1269-L1324)

```diff
-                 onClick: () => {
-                   UU.approved && WU(UU.id)
-                 },
-                 children: [null !== yU && (0, eU.jsx)("img", {
-                   src: yU,
-                   alt: UU.name
-                 }), (0, eU.jsx)(DU.L, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: oU => async function(UU, oU) {
-                     UU.stopPropagation();
-                     const yU = await RU.NotificationProvider.showCustomPopup({
-                         body: UU => (0, eU.jsx)(SU, {
-                           imageUrl: iU(oU),
-                           thumbnailName: oU.name,
-                           onClose: oU => {
-                             oU && (IU.current = !0), UU()
- ... (40 more removed lines; see GitHub link above)
+                 name: uU.name,
+                 owner: UU.owner,
+                 category: uU.gameCategory,
+                 ccu: uU.ccu,
+                 favourites: uU.favourites,
+                 discoverability: (0, WU.p)(uU) ? uU : null,
+                 url: (0, hU.s)((0, nU.b)(uU.schematicId))
+               }
+             }
+             const dU = UU.gameNameWithVariation,
+               AU = (0, nU.f)(dU, !0);
+             return {
+               key: dU,
+               position: NU,
+               thumbnail: (0, EU.jsx)(GU.c, {
+                 game: dU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1326-L1393` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L238-L252) · [Before (L1326-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1326-L1393)

```diff
-               onClick: () => {
-                 TU && function(UU) {
-                   let {
-                     schematicId: oU,
-                     ownedThumbnailCount: yU,
-                     onThumbnailReady: qU,
-                     onClose: DU
-                   } = UU;
-                   RU.NotificationProvider.showCustomPopup({
-                     body: UU => (0, eU.jsx)(jU, {
-                       schematicId: oU,
-                       ownedThumbnailCount: yU,
-                       onClose: UU,
-                       onThumbnailReady: qU
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
- ... (52 more removed lines; see GitHub link above)
+               name: (0, hU.r)(dU, aU),
+               owner: null,
+               category: (0, hU.i)(dU),
+               ccu: (0, sU.e)(dU, uU),
+               favourites: null,
+               discoverability: null !== (pU = FU[AU]) && void 0 !== pU ? pU : null,
+               url: (0, hU.s)(AU)
+             }
+           }))
+         }(DU, jU, Uu, (fU - 1) * cU, FU) : [],
+         Fu = !TU && null === lU,
+         tu = !Fu && !TU && 0 === uu.length,
+         au = null !== (uU = null === lU || void 0 === lU ? void 0 : lU.totalPages) && void 0 !== uU ? uU : 1;
+       return (0, EU.jsxs)("div", {
+         className: "StudioPage StudioLeaderboard",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1395-L1396` → after: `L254-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L254-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L254-L282) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1395-L1396)

```diff
-           className: "SectionTitle",
-           children: VU("customTexturePack:customTexturePack")
+           className: "StudioPageHeader",
+           children: (0, EU.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: FU("studio:leaderboard")
+           })
+         }), (0, EU.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!VU && (0, EU.jsx)("div", {
+             children: FU("studio:leaderboardBanner")
+           }), VU && (0, EU.jsx)("div", {
+             children: FU("studio:leaderboardDormantBanner")
+           }), (0, EU.jsx)("div", {
+             children: FU("studio:leaderboardMetricsBanner", {
+               days: ZU
+             })
+           })]
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1398-L1403` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L284-L286) · [Before (L1398-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1398-L1403)

```diff
-           className: "TexturePackList",
-           children: [(0, eU.jsx)("div", {
-             className: PU()("TexturePack", {
-               Selected: null === MU && !hU,
-               Disabled: !CU
-             }),
+           className: "StudioLeaderboardCategories",
+           children: [(0, EU.jsx)(eU.bb, {
+             active: null === RU,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1405` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L288-L292) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1405)

```diff
-               CU && (ZU(null), yU(null), TU(null))
+               mU({
+                 scope: MU,
+                 category: null,
+                 page: 1
+               })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1407-L1415` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L294-L304) · [Before (L1407-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1407-L1415)

```diff
-             children: (0, eU.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(oo.r).map((UU => (0, eU.jsx)(qo.h, {
-             id: UU,
-             isSelected: UU === MU,
-             setSelected: KU,
-             disabled: !CU
+             children: FU("studio:leaderboardAllCategories")
+           }), pU.hb.map((UU => (0, EU.jsx)(eU.bb, {
+             active: RU === UU,
+             onClick: () => {
+               mU({
+                 scope: MU,
+                 category: UU,
+                 page: 1
+               })
+             },
+             children: (0, pU.ub)(UU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1417-L1459` → after: `L306-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L306-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L306-L352) · [Before (L1417-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1417-L1459)

```diff
-         }), MU === oo.r.CUSTOM && (0, eU.jsx)(Ro.b, {
-           folderName: nU,
-           onTexturePackUpdated: KU,
-           disabled: !CU,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
-     }
-     var Vo = yU(6545);
- 
-     function ko(UU) {
-       var oU;
-       let {
-         gameCategory: yU,
-         setGameCategory: qU,
- ... (27 more removed lines; see GitHub link above)
+         }), Fu && (0, EU.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, EU.jsx)(CU.d, {})
+         }), TU && (0, EU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FU("studio:failedToLoadLeaderboard")
+         }), tu && (0, EU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FU("studio:leaderboardEmpty")
+         }), !Fu && !TU && !tu && (0, EU.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
+           children: (0, EU.jsx)(qU.e, {
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+ ... (31 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1461` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L354) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1461)

```diff
-                 qU(UU)
+                 aU(UU.url)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1463-L1507` → after: `L356-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L356-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L356-L380) · [Before (L1463-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1463-L1507)

```diff
-               children: (0, pU.pb)(UU)
-             }, UU)))
-           })
-         })]
-       })
-     }
-     var Mo = yU(6416);
- 
-     function Zo(UU) {
-       let {
-         editor: oU,
-         onClose: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, kU.J)(), {
- ... (29 more removed lines; see GitHub link above)
+               children: [(0, EU.jsx)(QU, {
+                 position: UU.position
+               }), (0, EU.jsx)("td", {
+                 children: (0, EU.jsx)(GU.d, {
+                   thumbnail: UU.thumbnail,
+                   name: UU.name
+                 })
+               }), (0, EU.jsxs)("td", {
+                 className: "StudioLeaderboardOwner",
+                 children: [null === UU.owner && "-", null !== UU.owner && (0, EU.jsx)(LU.d, {
+                   playerSocialPreview: UU.owner,
+                   showLocation: !1,
+                   opensProfileCard: !1
+                 })]
+               }), null === RU && (0, EU.jsx)("td", {
+                 children: (0, pU.ub)(UU.category)
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1542` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L408-L409) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1542)

```diff
-         editor: oU
+         thumbnail: uU,
+         name: FU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1544-L1577` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L411-L418) · [Before (L1544-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1544-L1577)

```diff
-       const {
-         t: yU
-       } = (0, kU.J)(), {
-         schematicData: qU,
-         formEnabled: RU,
-         hasUnsavedChanges: VU,
-         publishSuspendedUntil: TU
-       } = oU, hU = (0, xU.e)(), PU = !0 === qU.gamePublished ? TU : null, pU = RU && VU && null === PU;
-       return (0, eU.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== PU && (0, eU.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: hU(PU)
-         }), RU && VU && null === PU && (0, eU.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, eU.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       return (0, aU.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, aU.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: uU
+         }), (0, aU.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1584-L1588` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L425) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1584-L1588)

```diff
-         schematic: oU,
-         onSchematicUpdate: yU,
-         onClose: RU,
-         inSourceWorld: VU,
-         presetGameCategory: MU
+         game: uU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1590-L1624` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L427-L430) · [Before (L1590-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1590-L1624)

```diff
-       const {
-         t: ZU
-       } = (0, kU.J)();
- 
-       function nU() {
-         null === RU || void 0 === RU || RU()
-       }
-       const TU = (0, Vo.b)(oU, {
-         onNavigateAway: nU,
-         inSourceWorld: VU,
-         presetGameCategory: MU
-       });
-       return (0, qU.useEffect)((() => {
-         null === yU || void 0 === yU || yU(TU.schematicData)
-       }), [TU.schematicData, yU]), (0, eU.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
- ... (19 more removed lines; see GitHub link above)
+       return (0, aU.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, tU.p)(uU),
+         alt: ""
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1627-L1647` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L433-L441) · [Before (L1627-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1627-L1647)

```diff
- 
-     function ho(UU) {
-       let {
-         schematic: oU,
-         onSchematicUpdate: yU,
-         onClose: qU,
-         inSourceWorld: DU,
-         presetGameCategory: VU
-       } = UU;
-       RU.NotificationProvider.showCustomPopup({
-         body: UU => (0, eU.jsx)(To, {
-           schematic: oU,
-           onSchematicUpdate: yU,
-           onClose: UU,
-           inSourceWorld: DU,
-           presetGameCategory: VU
- ... (5 more removed lines; see GitHub link above)
+   },
+   8084: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+     });
+     const tU = {
+       1: FU(8091),
+       2: FU(8098),
+       3: FU(8106)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1650` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L444) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1650)

```diff
-   6414: (UU, oU, yU) => {
+   6522: (UU, uU, FU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1654` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L448-L449) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1654)

```diff
-     var qU = yU(1350),
+     var tU = FU(55),
+       aU = FU(1331),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1667-L1669` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L455-L459) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1667-L1669)

```diff
-         editor: oU,
-         className: yU,
-         publishRefusal: qU = null
+         columns: uU,
+         rows: FU,
+         getRowKey: aU,
+         renderRow: nU,
+         className: NU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1671-L1699` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L461-L467) · [Before (L1671-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1671-L1699)

```diff
-       const {
-         t: PU
-       } = (0, DU.J)(), {
-         schematicData: pU,
-         formEnabled: mU,
-         publishFormEnabled: CU,
-         publishSuspendedUntil: wU
-       } = oU, KU = !mU || !CU, FU = (0, TU.e)();
-       return (0, hU.jsxs)("div", {
-         className: RU()("PublishButtonContainer", yU),
-         children: [oU.canEditSourceWorld && (0, hU.jsxs)(kU.e, {
-           onClick: oU.editSourceWorld,
-           disabled: KU,
-           children: [(0, hU.jsx)(VU.c, {
-             name: "edit"
-           }), " ", PU("worldBuilder:editSourceWorld")]
- ... (13 more removed lines; see GitHub link above)
+       return (0, pU.jsxs)("table", {
+         className: gU()("Table", NU),
+         children: [(0, pU.jsx)("thead", {
+           children: (0, pU.jsx)("tr", {
+             children: uU.map((UU => (0, pU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1701-L1729` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L469-L472) · [Before (L1701-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1701-L1729)

```diff
-         }), !0 === pU.gamePublished && (0, hU.jsxs)(hU.Fragment, {
-           children: [(0, hU.jsx)(MU.h, {
-             tooltipInner: (0, hU.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: PU("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, hU.jsxs)(kU.L, {
-               onClick: oU.unpublishSchematic,
-               disabled: KU,
-               children: [(0, hU.jsx)(VU.c, {
-                 name: "rocket-launch"
-               }), " ", PU("worldBuilder:unpublishAsGame"), " ", (0, hU.jsx)(VU.c, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, hU.jsxs)(kU.e, {
- ... (13 more removed lines; see GitHub link above)
+         }), (0, pU.jsx)("tbody", {
+           children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
+             children: nU(UU, uU)
+           }, aU(UU))))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1734-L1758` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L477-L479) · [Before (L1734-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1734-L1758)

```diff
-   6475: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU,
-       d: () => DU
-     });
-     var qU = yU(1449),
-       RU = yU(1860);
-     async function DU(UU, oU) {
-       try {
-         return await RU.b.getGame(UU, oU, !0)
-       } catch (yU) {
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
-       }
-     }
-     async function VU(UU) {
- ... (9 more removed lines; see GitHub link above)
+   6510: () => {},
+   8091: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1760-L1991` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L481-L482) · [Before (L1760-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1760-L1991)

```diff
-   6431: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU,
-       d: () => MU,
-       e: () => ZU
-     });
-     var qU = yU(68),
-       RU = yU(1860),
-       DU = yU(1440),
-       VU = yU(1369);
- 
-     function kU() {
-       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: oU
-       } = (0, VU.c)(), [yU, DU] = (0, qU.useState)((() => ({
- ... (216 more removed lines; see GitHub link above)
+   8098: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1993` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/126.js#L484-L486) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/126.js#L1993)

```diff
-   6409: () => {}
+   8106: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L4)

```diff
-   39072: (UU, oU, yU) => {
+   6513: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L6)

```diff
-       d: () => MU
+       b: () => WU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L8)

```diff
-     var qU = yU(1350),
+     var tU = FU(1331),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L10-L11` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L10-L15) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L10-L11)

```diff
-       DU = yU(68),
-       VU = yU(5951),
+       gU = FU(1712),
+       pU = FU(1811),
+       nU = FU(5548),
+       NU = FU(147),
+       dU = FU(4473),
+       AU = FU(5575),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L16-L17` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L20) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L16-L17)

```diff
-         locked: oU,
-         children: yU
+         game: uU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L19-L28` → after: `L22-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L22-L43) · [Before (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L19-L28)

```diff
-       const qU = (0, DU.useRef)(null),
-         MU = (0, VU.g)(qU, "y");
-       return (0, kU.jsx)("div", {
-         ref: qU,
-         className: RU()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: MU.before,
-           CreateCustomLobbyBodyMoreBelow: MU.after
-         }),
-         "data-pad-ignore": oU || void 0,
-         children: yU
+       const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         tU = (0, dU.f)(uU, FU),
+         WU = (0, nU.g)(tU),
+         KU = void 0 !== WU.blurhash;
+       return (0, oU.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
+           loaderType: "Secondary"
+         }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
+           className: aU()("SchematicImage", AU.f, {
+             SchematicImageFadeIn: WU.fadeIn && !KU
+           }),
+           style: (0, AU.d)(WU),
+           children: (0, oU.jsx)(AU.c, {
+             image: WU
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L32-L34` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L47-L49) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L32-L34)

```diff
-   39361: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       showFirstWorldSetupPopup: () => mU
+   6650: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => eU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L36-L47` → after: `L51-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L51-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L51-L62) · [Before (L36-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L36-L47)

```diff
-     yU(6409), yU(39050);
-     var qU = yU(5995),
-       RU = yU(68),
-       DU = yU(5962),
-       VU = yU(1440),
-       kU = yU(1687),
-       MU = yU(39072),
-       ZU = yU(6412),
-       nU = yU(1799),
-       TU = yU(2695),
-       hU = yU(39064),
-       PU = yU(5989),
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(6583),
+       nU = FU(1811),
+       NU = FU(1424),
+       dU = FU(5147),
+       AU = FU(5307),
+       oU = FU(1712),
+       WU = FU(5154),
+       KU = FU(6653),
+       xU = FU(6655),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L70-L75` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L67-L71) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L70-L75)

```diff
-         flow: oU,
-         close: yU,
-         onCreating: kU,
-         onCreated: mU,
-         onFailedClosed: CU,
-         join: wU
+         folderName: uU,
+         onTexturePackUpdated: aU,
+         disabled: eU = !1,
+         maxFileSizeMb: bU,
+         packOwner: qU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L79-L95` → after: `L75-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L75-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L75-L111) · [Before (L79-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L79-L95)

```diff
-       } = (0, VU.J)(), [FU, eU] = (0, RU.useState)(qU.u), [lU, sU] = (0, RU.useState)(!1), [rU, aU] = (0, RU.useState)(""), OU = (0, TU.e)();
-       (0, RU.useEffect)((() => {
-         (0, PU.l)()
-       }), []);
-       const JU = UU => ({
-         isEnabled: () => FU.plugins[UU],
-         KJ: oU => {
-           (0, PU.h)({
-             plugin: UU,
-             enabled: oU
-           }), eU({
-             ...FU,
-             plugins: {
-               ...FU.plugins,
-               [UU]: oU
-             }
- ... (1 more removed lines; see GitHub link above)
+       } = (0, NU.C)(), [vU, iU] = (0, tU.useState)(!1), [sU, GU] = (0, tU.useState)(null), [PU, hU] = (0, tU.useState)(null), EU = (0, tU.useRef)(null);
+       async function yU(UU) {
+         iU(!0);
+         try {
+           const uU = await (0, dU.p)(UU);
+           if ("customGame" === qU && (0, AU.j)(uU)) return void GU(CU(AU.d));
+           if (void 0 !== bU) {
+             const UU = JSON.stringify(uU).length / 1048576;
+             if (UU > bU) return void GU(CU("customTexturePack:packTooBig", {
+               size: UU.toFixed(1),
+               max: bU
+             }))
+           }
+           GU(null), hU(null), aU(uU), EU.current = uU,
+             function(UU, uU) {
+               const tU = UU.modelOverrides;
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L99-L142` → after: `L127-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L127-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L127-L164) · [Before (L99-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L99-L142)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, pU.jsx)("div", {
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, pU.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: KU("homePage:myWorld")
-           })
-         }), (0, pU.jsx)(MU.d, {
-           locked: lU,
-           children: (0, pU.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, pU.jsx)(hU.b, {
-               value: FU.defaultGamemode,
-               onChange: UU => {
-                 (0, qU.y)(UU) && UU !== FU.defaultGamemode && ((0, PU.h)({
-                   defaultGamemode: UU
- ... (28 more removed lines; see GitHub link above)
+         className: "CustomTexturePackContainer",
+         children: [(0, LU.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [CU("settingsMenu:customTextureWarning"), ".", (0, LU.jsx)("br", {}), CU("settingsMenu:viewDocumentation"), ":", " ", (0, LU.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), sU && (0, LU.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [CU("general:error"), ": ", sU]
+         }), PU && (0, LU.jsx)("div", {
+           className: "CustomTextureError",
+           children: PU
+         }), (0, LU.jsxs)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L144-L164` → after: `L166-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L166-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L166-L181) · [Before (L144-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L144-L164)

```diff
-           })
-         }), (0, pU.jsxs)("div", {
-           className: "CreateCustomLobbyFooter",
-           children: [(0, pU.jsx)(nU.l, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: lU,
-             onClick: () => {
-               oU.requested = !0, sU(!0), kU(!0), aU(""), (0, PU.k)(FU), DU.d.createPersonalWorld(FU).then((UU => {
-                 kU(!1);
-                 const qU = mU(UU);
-                 !oU.closed && OU.current ? (yU(), wU(UU)) : qU || (0, PU.g)()
-               }), (UU => {
-                 if (console.error("Failed to create personal world:", UU), kU(!1), oU.requested = !1, oU.closed || !OU.current) return (0, PU.g)(), void CU(UU);
-                 aU(UU.message), sU(!1)
-               }))
- ... (5 more removed lines; see GitHub link above)
+           }), !vU && (JU || !uU) && (0, LU.jsxs)(LU.Fragment, {
+             children: [(0, LU.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, LU.jsx)(oU.c, {
+                 name: "up-from-bracket"
+               })
+             }), (0, LU.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: CU((0, xU.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !vU && (0, LU.jsx)(xU.e, {
+             disabled: eU,
+             openFolderPicker: SU,
+             onFiles: UU => {
+               yU(UU)
+             }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L170` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L187) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L170)

```diff
-   6412: (UU, oU, yU) => {
+   6655: (UU, uU, FU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L172` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L189-L190) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L172)

```diff
-       c: () => ZU
+       e: () => AU,
+       g: () => dU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L174-L177` → after: `L192-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L192-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L192-L196) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L174-L177)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(5995),
-       VU = yU(1440),
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(5112),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L179-L182` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L198-L204) · [Before (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L179-L182)

```diff
-     const MU = [...DU.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function ZU(UU) {
-       const {
+ 
+     function dU() {
+       return !(0, pU.isMobile)()
+     }
+ 
+     function AU(UU) {
+       let {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L184-L216` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L206-L207) · [Before (L184-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L184-L216)

```diff
-         hideWrapper: yU
-       } = UU, {
-         t: qU
-       } = (0, VU.J)(), ZU = UU.advancedMode ? MU.map((oU => [oU, UU.callbacks[oU]])) : DU.l.map((oU => [oU, UU.callbacks[oU]])), TU = (0, kU.jsx)("div", {
-         className: RU()("PluginsGrid", {
-           SectionBody: !yU
-         }),
-         children: ZU.map((UU => {
-           let [yU, qU] = UU;
-           return (0, kU.jsx)(nU, {
-             plugin: yU,
-             callbacks: qU,
-             disabled: oU
-           }, yU)
-         }))
-       });
- ... (17 more removed lines; see GitHub link above)
+         openFolderPicker: FU,
+         onFiles: pU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L220` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L211) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L220)

```diff
-       } = (0, VU.J)(), ZU = yU();
+       } = (0, gU.C)(), oU = (0, tU.useRef)(null);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L222-L224` → after: `L213-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L213-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L213-L272) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L222-L224)

```diff
-         className: RU()("PluginCard", {
-           PluginCardEnabled: ZU,
-           PluginCardDisabledForm: DU
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, NU.jsx)("input", {
+           ref: oU,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(UU) {
+             const uU = Array.from(UU.target.files);
+             UU.target.value = "", pU(uU)
+           }
+         }), dU() && (0, NU.jsx)(aU.f, {
+           disabled: uU,
+           onClick: FU,
+           children: AU("general:chooseFolder")
+         }), (0, NU.jsx)(aU.f, {
+ ... (44 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L231-L244` → after: `L277-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L277-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L277-L295) · [Before (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L231-L244)

```diff
-         children: [(0, kU.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, kU.jsx)("img", {
-             src: `/textures/games/classic/customGames/${oU}.png`,
-             alt: oU
-           })
-         }), (0, kU.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, kU.jsx)("div", {
-             className: "PluginCardTitle",
-             children: MU(TU[oU])
-           }), (0, kU.jsx)("div", {
-             className: "PluginCardDescription",
-             children: MU(hU[oU])
+         children: [(0, KU.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, KU.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, KU.jsx)(gU.d, {
+               className: "SettingsCheckbox",
+               checked: tU,
+               disabled: NU,
+               onChange: () => {}
+             })
+           }), (0, KU.jsxs)("div", {
+             className: "CheckboxText",
+             children: [uU, aU && (0, KU.jsx)("span", {
+               onClick: UU => UU.stopPropagation(),
+               children: (0, KU.jsx)(pU.b, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L246-L248` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L297-L299) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L246-L248)

```diff
-         }), (0, kU.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: MU(ZU ? "general:on" : "general:off")
+         }), AU && (0, KU.jsx)("div", {
+           className: "SettingNote",
+           children: AU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L252-L259` → after: `L303-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L303-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L303-L728) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L252-L259)

```diff
-     const TU = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+ 
+     function LU(UU) {
+       let {
+         name: uU,
+         onChange: FU,
+         min: aU,
+         max: gU,
+         step: nU,
+         initValue: NU,
+         circleInfoText: AU,
+         format: oU,
+         className: WU,
+         padStep: xU,
+         disabled: LU = !1,
+         selectableMax: eU,
+         cappedNote: bU,
+ ... (410 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L261-L268` → after: `L730-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L730-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L730-L746) · [Before (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L261-L268)

```diff
-       hU = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+       pU = (UU, uU) => {
+         const FU = (0, tU.useRef)(uU);
+         FU.current = uU, (0, tU.useEffect)((() => {
+           if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
+             aU.get(UU) === uU && aU.delete(UU)
+           }))(UU.current, {
+             adjust: UU => {
+               FU.current.adjust(UU)
+             },
+             setFraction: UU => {
+               FU.current.setFraction(UU)
+             },
+             endDrag: () => {
+               FU.current.endDrag()
+             }
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L271` → after: `L749-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L749-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L749-L779) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L271)

```diff
-   39064: (UU, oU, yU) => {
+   6665: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       return pU(UU, uU)
+     }
+ 
+     function aU(UU, uU) {
+       return pU(gU(UU), gU(uU))
+     }
+ 
+     function gU(UU) {
+       var uU, FU, tU, aU, gU;
+       return {
+         textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
+         modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
+         skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
+         customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L273` → after: `L781-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L781-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L781-L787) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L273)

```diff
-       b: () => ZU,
+       d: () => aU,
+       e: () => tU
+     })
+   },
+   6661: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L276-L361` → after: `L790-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L790-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/127.js#L790-L803) · [Before (L276-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/127.js#L276-L361)

```diff
-     yU(68);
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(5995),
-       VU = yU(390),
-       kU = yU(1440),
-       MU = yU(1548);
- 
-     function ZU(UU) {
-       let {
-         value: oU,
-         onChange: yU,
-         showAll: qU,
-         disabled: ZU = !1
-       } = UU;
-       const {
- ... (70 more removed lines; see GitHub link above)
+     var tU = FU(2769),
+       aU = FU(6665);
+     let gU = null;
+ 
+     function pU(UU) {
+       gU = {
+         pack: UU.metaData.id === tU.c ? null : UU
+       }
+     }
+ 
+     function nU(UU) {
+       return !(null === gU || !(0, aU.e)(gU.pack, UU)) && (gU = null, !0)
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L19)

```diff
-   6466: (UU, oU) => {
-     oU.d = function(UU, oU) {
-       if (UU && oU) {
-         var yU = Array.isArray(oU) ? oU : oU.split(","),
-           qU = UU.name || "",
-           RU = (UU.type || "").toLowerCase(),
-           DU = RU.replace(/\/.*$/, "");
-         return yU.some((function(UU) {
-           var oU = UU.trim().toLowerCase();
-           return "." === oU.charAt(0) ? qU.toLowerCase().endsWith(oU) : oU.endsWith("/*") ? DU === oU.replace(/\/.*$/, "") : RU === oU
-         }))
-       }
-       return !0
-     }
-   },
-   6440: (UU, oU, yU) => {
+   6548: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L21` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L6-L8) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L21)

```diff
-       e: () => Po
+       c: () => oU,
+       f: () => AU,
+       j: () => WU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L23-L25` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L10-L17) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L23-L25)

```diff
-     var qU = yU(68),
-       RU = yU(6446),
-       DU = yU.n(RU);
+     FU(6551);
+     var tU = FU(1424),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1679),
+       nU = (FU(55), FU(5834)),
+       NU = FU(1712),
+       dU = FU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L27-L52` → after: `L19-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L19-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L19-L51) · [Before (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L27-L52)

```diff
-     function VU(UU, oU, yU, qU) {
-       return new(yU || (yU = Promise))((function(RU, DU) {
-         function VU(UU) {
-           try {
-             MU(qU.next(UU))
-           } catch (oU) {
-             DU(oU)
-           }
-         }
- 
-         function kU(UU) {
-           try {
-             MU(qU.throw(UU))
-           } catch (oU) {
-             DU(oU)
-           }
- ... (10 more removed lines; see GitHub link above)
+     function AU(UU) {
+       let {
+         children: uU,
+         label: FU,
+         className: aU,
+         circleInfoText: nU,
+         disabled: AU,
+         onLabelClick: oU
+       } = UU;
+       const {
+         t: WU
+       } = (0, tU.C)(), KU = (0, dU.jsxs)("div", {
+         className: gU()("Label", {
+           ClickableLabel: void 0 !== oU
+         }),
+         onClick: oU,
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L55-L60` → after: `L54-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L54-L65) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L55-L60)

```diff
-     function kU(UU, oU) {
-       var yU, qU, RU, DU, VU = {
-         label: 0,
-         sent: function() {
-           if (1 & RU[0]) throw RU[1];
-           return RU[1]
+     function oU(UU) {
+       let {
+         checked: uU,
+         setChecked: FU,
+         disabled: tU = !1
+       } = UU;
+       return (0, dU.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": tU || void 0,
+         onClick: UU => {
+           tU || FU(!uU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L62-L128` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L67-L74) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L62-L128)

```diff
-         trys: [],
-         ops: []
-       };
-       return DU = {
-         next: kU(0),
-         throw: kU(1),
-         return: kU(2)
-       }, "function" === typeof Symbol && (DU[Symbol.iterator] = function() {
-         return this
-       }), DU;
- 
-       function kU(kU) {
-         return function(MU) {
-           return function(kU) {
-             if (yU) throw new TypeError("Generator is already executing.");
-             for (; DU && (DU = 0, kU[0] && (VU = 0)), VU;) try {
- ... (51 more removed lines; see GitHub link above)
+         children: (0, dU.jsx)(nU.d, {
+           checked: uU,
+           onChange: UU => {
+             FU(UU.target.checked)
+           },
+           disabled: tU
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L132-L151` → after: `L77-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L77-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L77-L98) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L132-L151)

```diff
-     function MU(UU, oU) {
-       var yU = "function" === typeof Symbol && UU[Symbol.iterator];
-       if (!yU) return UU;
-       var qU, RU, DU = yU.call(UU),
-         VU = [];
-       try {
-         for (;
-           (void 0 === oU || oU-- > 0) && !(qU = DU.next()).done;) VU.push(qU.value)
-       } catch (kU) {
-         RU = {
-           error: kU
-         }
-       } finally {
-         try {
-           qU && !qU.done && (yU = DU.return) && yU.call(DU)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function WU(UU) {
+       let {
+         checked: uU,
+         setChecked: FU,
+         disabled: tU
+       } = UU;
+       return (0, dU.jsx)("div", {
+         className: gU()("SwitchContainer", {
+           SwitchContainerDisabled: tU
+         }),
+         onClick: () => {
+           tU || FU(!uU)
+         },
+         children: (0, dU.jsx)(nU.d, {
+           className: "SwitchCheckbox",
+           checked: uU,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L154-L157` → after: `L112-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L112-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L112-L137) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L154-L157)

```diff
-     function ZU(UU, oU, yU) {
-       if (yU || 2 === arguments.length)
-         for (var qU, RU = 0, DU = oU.length; RU < DU; RU++) !qU && RU in oU || (qU || (qU = Array.prototype.slice.call(oU, 0, RU)), qU[RU] = oU[RU]);
-       return UU.concat(qU || Array.prototype.slice.call(oU))
+     function dU(UU) {
+       const {
+         disabled: uU,
+         hideWrapper: FU
+       } = UU, {
+         t: tU
+       } = (0, pU.C)(), dU = UU.advancedMode ? NU.map((uU => [uU, UU.callbacks[uU]])) : gU.j.map((uU => [uU, UU.callbacks[uU]])), oU = (0, nU.jsx)("div", {
+         className: aU()("PluginsGrid", {
+           SectionBody: !FU
+         }),
+         children: dU.map((UU => {
+           let [FU, tU] = UU;
+           return (0, nU.jsx)(AU, {
+             plugin: FU,
+             callbacks: tU,
+             disabled: uU
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L244-L254` → after: `L140-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L140-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L140-L166) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L244-L254)

```diff
-     function TU(UU, oU) {
-       var yU = function(UU) {
-         var oU = UU.name;
-         if (oU && -1 !== oU.lastIndexOf(".") && !UU.type) {
-           var yU = oU.split(".").pop().toLowerCase(),
-             qU = nU.get(yU);
-           qU && Object.defineProperty(UU, "type", {
-             value: qU,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function AU(UU) {
+       let {
+         plugin: uU,
+         callbacks: {
+           isEnabled: FU,
+           QG: tU
+         },
+         disabled: gU
+       } = UU;
+       const {
+         t: NU
+       } = (0, pU.C)(), dU = FU();
+       return (0, nU.jsxs)("div", {
+         className: aU()("PluginCard", {
+           PluginCardEnabled: dU,
+           PluginCardDisabledForm: gU
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L256-L268` → after: `L168-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L168-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L168-L181) · [Before (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L256-L268)

```diff
-         }
-         return UU
-       }(UU);
-       if ("string" !== typeof yU.path) {
-         var qU = UU.webkitRelativePath;
-         Object.defineProperty(yU, "path", {
-           value: "string" === typeof oU ? oU : "string" === typeof qU && qU.length > 0 ? qU : UU.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return yU
+         }), (0, nU.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, nU.jsx)("div", {
+             className: "PluginCardTitle",
+             children: NU(oU[uU])
+           }), (0, nU.jsx)("div", {
+             className: "PluginCardDescription",
+             children: NU(WU[uU])
+           })]
+         }), (0, nU.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: NU(dU ? "general:on" : "general:off")
+         })]
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L270` → after: `L183-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L183-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L183-L210) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L270)

```diff
-     var hU = [".DS_Store", "Thumbs.db"];
+     const oU = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       WU = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L273` → after: `L213-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L213-L227) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L273)

```diff
-       return "object" === typeof UU && null !== UU
+       let {
+         textKey: uU,
+         allowed: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, gU.C)();
+       return (0, nU.jsxs)("li", {
+         className: aU()("PolicyListItem", FU ? "Allowed" : "NotAllowed"),
+         children: [(0, nU.jsx)(pU.c, {
+           name: FU ? "check" : "x"
+         }), (0, nU.jsx)("span", {
+           children: tU(uU)
+         })]
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L277-L279` → after: `L231-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L231-L244) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L277-L279)

```diff
-       return KU(UU.target.files).map((function(UU) {
-         return TU(UU)
-       }))
+       let {
+         allowed: uU,
+         notAllowed: FU
+       } = UU;
+       return (0, nU.jsxs)("ul", {
+         className: "PolicyList",
+         children: [uU.map((UU => (0, nU.jsx)(NU, {
+           textKey: UU,
+           allowed: !0
+         }, UU))), FU.map((UU => (0, nU.jsx)(NU, {
+           textKey: UU,
+           allowed: !1
+         }, UU)))]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L283-L296` → after: `L267-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L267-L269) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L283-L296)

```diff
-       return VU(this, void 0, void 0, (function() {
-         return kU(this, (function(oU) {
-           switch (oU.label) {
-             case 0:
-               return [4, Promise.all(UU.map((function(UU) {
-                 return UU.getFile()
-               })))];
-             case 1:
-               return [2, oU.sent().map((function(UU) {
-                 return TU(UU)
-               }))]
-           }
-         }))
-       }))
+       return (0, pU.createPortal)((0, LU.jsx)(oU.d, {
+         ...UU
+       }), document.body)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L299-L316` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L274-L295) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L299-L316)

```diff
-     function CU(UU, oU) {
-       return VU(this, void 0, void 0, (function() {
-         var yU;
-         return kU(this, (function(qU) {
-           switch (qU.label) {
-             case 0:
-               return UU.items ? (yU = KU(UU.items).filter((function(UU) {
-                 return "file" === UU.kind
-               })), "drop" !== oU ? [2, yU] : [4, Promise.all(yU.map(FU))]) : [3, 2];
-             case 1:
-               return [2, wU(eU(qU.sent()))];
-             case 2:
-               return [2, wU(KU(UU.files).map((function(UU) {
-                 return TU(UU)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function CU(UU) {
+       let {
+         onScrolledToEnd: uU
+       } = UU;
+       const FU = (0, tU.useRef)(null),
+         {
+           after: aU
+         } = (0, KU.f)(FU, "y");
+       return (0, tU.useEffect)((() => {
+         aU || null === uU || void 0 === uU || uU()
+       }), [aU, uU]), (0, LU.jsx)("div", {
+         ref: FU,
+         className: gU()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: aU
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L320-L322` → after: `L299-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L299-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L299-L343) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L320-L322)

```diff
-       return UU.filter((function(UU) {
-         return -1 === hU.indexOf(UU.name)
-       }))
+       let {
+         onAnswer: uU
+       } = UU;
+       const [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(!1), nU = (0, tU.useCallback)((() => {
+         pU(!0)
+       }), []);
+       return (0, LU.jsx)(eU, {
+         close: () => {
+           uU(!1)
+         },
+         disableExitButton: !0,
+         body: (0, LU.jsxs)(oU.j, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L325-L331` → after: `L346-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L346-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L346-L369) · [Before (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L325-L331)

```diff
-     function KU(UU) {
-       if (null === UU) return [];
-       for (var oU = [], yU = 0; yU < UU.length; yU++) {
-         var qU = UU[yU];
-         oU.push(qU)
-       }
-       return oU
+     function iU() {
+       const {
+         t: UU
+       } = (0, NU.C)(), [uU, FU] = (0, tU.useState)(!1);
+       return (0, LU.jsxs)(LU.Fragment, {
+         children: [(0, LU.jsxs)(WU.bb, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             FU(!0)
+           },
+           children: [(0, LU.jsx)(AU.c, {
+             name: "shield-halved"
+           }), " ", UU("worldBuilder:publishingPolicy")]
+         }), uU && (0, LU.jsx)(eU, {
+           close: () => {
+             FU(!1)
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L335-L337` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L399-L428) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L335-L337)

```diff
-       if ("function" !== typeof UU.webkitGetAsEntry) return lU(UU);
-       var oU = UU.webkitGetAsEntry();
-       return oU && oU.isDirectory ? rU(oU) : lU(UU)
+       let {
+         icon: uU,
+         title: FU,
+         disabled: tU,
+         children: aU
+       } = UU;
+       return (0, vU.jsxs)("div", {
+         className: KU()("ManageCard", {
+           ManageCardDisabled: tU
+         }),
+         children: [(0, vU.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, vU.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, vU.jsx)(AU.c, {
+               name: uU
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L341-L343` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L432-L446) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L341-L343)

```diff
-       return UU.reduce((function(UU, oU) {
-         return ZU(ZU([], MU(UU), !1), MU(Array.isArray(oU) ? eU(oU) : [oU]), !1)
-       }), [])
+       let {
+         label: uU,
+         caption: FU,
+         children: tU
+       } = UU;
+       return (0, vU.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, vU.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: uU
+         }), tU, FU && (0, vU.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: FU
+         })]
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L347-L350` → after: `L450-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L450-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L450-L473) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L347-L350)

```diff
-       var oU = UU.getAsFile();
-       if (!oU) return Promise.reject("".concat(UU, " is not a File"));
-       var yU = TU(oU);
-       return Promise.resolve(yU)
+       let {
+         label: uU,
+         caption: FU,
+         disabled: tU,
+         children: aU
+       } = UU;
+       return (0, vU.jsxs)("div", {
+         className: KU()("ManageField", {
+           ManageFieldDisabled: tU
+         }),
+         children: [(0, vU.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, vU.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: uU
+           }), (0, vU.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L354-L356` → after: `L477-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L477-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L477-L674) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L354-L356)

```diff
-       return VU(this, void 0, void 0, (function() {
-         return kU(this, (function(oU) {
-           return [2, UU.isDirectory ? rU(UU) : aU(UU)]
+       var uU, FU;
+       let {
+         schematicData: tU,
+         updateSchematicData: aU,
+         publishFormEnabled: gU,
+         formEnabled: pU
+       } = UU;
+       const {
+         t: NU
+       } = (0, nU.C)(), dU = !gU, AU = {
+         tpRequests: {
+           isEnabled: () => !tU.disableTpRequests,
+           QG: UU => aU("disableTpRequests", !UU)
+         },
+         spawnProtection: {
+           isEnabled: () => !tU.disableSpawnProtection,
+ ... (182 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L358` → after: `L676-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L676-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L676-L703) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L358)

```diff
-       }))
+       }(UU), FU = await
+       function(UU) {
+         return new Promise(((uU, FU) => {
+           const tU = new Image;
+           tU.onload = () => uU(tU), tU.onerror = () => FU(new Error("Failed to load image")), tU.src = UU
+         }))
+       }(uU);
+       if (FU.naturalHeight > FU.naturalWidth) throw new BU;
+       const tU = 1024 * rU,
+         {
+           dataUrl: aU,
+           finalQuality: gU
+         } = function(UU, uU) {
+           const FU = document.createElement("canvas");
+           FU.width = UU.naturalWidth, FU.height = UU.naturalHeight, FU.getContext("2d").drawImage(UU, 0, 0);
+           let tU = .92,
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L362-L390` → after: `L709-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L709-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L709-L811) · [Before (L362-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L362-L390)

```diff
-       var oU = UU.createReader();
-       return new Promise((function(UU, yU) {
-         var qU = [];
-         ! function RU() {
-           var DU = this;
-           oU.readEntries((function(oU) {
-             return VU(DU, void 0, void 0, (function() {
-               var DU, VU, MU;
-               return kU(this, (function(kU) {
-                 switch (kU.label) {
-                   case 0:
-                     if (oU.length) return [3, 5];
-                     kU.label = 1;
-                   case 1:
-                     return kU.trys.push([1, 3, , 4]), [4, Promise.all(qU)];
-                   case 2:
- ... (13 more removed lines; see GitHub link above)
+       var uU;
+       let {
+         schematicId: FU,
+         hasReadUploadPolicy: aU,
+         onPolicyValidationError: NU,
+         onThumbnailReady: dU
+       } = UU;
+       const {
+         t: WU
+       } = (0, nU.C)(), [xU, LU] = (0, tU.useState)(null), [eU, bU] = (0, tU.useState)(""), [qU, CU] = (0, tU.useState)(""), [iU, sU] = (0, tU.useState)(!0), [GU, PU] = (0, tU.useState)(!1), hU = (0, tU.useRef)(!1), [EU, yU] = (0, tU.useState)(null), [cU, zU] = (0, tU.useState)(!1 … [truncated]
+         getRootProps: QU,
+         getInputProps: rU,
+         isDragActive: IU
+       } = (0, SU.e)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+ ... (87 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L392-L394` → after: `L813-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L813-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L813-L853) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L392-L394)

```diff
-           }))
-         }()
-       }))
+           },
+           maxLength: oU.j
+         }), TU && (0, vU.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: WU("thumbnail:nameRequired", {
+             min: oU.k,
+             max: oU.j
+           })
+         }), (0, vU.jsxs)("label", {
+           className: "ThumbnailUploadCheckbox",
+           children: [(0, vU.jsx)("input", {
+             type: "checkbox",
+             checked: iU,
+             onChange: UU => {
+               sU(UU.target.checked)
+             }
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L398-L409` → after: `L858-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L858-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L858-L960) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L398-L409)

```diff
-       return VU(this, void 0, void 0, (function() {
-         return kU(this, (function(oU) {
-           return [2, new Promise((function(oU, yU) {
-             UU.file((function(yU) {
-               var qU = TU(yU, UU.fullPath);
-               oU(qU)
-             }), (function(UU) {
-               yU(UU)
-             }))
-           }))]
-         }))
-       }))
+       let {
+         schematicId: uU,
+         ownedThumbnailCount: FU,
+         onClose: aU,
+         onThumbnailReady: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, nU.C)(), {
+         userContext: dU
+       } = (0, zU.b)(), [WU, xU] = (0, tU.useState)(!1), [LU, eU] = (0, tU.useState)(!1), [bU, qU] = (0, tU.useState)(!1), CU = (0, tU.useRef)(), {
+         loading: iU,
+         eligibility: sU
+       } = (0, jU.c)(), GU = (0, jU.f)();
+       (0, tU.useEffect)((() => () => {
+         clearTimeout(CU.current)
+ ... (87 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L414-L420` → after: `L964-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L964-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L964-L1004) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L414-L420)

```diff
-       return function(UU) {
-         if (Array.isArray(UU)) return bU(UU)
-       }(UU) || function(UU) {
-         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
-       }(UU) || HU(UU) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         imageUrl: uU,
+         thumbnailName: FU,
+         onClose: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, nU.C)();
+       return (0, vU.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, vU.jsx)("div", {
+           className: "ThumbnailDeleteConfirmTitle",
+           children: aU("thumbnail:deleteThumbnail")
+         }), (0, vU.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== uU && (0, vU.jsx)("img", {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L423-L431` → after: `L1046-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1046-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1046-L1068) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L423-L431)

```diff
-     function GU(UU, oU) {
-       var yU = Object.keys(UU);
-       if (Object.getOwnPropertySymbols) {
-         var qU = Object.getOwnPropertySymbols(UU);
-         oU && (qU = qU.filter((function(oU) {
-           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
-         }))), yU.push.apply(yU, qU)
-       }
-       return yU
+     function mU(UU) {
+       let {
+         rejectedThumbnails: uU,
+         isAcknowledging: FU,
+         onAcknowledge: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, nU.C)();
+       return (0, vU.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, vU.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: aU("thumbnail:rejectedByModerators")
+         }), uU.map((UU => (0, vU.jsx)(wU, {
+           rejected: UU
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L435-L443` → after: `L1072-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1072-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1072-L1119) · [Before (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L435-L443)

```diff
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? GU(Object(yU), !0).forEach((function(oU) {
-           QU(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : GU(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
+       var uU;
+       let {
+         rejected: {
+           thumbnail: FU,
+           rejection: tU
+         }
+       } = UU;
+       const {
+         t: aU
+       } = (0, nU.C)(), gU = null !== (uU = (0, OU.b)(HU, tU.policyId)) && void 0 !== uU ? uU : HU["custom-game-bad-thumbnail"], pU = new Date(tU.at).toLocaleDateString();
+       return (0, vU.jsxs)("div", {
+         className: "RejectedThumbnail",
+         children: [(0, vU.jsxs)("div", {
+           className: "RejectedThumbnailImage",
+           children: [null !== FU.preview && (0, vU.jsx)("img", {
+             src: FU.preview,
+ ... (32 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L446-L452` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1123-L1124) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L446-L452)

```diff
-     function QU(UU, oU, yU) {
-       return oU in UU ? Object.defineProperty(UU, oU, {
-         value: yU,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : UU[oU] = yU, UU
+     function VU(UU) {
+       return null !== UU.preview ? UU.preview : UU.approved ? `${YU.clientSideServerUrls.s3Url}/${(0,EU.g)(UU.id)}` : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L455-L478` → after: `L1127-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1127-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1127-L1132) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L455-L478)

```diff
-     function AU(UU, oU) {
-       return function(UU) {
-         if (Array.isArray(UU)) return UU
-       }(UU) || function(UU, oU) {
-         var yU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
-         if (null == yU) return;
-         var qU, RU, DU = [],
-           VU = !0,
-           kU = !1;
-         try {
-           for (yU = yU.call(UU); !(VU = (qU = yU.next()).done) && (DU.push(qU.value), !oU || DU.length !== oU); VU = !0);
-         } catch (MU) {
-           kU = !0, RU = MU
-         } finally {
-           try {
-             VU || null == yU.return || yU.return()
- ... (8 more removed lines; see GitHub link above)
+     function DU(UU) {
+       return null !== UU.pendingKey ? {
+         pendingKey: UU.pendingKey
+       } : {
+         thumbnailId: UU.id
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L481-L485` → after: `L1135-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1135-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1135-L1182) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L481-L485)

```diff
-     function HU(UU, oU) {
-       if (UU) {
-         if ("string" === typeof UU) return bU(UU, oU);
-         var yU = Object.prototype.toString.call(UU).slice(8, -1);
-         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? bU(UU, oU) : void 0
+     function Uu(UU) {
+       var uU, FU;
+       let {
+         schematicData: pU,
+         updateSchematicData: dU,
+         publishFormEnabled: oU,
+         onClose: WU
+       } = UU;
+       const {
+         t: xU
+       } = (0, nU.C)(), {
+         userContext: LU,
+         isUserContextUpdating: eU
+       } = (0, zU.b)(), bU = (0, cU.c)(), [qU, CU] = (0, tU.useState)([]), [iU, sU] = (0, tU.useState)([]), [GU, PU] = (0, tU.useState)(!0), [hU, EU] = (0, tU.useState)(!1), [SU, ZU] = (0, tU.useState)(null !== (uU = pU.customThumbnailId) && void 0 !== uU ? uU : null), [jU, QU] =  … [truncated]
+ 
+       function RU(UU, uU) {
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L489-L521` → after: `L1185-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1185-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1185-L1202) · [Before (L489-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L489-L521)

```diff
-     function bU(UU, oU) {
-       (null == oU || oU > UU.length) && (oU = UU.length);
-       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
-       return qU
-     }
-     var xU = "file-invalid-type",
-       NU = "file-too-large",
-       zU = "file-too-small",
-       vU = "too-many-files",
-       tU = function(UU) {
-         UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
-         var oU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
-         return {
-           code: xU,
-           message: "File type must be ".concat(oU)
-         }
- ... (17 more removed lines; see GitHub link above)
+       function HU() {
+         IU.current = Date.now(), BU.current = null;
+         const UU = kU.current;
+         kU.current = null, RU({
+           text: xU("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), yU.e.setSchematicThumbnail(LU, pU.schematicId, UU).then((() => {
+           bU.current && (RU({
+             text: xU("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), rU.current = UU, dU("customThumbnailId", UU), dU("customThumbnailBlurhash", void 0), dU("customThumbnailVariants", void 0))
+         })).catch((UU => {
+           bU.current && (RU({
+             text: UU.errorMessageForUser ? xU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : xU("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), ZU(rU.current))
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L523-L525` → after: `L1204-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1204-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1204-L1361) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L523-L525)

```diff
-     function BU(UU, oU) {
-       var yU = "application/x-moz-file" === UU.type || (0, OU.d)(UU, oU);
-       return [yU, yU ? null : tU(oU)]
+       function wU(UU) {
+         ZU(UU), kU.current = UU;
+         const uU = Date.now() - IU.current;
+         uU >= 1e3 ? HU() : (RU({
+           text: xU("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), BU.current || (BU.current = setTimeout((() => {
+           HU()
+         }), 1e3 - uU)))
+       }
+       return (0, tU.useEffect)((() => {
+         !1 === eU && OU()
+       }), [eU, OU]), (0, vU.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, vU.jsxs)("div", {
+           className: "SectionTitle",
+ ... (142 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L528-L536` → after: `L1379-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1379-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1379-L1424) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L528-L536)

```diff
-     function jU(UU, oU, yU) {
-       if (SU(UU.size))
-         if (SU(oU) && SU(yU)) {
-           if (UU.size > yU) return [!1, gU(yU)];
-           if (UU.size < oU) return [!1, LU(oU)]
-         } else {
-           if (SU(oU) && UU.size < oU) return [!1, LU(oU)];
-           if (SU(yU) && UU.size > yU) return [!1, gU(yU)]
-         } return [!0, null]
+       function qU(UU) {
+         var uU;
+         dU(UU.metaData.id), oU(null !== (uU = UU.metaData.fromFolderName) && void 0 !== uU ? uU : null), (UU.metaData.id !== uu.o.CUSTOM || UU.metaData.fromFolderName) && FU(UU)
+       }
+       return (0, tU.useEffect)((() => {
+         bU && (xU(!0), (0, Fu.c)(bU).then((UU => {
+           var uU;
+           LU.current && (UU ? (dU(UU.metaData.id), oU(null !== (uU = UU.metaData.fromFolderName) && void 0 !== uU ? uU : null), aU(UU)) : console.error(`No texture pack at ${bU}`))
+         })).catch((UU => {
+           console.error("Error fetching texture pack: ", UU)
+         })).finally((() => {
+           xU(!1)
+         })))
+       }), [bU, aU, LU]), (0, vU.jsxs)("div", {
+         className: "BloxdForm TexturePackSection",
+         children: [(0, vU.jsx)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L540` → after: `L1429-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1429-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1429-L1467) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L540)

```diff
-       return void 0 !== UU && null !== UU
+       var uU;
+       let {
+         gameCategory: FU,
+         setGameCategory: tU,
+         disabled: aU
+       } = UU;
+       const pU = null !== (uU = (0, xU.wb)(FU)) && void 0 !== uU ? uU : "other";
+       return (0, vU.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, vU.jsx)(bU.f, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: aU,
+           children: (0, vU.jsx)(qU.c, {
+             options: xU.lb.map((UU => ({
+               value: UU,
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L544` → after: `L1472-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1472-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1472-L1537) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L544)

```diff
-       return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
+       let {
+         editor: uU,
+         onClose: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, nU.C)(), {
+         schematicData: aU,
+         updateSchematicData: gU,
+         publishFormEnabled: NU,
+         formEnabled: dU
+       } = uU;
+       return (0, vU.jsxs)(vU.Fragment, {
+         children: [(0, vU.jsxs)(iU, {
+           icon: "pen-to-square",
+           title: tU("worldBuilder:basicsSection"),
+ ... (50 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L548-L550` → after: `L1541-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1541-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1541-L1579) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L548-L550)

```diff
-       return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
-         return "Files" === UU || "application/x-moz-file" === UU
-       })) : !!UU.target && !!UU.target.files
+       let {
+         editor: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, nU.C)(), {
+         schematicData: tU,
+         formEnabled: aU,
+         hasUnsavedChanges: pU,
+         publishSuspendedUntil: oU
+       } = uU, WU = (0, jU.j)(), KU = !0 === tU.gamePublished ? oU : null, xU = aU && pU && null === KU;
+       return (0, vU.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== KU && (0, vU.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: WU(KU)
+ ... (23 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L554-L555` → after: `L1583-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1583-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1583-L1592) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L554-L555)

```diff
-       UU.preventDefault()
-     }
+       let {
+         schematic: uU,
+         onSchematicUpdate: FU,
+         onClose: aU,
+         inSourceWorld: pU,
+         presetGameCategory: NU
+       } = UU;
+       const {
+         t: dU
+       } = (0, nU.C)();
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L557-L563` → after: `L1594-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1594-L1595) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L557-L563)

```diff
-     function EU() {
-       for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-       return function(UU) {
-         for (var yU = arguments.length, qU = new Array(yU > 1 ? yU - 1 : 0), RU = 1; RU < yU; RU++) qU[RU - 1] = arguments[RU];
-         return oU.some((function(oU) {
-           return !dU(UU) && oU && oU.apply(void 0, [UU].concat(qU)), dU(UU)
-         }))
+       function AU() {
+         null === aU || void 0 === aU || aU()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L568` → after: `L1629-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1629-L1647) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L568)

```diff
-       return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
+       let {
+         schematic: uU,
+         onSchematicUpdate: FU,
+         onClose: tU,
+         inSourceWorld: gU,
+         presetGameCategory: pU
+       } = UU;
+       aU.NotificationProvider.showCustomPopup({
+         body: UU => (0, vU.jsx)(ou, {
+           schematic: uU,
+           onSchematicUpdate: FU,
+           onClose: UU,
+           inSourceWorld: gU,
+           presetGameCategory: pU
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L572` → after: `L1666-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1666-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1666-L1731) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(UU)
+       let {
+         editor: uU,
+         className: FU,
+         publishRefusal: tU = null
+       } = UU;
+       const {
+         t: KU
+       } = (0, gU.C)(), {
+         schematicData: xU,
+         formEnabled: LU,
+         publishFormEnabled: eU,
+         publishSuspendedUntil: bU
+       } = uU, qU = !LU || !eU, CU = (0, oU.j)();
+       return (0, WU.jsxs)("div", {
+         className: aU()("PublishButtonContainer", FU),
+         children: [uU.canEditSourceWorld && (0, WU.jsxs)(nU.f, {
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L574-L586` → after: `L1733-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1733-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1733-L1757) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L574-L586)

```diff
-     var iU = ["children"],
-       fU = ["open"],
-       Uo = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       oo = ["refKey", "onChange", "onClick"];
- 
-     function yo(UU) {
-       return function(UU) {
-         if (Array.isArray(UU)) return Do(UU)
-       }(UU) || function(UU) {
-         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
-       }(UU) || Ro(UU) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   6609: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU,
+       f: () => gU
+     });
+     var tU = FU(1437),
+       aU = FU(1849);
+     async function gU(UU, uU) {
+       try {
+         return await aU.e.getGame(UU, uU, !0)
+       } catch (FU) {
+         if ((0, aU.g)(FU)) throw FU;
+         return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
+       }
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L589-L606` → after: `L1771-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1771-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1771-L1796) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L589-L606)

```diff
-     function qo(UU, oU) {
-       return function(UU) {
-         if (Array.isArray(UU)) return UU
-       }(UU) || function(UU, oU) {
-         var yU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
-         if (null == yU) return;
-         var qU, RU, DU = [],
-           VU = !0,
-           kU = !1;
-         try {
-           for (yU = yU.call(UU); !(VU = (qU = yU.next()).done) && (DU.push(qU.value), !oU || DU.length !== oU); VU = !0);
-         } catch (MU) {
-           kU = !0, RU = MU
-         } finally {
-           try {
-             VU || null == yU.return || yU.return()
- ... (2 more removed lines; see GitHub link above)
+     function nU() {
+       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: uU
+       } = (0, pU.b)(), [FU, gU] = (0, tU.useState)((() => ({
+         loading: UU && uU.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, tU.useEffect)((() => {
+           if (!UU || !uU.isLoggedIn()) return void gU({
+             loading: !1,
+             eligibility: null
+           });
+           let FU = !1;
+           return aU.e.getCreatorEligibility(uU).then((UU => {
+             FU || gU({
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L609-L612` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1810) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L609-L612)

```diff
-         return DU
-       }(UU, oU) || Ro(UU, oU) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L615-L620` → after: `L1813-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1813-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1813-L1823) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L615-L620)

```diff
-     function Ro(UU, oU) {
-       if (UU) {
-         if ("string" === typeof UU) return Do(UU, oU);
-         var yU = Object.prototype.toString.call(UU).slice(8, -1);
-         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? Do(UU, oU) : void 0
-       }
+     function NU() {
+       const {
+         t: UU,
+         selectedLanguage: uU
+       } = (0, gU.C)();
+       return (FU, tU) => UU(FU, {
+         date: (0, gU.e)(uU.code, FU, tU, {
+           dateStyle: "medium",
+           timeStyle: "short"
+         })
+       })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L623-L626` → after: `L1826-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1826-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1826-L1840) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L623-L626)

```diff
-     function Do(UU, oU) {
-       (null == oU || oU > UU.length) && (oU = UU.length);
-       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
-       return qU
+     function dU() {
+       const {
+         t: UU,
+         selectedLanguage: uU
+       } = (0, gU.C)();
+       return FU => {
+         const tU = "worldBuilder:publishSuspended";
+         return UU(tU, {
+           date: (0, gU.e)(uU.code, tU, FU, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+         })
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L630-L635` → after: `L1864-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1864-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1864-L1885) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L630-L635)

```diff
-       var yU = Object.keys(UU);
-       if (Object.getOwnPropertySymbols) {
-         var qU = Object.getOwnPropertySymbols(UU);
-         oU && (qU = qU.filter((function(oU) {
-           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
-         }))), yU.push.apply(yU, qU)
+       return {
+         schematicId: UU.schematicId,
+         name: UU.name,
+         description: UU.description,
+         gamePublished: uU,
+         gameCategory: UU.gameCategory,
+         defaultGamemode: UU.defaultGamemode,
+         voidDeathHeight: UU.voidDeathHeight,
+         disableKeepInventory: UU.disableKeepInventory,
+         disableTpRequests: UU.disableTpRequests,
+         disableLobbySpawn: UU.disableLobbySpawn,
+         disableMobs: UU.disableMobs,
+         disableSpawnProtection: UU.disableSpawnProtection,
+         disableFallDamage: UU.disableFallDamage,
+         worldBorder: UU.worldBorder,
+         hideLobbyCode: UU.hideLobbyCode,
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L641-L650` → after: `L1890-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1890-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1890-L1902) · [Before (L641-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L641-L650)

```diff
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? Vo(Object(yU), !0).forEach((function(oU) {
-           Mo(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : Vo(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
-     }
+       var uU, FU;
+       let {
+         onNavigateAway: CU,
+         inSourceWorld: vU = !1,
+         canManage: iU = !0,
+         presetGameCategory: sU = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: GU
+       } = (0, LU.b)(), PU = (0, eU.useNavigatePreserveSearch)(), [hU, EU] = (0, tU.useState)({
+         ...UU,
+         gameCategory: null !== sU && void 0 !== sU ? sU : UU.gameCategory
+       }), [yU, cU] = (0, tU.useState)("Enter"), [zU, JU] = (0, tU.useState)(void 0), [SU, ZU] = (0, tU.useState)(!1), jU = (0, tU.useRef)(qU(UU, UU.gamePublished)), QU = (0, tU.useRef)(void 0), rU = "Enter" === yU, IU = null !== (uU = null === (FU = (0, bU.c)(iU).eligibility) ||  … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L652-L659` → after: `L1904-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1904-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1904-L1912) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L652-L659)

```diff
-     function Mo(UU, oU, yU) {
-       return oU in UU ? Object.defineProperty(UU, oU, {
-         value: yU,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : UU[oU] = yU, UU
-     }
+       function MU(UU, uU) {
+         EU((FU => ({
+           ...FU,
+           [UU]: uU
+         })))
+       }
+       const XU = (0, tU.useCallback)((UU => {
+         QU.current = UU, JU(UU)
+       }), []);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L661-L672` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1914-L1915) · [Before (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L661-L672)

```diff
-     function Zo(UU, oU) {
-       if (null == UU) return {};
-       var yU, qU, RU = function(UU, oU) {
-         if (null == UU) return {};
-         var yU, qU, RU = {},
-           DU = Object.keys(UU);
-         for (qU = 0; qU < DU.length; qU++) yU = DU[qU], oU.indexOf(yU) >= 0 || (RU[yU] = UU[yU]);
-         return RU
-       }(UU, oU);
-       if (Object.getOwnPropertySymbols) {
-         var DU = Object.getOwnPropertySymbols(UU);
-         for (qU = 0; qU < DU.length; qU++) yU = DU[qU], oU.indexOf(yU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, yU) && (RU[yU] = UU[yU])
+       function RU() {
+         return (0, NU.A)((0, gU.t)(hU.schematicId), hU)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L753-L889` → after: `L1918-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1918-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1918-L1967) · [Before (L753-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L753-L889)

```diff
-     function Po() {
-       var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         oU = ko(ko({}, To), UU),
-         yU = oU.accept,
-         RU = oU.disabled,
-         DU = oU.getFilesFromEvent,
-         VU = oU.maxSize,
-         kU = oU.minSize,
-         MU = oU.multiple,
-         ZU = oU.maxFiles,
-         nU = oU.onDragEnter,
-         TU = oU.onDragLeave,
-         hU = oU.onDragOver,
-         PU = oU.onDrop,
-         pU = oU.onDropAccepted,
-         mU = oU.onDropRejected,
- ... (121 more removed lines; see GitHub link above)
+       function fU(UU, uU) {
+         cU("Loading");
+         const FU = qU(hU, UU),
+           tU = zU !== QU.current ? zU : void 0;
+         oU.e.updateSchematic(GU, FU, tU, uU).then((uU => {
+           let {
+             customTexturePackKey: tU
+           } = uU;
+           cU("Success"), MU("customTexturePackKey", tU), jU.current = FU, QU.current = void 0, JU(void 0), !UU || hU.gamePublished || CU || xU.i.showGamePublished(hU.name, RU()), setTimeout((() => {
+             MU("gamePublished", UU), cU("Enter")
+           }), 1e3)
+         })).catch((UU => {
+           if (UU instanceof pU.c && UU.errorMessageForUser === nU.I && void 0 === uU) return cU("Enter"), void ZU(!0);
+           var FU;
+           (console.error("Failed to save schematic:", UU), cU("Error"), UU instanceof pU.c && UU.errorMessageForUser) && KU.NotificationProvider.showAlertPopup({
+             title: "worldBuilder:changesNotSaved",
+ ... (34 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1006-L1007` → after: `L1970-L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1970-L1972) · [Before (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L1006-L1007)

```diff
-         Yo = function(UU) {
-           return sU ? null : Go(UU)
+         askingPublishingPolicy: SU,
+         answerPublishingPolicy: function(UU) {
+           ZU(!1), UU && fU(!0, nU.J)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1009-L1013` → after: `L1974-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1974-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1974-L1983) · [Before (L1009-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L1009-L1013)

```diff
-         Qo = function(UU) {
-           return rU ? null : Go(UU)
-         },
-         Ao = function(UU) {
-           aU && UU.stopPropagation()
+         editSourceWorld: function() {
+           cU("Loading"), WU.d.getSourceWorld(hU.schematicId).then((UU => {
+             AU.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, dU.k)("other"), PU((0, aU.c)("classic", UU)), null === CU || void 0 === CU || CU()
+           })).catch((UU => {
+             console.error("Failed to get source world:", UU), cU("Error"), setTimeout((() => {
+               cU("Enter")
+             }), 1e3)
+           }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1015-L1111` → after: `L1985-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1985-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1985-L1989) · [Before (L1015-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L1015-L1111)

```diff
-         Ho = (0, qU.useMemo)((function() {
-           return function() {
-             var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-               oU = UU.refKey,
-               yU = void 0 === oU ? "ref" : oU,
-               qU = UU.role,
-               DU = UU.onKeyDown,
-               VU = UU.onFocus,
-               kU = UU.onBlur,
-               MU = UU.onClick,
-               ZU = UU.onDragEnter,
-               nU = UU.onDragOver,
-               TU = UU.onDragLeave,
-               hU = UU.onDrop,
-               PU = Zo(UU, Uo);
-             return ko(ko(Mo({
- ... (81 more removed lines; see GitHub link above)
+         playGame: function() {
+           AU.gameBridge.send("leaveGame", {
+             reloadPath: "/"
+           }), PU(RU()), null === CU || void 0 === CU || CU()
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1114-L1116` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/128.js#L1992-L1993) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/128.js#L1114-L1116)

```diff
- 
-     function mo() {}
-   }
+   },
+   6551: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L34` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L11) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L34)

```diff
-   6491: (UU, oU, yU) => {
-     function qU(UU) {
-       return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, qU(UU)
-     }
-     Object.defineProperty(oU, "__esModule", {
-       value: !0
-     }), oU.default = void 0;
-     var RU = TU(yU(1350)),
-       DU = function(UU, oU) {
-         if (!oU && UU && UU.__esModule) return UU;
-         if (null === UU || "object" !== qU(UU) && "function" !== typeof UU) return {
-           default: UU
- ... (15 more removed lines; see GitHub link above)
+   39487: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => NU
+     });
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(55),
+       pU = FU(6094),
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L38-L80` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/129.js#L15-L63) · [Before (L38-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/129.js#L38-L80)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var oU = new WeakMap,
-         yU = new WeakMap;
-       return (nU = function(UU) {
-         return UU ? yU : oU
-       })(UU)
-     }
- 
-     function TU(UU) {
-       return UU && UU.__esModule ? UU : {
-         default: UU
-       }
-     }
- 
-     function hU(UU, oU) {
-       var yU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
- ... (27 more removed lines; see GitHub link above)
+       let {
+         locked: uU,
+         children: FU
+       } = UU;
+       const tU = (0, gU.useRef)(null),
+         NU = (0, pU.f)(tU, "y");
+       return (0, nU.jsx)("div", {
+         ref: tU,
+         className: aU()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: NU.before,
+           CreateCustomLobbyBodyMoreBelow: NU.after
+         }),
+         "data-pad-ignore": uU || void 0,
+         children: FU
+       })
+     }
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L82-L218` → after: `L65-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L65-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/129.js#L65-L93) · [Before (L82-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/129.js#L82-L218)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var DU, VU = !0,
-         kU = !1;
-       return {
-         s: function() {
-           yU = yU.call(UU)
-         },
-         n: function() {
-           var UU = yU.next();
-           return VU = UU.done, UU
-         },
-         e: function(UU) {
-           kU = !0, DU = UU
-         },
-         f: function() {
- ... (121 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function eU(UU) {
+       let {
+         flow: uU,
+         close: FU,
+         onCreating: nU,
+         onCreated: LU,
+         onFailedClosed: eU,
+         join: bU
+       } = UU;
+       const {
+         t: qU
+       } = (0, pU.C)(), [CU, vU] = (0, aU.useState)(tU.x), [iU, sU] = (0, aU.useState)(!1), [GU, PU] = (0, aU.useState)(""), hU = (0, oU.c)();
+       (0, aU.useEffect)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L644` → after: `L97-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L97-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/129.js#L97-L259) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/129.js#L644)

```diff
-         return UU
+       });
+       return (0, xU.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, xU.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, xU.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: qU("homePage:myWorld")
+           })
+         }), (0, xU.jsx)(NU.d, {
+           locked: iU,
+           children: (0, xU.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, xU.jsx)(WU.d, {
+               value: CU.defaultGamemode,
+               onChange: UU => {
+ ... (147 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L646-L684` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/129.js#L261-L268) · [Before (L646-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/129.js#L646-L684)

```diff
-       TU = function(UU) {
-         return UU && UU.ownerDocument && UU.ownerDocument.defaultView || DU
-       },
-       hU = KU(0, 0, 0, 0);
- 
-     function PU(UU) {
-       return parseFloat(UU) || 0
-     }
- 
-     function pU(UU) {
-       for (var oU = [], yU = 1; yU < arguments.length; yU++) oU[yU - 1] = arguments[yU];
-       return oU.reduce((function(oU, yU) {
-         return oU + PU(UU["border-" + yU + "-width"])
-       }), 0)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       WU = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L686-L800` → after: `L270-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L270-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/129.js#L270-L361) · [Before (L686-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/129.js#L686-L800)

```diff
-       return KU(RU.left, RU.top, kU, MU)
-     }
-     var CU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
-       return UU instanceof TU(UU).SVGGraphicsElement
-     } : function(UU) {
-       return UU instanceof TU(UU).SVGElement && "function" === typeof UU.getBBox
-     };
- 
-     function wU(UU) {
-       return RU ? CU(UU) ? function(UU) {
-         var oU = UU.getBBox();
-         return KU(0, 0, oU.width, oU.height)
-       }(UU) : mU(UU) : hU
-     }
- 
-     function KU(UU, oU, yU, qU) {
- ... (99 more removed lines; see GitHub link above)
+   },
+   39480: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+       e: () => AU
+     });
+     FU(55);
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(6136),
+       pU = FU(371),
+       nU = FU(1424),
+       NU = FU(1548);
+ 
+     function dU(UU) {
+       let {
+ ... (76 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 135];
+ export const ids = [130];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L5)

```diff
-   6454: (UU, oU, yU) => {
-     var qU = yU(6458);
+   6602: (UU, uU) => {
+     uU.c = function(UU, uU) {
+       if (UU && uU) {
+         var FU = Array.isArray(uU) ? uU : uU.split(","),
+           tU = UU.name || "",
+           aU = (UU.type || "").toLowerCase(),
+           gU = aU.replace(/\/.*$/, "");
+         return FU.some((function(UU) {
+           var uU = UU.trim().toLowerCase();
+           return "." === uU.charAt(0) ? tU.toLowerCase().endsWith(uU) : uU.endsWith("/*") ? gU === uU.replace(/\/.*$/, "") : aU === uU
+         }))
+       }
+       return !0
+     }
+   },
+   6583: (UU, uU, FU) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L27-L35) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L7)

```diff
-     function RU() {}
+     function pU(UU, uU, FU, tU) {
+       return new(FU || (FU = Promise))((function(aU, gU) {
+         function pU(UU) {
+           try {
+             NU(tU.next(UU))
+           } catch (uU) {
+             gU(uU)
+           }
+         }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9-L14` → after: `L37-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L37-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L37-L126) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L9-L14)

```diff
-     function DU() {}
-     DU.resetWarningCache = RU, UU.exports = function() {
-       function UU(UU, oU, yU, RU, DU, VU) {
-         if (VU !== qU) {
-           var kU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw kU.name = "Invariant Violation", kU
+         function nU(UU) {
+           try {
+             NU(tU.throw(UU))
+           } catch (uU) {
+             gU(uU)
+           }
+         }
+ 
+         function NU(UU) {
+           var uU;
+           UU.done ? aU(UU.value) : (uU = UU.value, uU instanceof FU ? uU : new FU((function(UU) {
+             UU(uU)
+           }))).then(pU, nU)
+         }
+         NU((tU = tU.apply(UU, uU || [])).next())
+       }))
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L18` → after: `L132-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L132-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L132-L256) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L18)

```diff
-       function oU() {
+     function NU(UU, uU) {
+       var FU = "function" === typeof Symbol && UU[Symbol.iterator];
+       if (!FU) return UU;
+       var tU, aU, gU = FU.call(UU),
+         pU = [];
+       try {
+         for (;
+           (void 0 === uU || uU-- > 0) && !(tU = gU.next()).done;) pU.push(tU.value)
+       } catch (nU) {
+         aU = {
+           error: nU
+         }
+       } finally {
+         try {
+           tU && !tU.done && (FU = gU.return) && FU.call(gU)
+         } finally {
+ ... (109 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L21-L45` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L268) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L21-L45)

```diff
-       UU.isRequired = UU;
-       var yU = {
-         array: UU,
-         bigint: UU,
-         bool: UU,
-         func: UU,
-         number: UU,
-         object: UU,
-         string: UU,
-         symbol: UU,
-         any: UU,
-         arrayOf: oU,
-         element: UU,
-         elementType: UU,
-         instanceOf: oU,
-         node: UU,
- ... (9 more removed lines; see GitHub link above)
+       return FU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L47-L64` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L270) · [Before (L47-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L47-L64)

```diff
-   },
-   6446: (UU, oU, yU) => {
-     UU.exports = yU(6454)()
-   },
-   6458: UU => {
-     UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6527: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       e: () => ZU
-     });
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
- ... (2 more removed lines; see GitHub link above)
+     var WU = [".DS_Store", "Thumbs.db"];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L66-L67` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L272-L279) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L66-L67)

```diff
-     function ZU() {
-       return !(0, VU.isMobile)()
+     function KU(UU) {
+       return "object" === typeof UU && null !== UU
+     }
+ 
+     function xU(UU) {
+       return qU(UU.target.files).map((function(UU) {
+         return oU(UU)
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L71-L89` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L283-L293) · [Before (L71-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L71-L89)

```diff
-       let {
-         disabled: oU,
-         openFolderPicker: yU,
-         onFiles: VU
-       } = UU;
-       const {
-         t: nU
-       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
-       return (0, MU.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, MU.jsx)("input", {
-           ref: TU,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (3 more removed lines; see GitHub link above)
+       return pU(this, void 0, void 0, (function() {
+         return nU(this, (function(uU) {
+           switch (uU.label) {
+             case 0:
+               return [4, Promise.all(UU.map((function(UU) {
+                 return UU.getFile()
+               })))];
+             case 1:
+               return [2, uU.sent().map((function(UU) {
+                 return oU(UU)
+               }))]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L91-L102` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L295-L296) · [Before (L91-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L91-L102)

```diff
-         }), ZU() && (0, MU.jsx)(RU.e, {
-           disabled: oU,
-           onClick: yU,
-           children: nU("general:chooseFolder")
-         }), (0, MU.jsx)(RU.e, {
-           disabled: oU,
-           onClick: () => {
-             (0, kU.f)(TU.current)
-           },
-           children: nU("general:chooseZip")
-         })]
-       })
+         }))
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L115-L118` → after: `L300-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L300-L316) · [Before (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L115-L118)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const qU = {};
-       for (const RU in yU) qU[RU] = `\0${RU}\0`;
-       return UU(oU, qU).replace(/\0(\w+)\0/g, ((UU, oU) => yU[oU]))
+       return pU(this, void 0, void 0, (function() {
+         var FU;
+         return nU(this, (function(tU) {
+           switch (tU.label) {
+             case 0:
+               return UU.items ? (FU = qU(UU.items).filter((function(UU) {
+                 return "file" === UU.kind
+               })), "drop" !== uU ? [2, FU] : [4, Promise.all(FU.map(CU))]) : [3, 2];
+             case 1:
+               return [2, bU(vU(tU.sent()))];
+             case 2:
+               return [2, bU(qU(UU.files).map((function(UU) {
+                 return oU(UU)
+               })))]
+           }
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L122` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L320-L322) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L122)

```diff
-       return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
+       return UU.filter((function(UU) {
+         return -1 === WU.indexOf(UU.name)
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L126-L129` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L326-L331) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L126-L129)

```diff
-       const oU = new Map(UU.map((UU => [MU(UU).join("."), UU])));
-       if (0 === oU.size) return [];
-       const yU = nU([...oU.values()]);
-       return 0 === yU[0].length ? [] : yU
+       if (null === UU) return [];
+       for (var uU = [], FU = 0; FU < UU.length; FU++) {
+         var tU = UU[FU];
+         uU.push(tU)
+       }
+       return uU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L133` → after: `L335-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L335-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L335-L394) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L133)

```diff
-       return RU.map((oU => oU(UU)))
+       if ("function" !== typeof UU.webkitGetAsEntry) return iU(UU);
+       var uU = UU.webkitGetAsEntry();
+       return uU && uU.isDirectory ? GU(uU) : iU(UU)
+     }
+ 
+     function vU(UU) {
+       return UU.reduce((function(UU, uU) {
+         return dU(dU([], NU(UU), !1), NU(Array.isArray(uU) ? vU(uU) : [uU]), !1)
+       }), [])
+     }
+ 
+     function iU(UU) {
+       var uU = UU.getAsFile();
+       if (!uU) return Promise.reject("".concat(UU, " is not a File"));
+       var FU = oU(uU);
+       return Promise.resolve(FU)
+ ... (44 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L146` → after: `L398-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L398-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L398-L441) · [Before (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L138-L146)

```diff
-       const oU = RU.map((oU => new Set(UU.map(oU)))),
-         yU = oU.reduce(((UU, oU) => UU * oU.size), 1),
-         qU = oU.every(((UU, oU) => 1 === UU.size || UU.size === ZU[oU]));
-       if (yU === UU.length && qU) return [RU.filter(((UU, yU) => 1 === oU[yU].size)).map((oU => oU(UU[0])))];
-       let DU = null;
-       for (let VU = 0; VU < RU.length; VU++) {
-         if (1 === oU[VU].size) continue;
-         const yU = TU(UU, RU[VU]).flatMap(nU);
-         (null === DU || yU.length < DU.length) && (DU = yU)
+       return pU(this, void 0, void 0, (function() {
+         return nU(this, (function(uU) {
+           return [2, new Promise((function(uU, FU) {
+             UU.file((function(FU) {
+               var tU = oU(FU, UU.fullPath);
+               uU(tU)
+             }), (function(UU) {
+               FU(UU)
+             }))
+           }))]
+         }))
+       }))
+     }
+     var hU = FU(6602);
+ 
+     function EU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L152-L156` → after: `L456-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L456-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L456-L485) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L152-L156)

```diff
-       const yU = new Map;
-       for (const RU of UU) {
-         var qU;
-         const UU = oU(RU);
-         yU.set(UU, [...null !== (qU = yU.get(UU)) && void 0 !== qU ? qU : [], RU])
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, uU) {
+         var FU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null == FU) return;
+         var tU, aU, gU = [],
+           pU = !0,
+           nU = !1;
+         try {
+           for (FU = FU.call(UU); !(pU = (tU = FU.next()).done) && (gU.push(tU.value), !uU || gU.length !== uU); pU = !0);
+         } catch (NU) {
+           nU = !0, aU = NU
+         } finally {
+           try {
+             pU || null == FU.return || FU.return()
+           } finally {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L182-L213` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L489-L503) · [Before (L182-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L182-L213)

```diff
-     function FU(UU) {
-       var oU, yU, TU;
-       let {
-         existing: FU,
-         onPublished: lU
-       } = UU;
-       const {
-         t: rU
-       } = (0, pU.J)(), {
-         userContext: aU,
-         isUserContextUpdating: OU
-       } = (0, nU.c)(), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(0), [AU, HU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== oU ? oU : ""), bU = (0, qU.useRef)(AU), xU = (0, qU.useRef)(""), NU = UU => {
-         bU.current = UU, HU(UU)
-       }, [zU, vU] = (0, qU.useState)(null !== (yU = null === FU || void 0 === FU ? void 0 : FU.description) && void 0 !== yU ? yU : ""), tU = (0, qU.useRef)(zU), gU = (0, qU.useRef)(""), LU = UU => {
-         tU.current = UU, vU(UU)
-       }, [IU, BU] = (0, qU.useState)(!1), {
- ... (16 more removed lines; see GitHub link above)
+     function ZU(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
+     }
+     var jU = "file-invalid-type",
+       QU = "file-too-large",
+       rU = "file-too-small",
+       IU = "too-many-files",
+       kU = function(UU) {
+         UU = Array.isArray(UU) && 1 === UU.length ? UU[0] : UU;
+         var uU = Array.isArray(UU) ? "one of ".concat(UU.join(", ")) : UU;
+         return {
+           code: jU,
+           message: "File type must be ".concat(uU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L215-L319` → after: `L505-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L505-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L505-L536) · [Before (L215-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L215-L319)

```diff
-       })), XU = !OU && !aU.isLoggedIn() && !DU.e.offlineMode, EU = AU.trim(), WU = EU.length < RU.E, cU = null !== JU && !1 !== (null === (TU = JU.validation) || void 0 === TU ? void 0 : TU.ok) && !jU && !WU && !XU && !OU;
-       return (0, KU.jsxs)("div", {
-         className: "ShaderPackPublishForm",
-         children: [(0, KU.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: FU ? rU("shaderPackListing:uploadIntro", {
-             minutes: String(RU.I / 6e4)
-           }) : rU("shaderPackListing:publishIntro")
-         }), (0, KU.jsx)(sU, {}), XU && (0, KU.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: rU("shaderPackListing:publishNeedsLogin")
-         }), (0, KU.jsx)(hU.b, {
-           busy: jU,
-           disabled: jU || IU,
-           onFiles: UU => {
-             GU(null), uU(UU)
- ... (89 more removed lines; see GitHub link above)
+       },
+       BU = function(UU) {
+         return {
+           code: QU,
+           message: "File is larger than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
+         }
+       },
+       MU = function(UU) {
+         return {
+           code: rU,
+           message: "File is smaller than ".concat(UU, " ").concat(1 === UU ? "byte" : "bytes")
+         }
+       },
+       XU = {
+         code: IU,
+         message: "Too many files"
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L323-L362` → after: `L540-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L540-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L540-L554) · [Before (L323-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L323-L362)

```diff
-       let {
-         picked: oU
-       } = UU;
-       const {
-         t: yU
-       } = (0, pU.J)(), {
-         validation: qU
-       } = oU;
-       return null === qU ? (0, KU.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: yU("shaderPackListing:publishUnchecked")
-       }) : qU.ok ? (0, KU.jsxs)(KU.Fragment, {
-         children: [(0, KU.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, KU.jsx)(kU.c, {
-             name: "circle-check"
- ... (24 more removed lines; see GitHub link above)
+       return void 0 !== UU && null !== UU
+     }
+ 
+     function OU(UU) {
+       return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
+     }
+ 
+     function TU(UU) {
+       return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
+         return "Files" === UU || "application/x-moz-file" === UU
+       })) : !!UU.target && !!UU.target.files
+     }
+ 
+     function HU(UU) {
+       UU.preventDefault()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L367-L381` → after: `L558-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L558-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L558-L620) · [Before (L367-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L367-L381)

```diff
-       const {
-         t: UU
-       } = (0, pU.J)(), [oU, yU] = UU("shaderPackListing:bloxdhubHelp", {
-         site: lU
-       }).split(lU);
-       return (0, KU.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [oU, (0, KU.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: RU.g,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: RU.c
-         }), yU]
-       })
+       for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+       return function(UU) {
+         for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
+         return uU.some((function(uU) {
+           return !OU(UU) && uU && uU.apply(void 0, [UU].concat(tU)), OU(UU)
+         }))
+       }
+     }
+ 
+     function wU(UU) {
+       return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
+     }
+ 
+     function YU(UU) {
+       return /^.*\.[\w]+$/.test(UU)
+     }
+ ... (47 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L383-L394` → after: `L622-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L622-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L622-L751) · [Before (L383-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L383-L394)

```diff
-   },
-   8085: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => nU
-     });
-     var qU = yU(1870),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(8089),
-       kU = yU(8066),
-       MU = yU(8055),
-       ZU = yU(1548);
+ 
+     function gu(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
+     }
+ 
+     function pu(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
+       }
+       return FU
+ ... (114 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L397-L417` → after: `L754-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L754-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L754-L936) · [Before (L397-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L397-L417)

```diff
-       const {
-         t: UU
-       } = (0, DU.J)(), oU = (0, qU.useNavigatePreserveSearch)();
-       return (0, kU.e)(), (0, ZU.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, ZU.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, ZU.jsx)(RU.c, {
-             onClick: () => {
-               oU(MU.Q)
-             },
-             children: UU("shaderPackListing:backToPacks")
-           })
-         }), (0, ZU.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: UU("shaderPackListing:publishTitle")
- ... (5 more removed lines; see GitHub link above)
+       var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         uU = nu(nu({}, ou), UU),
+         FU = uU.accept,
+         aU = uU.disabled,
+         gU = uU.getFilesFromEvent,
+         pU = uU.maxSize,
+         nU = uU.minSize,
+         NU = uU.multiple,
+         dU = uU.maxFiles,
+         AU = uU.onDragEnter,
+         oU = uU.onDragLeave,
+         WU = uU.onDragOver,
+         KU = uU.onDrop,
+         xU = uU.onDropAccepted,
+         LU = uU.onDropRejected,
+         eU = uU.onFileDialogCancel,
+ ... (167 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L420` → after: `L1068-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/130.js#L1068-L1075) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/130.js#L420)

```diff
-         })]
+         }), [IU, FU, NU, vu, aU]);
+       return nu(nu({}, BU), {}, {
+         UH: VU && !aU,
+         getRootProps: Ju,
+         getInputProps: Zu,
+         rootRef: rU,
+         inputRef: IU,
+         open: Eu(iu)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 190];
+ export const ids = [131];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L4-L90)

```diff
-   10695: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => jo
-     });
-     var qU = yU(1877),
-       RU = yU(21),
-       DU = yU(6069),
-       VU = yU(68),
-       kU = yU(1793);
-     var MU = yU(2335),
-       ZU = yU(1870),
-       nU = yU(1687),
-       TU = yU(1440),
-       hU = yU(10700),
-       PU = yU(10705),
-       pU = yU(5962),
- ... (71 more removed lines; see GitHub link above)
+   6627: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L92-L120` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L6-L19) · [Before (L92-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L92-L120)

```diff
-       let {
-         onRetry: oU,
-         onSkip: yU
-       } = UU;
-       return EU(), (0, XU.jsx)(IU.g, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: oU
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: yU
-         }
- ... (13 more removed lines; see GitHub link above)
+       return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, tU(UU)
+     }
+     Object.defineProperty(uU, "__esModule", {
+       value: !0
+     }), uU.default = void 0;
+     var aU = oU(FU(1331)),
+       gU = function(UU, uU) {
+         if (!uU && UU && UU.__esModule) return UU;
+         if (null === UU || "object" !== tU(UU) && "function" !== typeof UU) return {
+           default: UU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L122-L125` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L21-L35) · [Before (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L122-L125)

```diff
-       return null === oU || void 0 === oU || oU.addEventListener("abort", RU, {
-         once: !0
-       }), await qU.getResult(), null === oU || void 0 === oU || oU.removeEventListener("abort", RU), yU && !(null !== oU && void 0 !== oU && oU.aborted)
-     }
+         var FU = AU(uU);
+         if (FU && FU.has(UU)) return FU.get(UU);
+         var aU = {},
+           gU = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         for (var pU in UU)
+           if ("default" !== pU && Object.prototype.hasOwnProperty.call(UU, pU)) {
+             var nU = gU ? Object.getOwnPropertyDescriptor(UU, pU) : null;
+             nU && (nU.get || nU.set) ? Object.defineProperty(aU, pU, nU) : aU[pU] = UU[pU]
+           } aU.default = UU, FU && FU.set(UU, aU);
+         return aU
+       }(FU(55)),
+       pU = oU(FU(6586)),
+       nU = oU(FU(6631)),
+       NU = FU(6639),
+       dU = FU(1548);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L128-L138` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L38-L43) · [Before (L128-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L128-L138)

```diff
-       return iU(((UU, oU) => (0, XU.jsx)(cU, {
-         onRetry: UU,
-         onSkip: oU
-       })), UU)
-     }
- 
-     function Uo() {
-       return iU(((UU, oU) => (0, XU.jsx)(WU, {
-         onApply: UU,
-         onSkip: oU
-       })))
+       if ("function" !== typeof WeakMap) return null;
+       var uU = new WeakMap,
+         FU = new WeakMap;
+       return (AU = function(UU) {
+         return UU ? FU : uU
+       })(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L147-L167` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L47-L48) · [Before (L147-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L147-L167)

```diff
-       UU.setGamePackConfirm(Uo), yo = UU
-     }
-     var Ro = yU(2695),
-       Do = yU(38),
-       Vo = yU(5101),
-       ko = yU(6537);
-     const Mo = 1e4;
-     async function Zo(UU, oU) {
-       const yU = await (0, jU.c)(oU);
-       if (yU) return {
-         pack: yU,
-         key: oU
-       };
-       const qU = await CU.userContextManager.getCurrentUserContext(),
-         RU = (await SU.b.getGame(qU, UU, !0)).customTexturePackKey;
-       if (!RU) return null;
- ... (5 more removed lines; see GitHub link above)
+       return UU && UU.__esModule ? UU : {
+         default: UU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L171-L216` → after: `L52-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L52-L79) · [Before (L171-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L171-L216)

```diff
-     function no(UU) {
-       let {
-         schematicId: oU,
-         texturePackKey: yU,
-         fetched: qU,
-         onClose: RU
-       } = UU;
-       const [DU, kU] = (0, VU.useState)("prompt"), [MU, ZU] = (0, VU.useState)(null), nU = (0, Ro.e)();
- 
-       function TU() {
-         RU()
-       }
-       return "prompt" === DU ? (0, XU.jsx)(WU, {
-         onApply: async function() {
-           kU("downloading");
-           try {
- ... (30 more removed lines; see GitHub link above)
+     function WU(UU, uU) {
+       var FU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+       if (!FU) {
+         if (Array.isArray(UU) || (FU = function(UU, uU) {
+             if (!UU) return;
+             if ("string" === typeof UU) return KU(UU, uU);
+             var FU = Object.prototype.toString.call(UU).slice(8, -1);
+             "Object" === FU && UU.constructor && (FU = UU.constructor.name);
+             if ("Map" === FU || "Set" === FU) return Array.from(UU);
+             if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return KU(UU, uU)
+           }(UU)) || uU && UU && "number" === typeof UU.length) {
+           FU && (UU = FU);
+           var tU = 0,
+             aU = function() {};
+           return {
+             s: aU,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L231-L241` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L82) · [Before (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L231-L241)

```diff
-       }) : null
-     }
-     async function To(UU, oU) {
-       await LU.d.indexedDbValuesAreLoaded();
-       const yU = await CU.userContextManager.getCurrentUserContext(),
-         qU = (0, NU.q)(UU);
-       let RU;
-       try {
-         RU = await (0, jU.d)(yU, qU)
-       } catch (ZU) {
-         return console.error("Failed to get game", ZU), void(null !== oU && void 0 !== oU && oU.aborted || (0, SU.d)(ZU) || LU.d.isUsingCustomGameTexturePack(qU) || !await fU(oU) || await To(UU, oU))
+         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L243-L257` → after: `L84-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L84-L102) · [Before (L243-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L243-L257)

```diff
-       if (null !== oU && void 0 !== oU && oU.aborted) return;
-       const DU = RU.customTexturePackKey;
-       if (!DU) return void(LU.d.isUsingTemporaryTexturePack() && ((0, eU.reloadBloxd)(), await new Promise((() => {}))));
-       if (LU.d.isUsingTemporaryTexturePack() && LU.d.getTemporaryTexturePackSource() === DU) return;
-       let VU;
-       if (!LU.d.isUsingTemporaryTexturePack() && LU.d.getId() === gU.r.CUSTOM) {
-         let UU, yU;
-         try {
-           UU = await Promise.race([Zo(qU, DU), new Promise((UU => {
-             yU = window.setTimeout(UU, Mo)
-           }))])
-         } catch (ZU) {
-           console.error("Failed to fetch the game's texture pack to compare", ZU)
-         } finally {
-           window.clearTimeout(yU)
+       var gU, pU = !0,
+         nU = !1;
+       return {
+         s: function() {
+           FU = FU.call(UU)
+         },
+         n: function() {
+           var UU = FU.next();
+           return pU = UU.done, UU
+         },
+         e: function(UU) {
+           nU = !0, gU = UU
+         },
+         f: function() {
+           try {
+             pU || null == FU.return || FU.return()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L280-L292` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L106-L110) · [Before (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L280-L292)

```diff
-     var ho = yU(10748),
-       Po = yU(5588),
-       po = yU(2181),
-       mo = yU(10742),
-       Co = yU(2150),
-       wo = yU(10757),
-       Ko = yU(2705),
-       Fo = yU(10766),
-       eo = yU(5372);
-     class so extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+ 
+     function KU(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L306-L307` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L113-L117) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L306-L307)

```diff
-     function No() {
-       !(0, xo.h)("portrait_fov_v1") && (0, Ho.i)() && ((0, xo.m)("portrait_fov_v1"), (0, bo.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Ao.flushClientAnalyticsEvents)())
+     function xU(UU, uU) {
+       for (var FU = 0; FU < uU.length; FU++) {
+         var tU = uU[FU];
+         tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, tU.key, tU)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L312-L313` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L121-L123) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L312-L313)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, HU.i)();
-       return (0, HU.g)((0, AU.d)(UU, oU), yU)
+       return LU = Object.setPrototypeOf || function(UU, uU) {
+         return UU.__proto__ = uU, UU
+       }, LU(UU, uU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L316-L318` → after: `L126-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L126-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L126-L148) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L316-L318)

```diff
-     function to() {
-       const UU = RU.e.get("clientEscMenuOptions");
-       MU.gameBridge.send("setLookSensitivity", RU.e.get("isTouchScreen") ? (0, Qo.D)(UU) : UU.mouseSensitivity)
+     function eU(UU) {
+       var uU = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (UU) {
+           return !1
+         }
+       }();
+       return function() {
+         var FU, aU = qU(UU);
+         if (uU) {
+           var gU = qU(this).constructor;
+           FU = Reflect.construct(aU, arguments, gU)
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L323-L325` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L152-L153) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L323-L325)

```diff
-       if (null === UU || void 0 === UU || !UU.isError()) return !1;
-       const oU = UU.asError();
-       return oU.code === mU.h.REQUEST_TO_MATCHMAKING && !(0, Jo.e)(oU.debugResult.error)
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L329` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L157-L159) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L329)

```diff
-       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isError()) && !0 === UU.asError().debugResult.serverWaitEnded
+       return qU = Object.setPrototypeOf ? Object.getPrototypeOf : function(UU) {
+         return UU.__proto__ || Object.getPrototypeOf(UU)
+       }, qU(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L331-L384` → after: `L161-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L161-L182) · [Before (L331-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L331-L384)

```diff
-     async function Bo(UU, oU, yU, qU) {
-       const VU = (0, ro.G)(oU);
-       async function kU(UU, oU, yU, kU) {
-         if (kU.aborted) return null;
-         null === RU.e.get("gameEntrySource") && (0, RU.m)("directPlayUrl"), Go.L && (0, dU.loadWasmPlay)().catch((() => {})), RU.e.set({
-           gameState: "findingLobby"
-         }), KU.m.MT("loadingScreenState", "loadingPage:findingLobby");
-         const ZU = await CU.userContextManager.getCurrentUserContext();
-         MU.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: oU,
-           discordContext: UU instanceof xU.f ? UU.getSerialisableParams() : null
-         });
-         const nU = uU.g.playInputAt();
-         (0, po.e)(null !== nU && void 0 !== nU ? nU : performance.now()), qU.fromTap = null !== nU, qU.mark("phase_join_started");
-         const TU = await async function(UU, oU, yU, qU, RU, VU, kU) {
-           try {
- ... (38 more removed lines; see GitHub link above)
+ 
+     function CU(UU, uU, FU) {
+       return uU in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[uU] = FU, UU
+     }
+     var vU = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L395-L405` → after: `L185-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L185-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L185-L200) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L395-L405)

```diff
-       }), (async UU => {
-         var yU;
-         if (VU) return;
-         const qU = (0, sU.C)();
-         null !== qU && (await qU, UU.aborted) || (null !== (yU = bU.c[oU]) && void 0 !== yU && yU.playAdBeforeMatchmaking ? (uU.g.skipPlayWait(), await new Promise((UU => {
-           (0, sU.cb)((() => {
-             UU(!0)
-           }), "video_start")
-         }))) : (0, sU.cb)((() => {}), "video_start"))
-       }))
-     }
+       },
+       iU = function(UU) {
+         ! function(UU, uU) {
+           if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
+           Object.defineProperty(UU, "prototype", {
+             value: Object.create(uU && uU.prototype, {
+               constructor: {
+                 value: UU,
+                 writable: !0,
+                 configurable: !0
+               }
+             }),
+             writable: !1
+           }), uU && LU(UU, uU)
+         }(pU, UU);
+         var uU, FU, tU, gU = eU(pU);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L407-L434` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L202) · [Before (L407-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L407-L434)

```diff
-     function jo() {
-       const {
-         t: UU
-       } = (0, TU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), wU = (0, qU.x)(), AU = (0, VU.useRef)({
-         t: UU,
-         navigate: oU
-       });
-       AU.current = {
-         t: UU,
-         navigate: oU
-       };
-       const xU = (0, VU.useRef)("");
-       xU.current = yU.pathname + yU.search;
-       const {
-         gameState: zU,
-         clientEscMenuOptions: tU
- ... (12 more removed lines; see GitHub link above)
+         function pU(UU, uU) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L436-L536` → after: `L204-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L204-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L204-L312) · [Before (L436-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L436-L536)

```diff
-           UU = !1, oo.wanted = !1, null === (oU = yo) || void 0 === oU || oU.setGamePackConfirm(null), yo = null
-         }
-       }), [SU]), (0, VU.useEffect)((() => {
-         var UU, oU, qU;
-         (0, DU.needGameClientNow)();
-         const VU = IU.current;
-         IU.current = !1;
-         const {
-           t: kU,
-           navigate: TU
-         } = AU.current, rU = (0, ho.d)(wU, yU.search);
-         if (wU.lobbyName && !new URLSearchParams(yU.search).has("lobby")) return void TU(vo(rU.gameNameWithVariation, rU.lobbyName), {
-           replace: !0
-         });
-         let aU = Promise.resolve({
-           shouldMatchmake: !0
- ... (85 more removed lines; see GitHub link above)
+           return function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, pU), CU(bU(FU = gU.call(this, UU, uU)), "handleFormat", (function(UU) {
+             var uU = FU.props.format;
+             return uU ? uU(UU) : UU
+           })), CU(bU(FU), "handleUpdate", (function() {
+             if (FU.slider) {
+               var UU = FU.props.orientation,
+                 uU = (0, NU.capitalize)(vU.orientation[UU].dimension),
+                 tU = FU.slider["offset".concat(uU)],
+                 aU = FU.handle["offset".concat(uU)];
+               FU.setState({
+                 limit: tU - aU,
+                 grab: aU / 2
+               })
+             }
+ ... (93 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L538-L606` → after: `L314-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L314-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L314-L367) · [Before (L538-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L538-L606)

```diff
-           }(iU.lobbyName, iU.game, SU, ko)
-         };
-         var Uo;
-         const yo = null !== gU.current;
-         gU.current = null, (0, Ko.h)(null);
-         const Ro = () => {
-           BU ? (0, ZU.navigateToHomePage)() : (LU.current = yo, TU(-1))
-         };
-         let Do = !1;
-         const Vo = yU.pathname + yU.search,
-           ko = () => !Do && xU.current === Vo;
-         return (0, Fo.d)(aU, fU, (UU => {
-           let {
-             shouldMatchmake: oU,
-             discordContext: yU
-           } = UU;
- ... (53 more removed lines; see GitHub link above)
+           })), FU.state = {
+             active: !1,
+             limit: 0,
+             grab: 0
+           }, FU
+         }
+         return uU = pU, (FU = [{
+           key: "componentDidMount",
+           value: function() {
+             this.handleUpdate(), new nU.default(this.handleUpdate).observe(this.slider)
+           }
+         }, {
+           key: "render",
+           value: function() {
+             var UU = this,
+               uU = this.props,
+ ... (38 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L608-L629` → after: `L369-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L369-L372) · [Before (L608-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L608-L629)

```diff
-                 wU.then((UU => {
-                   if (UU) {
-                     (0, RU.m)(VU);
-                     const UU = vo(rU.gameNameWithVariation, rU.lobbyName, ZU);
-                     "low" === DU ? TU(UU) : (0, eU.reloadBloxd)(UU)
-                   }
-                 })), MU.gameBridge.send("leaveGame", {
-                   reloadPath: "/"
-                 }), Ro()
-               } else {
-                 const {
-                   gameNameWithVariation: oU,
-                   lobbyName: yU
-                 } = UU.getValue();
-                 gU.current = {
-                   gameNameWithVariation: oU,
- ... (6 more removed lines; see GitHub link above)
+               } catch (ZU) {
+                 yU.e(ZU)
+               } finally {
+                 yU.f()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L631-L645` → after: `L374-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L374-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L374-L406) · [Before (L631-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L631-L645)

```diff
-           })).catch((UU => {
-             if (!ko()) return;
-             KU.m.MT("joinFailed", {
-               step: null,
-               severity: "unexpected"
-             });
-             const oU = (0, HU.i)();
-             nU.NotificationProvider.showPromptPopup({
-               icon: "face-dizzy",
-               title: "Unexpected Error",
-               subtitle: (0, XU.jsxs)(XU.Fragment, {
-                 children: [kU("homePage:pleaseCopyError"), (0, XU.jsx)("div", {
-                   style: {
-                     fontSize: "0.9rem",
-                     paddingTop: "1rem"
+             }
+             return (0, dU.jsxs)("div", {
+               ref: function(uU) {
+                 UU.slider = uU
+               },
+               className: (0, aU.default)("rangeslider", "rangeslider-".concat(tU), {
+                 "rangeslider-reverse": nU
+               }, gU),
+               onMouseDown: this.handleDrag,
+               onMouseUp: this.handleEnd,
+               onTouchStart: this.handleStart,
+               onTouchEnd: this.handleEnd,
+               "aria-valuemin": AU,
+               "aria-valuemax": oU,
+               "aria-valuenow": FU,
+               "aria-orientation": tU,
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L647-L648` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L408-L410) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L647-L648)

```diff
-                   children: (0, XU.jsx)(OU.b, {
-                     errorString: UU.stack
+                   className: "rangeslider__handle-tooltip",
+                   children: (0, dU.jsx)("span", {
+                     children: this.handleFormat(FU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L651-L708` → after: `L416-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L416-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L416-L446) · [Before (L651-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L651-L708)

```diff
-               }),
-               confirmText: kU("general:tryAgain"),
-               cancelText: kU("general:cancel")
-             }).getResult().then((UU => {
-               !0 === UU && (0, eU.reloadBloxd)(vo(rU.gameNameWithVariation, rU.lobbyName, oU))
-             })), Ro()
-           })) : TU(-1))
-         }), ko), () => {
-           Do = !0, zU.abort()
-         }
-       }), [wU, yU.search, yU.pathname, BU]), (0, VU.useEffect)((() => {
-         const UU = "inGame" === zU && (0, aU.o)();
-         tU.disableFullscreen && (0, rU.f)() ? (0, rU.i)() : tU.disableFullscreen || !(0, rU.h)() || UU || (0, rU.t)({
-           automatic: !0
-         })
-       }), [zU, tU]), (0, VU.useEffect)((() => {
- ... (42 more removed lines; see GitHub link above)
+               }), NU && this.renderLabels(PU)]
+             })
+           }
+         }]) && xU(uU.prototype, FU), tU && xU(uU, tU), Object.defineProperty(uU, "prototype", {
+           writable: !1
+         }), pU
+       }(gU.Component);
+     CU(iU, "propTypes", {
+       min: pU.default.number,
+       max: pU.default.number,
+       step: pU.default.number,
+       value: pU.default.number,
+       orientation: pU.default.string,
+       tooltip: pU.default.bool,
+       reverse: pU.default.bool,
+       labels: pU.default.object,
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L710-L729` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L448-L449) · [Before (L710-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L710-L729)

```diff
-     var qU = yU(1449),
-       RU = yU(1860);
-     async function DU(UU, oU) {
-       try {
-         return await RU.b.getGame(UU, oU, !0)
-       } catch (yU) {
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
-       }
-     }
-     async function VU(UU) {
-       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var sU = iU;
+     uU.default = sU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L731-L817` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L451-L457) · [Before (L731-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L731-L817)

```diff
-   10705: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => CU,
-       f: () => wU
-     });
-     var qU = yU(183),
-       RU = yU(224),
-       DU = yU(1320),
-       VU = yU(1331),
-       kU = yU(1477),
-       MU = yU(2335),
-       ZU = yU(3667),
-       nU = yU(1860),
-       TU = yU(1687),
-       hU = yU(1377),
-       PU = yU(10710),
- ... (71 more removed lines; see GitHub link above)
+   6621: (UU, uU, FU) => {
+     var tU;
+     uU.e = void 0;
+     var aU = ((tU = FU(6627)) && tU.__esModule ? tU : {
+       default: tU
+     }).default;
+     uU.e = aU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L819-L849` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L459-L465) · [Before (L819-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L819-L849)

```diff
-   10748: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(1683),
-       RU = yU(1477),
-       DU = yU(734);
- 
-     function VU(UU) {
-       return UU = function(UU, oU) {
-         var yU;
-         const qU = new URLSearchParams(oU),
-           RU = qU.get("lobby"),
-           DU = qU.get("vm"),
-           VU = null !== (yU = RU) && void 0 !== yU ? yU : UU.lobbyName,
-           kU = null !== DU && void 0 !== DU ? DU : UU.directJoinVmUrl;
- ... (15 more removed lines; see GitHub link above)
+   6639: (UU, uU) => {
+     Object.defineProperty(uU, "__esModule", {
+       value: !0
+     }), uU.capitalize = function(UU) {
+       return UU.charAt(0).toUpperCase() + UU.substr(1)
+     }, uU.clamp = function(UU, uU, FU) {
+       return Math.min(Math.max(UU, uU), FU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L852-L876` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L468-L469) · [Before (L852-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L852-L876)

```diff
-   10742: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => RU,
-       f: () => VU
-     });
-     var qU = yU(213);
-     class RU {
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
-       mark(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(UU) || this.marks.set(UU, oU)
-       }
-       marked() {
-         return qU.L.flatMap((UU => {
- ... (9 more removed lines; see GitHub link above)
+   6590: (UU, uU, FU) => {
+     var tU = FU(6593);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L878-L899` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L471) · [Before (L878-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L878-L899)

```diff
-     function VU(UU) {
-       DU.mark(UU)
-     }
-   },
-   10718: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => mU,
-       g: () => pU,
-       i: () => PU,
-       l: () => hU
-     });
-     const qU = {
-       reason: "matchNotKept"
-     };
-     const RU = "replays/m/",
-       DU = "A-Za-z0-9_",
- ... (6 more removed lines; see GitHub link above)
+     function aU() {}
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L901-L925` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L473-L478) · [Before (L901-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L901-L925)

```diff
-     function hU() {
-       const UU = ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM);
-       return null === UU ? null : (ZU.currentUrl.removeSearchParam(ZU.MATCH_REPLAY_PARAM), function(UU) {
-         return "string" === typeof UU && VU.test(UU)
-       }(UU) ? UU : null)
-     }
- 
-     function PU() {
-       return ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM)
-     }
- 
-     function pU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PU();
-       if (null === oU) return UU;
-       const yU = new URL(UU, window.location.origin);
-       return yU.searchParams.set(ZU.MATCH_REPLAY_PARAM, oU), yU.pathname + yU.search + yU.hash
- ... (9 more removed lines; see GitHub link above)
+     function gU() {}
+     gU.resetWarningCache = aU, UU.exports = function() {
+       function UU(UU, uU, FU, aU, gU, pU) {
+         if (pU !== tU) {
+           var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw nU.name = "Invariant Violation", nU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1084-L1123` → after: `L482-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L482-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L482-L507) · [Before (L1084-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1084-L1123)

```diff
-     function RU(UU) {
-       qU = UU
-     }
- 
-     function DU() {
-       return qU
-     }
-   },
-   10766: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => ZU,
-       f: () => DU,
-       h: () => kU,
-       j: () => VU,
-       n: () => MU
-     });
- ... (24 more removed lines; see GitHub link above)
+       function uU() {
+         return UU
+       }
+       UU.isRequired = UU;
+       var FU = {
+         array: UU,
+         bigint: UU,
+         bool: UU,
+         func: UU,
+         number: UU,
+         object: UU,
+         string: UU,
+         symbol: UU,
+         any: UU,
+         arrayOf: uU,
+         element: UU,
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1125-L1127` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L509) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1125-L1127)

```diff
-       null !== oU && setTimeout(DU, 0), UU.then((UU => {
-         DU(), yU(UU)
-       }))
+       return FU.PropTypes = FU, FU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1130-L1181` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L512-L513) · [Before (L1130-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1130-L1181)

```diff
-   10733: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       importClientLoad: () => TU,
-       loadWasmPlay: () => pU,
-       loadWasmPlayAhead: () => mU,
-       loadWasmPreviews: () => CU
-     });
-     var qU = yU(5001),
-       RU = yU(3403),
-       DU = yU(2708),
-       VU = yU(6039),
-       kU = yU(5414),
-       MU = yU(6078),
-       ZU = yU(10742);
-     let nU = null;
- 
- ... (36 more removed lines; see GitHub link above)
+   6586: (UU, uU, FU) => {
+     UU.exports = FU(6590)()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1183-L1249` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L515-L516) · [Before (L1183-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1183-L1249)

```diff
-   10757: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => ZU,
-       h: () => nU
-     });
-     var qU = yU(183),
-       RU = yU(2150),
-       DU = yU(5093),
-       VU = yU(5590),
-       kU = yU(2098);
-     const MU = new WeakSet;
- 
-     function ZU(UU) {
-       return !0 !== UU.MD && !(0, kU.e)(UU.error)
-     }
- 
- ... (51 more removed lines; see GitHub link above)
+   6593: UU => {
+     UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1251-L1254` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L518-L520) · [Before (L1251-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1251-L1254)

```diff
-   10700: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => ZU,
-       h: () => MU
+   6631: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => PU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1256-L1279` → after: `L522-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L522-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L522-L583) · [Before (L1256-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1256-L1279)

```diff
-     var qU = yU(411);
- 
-     function RU(UU) {
-       if (!UU.startsWith("{")) return UU;
-       let oU;
-       try {
-         oU = JSON.parse(UU)
-       } catch {
-         return UU
-       }
-       return function(UU) {
-         if (null === (0, qU.Xe)(UU)) return !1;
-         const {
-           params: oU
-         } = UU;
-         return void 0 === oU || "object" === typeof oU && null !== oU && Object.values(oU).every((UU => "string" === typeof UU))
- ... (8 more removed lines; see GitHub link above)
+     var tU = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function UU(UU, uU) {
+           var FU = -1;
+           return UU.some((function(UU, tU) {
+             return UU[0] === uU && (FU = tU, !0)
+           })), FU
+         }
+         return function() {
+           function uU() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(uU.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (46 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1281-L1284` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L585-L587) · [Before (L1281-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1281-L1284)

```diff
-     function MU(UU) {
-       const oU = RU(UU);
-       return "string" === typeof oU ? oU : kU(oU)
-     }
+             function nU() {
+               pU(gU)
+             }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1286-L1291` → after: `L589-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L589-L598) · [Before (L1286-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1286-L1291)

```diff
-     function ZU(UU) {
-       const oU = RU(UU);
-       return "string" === typeof oU ? oU : kU({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: kU(oU)
+             function NU() {
+               var UU = Date.now();
+               if (FU) {
+                 if (UU - aU < 2) return;
+                 tU = !0
+               } else FU = !0, tU = !1, setTimeout(nU, uU);
+               aU = UU
+             }
+             return NU
+           }(this.refresh.bind(this), 20)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1293-L1307` → after: `L600-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L600-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L600-L649) · [Before (L1293-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1293-L1307)

```diff
-       })
-     }
-   },
-   10770: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => hU,
-       g: () => MU,
-       k: () => ZU,
-       n: () => TU,
-       r: () => PU
-     });
-     var qU = yU(183),
-       RU = yU(1502),
-       DU = yU(2204);
-     const VU = 5e3;
+         return UU.prototype.addObserver = function(UU) {
+           ~this.observers_.indexOf(UU) || this.observers_.push(UU), this.connected_ || this.connect_()
+         }, UU.prototype.removeObserver = function(UU) {
+           var uU = this.observers_,
+             FU = uU.indexOf(UU);
+           ~FU && uU.splice(FU, 1), !uU.length && this.connected_ && this.disconnect_()
+         }, UU.prototype.refresh = function() {
+           this.updateObservers_() && this.refresh()
+         }, UU.prototype.updateObservers_ = function() {
+           var UU = this.observers_.filter((function(UU) {
+             return UU.gatherActive(), UU.hasActive()
+           }));
+           return UU.forEach((function(UU) {
+             return UU.broadcastActive()
+           })), UU.length > 0
+         }, UU.prototype.connect_ = function() {
+ ... (34 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1310-L1319` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L652) · [Before (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1310-L1319)

```diff
-       return UU.code !== qU.h.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.MD ? null : void 0 !== UU.debugResult.error ? (0, DU.e)(UU.debugResult.error) ? "unreachable" : null : UU.message === qU.l ? "noServer" : null
-     }
- 
-     function MU(UU, oU) {
-       return RU.d.errorWithCode(UU, qU.h.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== oU && Number.isFinite(oU) ? {
-           retryAfterMs: oU
-         } : {}
-       })
+       return parseFloat(UU) || 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1323-L1326` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L656-L659) · [Before (L1323-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1323-L1326)

```diff
-       return RU.d.errorWithCode(String(UU), qU.h.REQUEST_TO_MATCHMAKING, {
-         error: UU,
-         severity: "medium"
-       })
+       for (var uU = [], FU = 1; FU < arguments.length; FU++) uU[FU - 1] = arguments[FU];
+       return uU.reduce((function(uU, FU) {
+         return uU + KU(UU["border-" + FU + "-width"])
+       }), 0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1331-L1390` → after: `L663-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L663-L671) · [Before (L1331-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1331-L1390)

```diff
-       nU.add(UU)
-     }
-     class hU {
-       constructor(UU, oU) {
-         this.joinSignal = UU, this.onWaiting = oU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, nU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const yU = function(UU, oU) {
-             let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const qU = Math.min(Math.max(UU * 2 ** oU, 2e3), 15e3);
-             return Math.round(qU * (.75 + .5 * yU()))
-           }(UU, null === oU ? this.restartWaits : this.transientWaits),
-           qU = performance.now();
-         let RU;
- ... (44 more removed lines; see GitHub link above)
+       var uU = UU.clientWidth,
+         FU = UU.clientHeight;
+       if (!uU && !FU) return WU;
+       var tU = oU(UU).getComputedStyle(UU),
+         aU = function(UU) {
+           for (var uU = {}, FU = 0, tU = ["top", "right", "bottom", "left"]; FU < tU.length; FU++) {
+             var aU = tU[FU],
+               gU = UU["padding-" + aU];
+             uU[aU] = KU(gU)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1392-L1393` → after: `L673-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L673-L684) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1392-L1393)

```diff
-         }
-         DU ||= null !== TU, qU = await oU("unreachable" === TU)
+           return uU
+         }(tU),
+         gU = aU.left + aU.right,
+         pU = aU.top + aU.bottom,
+         nU = KU(tU.width),
+         NU = KU(tU.height);
+       if ("border-box" === tU.boxSizing && (Math.round(nU + gU) !== uU && (nU -= xU(tU, "left", "right") + gU), Math.round(NU + pU) !== FU && (NU -= xU(tU, "top", "bottom") + pU)), ! function(UU) {
+           return UU === oU(UU).document.documentElement
+         }(UU)) {
+         var dU = Math.round(nU + gU) - uU,
+           AU = Math.round(NU + pU) - FU;
+         1 !== Math.abs(dU) && (nU -= dU), 1 !== Math.abs(AU) && (NU -= AU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1396-L1400` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L688-L692) · [Before (L1396-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1396-L1400)

```diff
-   },
-   6537: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       return VU(UU, oU)
-     }
+     var eU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
+       return UU instanceof oU(UU).SVGGraphicsElement
+     } : function(UU) {
+       return UU instanceof oU(UU).SVGElement && "function" === typeof UU.getBBox
+     };
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1402-L1403` → after: `L694-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L694-L698) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1402-L1403)

```diff
-     function RU(UU, oU) {
-       return VU(DU(UU), DU(oU))
+     function bU(UU) {
+       return aU ? eU(UU) ? function(UU) {
+         var uU = UU.getBBox();
+         return qU(0, 0, uU.width, uU.height)
+       }(UU) : LU(UU) : WU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1406-L1407` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L701) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1406-L1407)

```diff
-     function DU(UU) {
-       var oU, yU, qU, RU, DU;
+     function qU(UU, uU, FU, tU) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1409-L1416` → after: `L703-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L703-L706) · [Before (L1409-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1409-L1416)

```diff
-         textureOverrides: null !== (oU = UU.textureOverrides) && void 0 !== oU ? oU : {},
-         modelOverrides: null !== (yU = UU.modelOverrides) && void 0 !== yU ? yU : {},
-         skyBoxes: null !== (qU = UU.skyBoxes) && void 0 !== qU ? qU : {},
-         customCss: null !== (RU = UU.customCss) && void 0 !== RU ? RU : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (DU = UU.animations) && void 0 !== DU ? DU : {}
+         x: UU,
+         y: uU,
+         width: FU,
+         height: tU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1419-L1431` → after: `L709-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L709-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/131.js#L709-L799) · [Before (L1419-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/131.js#L1419-L1431)

```diff
- 
-     function VU(UU, oU) {
-       if (UU === oU) return !0;
-       if ("object" !== typeof UU || "object" !== typeof oU || null === UU || null === oU || Array.isArray(UU) !== Array.isArray(oU)) return !1;
-       const yU = UU,
-         qU = oU,
-         RU = Object.keys(yU);
-       return RU.length === Object.keys(qU).length && RU.every((UU => Object.prototype.hasOwnProperty.call(qU, UU) && VU(yU[UU], qU[UU])))
-     }
-     yU.d(oU, {
-       b: () => RU,
-       e: () => qU
-     })
+     var CU = function() {
+         function UU(UU) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = qU(0, 0, 0, 0), this.target = UU
+         }
+         return UU.prototype.isActive = function() {
+           var UU = bU(this.target);
+           return this.contentRect_ = UU, UU.width !== this.broadcastWidth || UU.height !== this.broadcastHeight
+         }, UU.prototype.broadcastRect = function() {
+           var UU = this.contentRect_;
+           return this.broadcastWidth = UU.width, this.broadcastHeight = UU.height, UU
+         }, UU
+       }(),
+       vU = function(UU, uU) {
+         var FU = function(UU) {
+           var uU = UU.x,
+             FU = UU.y,
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 133];
+ export const ids = [132, 137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L16` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L15) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L16)

```diff
-   6475: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU,
-       d: () => DU
-     });
-     var qU = yU(1449),
-       RU = yU(1860);
-     async function DU(UU, oU) {
-       try {
-         return await RU.b.getGame(UU, oU, !0)
-       } catch (yU) {
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
+   6590: (UU, uU, FU) => {
+     var tU = FU(6593);
+ 
+     function aU() {}
+ 
+     function gU() {}
+     gU.resetWarningCache = aU, UU.exports = function() {
+       function UU(UU, uU, FU, aU, gU, pU) {
+         if (pU !== tU) {
+           var nU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw nU.name = "Invariant Violation", nU
+         }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L18-L30` → after: `L17-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L17-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L17-L54) · [Before (L18-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L18-L30)

```diff
-     }
-     async function VU(UU) {
-       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === oU.status || 403 === oU.status) return null;
-       if (!oU.ok) throw new Error(`Failed to download the texture pack (${oU.status})`);
-       return await oU.json()
-     }
-   },
-   10770: (UU, oU, yU) => {
+ 
+       function uU() {
+         return UU
+       }
+       UU.isRequired = UU;
+       var FU = {
+         array: UU,
+         bigint: UU,
+         bool: UU,
+         func: UU,
+         number: UU,
+         object: UU,
+         string: UU,
+         symbol: UU,
+         any: UU,
+         arrayOf: uU,
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L33-L36` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L57) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L33-L36)

```diff
-       g: () => MU,
-       k: () => ZU,
-       n: () => TU,
-       r: () => PU
+       g: () => dU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L38-L57` → after: `L59-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L59-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L59-L226) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L38-L57)

```diff
-     var qU = yU(183),
-       RU = yU(1502),
-       DU = yU(2204);
-     const VU = 5e3;
- 
-     function kU(UU) {
-       return UU.code !== qU.h.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.MD ? null : void 0 !== UU.debugResult.error ? (0, DU.e)(UU.debugResult.error) ? "unreachable" : null : UU.message === qU.l ? "noServer" : null
-     }
- 
-     function MU(UU, oU) {
-       return RU.d.errorWithCode(UU, qU.h.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== oU && Number.isFinite(oU) ? {
-           retryAfterMs: oU
-         } : {}
-       })
- ... (4 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(5112),
+       NU = FU(1548);
+ 
+     function dU() {
+       return !(0, pU.isMobile)()
+     }
+ 
+     function AU(UU) {
+       let {
+         disabled: uU,
+         openFolderPicker: FU,
+         onFiles: pU
+ ... (152 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L59-L124` → after: `L228-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L228-L238) · [Before (L59-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L59-L124)

```diff
-         severity: "medium"
-       })
-     }
-     const nU = new WeakSet;
- 
-     function TU(UU) {
-       nU.add(UU)
-     }
-     class hU {
-       constructor(UU, oU) {
-         this.joinSignal = UU, this.onWaiting = oU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, nU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const yU = function(UU, oU) {
- ... (50 more removed lines; see GitHub link above)
+         setError: pU,
+         onFiles: async function(FU) {
+           if (!nU.current) {
+             nU.current = !0, aU(!0), pU(null);
+             try {
+               await UU(await (0, AU.e)(FU))
+             } catch (tU) {
+               tU instanceof oU.d ? pU((0, WU.j)(uU, tU.translationKey, tU.params)) : (console.error("Failed to load the shader pack", tU), pU(uU("shaderPack:unexpectedError")))
+             } finally {
+               nU.current = !1, aU(!1)
+             }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L131` → after: `L244-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L244-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L244-L300) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L131)

```diff
-   44258: (UU, oU, yU) => {
+   6653: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => nU,
+       h: () => pU,
+       j: () => gU
+     });
+     var tU = FU(4600);
+     const aU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];
+ 
+     function gU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const tU = {};
+       for (const aU in FU) tU[aU] = `\0${aU}\0`;
+       return UU(uU, tU).replace(/\0(\w+)\0/g, ((UU, uU) => FU[uU]))
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L133` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L302) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L133)

```diff
-       gamePackSource: () => RU
+       ShaderPackPublishForm: () => CU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L135-L144` → after: `L304-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L304-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L304-L523) · [Before (L135-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L135-L144)

```diff
-     var qU = yU(6475);
- 
-     function RU(UU) {
-       return {
-         packKey: async oU => (await (0, qU.d)(UU, oU)).customTexturePackKey,
-         fetchPack: qU.c
-       }
-     }
-   },
-   57019: (UU, oU, yU) => {
+     var tU = FU(55),
+       aU = FU(8242),
+       gU = FU(225),
+       pU = FU(4605),
+       nU = FU(1712),
+       NU = FU(1796),
+       dU = FU(2075),
+       AU = FU(1342),
+       oU = FU(8276),
+       WU = FU(8278),
+       KU = FU(1849),
+       xU = FU(1424),
+       LU = FU(8287),
+       eU = FU(8314),
+       bU = FU(8237),
+       qU = FU(1548);
+ ... (204 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L146-L150` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L525) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L146-L150)

```diff
-       fetchGuestContext: () => pU,
-       guestJoinTarget: () => lU,
-       guestJoinWithPack: () => CU,
-       guestPackForGame: () => mU,
-       invalidateGuestTrafficCode: () => eU
+       default: () => AU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L152-L161` → after: `L527-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L527-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L527-L533) · [Before (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L152-L161)

```diff
-     var qU = yU(1502),
-       RU = yU(1449),
-       DU = yU(1860),
-       VU = yU(99),
-       kU = yU(39385),
-       MU = yU(10770),
-       ZU = yU(1377),
-       nU = yU(38884),
-       TU = yU(44258),
-       hU = yU(44073);
+     var tU = FU(1862),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(8270),
+       nU = FU(8253),
+       NU = FU(8237),
+       dU = FU(1548);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L164-L211` → after: `L536-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L536-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L536-L557) · [Before (L164-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L164-L211)

```diff
-       if (VU.featureFlags.useTurnstile) throw new nU.TurnstilePageError
-     }
- 
-     function pU() {
-       return (0, ZU.fetchAnonymousUserContext)(!0).catch((UU => (console.warn("the guest context didn't load", UU), null)))
-     }
-     async function mU(UU, oU, yU, qU) {
-       try {
-         const RU = await yU;
-         if (null === RU) return void console.warn(`the texture pack step for ${UU} has no guest context: the pack in play stays`);
-         await oU.packForGame(UU, (0, TU.gamePackSource)(RU), qU)
-       } catch (RU) {
-         console.warn(`the texture pack step for ${UU} failed: the pack in play stays`, RU)
-       }
-     }
-     async function CU(UU, oU, yU, qU) {
- ... (32 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, gU.C)(), uU = (0, tU.useNavigatePreserveSearch)();
+       return (0, nU.d)(), (0, dU.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, dU.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, dU.jsx)(aU.c, {
+             onClick: () => {
+               uU(NU.eb)
+             },
+             children: UU("shaderPackListing:backToPacks")
+           })
+         }), (0, dU.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: UU("shaderPackListing:publishTitle")
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L213-L241` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/132.js#L559-L560) · [Before (L213-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/132.js#L213-L241)

```diff
-           return {
-             result: ZU,
-             at: performance.now(),
-             askedAt: VU
-           }
-         }, VU = new MU.e((new AbortController).signal, (() => {})), ZU = await (0, MU.r)(await RU(!1), RU, VU);
-         if (!ZU.result.isError()) return ZU.result.getValue();
-         const nU = ZU.result.asError(),
-           {
-             error: TU
-           } = nU.debugResult;
-         if (TU instanceof Error) throw TU;
-         if (void 0 !== TU) throw new Error(nU.message);
-         throw new Error(`matchmaking refused: ${nU.message}`)
-       }(nU, oU, UU), pU = performance.now(), mU = RU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(TU.gameServerHost);
-       if (mU.isError()) throw new Error(`no socket URL for ${TU.gameServerHost}: ${mU.asError().message}`);
- ... (13 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [133];
+ export const ids = [133, 192];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L705) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L4)

```diff
-   6475: (UU, oU, yU) => {
+   10934: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => Ru
+     });
+     var tU = FU(1872),
+       aU = FU(22),
+       gU = FU(6197),
+       pU = FU(55),
+       nU = FU(1789);
+     var NU = FU(2400),
+       dU = FU(1862),
+       AU = FU(1667),
+       oU = FU(1424),
+       WU = FU(10942),
+       KU = FU(10947),
+       xU = FU(6102),
+ ... (686 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L7` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L708) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L7)

```diff
-       d: () => DU
+       f: () => gU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L10` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L710-L711) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L10)

```diff
-     var qU = yU(1449),
-       RU = yU(1860);
+     var tU = FU(1437),
+       aU = FU(1849);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L13` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L714) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L13)

```diff
-         return await RU.b.getGame(UU, oU, !0)
+         return await aU.e.getGame(UU, uU, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L16` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L716-L717) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L15-L16)

```diff
-         if ((0, RU.d)(yU)) throw yU;
-         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
+         if ((0, aU.g)(FU)) throw FU;
+         return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L20` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L721) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L20)

```diff
-       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
+       const uU = await fetch(`${tU.clientSideServerUrls.s3Url}/${UU}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L26` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L727) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L26)

```diff
-       if (!oU.ok) throw new Error(`Failed to download the texture pack (${oU.status})`);
+       if (!uU.ok) throw new Error(`Failed to download the texture pack (${uU.status})`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L30` → after: `L731-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L731-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L731-L1130) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L30)

```diff
-   44258: (UU, oU, yU) => {
+   10947: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => eU,
+       g: () => bU
+     });
+     var tU = FU(177),
+       aU = FU(221),
+       gU = FU(1299),
+       pU = FU(1314),
+       nU = FU(1471),
+       NU = FU(2400),
+       dU = FU(3755),
+       AU = FU(1849),
+       oU = FU(1667),
+       WU = FU(1345),
+       KU = FU(10951),
+ ... (384 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L32` → after: `L1132-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1132-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L1132-L1223) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L32)

```diff
-       gamePackSource: () => RU
+       importClientLoad: () => oU,
+       loadWasmPlay: () => xU,
+       loadWasmPlayAhead: () => LU,
+       loadWasmPreviews: () => eU
+     });
+     var tU = FU(5144),
+       aU = FU(3472),
+       gU = FU(2756),
+       pU = FU(6175),
+       nU = FU(5548),
+       NU = FU(6205),
+       dU = FU(10974);
+     let AU = null;
+ 
+     function oU() {
+       return Promise.all([FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(271), FU.e(78)]).then((() => FU(44477)))
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L34` → after: `L1225-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1225-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L1225-L1226) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L34)

```diff
-     var qU = yU(6475);
+     var tU = FU(221),
+       aU = FU(6136);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L38-L39` → after: `L1409-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1409-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/133.js#L1409-L1416) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/133.js#L38-L39)

```diff
-         packKey: async oU => (await (0, qU.d)(UU, oU)).customTexturePackKey,
-         fetchPack: qU.c
+         textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
+         modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
+         skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
+         customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (gU = UU.animations) && void 0 !== gU ? gU : {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134];
+ export const ids = [134, 135];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   6486: (UU, oU, yU) => {
+   6609: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L8-L41` → after: `L35-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L35-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/134.js#L35-L243) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/134.js#L8-L41)

```diff
-       g: () => mU,
-       k: () => FU
-     });
-     var qU = yU(68),
-       RU = yU(6488),
-       DU = yU(5675),
-       VU = yU(1695),
-       kU = yU(4802),
-       MU = yU(1350),
-       ZU = yU.n(MU),
-       nU = yU(1687),
-       TU = yU(2105),
-       hU = yU(6512),
-       PU = yU(1548);
- 
-     function pU(UU) {
- ... (18 more removed lines; see GitHub link above)
+       h: () => oU,
+       j: () => KU
+     });
+     var tU = FU(177),
+       aU = FU(1492),
+       gU = FU(2201);
+     const pU = 5e3;
+ 
+     function nU(UU) {
+       return UU.code !== tU.i.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.oU ? null : void 0 !== UU.debugResult.error ? (0, gU.b)(UU.debugResult.error) ? "unreachable" : null : UU.message === tU.j ? "noServer" : null
+     }
+ 
+     function NU(UU, uU) {
+       return aU.e.errorWithCode(UU, tU.i.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== uU && Number.isFinite(uU) ? {
+ ... (193 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L43-L1139` → after: `L245-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L245-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/134.js#L245-L248) · [Before (L43-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/134.js#L43-L1139)

```diff
-         children: [(0, PU.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, PU.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, PU.jsx)(DU.c, {
-               className: "SettingsCheckbox",
-               checked: qU,
-               disabled: MU,
-               onChange: () => {}
-             })
-           }), (0, PU.jsxs)("div", {
-             className: "CheckboxText",
-             children: [oU, RU && (0, PU.jsx)("span", {
-               onClick: UU => UU.stopPropagation(),
-               children: (0, PU.jsx)(VU.e, {
-                 className: "SettingsTextInputCircleInfo",
- ... (1081 more removed lines; see GitHub link above)
+         matchedAt: xU,
+         freshMs: WU.b
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/135.js#L4)

```diff
-   6527: (UU, oU, yU) => {
+   6609: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/135.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/135.js#L7)

```diff
-       e: () => ZU
+       f: () => gU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/135.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/135.js#L9-L17)

```diff
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
-       kU = yU(4972),
-       MU = yU(1548);
- 
-     function ZU() {
-       return !(0, VU.isMobile)()
+     var tU = FU(1437),
+       aU = FU(1849);
+     async function gU(UU, uU) {
+       try {
+         return await aU.e.getGame(UU, uU, !0)
+       } catch (FU) {
+         if ((0, aU.g)(FU)) throw FU;
+         return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L21-L96` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/135.js#L37-L39) · [Before (L21-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/135.js#L21-L96)

```diff
-       let {
-         disabled: oU,
-         openFolderPicker: yU,
-         onFiles: VU
-       } = UU;
-       const {
-         t: nU
-       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
-       return (0, MU.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, MU.jsx)("input", {
-           ref: TU,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (60 more removed lines; see GitHub link above)
+       return {
+         packKey: async uU => (await (0, tU.f)(UU, uU)).customTexturePackKey,
+         fetchPack: tU.c
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L5-L18349` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L21) · [Before (L5-L18349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L5-L18349)

```diff
-   7663: function(UU, oU, yU) {
-     var qU;
-     ! function() {
-       var RU, DU = 1e9,
-         VU = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         kU = !0,
-         MU = "[DecimalError] ",
-         ZU = MU + "Invalid argument: ",
-         nU = MU + "Exponent out of range: ",
-         TU = Math.floor,
- ... (18329 more removed lines; see GitHub link above)
+   6617: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => xU,
+       d: () => vU,
+       g: () => LU,
+       k: () => CU
+     });
+     var tU = FU(55),
+       aU = FU(6621),
+       gU = FU(5834),
+       pU = FU(1679),
+       nU = FU(4961),
+       NU = FU(1331),
+       dU = FU.n(NU),
+       AU = FU(1667),
+       oU = FU(2155),
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18352-L18398` → after: `L24-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L24-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L24-L66) · [Before (L18352-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18352-L18398)

```diff
-       var oU = MV(UU, 2),
-         yU = oU[0],
-         qU = oU[1],
-         RU = yU,
-         DU = qU;
-       return yU > qU && (RU = qU, DU = yU), [RU, DU]
-     }
- 
-     function hV(UU, oU, yU) {
-       if (UU.lte(0)) return new(dD())(0);
-       var qU = VV.getDigitCount(UU.toNumber()),
-         RU = new(dD())(10).pow(qU),
-         DU = UU.div(RU),
-         VU = 1 !== qU ? .05 : .1,
-         kU = new(dD())(Math.ceil(DU.div(VU).toNumber())).add(yU).mul(VU).mul(RU);
-       return oU ? kU : new(dD())(Math.ceil(kU))
- ... (31 more removed lines; see GitHub link above)
+       let {
+         label: uU,
+         onClick: FU,
+         checked: tU,
+         circleInfoText: aU,
+         className: nU,
+         disabled: NU,
+         note: AU
+       } = UU;
+       return (0, KU.jsxs)("div", {
+         "aria-disabled": NU || void 0,
+         "data-pad-focusable": !0,
+         className: dU()("SettingBox CheckboxContainer", {
+           [nU]: nU,
+           SettingBoxDisabled: NU
+         }),
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18467-L18471` → after: `L71-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L71-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L71-L138) · [Before (L18467-L18471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18467-L18471)

```diff
-       return lV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, lV(UU)
+       let {
+         name: uU,
+         onChange: FU,
+         min: aU,
+         max: gU,
+         step: nU,
+         initValue: NU,
+         circleInfoText: AU,
+         format: oU,
+         className: WU,
+         padStep: xU,
+         disabled: LU = !1,
+         selectableMax: eU,
+         cappedNote: bU,
+         note: CU,
+         onChangeComplete: vU,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18475-L18505` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L143-L144) · [Before (L18475-L18505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18475-L18505)

```diff
-       return function(UU) {
-         if (Array.isArray(UU)) return rV(UU)
-       }(UU) || function(UU) {
-         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
-       }(UU) || function(UU, oU) {
-         if (!UU) return;
-         if ("string" === typeof UU) return rV(UU, oU);
-         var yU = Object.prototype.toString.call(UU).slice(8, -1);
-         "Object" === yU && UU.constructor && (yU = UU.constructor.name);
-         if ("Map" === yU || "Set" === yU) return Array.from(UU);
-         if ("Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU)) return rV(UU, oU)
-       }(UU) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       var uU;
+       return (null !== (uU = String(UU).split(".")[1]) && void 0 !== uU ? uU : "").length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18509-L18533` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L148) · [Before (L18509-L18533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18509-L18533)

```diff
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? aV(Object(yU), !0).forEach((function(oU) {
-           JV(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : aV(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
-       }
-       return UU
-     }
- 
-     function JV(UU, oU, yU) {
-       return (oU = function(UU) {
-         var oU = function(UU, oU) {
-           if ("object" != lV(UU) || !UU) return UU;
-           var yU = UU[Symbol.toPrimitive];
- ... (9 more removed lines; see GitHub link above)
+       let {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18535-L18927` → after: `L150-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L150-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L150-L181) · [Before (L18535-L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18535-L18927)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : UU[oU] = yU, UU
-     }
- 
-     function GV(UU, oU, yU) {
-       return JD()(UU) || JD()(oU) ? yU : (0, KV.v)(oU) ? bD()(UU, oU, yU) : YD()(oU) ? oU(UU) : yU
-     }
- 
-     function YV(UU, oU, yU, qU) {
-       var RU = ND()(UU, (function(UU) {
-         return GV(UU, oU)
-       }));
-       if ("number" === yU) {
-         var DU = RU.filter((function(UU) {
- ... (377 more removed lines; see GitHub link above)
+         min: FU,
+         max: gU,
+         step: pU,
+         onChange: nU,
+         orientation: NU,
+         reverse: dU,
+         setIsChanging: AU,
+         tooltip: oU,
+         labels: xU,
+         handleLabel: LU,
+         format: qU,
+         onChangeStart: CU,
+         onChangeComplete: vU,
+         padStep: iU,
+         disabled: sU = !1
+       } = UU;
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18929-L18937` → after: `L183-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L183-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L183-L225) · [Before (L18929-L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18929-L18937)

```diff
-         none: mD,
-         silhouette: function(UU, oU) {
-           if ((yU = UU.length) > 0) {
-             for (var yU, qU = 0, RU = UU[oU[0]], DU = RU.length; qU < DU; ++qU) {
-               for (var VU = 0, kU = 0; VU < yU; ++VU) kU += UU[VU][qU][1] || 0;
-               RU[qU][1] += RU[qU][0] = -kU / 2
-             }
-             mD(UU, oU)
-           }
+         yU = (0, tU.useRef)(vU);
+       yU.current = vU, (0, tU.useEffect)((() => {
+         const UU = GU.current;
+         if (!UU) return;
+         const uU = UU => {
+           var uU;
+           eU.has(UU.key) && (null === (uU = yU.current) || void 0 === uU || uU.call(yU))
+         };
+         return UU.addEventListener("keyup", uU), () => {
+           UU.removeEventListener("keyup", uU)
+         }
+       }), []);
+       const cU = (0, tU.useRef)(null),
+         zU = (0, tU.useRef)((() => {}));
+       zU.current = () => {
+         null === AU || void 0 === AU || AU(!1), null === vU || void 0 === vU || vU()
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18939-L18952` → after: `L227-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L227-L230) · [Before (L18939-L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18939-L18952)

```diff
-         wiggle: function(UU, oU) {
-           if ((RU = UU.length) > 0 && (qU = (yU = UU[oU[0]]).length) > 0) {
-             for (var yU, qU, RU, DU = 0, VU = 1; VU < qU; ++VU) {
-               for (var kU = 0, MU = 0, ZU = 0; kU < RU; ++kU) {
-                 for (var nU = UU[oU[kU]], TU = nU[VU][1] || 0, hU = (TU - (nU[VU - 1][1] || 0)) / 2, PU = 0; PU < kU; ++PU) {
-                   var pU = UU[oU[PU]];
-                   hU += (pU[VU][1] || 0) - (pU[VU - 1][1] || 0)
-                 }
-                 MU += TU, ZU += hU * TU
-               }
-               yU[VU - 1][1] += yU[VU - 1][0] = DU, MU && (DU -= ZU / MU)
-             }
-             yU[VU - 1][1] += yU[VU - 1][0] = DU, mD(UU, oU)
-           }
+         setFraction: UU => {
+           if (sU) return;
+           const tU = EU(FU + (dU ? 1 - UU : UU) * (gU - FU));
+           tU !== uU && (JU.current || (JU.current = !0, null === CU || void 0 === CU || CU()), nU(tU))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18954-L19147` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L232-L233) · [Before (L18954-L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L18954-L19147)

```diff
-         positive: function(UU) {
-           var oU = UU.length;
-           if (!(oU <= 0))
-             for (var yU = 0, qU = UU[0].length; yU < qU; ++yU)
-               for (var RU = 0, DU = 0; DU < oU; ++DU) {
-                 var VU = vD()(UU[DU][yU][1]) ? UU[DU][yU][0] : UU[DU][yU][1];
-                 VU >= 0 ? (UU[DU][yU][0] = RU, UU[DU][yU][1] = RU + VU, RU = UU[DU][yU][1]) : (UU[DU][yU][0] = 0, UU[DU][yU][1] = 0)
-               }
-         }
-       },
-       WV = function(UU, oU, yU) {
-         var qU = oU.map((function(UU) {
-             return UU.props.dataKey
-           })),
-           RU = EV[yU],
-           DU = function() {
- ... (178 more removed lines; see GitHub link above)
+         endDrag: () => {
+           JU.current && (JU.current = !1, null === vU || void 0 === vU || vU())
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19149-L19155` → after: `L235-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L235-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L235-L263) · [Before (L19149-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19149-L19155)

```diff
-         if (UU && oU && oU.length >= 2) {
-           for (var RU = jD()(oU, (function(UU) {
-               return UU.coordinate
-             })), DU = 1 / 0, VU = 1, kU = RU.length; VU < kU; VU++) {
-             var MU = RU[VU],
-               ZU = RU[VU - 1];
-             DU = Math.min((MU.coordinate || 0) - (ZU.coordinate || 0), DU)
+       }), (0, KU.jsx)("div", {
+         ref: GU,
+         style: {
+           display: "contents"
+         },
+         children: (0, KU.jsx)(aU.e, {
+           ref: cU,
+           value: uU,
+           min: FU,
+           max: gU,
+           step: pU,
+           onChange: (UU, uU) => {
+             if ("keydown" !== uU.type) {
+               if ("mousemove" === uU.type && 0 === uU.buttons) return void cU.current.handleEnd();
+               if (cU.current.state.limit <= 0) return
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19185-L19629` → after: `L266-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L266-L277) · [Before (L19185-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19185-L19629)

```diff
-       }
-   },
-   7604: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU,
-       h: () => TU
-     });
-     var qU = yU(7456);
- 
-     function RU(UU) {
-       return RU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, RU(UU)
-     }
- ... (429 more removed lines; see GitHub link above)
+       })
+     }
+     async function CU() {
+       const UU = AU.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await UU.getResult() && (0, oU.reloadBloxd)()
```
