# Changed — Bundle Modifications Report (Part 019 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `19 / 73` (**336** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 57. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L336-L337` → after: `L1493-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1493-L1499) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L336-L337)

```diff
-       _applyUserInteraction() {
-         this.isUserIsMoving && (this._lastInteractionTime = ox.e.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+       open(ee, Me, Pe) {
+         const {
+           url: fe,
+           headers: Ee
+         } = Be._CollectCustomizations(Me, Pe);
+         this._requestURL = Be._CleanUrl(fe), this._xhr.open(ee, this._requestURL, !0);
+         for (const Be in Ee) this._xhr.setRequestHeader(Be, Ee[Be])
```

#### 58. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L339-L340` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1501-L1502) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L339-L340)

```diff
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
+       setRequestHeader(ee, Me) {
+         this._xhr.setRequestHeader(ee, Me)
```

#### 59. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L342-L343` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1504-L1505) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L342-L343)

```diff
-       get isUserIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+       getResponseHeader(ee) {
+         return this._xhr.getResponseHeader(ee)
```

#### 60. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L346-L2236` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/302.js#L1508) · [Before (L346-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/302.js#L346-L2236)

```diff
-     Ax.EasingFunction = new class extends Ix {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = xx
-       }
-       easeInCore(xx) {
-         return this.exponent <= 0 ? xx : (Math.exp(this.exponent * xx) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, Ax.EasingMode = Ix.EASINGMODE_EASEINOUT, Ax.IgnoreBoundsSizeMode = 0, Ax.FitFrustumSidesMode = 1;
-     var fx = Ox(42986),
-       Tx = Ox(42981),
-       ax = Ox(43003),
-       Px = Ox(42853);
-     let zx = (() => {
-         var xx;
-         let Hx, Ox = [],
- ... (1875 more removed lines; see GitHub link above)
+     Be.CustomRequestHeaders = {}, Be.CustomRequestModifiers = new Array, Be.SkipRequestModificationForBabylonCDN = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   43144: (xx, Hx, Ox) => {
+   43107: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L6)

```diff
-       b: () => Kx
+       c: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L77` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L8-L19) · [Before (L8-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L8-L77)

```diff
-     var rx = Ox(42742);
- 
-     function Kx(xx) {
-       return class extends xx {
-         constructor() {
-           super(...arguments);
-           const xx = new.target;
-           if (!xx[Symbol.metadata]) {
-             const Hx = Object.getPrototypeOf(xx)?.[Symbol.metadata];
-             xx[Symbol.metadata] = Hx ? Object.create(Hx) : {}
-           }
-           const Hx = (0, rx.c)(xx[Symbol.metadata]);
-           Hx._imageProcessingConfiguration || (Hx._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
- ... (54 more removed lines; see GitHub link above)
+     var Be = Pe(41287),
+       fe = Pe(39593);
+     class Ee {
+       static Instantiate(ee) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ee]) return this.RegisteredExternalClasses[ee];
+         const Me = (0, fe.e)(ee);
+         if (Me) return Me;
+         Be.d.Warn(ee + " not found, you may have missed an import.");
+         const Pe = ee.split(".");
+         let Ee = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let Be = 0, fe = Pe.length; Be < fe; Be++) Ee = Ee[Pe[Be]];
+         return "function" !== typeof Ee ? null : Ee
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L81` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L24) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L81)

```diff
-   43032: (xx, Hx, Ox) => {
+   42920: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L86` → after: `L28-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L28-L46) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L86)

```diff
-     var rx = Ox(43036);
+     var Be = Pe(42879);
+     class fe {
+       static get Now() {
+         return (0, Be.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       }
+     }
+   },
+   42944: (ee, Me, Pe) => {
+     function Be(ee) {
+       let Me = 1;
+       do {
+         Me *= 2
+       } while (Me < ee);
+       return Me === ee
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L89-L93` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L49-L51) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L89-L93)

```diff
-       return class extends xx {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
-         }
-       }
+       const Me = Ne(ee),
+         Pe = Qe(ee);
+       return Me - ee > ee - Pe ? Pe : Me
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L95-L98` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L53-L55) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L95-L98)

```diff
-     class hx extends rx.b {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
+ 
+     function Ne(ee) {
+       return ee--, ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, ee |= ee >> 16, ++ee
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L100-L115` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L57-L59) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L100-L115)

```diff
-   },
-   43101: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => ox
-     });
-     var rx = Ox(42735),
-       Kx = Ox(43039),
-       hx = Ox(42738),
-       cx = Ox(43087),
-       Jx = Ox(43036),
-       tx = Ox(43108),
-       Sx = Ox(43083);
-     class Dx extends Jx.b {
-       constructor() {
-         super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
-       }
+ 
+     function Qe(ee) {
+       return ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, (ee |= ee >> 16) - (ee >> 1)
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L117-L294` → after: `L61-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L61-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L61-L82) · [Before (L117-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L117-L294)

```diff
-     let ox = (() => {
-       var xx, Hx, Ox, Jx;
-       let ox, ix, Xx, Ix, jx, Nx, Ax = tx.c,
-         fx = [],
-         Tx = [],
-         ax = [],
-         Px = [],
-         zx = [],
-         Wx = [],
-         Yx = [],
-         Fx = [],
-         ux = [],
-         dx = [],
-         Gx = [],
-         bx = [];
-       return xx = class extends Ax {
- ... (162 more removed lines; see GitHub link above)
+ 
+     function Fe(ee, Me) {
+       let Pe;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           Pe = Qe(ee);
+           break;
+         case 2:
+           Pe = Ee(ee);
+           break;
+         default:
+           Pe = Ne(ee)
+       }
+       return Math.min(Pe, Me)
+     }
+     Pe.d(Me, {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L296` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L84) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L296)

```diff
-   43036: (xx, Hx, Ox) => {
+   43104: (ee, Me, Pe) => {
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L298` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L86-L89) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L298)

```diff
-       b: () => rx
+       b: () => Ze,
+       c: () => re,
+       f: () => Re,
+       g: () => ue
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L301-L303` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L105-L106) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L301-L303)

```diff
-       constructor(xx) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const Hx in xx) Object.prototype.hasOwnProperty.call(xx, Hx) && this._setDefaultValue(Hx)
+       static get BaseUrl() {
+         return ke.g.BaseUrl
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L305-L306` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L108-L109) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L305-L306)

```diff
-       get isDirty() {
-         return this._isDirty
+       static set BaseUrl(ee) {
+         ke.g.BaseUrl = ee
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L308-L309` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L111-L112) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L308-L309)

```diff
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       static get CleanUrl() {
+         return ke.g.CleanUrl
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L311-L312` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L114-L115) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L311-L312)

```diff
-       markAsUnprocessed() {
-         this._isDirty = !0
+       static set CleanUrl(ee) {
+         ke.g.CleanUrl = ee
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L314-L315` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L117-L118) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L314-L315)

```diff
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+       static IsAbsoluteUrl(ee) {
+         return 0 === ee.indexOf("//") || -1 !== ee.indexOf("://") && (-1 !== ee.indexOf(".") && (-1 !== ee.indexOf("/") && (!(ee.indexOf(":") > ee.indexOf("/")) && (ee.indexOf("://") < ee.indexOf(".") || (0 === ee.indexOf("data:") || 0 === ee.indexOf("blob:"))))))
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L317-L318` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L120-L121) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L317-L318)

```diff
-       markAsImageProcessingDirty() {
-         this._areImageProcessingDirty = !0, this._isDirty = !0
+       static set ScriptBaseUrl(ee) {
+         ke.g.ScriptBaseUrl = ee
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L320-L322` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L123-L124) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L320-L322)

```diff
-       markAsLightDirty() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || xx, this._isDirty = !0
+       static get ScriptBaseUrl() {
+         return ke.g.ScriptBaseUrl
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L324-L325` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L126-L127) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L324-L325)

```diff
-       markAsAttributesDirty() {
-         this._areAttributesDirty = !0, this._isDirty = !0
+       static set CDNBaseUrl(ee) {
+         Be.ScriptBaseUrl = ee, Be.AssetBaseUrl = ee
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L327-L328` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L129-L130) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L327-L328)

```diff
-       markAsTexturesDirty() {
-         this._areTexturesDirty = !0, this._isDirty = !0
+       static set ScriptPreprocessUrl(ee) {
+         ke.g.ScriptPreprocessUrl = ee
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L330-L331` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L132-L133) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L330-L331)

```diff
-       markAsFresnelDirty() {
-         this._areFresnelDirty = !0, this._isDirty = !0
+       static get ScriptPreprocessUrl() {
+         return ke.g.ScriptPreprocessUrl
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L333-L334` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L135-L136) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L333-L334)

```diff
-       markAsMiscDirty() {
-         this._areMiscDirty = !0, this._isDirty = !0
+       static get DefaultRetryStrategy() {
+         return ke.g.DefaultRetryStrategy
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L336-L337` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L138-L139) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L336-L337)

```diff
-       markAsPrePassDirty() {
-         this._arePrePassDirty = !0, this._isDirty = !0
+       static set DefaultRetryStrategy(ee) {
+         ke.g.DefaultRetryStrategy = ee
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L339-L343` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L141-L142) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const xx of Object.keys(this)) "_" !== xx[0] && this._keys.push(xx);
-         if (this._externalProperties)
-           for (const xx in this._externalProperties) - 1 === this._keys.indexOf(xx) && this._keys.push(xx)
+       static get CorsBehavior() {
+         return ke.g.CorsBehavior
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L345-L351` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L144-L145) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L345-L351)

```diff
-       isEqual(xx) {
-         if (this._keys.length !== xx._keys.length) return !1;
-         for (let Hx = 0; Hx < this._keys.length; Hx++) {
-           const Ox = this._keys[Hx];
-           if (this[Ox] !== xx[Ox]) return !1
-         }
-         return !0
+       static set CorsBehavior(ee) {
+         ke.g.CorsBehavior = ee
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L353-L358` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L147-L148) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L353-L358)

```diff
-       cloneTo(xx) {
-         this._keys.length !== xx._keys.length && (xx._keys = this._keys.slice(0));
-         for (let Hx = 0; Hx < this._keys.length; Hx++) {
-           const Ox = this._keys[Hx];
-           xx[Ox] = this[Ox]
-         }
+       static get UseFallbackTexture() {
+         return Ke.c.UseFallbackTexture
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L360-L375` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L150-L151) · [Before (L360-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L360-L375)

```diff
-       reset() {
-         for (const xx of this._keys) this._setDefaultValue(xx)
-       }
-       _setDefaultValue(xx) {
-         const Hx = this._externalProperties?.[xx]?.type ?? typeof this[xx],
-           Ox = this._externalProperties?.[xx]?.default;
-         switch (Hx) {
-           case "number":
-             this[xx] = Ox ?? 0;
-             break;
-           case "string":
-             this[xx] = Ox ?? "";
-             break;
-           default:
-             this[xx] = Ox ?? !1
-         }
+       static set UseFallbackTexture(ee) {
+         Ke.c.UseFallbackTexture = ee
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L377-L391` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L153-L154) · [Before (L377-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L377-L391)

```diff
-       toString() {
-         let xx = "";
-         for (let Hx = 0; Hx < this._keys.length; Hx++) {
-           const Ox = this._keys[Hx],
-             rx = this[Ox];
-           switch (typeof rx) {
-             case "number":
-             case "string":
-               xx += "#define " + Ox + " " + rx + "\n";
-               break;
-             default:
-               rx && (xx += "#define " + Ox + "\n")
-           }
-         }
-         return xx
+       static get RegisteredExternalClasses() {
+         return de.c.RegisteredExternalClasses
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L393-L445` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L156-L157) · [Before (L393-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L393-L445)

```diff
-     }
-   },
-   43124: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Jx,
-       e: () => cx,
-       h: () => hx
-     });
-     var rx, Kx = Ox(39428);
- 
-     function hx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const rx = Hx(xx);
-       if (!Number.isInteger(rx) || rx < 0 || rx > Ox) throw new Error(`Invalid geometry object ID ${rx} for mesh "${xx.name}". Object IDs must be integers between 0 and 0x${Ox.toString(16).toUpperCase()}.`);
-       return rx
-     }
- ... (37 more removed lines; see GitHub link above)
+       static set RegisteredExternalClasses(ee) {
+         de.c.RegisteredExternalClasses = ee
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L447-L449` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L159-L160) · [Before (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L447-L449)

```diff
-       static _PrepareStringDefines(xx, Hx) {
-         const Ox = Jx._Configurations[xx];
-         return !!Ox?._defines && (Hx.push(Ox._defines), !0)
+       static get fallbackTexture() {
+         return Ke.c.FallbackTexture
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L451-L453` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L162-L163) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L451-L453)

```diff
-       static _BindAttachmentsForEffect(xx, Hx) {
-         const Ox = Jx._Configurations[xx.currentRenderPassId];
-         return !Ox?._attachments || (xx.bindAttachments(Hx._multiTarget ? Ox._attachments : Ox._colorAttachments), Hx._multiTarget || void 0 !== Ox.defines.PREPASS_COLOR_INDEX)
+       static set fallbackTexture(ee) {
+         Ke.c.FallbackTexture = ee
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L455-L457` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L165-L167) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L455-L457)

```diff
-       static _RestoreAttachments(xx) {
-         const Hx = Jx._Configurations[xx.currentRenderPassId];
-         Hx?._colorAttachments && xx.bindAttachments(Hx._colorAttachments)
+       static FetchToRef(ee, Me, Pe, Be, fe, Ee) {
+         const Ne = 4 * ((Math.abs(ee) * Pe % Pe | 0) + (Math.abs(Me) * Be % Be | 0) * Pe);
+         Ee.r = fe[Ne] / 255, Ee.g = fe[Ne + 1] / 255, Ee.b = fe[Ne + 2] / 255, Ee.a = fe[Ne + 3] / 255
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L459-L461` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L169-L170) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L459-L461)

```diff
-       static _BindColorAttachments(xx) {
-         const Hx = Jx._Configurations[xx.currentRenderPassId];
-         return !Hx?._colorAttachments || (xx.bindAttachments(Hx._colorAttachments), void 0 !== Hx.defines.PREPASS_COLOR_INDEX)
+       static Mix(ee, Me, Pe) {
+         return 0
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L463-L465` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L172-L173) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L463-L465)

```diff
-       static _IsColorAttachmentEnabled(xx) {
-         const Hx = Jx._Configurations[xx.currentRenderPassId];
-         return !Hx?._colorAttachments || void 0 !== Hx.defines.PREPASS_COLOR_INDEX
+       static Instantiate(ee) {
+         return de.c.Instantiate(ee)
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L467-L472` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L175-L176) · [Before (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L467-L472)

```diff
-       static _BindZeroAlphaDiscard(xx, Hx) {
-         const Ox = Jx._Configurations[xx.currentRenderPassId];
-         if (!Ox) return;
-         const rx = xx.getAlphaMode(),
-           Kx = void 0 === Ox.defines.PREPASS_COLOR_INDEX || 2 === rx || 1 === rx || 17 === rx;
-         Hx.setFloat("geometryZeroAlphaDiscard", Kx ? 1 : 0)
+       static SetImmediate(ee) {
+         ie.e.SetImmediate(ee)
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L474-L475` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L178-L179) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L474-L475)

```diff
-       static AddUniformsAndSamplers(xx, Hx) {
-         xx.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
+       static IsExponentOfTwo(ee) {
+         return !0
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L477-L523` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L181-L182) · [Before (L477-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L477-L523)

```diff
-       static MarkAsDirty(xx, Hx) {
-         for (const Ox of Hx)
-           if (Ox.YG)
-             for (const Hx of Ox.YG) Hx._removeDrawWrapper(xx)
-       }
-       static PrepareDefines(xx, Hx, Ox) {
-         if (!Ox._arePrePassDirty) return;
-         const rx = Jx._Configurations[xx];
-         if (!rx) return;
-         Ox.PREPASS = !0;
-         let Kx = 0;
-         for (let hx = 0; hx < Jx.GeometryTextureDescriptions.length; hx++) {
-           const xx = Jx.GeometryTextureDescriptions[hx],
-             Hx = xx.define,
-             cx = xx.defineIndex,
-             tx = rx.defines[cx];
- ... (31 more removed lines; see GitHub link above)
+       static FloatRound(ee) {
+         return Math.fround(ee)
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L525-L664` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L184-L186) · [Before (L525-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L525-L664)

```diff
-     }
-     Jx.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
-       name: "Velocity",
- ... (124 more removed lines; see GitHub link above)
+       static GetFilename(ee) {
+         const Me = ee.lastIndexOf("/");
+         return Me < 0 ? ee : ee.substring(Me + 1)
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L666-L669` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L188-L191) · [Before (L666-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L666-L669)

```diff
-       _handlePluginEventIsReadyForSubMesh(xx) {
-         let Hx = !0;
-         for (const Ox of this._activePlugins) Hx = Hx && Ox.isReadyForSubMesh(xx.defines, this._scene, this._engine, xx.subMesh);
-         xx.isReadyForSubMesh = Hx
+       static GetFolderPath(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Pe = ee.lastIndexOf("/");
+         return Pe < 0 ? Me ? ee : "" : ee.substring(0, Pe + 1)
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L671-L672` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L193-L194) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L671-L672)

```diff
-       _handlePluginEventPrepareDefinesBeforeAttributes(xx) {
-         for (const Hx of this._activePlugins) Hx.prepareDefinesBeforeAttributes(xx.defines, this._scene, xx.mesh)
+       static ToDegrees(ee) {
+         return 180 * ee / Math.PI
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L674-L675` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L196-L197) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L674-L675)

```diff
-       _handlePluginEventPrepareDefines(xx) {
-         for (const Hx of this._activePlugins) Hx.prepareDefines(xx.defines, this._scene, xx.mesh)
+       static ToRadians(ee) {
+         return ee * Math.PI / 180
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L677-L678` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L199-L203) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L677-L678)

```diff
-       _handlePluginEventHardBindForSubMesh(xx) {
-         for (const Hx of this._activePluginsForExtraEvents) Hx.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, xx.subMesh)
+       static SmoothAngleChange(ee, Me) {
+         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const Be = this.ToRadians(ee),
+           fe = this.ToRadians(Me);
+         return this.ToDegrees(Math.atan2((1 - Pe) * Math.sin(fe) + Pe * Math.sin(Be), (1 - Pe) * Math.cos(fe) + Pe * Math.cos(Be)))
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L680-L681` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L205-L206) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L680-L681)

```diff
-       _handlePluginEventBindForSubMesh(xx) {
-         for (const Hx of this._activePlugins) Hx.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, xx.subMesh)
+       static MakeArray(ee, Me) {
+         return !0 === Me || void 0 !== ee && null != ee ? Array.isArray(ee) ? ee : [ee] : null
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L683-L687` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L208-L209) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L683-L687)

```diff
-       _handlePluginEventHasRenderTargetTextures(xx) {
-         let Hx = !1;
-         for (const Ox of this._activePluginsForExtraEvents)
-           if (Hx = Ox.hasRenderTargetTextures(), Hx) break;
-         xx.hasRenderTargetTextures = Hx
+       static GetPointerPrefix(ee) {
+         return (0, Ee.i)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L689-L690` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L211-L212) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L689-L690)

```diff
-       _handlePluginEventFillRenderTargetTextures(xx) {
-         for (const Hx of this._activePluginsForExtraEvents) Hx.fillRenderTargetTextures(xx.renderTargets)
+       static SetCorsBehavior(ee, Me) {
+         (0, ke.x)(ee, Me)
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L692-L759` → after: `L214-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L214-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L214-L243) · [Before (L692-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L692-L759)

```diff
-       _handlePluginEvent(xx, Hx) {
-         switch (xx) {
-           case 512: {
-             const xx = Hx;
-             for (const Hx of this._activePlugins) Hx.getActiveTextures(xx.activeTextures);
-             break
-           }
-           case 256: {
-             const xx = Hx;
-             for (const Hx of this._activePlugins) Hx.getAnimatables(xx.animatables);
-             break
-           }
-           case 1024: {
-             const xx = Hx;
-             let Ox = !1;
-             for (const Hx of this._activePlugins)
- ... (52 more removed lines; see GitHub link above)
+       static SetReferrerPolicyBehavior(ee, Me) {
+         Me.referrerPolicy = ee
+       }
+       static get PreprocessUrl() {
+         return ke.g.PreprocessUrl
+       }
+       static set PreprocessUrl(ee) {
+         ke.g.PreprocessUrl = ee
+       }
+       static LoadImage(ee, Me, Pe, Be, fe, Ee) {
+         return (0, ke.n)(ee, Me, Pe, Be, fe, Ee)
+       }
+       static LoadFile(ee, Me, Pe, Be, fe, Ee) {
+         return (0, ke.m)(ee, Me, Pe, Be, fe, Ee)
+       }
+       static async LoadFileAsync(ee) {
+ ... (14 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L762-L792` → after: `L247-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L247-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L247-L275) · [Before (L762-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L762-L792)

```diff
-       _collectPointNames(xx, Hx) {
-         if (Hx)
-           for (const Ox in Hx) this._codeInjectionPoints[xx] || (this._codeInjectionPoints[xx] = {}), this._codeInjectionPoints[xx][Ox] = !0
-       }
-       _injectCustomCode(xx, Hx) {
-         return (Ox, rx) => {
-           Hx && (rx = Hx(Ox, rx)), this._uboDeclaration && (rx = rx.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (rx = rx.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const Kx = this._codeInjectionPoints?.[Ox];
-           if (!Kx) return rx;
-           let tx = null;
-           for (let Hx in Kx) {
-             let Kx = "";
-             for (const rx of this._activePlugins) {
-               const Jx = this._material.shaderLanguage;
-               let Sx = rx.getCustomCode(Ox, Jx)?.[Hx];
-               Sx && (rx.resolveIncludes && (null === tx && (tx = {
- ... (15 more removed lines; see GitHub link above)
+       static GetBabylonScriptURL(ee, Me) {
+         if (!ee) return "";
+         if (ee.startsWith(Be._DefaultCdnUrl))
+           if (Be.ScriptBaseUrl) {
+             const Me = Be.ScriptBaseUrl.endsWith("/") ? Be.ScriptBaseUrl.slice(0, -1) : Be.ScriptBaseUrl;
+             ee = ee.replace(Be._DefaultCdnUrl, Me)
+           } else if (Be._CdnVersion) {
+           const Me = `${Be._DefaultCdnUrl}/v${Be._CdnVersion}`;
+           ee.startsWith(Me) || (ee = ee.replace(Be._DefaultCdnUrl, Me))
+         }
+         return ee = Be.ScriptPreprocessUrl(ee), Me && !Be.IsAbsoluteUrl(ee) && (ee = Be.GetAbsoluteUrl(ee)), ee
+       }
+       static LoadBabylonScript(ee, Me, Pe, fe) {
+         ee = Be.GetBabylonScriptURL(ee), Be.LoadScript(ee, Me, Pe)
+       }
+       static async LoadBabylonScriptAsync(ee) {
+ ... (13 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L794-L817` → after: `L277-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L277-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L277-L491) · [Before (L794-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L794-L817)

```diff
-             if (Kx.length > 0)
-               if ("!" === Hx.charAt(0)) {
-                 Hx = Hx.substring(1);
-                 let xx = "g";
-                 if ("!" === Hx.charAt(0)) xx = "", Hx = Hx.substring(1);
-                 else {
-                   const Ox = Jx.exec(Hx);
-                   Ox && Ox.length >= 2 && (xx = Ox[1], Hx = Hx.substring(xx.length + 1))
-                 }
-                 xx.indexOf("g") < 0 && (xx += "g");
-                 const Ox = new RegExp(Hx, xx);
-                 let hx = Ox.exec(rx);
-                 for (; null !== hx;) {
-                   const {
-                     index: xx
-                   } = hx, Hx = Sx(Kx, hx);
- ... (8 more removed lines; see GitHub link above)
+           }), void 0, void 0, !1, ((ee, Me) => {
+             Pe && Pe("LoadScript Error", Me)
+           }))
+         }
+       }
+       static _LoadScriptWeb(ee, Me, Pe, Be) {
+         let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(ee), Me && Me()
+           } catch (Fe) {
+             Pe?.(`Unable to load script '${ee}' in worker`, Fe)
+           }
+           return
+         }
+         if (!(0, Ee.i)()) return void Pe?.(`Cannot load script '${ee}' outside of a window or a worker`);
+ ... (199 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L820-L906` → after: `L495-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L495-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L495-L511) · [Before (L820-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L820-L906)

```diff
-     }
-     tx._MaterialPluginClassToMainDefine = {}, tx._MaterialPluginCounter = 0;
- 
-     function Sx(xx, Hx) {
-       return xx.replace(/\$(\d+)/g, ((xx, Ox) => {
-         const rx = Number(Ox);
-         return rx < Hx.length ? Hx[rx] : ""
-       }))
-     }
-     var Dx = Ox(42758),
-       ox = Ox(39478);
-     let ix = (() => {
-         var xx;
-         let Hx, Ox, hx, cx, Jx = [],
-           Sx = [],
-           ox = [],
- ... (71 more removed lines; see GitHub link above)
+       static _EndUserMark(ee) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Be._Performance.mark && (Be._Performance.mark(ee + "-End"), Be._Performance.measure(ee, ee + "-Begin", ee + "-End"))
+       }
+       static _StartPerformanceConsole(ee) {
+         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Me && (Be._StartUserMark(ee, Me), console.time && console.time(ee))
+       }
+       static _EndPerformanceConsole(ee) {
+         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Me && (Be._EndUserMark(ee, Me), console.timeEnd(ee))
+       }
+       static _StartMarkNative(ee) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (Be._NativePerformanceCounterHandles.has(ee)) Be.Warn(`Performance counter with name ${ee} is already started.`);
+           else {
+             const Me = _native.startPerformanceCounter(ee);
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L995-L1001` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L514-L517) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L995-L1001)

```diff
-     }
-   },
-   43135: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return class extends xx {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+       static _EndMarkNative(ee) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const Me = Be._NativePerformanceCounterHandles.get(ee);
+           Me ? (_native.endPerformanceCounter(Me), Be._NativePerformanceCounterHandles.delete(ee)) : Be.Warn(`Performance counter with name ${ee} was not started.`)
```

#### 51. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1004-L1054` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L520-L521) · [Before (L1004-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L1004-L1054)

```diff
-     }
-     Ox.d(Hx, {
-       c: () => rx
-     })
-   },
-   43021: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       StandardMaterial: () => rx.e
-     });
-     var rx = Ox(43026);
-     (0, rx.d)()
-   },
-   43026: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => lx,
-       e: () => sx
- ... (35 more removed lines; see GitHub link above)
+       static get Now() {
+         return Fe.d.Now
```

#### 52. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1056-L1263` → after: `L523-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L523-L529) · [Before (L1056-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L1056-L1263)

```diff
-     }
-     class mx extends((0, ux.b)(Ix.d)) {}
-     let sx = (() => {
-         var xx, Hx, Dx, Xx, Yx, Fx, ux, dx, Gx, Mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx, Bx, Zx, gx, Cx, kx, yx, vx, xH, HH, OH, rH;
-         let KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH, NH, AH, fH, TH, aH, PH, zH, WH, YH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, RH, UH, qH, LH, VH, wH, BH, ZH, gH, CH, kH, yH, vH, xO, HO, OO, rO, KO, hO, cO, JO, tO, SO, DO, oO, iO, XO, IO, jO, NO, AO, fO,  … [truncated]
-           uO = [],
-           dO = [],
-           GO = [],
-           bO = [],
-           MO = [],
-           QO = [],
-           mO = [],
-           sO = [],
-           nO = [],
-           lO = [],
-           eO = [],
- ... (192 more removed lines; see GitHub link above)
+       static GetClassName(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Pe = null;
+         if (!Me && ee.getClassName) Pe = ee.getClassName();
+         else {
+           if (ee instanceof Object) {
+             Pe = (Me ? ee : Object.getPrototypeOf(ee)).constructor.__bjsclassName__
```

#### 53. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L1265-L2685` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L531) · [Before (L1265-L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L1265-L2685)

```diff
-           set useAlphaFromDiffuseTexture(xx) {
-             (0, rx.e)(this, sx, xx, "f")
-           }
-           get useEmissiveAsIllumination() {
-             return (0, rx.d)(this, nx, "f")
-           }
-           set useEmissiveAsIllumination(xx) {
-             (0, rx.e)(this, nx, xx, "f")
-           }
-           get linkEmissiveWithDiffuse() {
-             return (0, rx.d)(this, lx, "f")
-           }
-           set linkEmissiveWithDiffuse(xx) {
-             (0, rx.e)(this, lx, xx, "f")
-           }
-           get useSpecularOverAlpha() {
- ... (1405 more removed lines; see GitHub link above)
+           Pe || (Pe = typeof ee)
```

#### 54. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2688-L2707` → after: `L535-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L535-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L535-L538) · [Before (L2688-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L2688-L2707)

```diff
-     }
-     Ox.d(Hx, {
-       e: () => rx
-     })
-   },
-   43117: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => rx
-     });
-     class rx {
-       constructor(xx, Hx) {
-         this._webGL = {
-           load: xx,
-           loaded: !1,
-           loadPromise: null
-         }, this._webGPU = {
- ... (4 more removed lines; see GitHub link above)
+       static First(ee, Me) {
+         for (const Pe of ee)
+           if (Me(Pe)) return Pe;
+         return null
```

#### 55. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2709-L2712` → after: `L540-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L540-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L540-L550) · [Before (L2709-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L2709-L2712)

```diff
-       getLoadCallback(xx) {
-         const Hx = 1 === xx ? this._webGPU : this._webGL;
-         return Hx.loaded ? void 0 : async () => {
-           await this._loadAsync(Hx)
+       static getFullClassName(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Pe = null,
+           Be = null;
+         if (!Me && ee.getClassName) Pe = ee.getClassName();
+         else {
+           if (ee instanceof Object) {
+             const fe = Me ? ee : Object.getPrototypeOf(ee);
+             Pe = fe.constructor.__bjsclassName__, Be = fe.constructor.__bjsmoduleName__
+           }
+           Pe || (Pe = typeof ee)
```

#### 56. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2715-L2725` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L554-L559) · [Before (L2715-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L2715-L2725)

```diff
-       async _loadAsync(xx) {
-         if (xx.loaded) return;
-         let Hx = xx.loadPromise;
-         const Ox = null === Hx;
-         Ox && (Hx = Promise.all(xx.load()), xx.loadPromise = Hx);
-         let rx = !1;
-         try {
-           await Hx, rx = !0
-         } finally {
-           Ox && this._completeLoad(xx, rx)
-         }
+       static async DelayAsync(ee) {
+         await new Promise((Me => {
+           setTimeout((() => {
+             Me()
+           }), ee)
+         }))
```

#### 57. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L2727-L2728` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/303.js#L561-L562) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/303.js#L2727-L2728)

```diff
-       _completeLoad(xx, Hx) {
-         xx.loaded = Hx, xx.loadPromise = null
+       static IsSafari() {
+         return !!(0, Ee.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (176 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   43053: (xx, Hx, Ox) => {
+   43442: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L6)

```diff
-       d: () => rx
+       e: () => Be
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L8-L12)

```diff
-     class rx {
-       constructor(xx, Hx, Ox) {
-         this.bu = xx, this.bv = Hx, this.distance = Ox, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
+     let Be = !1
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L14` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L10) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L14)

```diff
-   43064: (xx, Hx, Ox) => {
+   43001: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L12) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L16)

```diff
-       d: () => cx
+       b: () => de
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L18-L20` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L14-L20) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L18-L20)

```diff
-     var rx = Ox(39444),
-       Kx = Ox(39428),
-       hx = Ox(39437);
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39579),
+       Ne = Pe(39549),
+       Qe = Pe(39574),
+       Fe = Pe(40391),
+       ge = Pe(43028);
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L22-L33` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L22-L23) · [Before (L22-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L22-L33)

```diff
-       constructor(xx, Hx, Ox) {
-         this.vectors = (0, rx.b)(8, Kx.n.Zero), this.center = Kx.n.Zero(), this.centerWorld = Kx.n.Zero(), this.extendSize = Kx.n.Zero(), this.extendSizeWorld = Kx.n.Zero(), this.directions = (0, rx.b)(3, Kx.n.Zero), this.vectorsWorld = (0, rx.b)(8, Kx.n.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(xx, Hx, Ox) {
-         const rx = xx.x,
-           hx = xx.y,
-           cx = xx.z,
-           Jx = Hx.x,
-           tx = Hx.y,
-           Sx = Hx.z,
-           Dx = this.vectors;
-         this.minimum.BHx(rx, hx, cx), this.maximum.BHx(Jx, tx, Sx), Dx[0].BHx(rx, hx, cx), Dx[1].BHx(Jx, tx, Sx), Dx[2].BHx(Jx, hx, cx), Dx[3].BHx(rx, tx, cx), Dx[4].BHx(rx, hx, Sx), Dx[5].BHx(Jx, tx, cx), Dx[6].BHx(rx, tx, Sx), Dx[7].BHx(Jx, hx, Sx), Hx.addToRef(xx, this.center) … [truncated]
+       get wrapU() {
+         return this._wrapU
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L35-L67` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L25-L26) · [Before (L35-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L35-L67)

```diff
-       scale(xx) {
-         const Hx = cx._TmpVector3,
-           Ox = this.maximum.subtractToRef(this.minimum, Hx[0]),
-           rx = Ox.length();
-         Ox.normalizeFromLength(rx);
-         const Kx = rx * xx,
-           hx = Ox.scaleInPlace(.5 * Kx),
-           Jx = this.center.subtractToRef(hx, Hx[1]),
-           tx = this.center.addToRef(hx, Hx[2]);
-         return this.reConstruct(Jx, tx, this._worldMatrix), this
-       }
-       getWorldMatrix() {
-         return this._worldMatrix
-       }
-       _update(xx) {
-         const Hx = this.minimumWorld,
- ... (17 more removed lines; see GitHub link above)
+       set wrapU(ee) {
+         this._wrapU = ee
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L69-L70` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L28-L29) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L69-L70)

```diff
-       isInFrustum(xx) {
-         return cx.IsInFrustum(this.vectorsWorld, xx)
+       get wrapV() {
+         return this._wrapV
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L72-L73` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L31-L32) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L72-L73)

```diff
-       isCompletelyInFrustum(xx) {
-         return cx.IsCompletelyInFrustum(this.vectorsWorld, xx)
+       set wrapV(ee) {
+         this._wrapV = ee
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L75-L88` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L34-L35) · [Before (L75-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L75-L88)

```diff
-       intersectsPoint(xx) {
-         const Hx = this.minimumWorld,
-           Ox = this.maximumWorld,
-           rx = Hx.x,
-           Kx = Hx.y,
-           cx = Hx.z,
-           Jx = Ox.x,
-           tx = Ox.y,
-           Sx = Ox.z,
-           Dx = xx.x,
-           ox = xx.y,
-           ix = xx.z,
-           Xx = -hx.c;
-         return !(Jx - Dx < Xx || Xx > Dx - rx) && (!(tx - ox < Xx || Xx > ox - Kx) && !(Sx - ix < Xx || Xx > ix - cx))
+       get coordinatesMode() {
+         return 0
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L90-L91` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L37-L38) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L90-L91)

```diff
-       intersectsSphere(xx) {
-         return cx.IntersectsSphere(this.minimumWorld, this.maximumWorld, xx.centerWorld, xx.radiusWorld)
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L93-L108` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L40-L41) · [Before (L93-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L93-L108)

```diff
-       intersectsMinMax(xx, Hx) {
-         const Ox = this.minimumWorld,
-           rx = this.maximumWorld,
-           Kx = Ox.x,
-           hx = Ox.y,
-           cx = Ox.z,
-           Jx = rx.x,
-           tx = rx.y,
-           Sx = rx.z,
-           Dx = xx.x,
-           ox = xx.y,
-           ix = xx.z,
-           Xx = Hx.x,
-           Ix = Hx.y,
-           jx = Hx.z;
-         return !(Jx < Dx || Kx > Xx) && (!(tx < ox || hx > Ix) && !(Sx < ix || cx > jx))
+       set isCube(ee) {
+         this._texture && (this._texture.isCube = ee)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L110-L111` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L43-L44) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L110-L111)

```diff
-       dispose() {
-         this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L113-L114` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L46-L47) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L113-L114)

```diff
-       static Intersects(xx, Hx) {
-         return xx.intersectsMinMax(Hx.minimumWorld, Hx.maximumWorld)
+       set is3D(ee) {
+         this._texture && (this._texture.is3D = ee)
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L116-L119` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L49-L50) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L116-L119)

```diff
-       static IntersectsSphere(xx, Hx, Ox, rx) {
-         const hx = cx._TmpVector3[0];
-         Kx.n.ClampToRef(Ox, xx, Hx, hx);
-         return Kx.n.DistanceSquared(Ox, hx) <= rx * rx
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L121-L127` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L52-L53) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L121-L127)

```diff
-       static IsCompletelyInFrustum(xx, Hx) {
-         for (let Ox = 0; Ox < 6; ++Ox) {
-           const rx = Hx[Ox];
-           for (let Hx = 0; Hx < 8; ++Hx)
-             if (rx.dotCoordinate(xx[Hx]) < 0) return !1
-         }
-         return !0
+       set is2DArray(ee) {
+         this._texture && (this._texture.is2DArray = ee)
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L129-L139` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L55-L56) · [Before (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L129-L139)

```diff
-       static IsInFrustum(xx, Hx) {
-         for (let Ox = 0; Ox < 6; ++Ox) {
-           let rx = !0;
-           const Kx = Hx[Ox];
-           for (let Hx = 0; Hx < 8; ++Hx)
-             if (Kx.dotCoordinate(xx[Hx]) >= 0) {
-               rx = !1;
-               break
-             } if (rx) return !1
-         }
-         return !0
+       getClassName() {
+         return "ThinTexture"
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L141-L153` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L58-L59) · [Before (L141-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L141-L153)

```diff
-     }
-     cx._TmpVector3 = (0, rx.b)(3, Kx.n.Zero)
-   },
-   43059: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => ox
-     });
-     var rx = Ox(39444),
-       Kx = Ox(39428),
-       hx = Ox(43064);
-     class cx {
-       constructor(xx, Hx, Ox) {
-         this.center = Kx.n.Zero(), this.centerWorld = Kx.n.Zero(), this.minimum = Kx.n.Zero(), this.maximum = Kx.n.Zero(), this.reConstruct(xx, Hx, Ox)
+       static _IsRenderTargetWrapper(ee) {
+         return void 0 !== ee?.shareDepth
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L155-L158` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L61-L62) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L155-L158)

```diff
-       reConstruct(xx, Hx, Ox) {
-         this.minimum.xR(xx), this.maximum.xR(Hx);
-         const rx = Kx.n.Distance(xx, Hx);
-         Hx.addToRef(xx, this.center).scaleInPlace(.5), this.radius = .5 * rx, this._update(Ox || Kx.b.IdentityReadOnly)
+       constructor(ee) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = ge.b.Zero(), this._cachedBaseSize = ge.b.Zero(), this._initialSamplingMode = 2, this._texture = Ue. … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L160-L169` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L64-L65) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L160-L169)

```diff
-       scale(xx) {
-         const Hx = cx._TmpVector3,
-           Ox = this.maximum.subtractToRef(this.minimum, Hx[0]),
-           rx = Ox.length();
-         Ox.normalizeFromLength(rx);
-         const Kx = rx * xx,
-           hx = Ox.scaleInPlace(.5 * Kx),
-           Jx = this.center.subtractToRef(hx, Hx[1]),
-           tx = this.center.addToRef(hx, Hx[2]);
-         return this.reConstruct(Jx, tx, this._worldMatrix), this
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L171-L172` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L67-L69) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L171-L172)

```diff
-       getWorldMatrix() {
-         return this._worldMatrix
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L174-L179` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L71-L74) · [Before (L174-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L174-L179)

```diff
-       _update(xx) {
-         if (xx.isIdentity()) this.centerWorld.xR(this.center), this.radiusWorld = this.radius;
-         else {
-           Kx.n.TransformCoordinatesToRef(this.center, xx, this.centerWorld);
-           const Hx = cx._TmpVector3[0];
-           Kx.n.TransformNormalFromFloatsToRef(1, 1, 1, xx, Hx), this.radiusWorld = Math.max(Math.abs(Hx.x), Math.abs(Hx.y), Math.abs(Hx.z)) * this.radius
+       getSize() {
+         if (this._texture) {
+           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
+           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L182-L349` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L78-L79) · [Before (L182-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L182-L349)

```diff
-       isInFrustum(xx) {
-         const Hx = this.centerWorld,
-           Ox = this.radiusWorld;
-         for (let rx = 0; rx < 6; rx++)
-           if (xx[rx].dotCoordinate(Hx) <= -Ox) return !1;
-         return !0
-       }
-       isCenterInFrustum(xx) {
-         const Hx = this.centerWorld;
-         for (let Ox = 0; Ox < 6; Ox++)
-           if (xx[Ox].dotCoordinate(Hx) < 0) return !1;
-         return !0
-       }
-       intersectsPoint(xx) {
-         const Hx = Kx.n.DistanceSquared(this.centerWorld, xx);
-         return !(this.radiusWorld * this.radiusWorld < Hx)
- ... (152 more removed lines; see GitHub link above)
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L351-L352` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L81-L82) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L351-L352)

```diff
-       unBindMesh() {
-         this._mesh = null
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L354-L358` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L84-L86) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L354-L358)

```diff
-       addFallback(xx, Hx) {
-         this._defines[xx] || (xx < this._currentRank && (this._currentRank = xx), xx > this._maxRank && (this._maxRank = xx), this._defines[xx] = new Array), this._defines[xx].push(Hx)
-       }
-       addCPUSkinningFallback(xx, Hx) {
-         this._mesh = Hx, xx < this._currentRank && (this._currentRank = xx), xx > this._maxRank && (this._maxRank = xx)
+       updateSamplingMode(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(ee, this._texture, this._texture.generateMipMaps && Me)
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L360-L361` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L88-L89) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L360-L361)

```diff
-       get hasMoreFallbacks() {
-         return this._currentRank <= this._maxRank
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L363-L387` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L91-L92) · [Before (L363-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L363-L387)

```diff
-       reduce(xx, Hx) {
-         if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
-           this._mesh.computeBonesUsingShaders = !1, xx = xx.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Hx._bonesComputationForcedToCPU = !0;
-           const Ox = this._mesh.qL();
-           for (let xx = 0; xx < Ox.meshes.length; xx++) {
-             const rx = Ox.meshes[xx];
-             if (rx.material) {
-               if (rx.computeBonesUsingShaders && 0 !== rx.numBoneInfluencers)
-                 if (rx.material.getEffect() === Hx) rx.computeBonesUsingShaders = !1;
-                 else if (rx.YG)
-                 for (const xx of rx.YG) {
-                   if (xx.effect === Hx) {
-                     rx.computeBonesUsingShaders = !1;
-                     break
-                   }
-                 }
- ... (9 more removed lines; see GitHub link above)
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L390-L405` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L95-L96) · [Before (L390-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L390-L405)

```diff
-   },
-   43039: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => fx
-     });
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(42853),
-       cx = Ox(39463),
-       Jx = Ox(39456),
-       tx = Ox(43047),
-       Sx = Ox(42898),
-       Dx = Ox(41066),
-       ox = Ox(40114),
-       ix = Ox(43078),
-       Xx = Ox(42758);
+     var Ke, ke = Pe(43032),
+       ie = Pe(42895);
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L408-L411` → after: `L99-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L99-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L99-L136) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L408-L411)

```diff
-       let Hx, Ox, hx, cx, Jx, tx, Sx, Dx, ox, ix, Ix, jx, Nx = [];
-       return xx = class {
-         constructor() {
-           this._func = (0, rx.k)(this, Nx), this.reset()
+       let Me, Pe, ge, Ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge = Ue,
+         Ve = [],
+         ye = [],
+         Le = [],
+         Ce = [],
+         We = [],
+         Ye = [],
+         Te = [],
+         xe = [],
+         He = [],
+         qe = [],
+         ze = [],
+         pe = [],
+         ce = [],
+         je = [],
+         se = [],
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L413-L414` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L138-L139) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L413-L414)

```diff
-         reset() {
-           this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpSt … [truncated]
+         set getAlphaFromRGB(ee) {
+           this._getAlphaFromRGB !== ee && (this._getAlphaFromRGB = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L416-L417` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L141-L142) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L416-L417)

```diff
-         get func() {
-           return this._func
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L419-L420` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L144-L145) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L419-L420)

```diff
-         set func(xx) {
-           this._func = xx
+         set coordinatesIndex(ee) {
+           this._coordinatesIndex !== ee && (this._coordinatesIndex = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L422-L423` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L147-L148) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L422-L423)

```diff
-         get backFunc() {
-           return this._backFunc
+         get coordinatesIndex() {
+           return this._coordinatesIndex
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L425-L426` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L150-L151) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L425-L426)

```diff
-         set backFunc(xx) {
-           this._backFunc = xx
+         set coordinatesMode(ee) {
+           this._coordinatesMode !== ee && (this._coordinatesMode = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L428-L429` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L153-L154) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L428-L429)

```diff
-         get funcRef() {
-           return this._funcRef
+         get coordinatesMode() {
+           return this._coordinatesMode
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L431-L432` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L156-L157) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L431-L432)

```diff
-         set funcRef(xx) {
-           this._funcRef = xx
+         get wrapU() {
+           return this._wrapU
```

#### 38. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L434-L435` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L159-L160) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L434-L435)

```diff
-         get funcMask() {
-           return this._funcMask
+         set wrapU(ee) {
+           this._wrapU = ee
```

#### 39. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L437-L438` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L162-L163) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L437-L438)

```diff
-         set funcMask(xx) {
-           this._funcMask = xx
+         get wrapV() {
+           return this._wrapV
```

#### 40. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L440-L441` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L165-L166) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L440-L441)

```diff
-         get opStencilFail() {
-           return this._opStencilFail
+         set wrapV(ee) {
+           this._wrapV = ee
```

#### 41. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L443-L444` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L168-L169) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L443-L444)

```diff
-         set opStencilFail(xx) {
-           this._opStencilFail = xx
+         get isCube() {
+           return this._texture ? this._texture.isCube : this._isCube
```

#### 42. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L446-L447` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L171-L172) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L446-L447)

```diff
-         get opDepthFail() {
-           return this._opDepthFail
+         set isCube(ee) {
+           this._texture ? this._texture.isCube = ee : this._isCube = ee
```

#### 43. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L449-L450` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L174-L175) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L449-L450)

```diff
-         set opDepthFail(xx) {
-           this._opDepthFail = xx
+         get is3D() {
+           return !!this._texture && this._texture.is3D
```

#### 44. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L452-L453` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L177-L178) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L452-L453)

```diff
-         get opStencilDepthPass() {
-           return this._opStencilDepthPass
+         set is3D(ee) {
+           this._texture && (this._texture.is3D = ee)
```

#### 45. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L455-L456` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L180-L181) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L455-L456)

```diff
-         set opStencilDepthPass(xx) {
-           this._opStencilDepthPass = xx
+         get is2DArray() {
+           return !!this._texture && this._texture.is2DArray
```

#### 46. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L458-L459` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L183-L184) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L458-L459)

```diff
-         get backOpStencilFail() {
-           return this._backOpStencilFail
+         set is2DArray(ee) {
+           this._texture && (this._texture.is2DArray = ee)
```

#### 47. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L461-L462` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L186-L187) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L461-L462)

```diff
-         set backOpStencilFail(xx) {
-           this._backOpStencilFail = xx
+         get gammaSpace() {
+           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
```

#### 48. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L464-L465` → after: `L189-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L189-L215) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L464-L465)

```diff
-         get backOpDepthFail() {
-           return this._backOpDepthFail
+         set gammaSpace(ee) {
+           if (this._texture) {
+             if (this._texture._gammaSpace === ee) return;
+             this._texture._gammaSpace = ee
+           } else {
+             if (this._gammaSpace === ee) return;
+             this._gammaSpace = ee
+           }
+           this.oW()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))
+         }
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
+         }
+         set isRGBD(ee) {
+           ee !== this.isRGBD && (this._texture && (this._texture._isRGBD = ee), this.oW()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L467-L468` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L217-L218) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L467-L468)

```diff
-         set backOpDepthFail(xx) {
-           this._backOpDepthFail = xx
+         set lodGenerationScale(ee) {
+           this._texture && (this._texture._lodGenerationScale = ee)
```

#### 50. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L470-L471` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L220-L221) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L470-L471)

```diff
-         get backOpStencilDepthPass() {
-           return this._backOpStencilDepthPass
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
```

#### 51. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L473-L474` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L223-L224) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L473-L474)

```diff
-         set backOpStencilDepthPass(xx) {
-           this._backOpStencilDepthPass = xx
+         set linearSpecularLOD(ee) {
+           this._texture && (this._texture._linearSpecularLOD = ee)
```

#### 52. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L476-L477` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L226-L227) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L476-L477)

```diff
-         get mask() {
-           return this._mask
+         get irradianceTexture() {
+           return this._texture ? this._texture._irradianceTexture : null
```

#### 53. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L479-L480` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L229-L230) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L479-L480)

```diff
-         set mask(xx) {
-           this._mask = xx
+         set irradianceTexture(ee) {
+           this._texture && (this._texture._irradianceTexture = ee)
```

#### 54. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L482-L483` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L232-L233) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L482-L483)

```diff
-         get enabled() {
-           return this._enabled
+         get uid() {
+           return this._uid || (this._uid = (0, Fe.e)()), this._uid
```

#### 55. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L485-L486` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L235-L236) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L485-L486)

```diff
-         set enabled(xx) {
-           this._enabled = xx
+         toString() {
+           return this.name
```

#### 56. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L489` → after: `L239-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L239-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L239-L255) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L489)

```diff
-           return "MaterialStencilState"
+           return "BaseTexture"
+         }
+         set onDispose(ee) {
+           this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
+         }
+         get isBlocking() {
+           return !0
+         }
+         get loadingError() {
+           return this._loadingError
+         }
+         get errorObject() {
+           return this._errorObject
+         }
+         constructor(Me) {
+           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L491-L492` → after: `L257-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L257-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L257-L364) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L491-L492)

```diff
-         copyTo(xx) {
-           Xx.c.Clone((() => xx), this)
+         oW() {
+           return this._scene
+         }
+         _getEngine() {
+           return this._engine
+         }
+         getTextureMatrix() {
+           return Ne.e.IdentityReadOnly
+         }
+         getReflectionTextureMatrix() {
+           return Ne.e.IdentityReadOnly
+         }
+         getRefractionTextureMatrix() {
+           return this.getReflectionTextureMatrix()
+         }
+         isReadyOrNotBlocking() {
+ ... (92 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L495` → after: `L367-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L367-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L367-L384) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L495)

```diff
-           return Xx.c.Serialize(this)
+           let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !ee) return null;
+           const Me = ke.e.Serialize(this);
+           return ke.e.AppendSerializedAnimations(this, Me), Me
+         }
+         static WhenAllReady(ee, Me) {
+           let Pe = ee.length;
+           if (0 !== Pe)
+             for (let Be = 0; Be < ee.length; Be++) {
+               const fe = ee[Be];
+               if (fe.isReady()) 0 === --Pe && Me();
+               else {
+                 const ee = fe.onLoadObservable;
+                 ee ? ee.addOnce((() => {
+                   0 === --Pe && Me()
+                 })) : 0 === --Pe && Me()
+ ... (2 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L497-L498` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L386-L387) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L497-L498)

```diff
-         parse(xx, Hx, Ox) {
-           Xx.c.Parse((() => this), xx, Hx, Ox)
+         static _IsScene(ee) {
+           return "Scene" === ee.getClassName()
```

#### 60. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L501-L502` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L390-L391) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L501-L502)

```diff
-         const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], (0, rx.h)(xx, null, Hx, {
+         const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ge[Symbol.metadata] ?? null) : void 0;
+         Me = [(0, fe.L)()], Pe = [(0, fe.L)()], ge = [(0, fe.L)()], Ke = [(0, fe.L)()], ie = [(0, fe.L)("hasAlpha")], de = [(0, fe.L)("getAlphaFromRGB")], me = [(0, fe.L)()], Oe = [(0, fe.L)("coordinatesIndex")], Re = [(0, fe.L)()], ue = [(0, fe.L)("coordinatesMode")], Ze = [(0,  … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L504` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L393) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L504)

```diff
-           name: "func",
+           name: "wrapU",
```

#### 62. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L508-L509` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L397-L398) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L508-L509)

```diff
-             has: xx => "func" in xx,
-             get: xx => xx.func
+             has: ee => "wrapU" in ee,
+             get: ee => ee.wrapU
```

#### 63. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L512` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L401) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L512)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, Ox, {
+         }, null, Ve), (0, Be.j)(ee, null, Se, {
```

#### 64. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L514` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L403) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L514)

```diff
-           name: "backFunc",
+           name: "wrapV",
```

#### 65. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L518-L519` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L407-L408) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L518-L519)

```diff
-             has: xx => "backFunc" in xx,
-             get: xx => xx.backFunc
+             has: ee => "wrapV" in ee,
+             get: ee => ee.wrapV
```

#### 66. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L522` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L411) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L522)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, hx, {
+         }, null, Ve), (0, Be.j)(ee, null, De, {
```

#### 67. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L524` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L413) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L524)

```diff
-           name: "funcRef",
+           name: "isCube",
```

#### 68. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L528-L529` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L417-L418) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L528-L529)

```diff
-             has: xx => "funcRef" in xx,
-             get: xx => xx.funcRef
+             has: ee => "isCube" in ee,
+             get: ee => ee.isCube
```

#### 69. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L532` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L421) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L532)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, cx, {
+         }, null, Ve), (0, Be.j)(ee, null, be, {
```

#### 70. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L534` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L423) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L534)

```diff
-           name: "funcMask",
+           name: "is3D",
```

#### 71. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L538-L539` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L427-L428) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L538-L539)

```diff
-             has: xx => "funcMask" in xx,
-             get: xx => xx.funcMask
+             has: ee => "is3D" in ee,
+             get: ee => ee.is3D
```

#### 72. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L542` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L431) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L542)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, Jx, {
+         }, null, Ve), (0, Be.j)(ee, null, ve, {
```

#### 73. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L544` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L433) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L544)

```diff
-           name: "opStencilFail",
+           name: "is2DArray",
```

#### 74. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L548-L549` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L437-L438) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L548-L549)

```diff
-             has: xx => "opStencilFail" in xx,
-             get: xx => xx.opStencilFail
+             has: ee => "is2DArray" in ee,
+             get: ee => ee.is2DArray
```

#### 75. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L552` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L441) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L552)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, tx, {
+         }, null, Ve), (0, Be.j)(ee, null, ne, {
```

#### 76. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L554` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L443) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L554)

```diff
-           name: "opDepthFail",
+           name: "gammaSpace",
```

#### 77. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L558-L559` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L447-L448) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L558-L559)

```diff
-             has: xx => "opDepthFail" in xx,
-             get: xx => xx.opDepthFail
+             has: ee => "gammaSpace" in ee,
+             get: ee => ee.gammaSpace
```

#### 78. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L562` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L451) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L562)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, Sx, {
+         }, null, Ve), (0, Be.j)(ee, null, oe, {
```

#### 79. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L564` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L453) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L564)

```diff
-           name: "opStencilDepthPass",
+           name: "lodGenerationOffset",
```

#### 80. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L568-L569` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L457-L458) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L568-L569)

```diff
-             has: xx => "opStencilDepthPass" in xx,
-             get: xx => xx.opStencilDepthPass
+             has: ee => "lodGenerationOffset" in ee,
+             get: ee => ee.lodGenerationOffset
```

#### 81. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L572` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L461) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L572)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, Dx, {
+         }, null, Ve), (0, Be.j)(ee, null, we, {
```

#### 82. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L574` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L463) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L574)

```diff
-           name: "backOpStencilFail",
+           name: "lodGenerationScale",
```

#### 83. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L578-L579` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L467-L468) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L578-L579)

```diff
-             has: xx => "backOpStencilFail" in xx,
-             get: xx => xx.backOpStencilFail
+             has: ee => "lodGenerationScale" in ee,
+             get: ee => ee.lodGenerationScale
```

#### 84. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L582` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L471) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L582)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, ox, {
+         }, null, Ve), (0, Be.j)(ee, null, Je, {
```

#### 85. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L584` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L473) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L584)

```diff
-           name: "backOpDepthFail",
+           name: "linearSpecularLOD",
```

#### 86. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L588-L589` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L477-L478) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L588-L589)

```diff
-             has: xx => "backOpDepthFail" in xx,
-             get: xx => xx.backOpDepthFail
+             has: ee => "linearSpecularLOD" in ee,
+             get: ee => ee.linearSpecularLOD
```

#### 87. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L592` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L481) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L592)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, ix, {
+         }, null, Ve), (0, Be.j)(ee, null, Xe, {
```

#### 88. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L594` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L483) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L594)

```diff
-           name: "backOpStencilDepthPass",
+           name: "irradianceTexture",
```

#### 89. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L598-L599` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L487-L488) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L598-L599)

```diff
-             has: xx => "backOpStencilDepthPass" in xx,
-             get: xx => xx.backOpStencilDepthPass
+             has: ee => "irradianceTexture" in ee,
+             get: ee => ee.irradianceTexture
```

#### 90. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L602-L604` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L491-L493) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L602-L604)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, Ix, {
-           kind: "getter",
-           name: "mask",
+         }, null, Ve), (0, Be.j)(null, null, Me, {
+           kind: "field",
+           name: "uniqueId",
```

#### 91. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L608-L609` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L497-L501) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L608-L609)

```diff
-             has: xx => "mask" in xx,
-             get: xx => xx.mask
+             has: ee => "uniqueId" in ee,
+             get: ee => ee.uniqueId,
+             set: (ee, Me) => {
+               ee.uniqueId = Me
+             }
```

#### 92. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L612-L614` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L504-L506) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L612-L614)

```diff
-         }, null, Nx), (0, rx.h)(xx, null, jx, {
-           kind: "getter",
-           name: "enabled",
+         }, ye, Le), (0, Be.j)(null, null, Pe, {
+           kind: "field",
+           name: "name",
```

#### 93. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L618-L619` → after: `L510-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L510-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L510-L514) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L618-L619)

```diff
-             has: xx => "enabled" in xx,
-             get: xx => xx.enabled
+             has: ee => "name" in ee,
+             get: ee => ee.name,
+             set: (ee, Me) => {
+               ee.name = Me
+             }
```

#### 94. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L622-L1244` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L517) · [Before (L622-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L622-L1244)

```diff
-         }, null, Nx), Xx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Xx
-         })
-       })(), xx
-     })();
-     var jx = Ox(43083),
-       Nx = Ox(42639),
-       Ax = Ox(42595);
-     let fx = (() => {
-       var xx;
-       let Hx, Ox, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx = [],
-         Bx = [],
-         Zx = [],
- ... (607 more removed lines; see GitHub link above)
+         }, Ce, We), (0, Be.j)(null, null, ge, {
```

#### 95. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1246` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L519) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1246)

```diff
-           name: "name",
+           name: "displayName",
```

#### 96. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1250-L1251` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L523-L524) · [Before (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1250-L1251)

```diff
-             has: xx => "name" in xx,
-             get: xx => xx.name,
+             has: ee => "displayName" in ee,
+             get: ee => ee.displayName,
```

#### 97. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1253` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L526) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1253)

```diff
-               xx.name = Hx
+               ee.displayName = Me
```

#### 98. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1257` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L530) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1257)

```diff
-         }, kx, yx), (0, rx.h)(null, null, fx, {
+         }, Ye, Te), (0, Be.j)(null, null, Ke, {
```

#### 99. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1270-L1400` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L543) · [Before (L1270-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1270-L1400)

```diff
-         }, vx, xH), (0, rx.h)(null, null, Tx, {
-           kind: "field",
-           name: "checkReadyOnEveryCall",
-           static: !1,
-           private: !1,
-           access: {
-             has: xx => "checkReadyOnEveryCall" in xx,
-             get: xx => xx.checkReadyOnEveryCall,
-             set: (xx, Hx) => {
-               xx.checkReadyOnEveryCall = Hx
-             }
-           },
-           metadata: hx
-         }, HH, OH), (0, rx.h)(null, null, ax, {
-           kind: "field",
-           name: "checkReadyOnlyOnce",
- ... (115 more removed lines; see GitHub link above)
+         }, xe, He), (0, Be.j)(null, null, ie, {
```

#### 100. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1402` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L545) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1402)

```diff
-           name: "_needDepthPrePass",
+           name: "_hasAlpha",
```

#### 101. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1406-L1407` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L549-L550) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1406-L1407)

```diff
-             has: xx => "_needDepthPrePass" in xx,
-             get: xx => xx._needDepthPrePass,
+             has: ee => "_hasAlpha" in ee,
+             get: ee => ee._hasAlpha,
```

#### 102. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1409` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L552) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1409)

```diff
-               xx._needDepthPrePass = Hx
+               ee._hasAlpha = Me
```

#### 103. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1413` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L556) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1413)

```diff
-         }, PH, zH), (0, rx.h)(null, null, Mx, {
+         }, qe, ze), (0, Be.j)(null, null, de, {
```

#### 104. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1415` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L558) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1415)

```diff
-           name: "disableDepthWrite",
+           name: "_getAlphaFromRGB",
```

#### 105. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1419-L1420` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L562-L563) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1419-L1420)

```diff
-             has: xx => "disableDepthWrite" in xx,
-             get: xx => xx.disableDepthWrite,
+             has: ee => "_getAlphaFromRGB" in ee,
+             get: ee => ee._getAlphaFromRGB,
```

#### 106. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1422` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L565) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1422)

```diff
-               xx.disableDepthWrite = Hx
+               ee._getAlphaFromRGB = Me
```

#### 107. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1426` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L569) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1426)

```diff
-         }, WH, YH), (0, rx.h)(null, null, Qx, {
+         }, pe, ce), (0, Be.j)(null, null, me, {
```

#### 108. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1428` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L571) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1428)

```diff
-           name: "disableColorWrite",
+           name: "level",
```

#### 109. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1432-L1433` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L575-L576) · [Before (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1432-L1433)

```diff
-             has: xx => "disableColorWrite" in xx,
-             get: xx => xx.disableColorWrite,
+             has: ee => "level" in ee,
+             get: ee => ee.level,
```

#### 110. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1435` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L578) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1435)

```diff
-               xx.disableColorWrite = Hx
+               ee.level = Me
```

#### 111. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1439` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L582) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1439)

```diff
-         }, FH, uH), (0, rx.h)(null, null, mx, {
+         }, je, se), (0, Be.j)(null, null, Oe, {
```

#### 112. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1441` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L584) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1441)

```diff
-           name: "forceDepthWrite",
+           name: "_coordinatesIndex",
```

#### 113. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1445-L1446` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L588-L589) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1445-L1446)

```diff
-             has: xx => "forceDepthWrite" in xx,
-             get: xx => xx.forceDepthWrite,
+             has: ee => "_coordinatesIndex" in ee,
+             get: ee => ee._coordinatesIndex,
```

#### 114. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1448` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L591) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1448)

```diff
-               xx.forceDepthWrite = Hx
+               ee._coordinatesIndex = Me
```

#### 115. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1452` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L595) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1452)

```diff
-         }, dH, GH), (0, rx.h)(null, null, sx, {
+         }, he, te), (0, Be.j)(null, null, Re, {
```

#### 116. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1454` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L597) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1454)

```diff
-           name: "depthFunction",
+           name: "optimizeUVAllocation",
```

#### 117. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1458-L1459` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L601-L602) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1458-L1459)

```diff
-             has: xx => "depthFunction" in xx,
-             get: xx => xx.depthFunction,
+             has: ee => "optimizeUVAllocation" in ee,
+             get: ee => ee.optimizeUVAllocation,
```

#### 118. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1461` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L604) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1461)

```diff
-               xx.depthFunction = Hx
+               ee.optimizeUVAllocation = Me
```

#### 119. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1465` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L608) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1465)

```diff
-         }, bH, MH), (0, rx.h)(null, null, nx, {
+         }, eM, MM), (0, Be.j)(null, null, ue, {
```

#### 120. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1467` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L610) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1467)

```diff
-           name: "separateCullingPass",
+           name: "_coordinatesMode",
```

#### 121. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1471-L1472` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L614-L615) · [Before (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1471-L1472)

```diff
-             has: xx => "separateCullingPass" in xx,
-             get: xx => xx.separateCullingPass,
+             has: ee => "_coordinatesMode" in ee,
+             get: ee => ee._coordinatesMode,
```

#### 122. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1474` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L617) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1474)

```diff
-               xx.separateCullingPass = Hx
+               ee._coordinatesMode = Me
```

#### 123. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1478` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L621) · [Before (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1478)

```diff
-         }, QH, mH), (0, rx.h)(null, null, lx, {
+         }, PM, BM), (0, Be.j)(null, null, re, {
```

#### 124. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1480` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L623) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1480)

```diff
-           name: "_fogEnabled",
+           name: "wrapR",
```

#### 125. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1484-L1485` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L627-L628) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1484-L1485)

```diff
-             has: xx => "_fogEnabled" in xx,
-             get: xx => xx._fogEnabled,
+             has: ee => "wrapR" in ee,
+             get: ee => ee.wrapR,
```

#### 126. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1487` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L630) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1487)

```diff
-               xx._fogEnabled = Hx
+               ee.wrapR = Me
```

#### 127. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1491` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L634) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1491)

```diff
-         }, sH, nH), (0, rx.h)(null, null, ex, {
+         }, fM, EM), (0, Be.j)(null, null, Ie, {
```

#### 128. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1493` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L636) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1493)

```diff
-           name: "pointSize",
+           name: "anisotropicFilteringLevel",
```

#### 129. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1497-L1498` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L640-L641) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1497-L1498)

```diff
-             has: xx => "pointSize" in xx,
-             get: xx => xx.pointSize,
+             has: ee => "anisotropicFilteringLevel" in ee,
+             get: ee => ee.anisotropicFilteringLevel,
```

#### 130. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1500` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L643) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1500)

```diff
-               xx.pointSize = Hx
+               ee.anisotropicFilteringLevel = Me
```

#### 131. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1504` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L647) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1504)

```diff
-         }, lH, eH), (0, rx.h)(null, null, px, {
+         }, NM, QM), (0, Be.j)(null, null, Ae, {
```

#### 132. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1506` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L649) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1506)

```diff
-           name: "zOffset",
+           name: "invertZ",
```

#### 133. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1510-L1511` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L653-L654) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1510-L1511)

```diff
-             has: xx => "zOffset" in xx,
-             get: xx => xx.zOffset,
+             has: ee => "invertZ" in ee,
+             get: ee => ee.invertZ,
```

#### 134. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1513` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L656) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1513)

```diff
-               xx.zOffset = Hx
+               ee.invertZ = Me
```

#### 135. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1517` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L660) · [Before (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1517)

```diff
-         }, pH, EH), (0, rx.h)(null, null, Ex, {
+         }, FM, gM), (0, Be.j)(null, null, ae, {
```

#### 136. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1519` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L662) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1519)

```diff
-           name: "zOffsetUnits",
+           name: "lodLevelInAlpha",
```

#### 137. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1523-L1524` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L666-L667) · [Before (L1523-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1523-L1524)

```diff
-             has: xx => "zOffsetUnits" in xx,
-             get: xx => xx.zOffsetUnits,
+             has: ee => "lodLevelInAlpha" in ee,
+             get: ee => ee.lodLevelInAlpha,
```

#### 138. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1526` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L669) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1526)

```diff
-               xx.zOffsetUnits = Hx
+               ee.lodLevelInAlpha = Me
```

#### 139. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1530` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L673) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1530)

```diff
-         }, RH, UH), (0, rx.h)(null, null, Lx, {
+         }, UM, KM), (0, Be.j)(null, null, le, {
```

#### 140. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1532` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L675) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1532)

```diff
-           name: "_isVertexOutputInvariant",
+           name: "isRenderTarget",
```

#### 141. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1536-L1537` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L679-L680) · [Before (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1536-L1537)

```diff
-             has: xx => "_isVertexOutputInvariant" in xx,
-             get: xx => xx._isVertexOutputInvariant,
+             has: ee => "isRenderTarget" in ee,
+             get: ee => ee.isRenderTarget,
```

#### 142. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1539` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L682) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1539)

```diff
-               xx._isVertexOutputInvariant = Hx
+               ee.isRenderTarget = Me
```

#### 143. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1549-L1555` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L692) · [Before (L1549-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1549-L1555)

```diff
-       })(), xx.TriangleFillMode = 0, xx.WireFrameFillMode = 1, xx.PointFillMode = 2, xx.PointListDrawMode = 3, xx.LineListDrawMode = 4, xx.LineLoopDrawMode = 5, xx.LineStripDrawMode = 6, xx.TriangleStripDrawMode = 7, xx.TriangleFanDrawMode = 8, xx.ClockWiseSideOrientation = 0, xx … [truncated]
-         xx._FresnelDirtyCallBack(Hx), xx._MiscDirtyCallBack(Hx)
-       }, xx._TextureAndMiscDirtyCallBack = Hx => {
-         xx._TextureDirtyCallBack(Hx), xx._MiscDirtyCallBack(Hx)
-       }, xx._DirtyCallbackArray = [], xx._RunDirtyCallBacks = Hx => {
-         for (const Ox of xx._DirtyCallbackArray) Ox(Hx)
-       }, xx
+       })(), ee.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ee
```

#### 144. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1557` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L694) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1557)

```diff
-     Object.getOwnPropertyDescriptor(fx.prototype, "pluginManager") || Object.defineProperty(fx.prototype, "pluginManager", (0, Ax.f)("Material", "pluginManager"))
+     (Ke = de.prototype).forceSphericalPolynomialsRecompute ?? (Ke.forceSphericalPolynomialsRecompute = (0, ie.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(de.prototype, "sphericalPolynomial") || Object.defineProperty(de.prototype, "sph … [truncated]
```

#### 145. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1559` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L696) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1559)

```diff
-   43087: (xx, Hx, Ox) => {
+   43489: (ee, Me, Pe) => {
```

#### 146. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1732-L1748` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L699) · [Before (L1732-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1732-L1748)

```diff
-       db: () => Tx,
-       eb: () => Mx,
-       f: () => zx,
-       g: () => ox,
-       i: () => Ax,
-       ib: () => qx,
-       j: () => fx,
-       k: () => ux,
-       lb: () => Lx,
-       m: () => tx,
-       ob: () => Vx,
-       q: () => jx,
-       qb: () => gx,
-       tb: () => Bx,
-       u: () => Nx,
-       wb: () => Zx,
- ... (1 more removed lines; see GitHub link above)
+       d: () => Ze
```

#### 147. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1750-L1806` → after: `L701-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L701-L711) · [Before (L1750-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1750-L1806)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(39456),
-       hx = Ox(42968),
-       cx = Ox(43085),
-       Jx = Ox(43087);
- 
-     function tx(xx, Hx, Ox) {
-       if (!xx || xx.LOGARITHMICDEPTH || xx.indexOf && xx.indexOf("LOGARITHMICDEPTH") >= 0) {
-         const xx = Ox.activeCamera;
-         1 === xx.mode && rx.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Hx.setFloat("logarithmicDepthConstant", 2 / (Math.log(xx.maxZ + 1) / Math.LN2))
-       }
-     }
-     const Sx = {
-         r: 0,
-         g: 0,
-         b: 0
- ... (41 more removed lines; see GitHub link above)
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39579),
+       Ne = Pe(39549),
+       Qe = Pe(43001),
+       Fe = Pe(39593),
+       ge = Pe(42895),
+       Ue = Pe(42909),
+       Ke = Pe(43107),
+       ke = Pe(40253),
+       ie = Pe(43072);
```

#### 148. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1809-L1973` → after: `L714-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L714-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L714-L737) · [Before (L1809-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1809-L1973)

```diff
-       const Ox = xx.morphTargetManager;
-       xx && Ox && Hx.setFloatArray("morphTargetInfluences", Ox.influences)
-     }
- 
-     function Nx(xx, Hx) {
-       Hx.bindToEffect(xx, "Scene")
-     }
- 
-     function Ax(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Sx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Dx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         ox = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
- ... (149 more removed lines; see GitHub link above)
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Be = Me.width,
+         fe = Me.height;
+       if (ee instanceof Float32Array) {
+         let Me = ee.byteLength / ee.BYTES_PER_ELEMENT;
+         const Pe = new Uint8Array(Me);
+         for (; --Me >= 0;) {
+           let Be = ee[Me];
+           Be < 0 ? Be = 0 : Be > 1 && (Be = 1), Pe[Me] = 255 * Be
+         }
+         ee = Pe
+       }
+       const Ee = document.createElement("canvas");
+       Ee.width = Be, Ee.height = fe;
+       const Ne = Ee.getContext("2d");
+       if (!Ne) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1976-L2014` → after: `L740-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L740-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L740-L746) · [Before (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L1976-L2014)

```diff
-     function sx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
-         hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (Hx && Jx.b.ReflectionTextureEnabled) {
-         if (!Hx.isReadyOrNotBlocking()) return !1;
-         Ox._needNormals = !0, Ox.REFLECTION = !0, Ox.GAMMAREFLECTION = Hx.gammaSpace, Ox.RGBDREFLECTION = Hx.isRGBD, Ox.LODINREFLECTIONALPHA = Hx.lodLevelInAlpha, Ox.LINEARSPECULARREFLECTION = Hx.linearSpecularLOD, Ox.USEIRRADIANCEMAP = !1, Ox.LODBASEDMICROSFURACE = xx.rj().getCa … [truncated]
-         const cx = xx.rj();
-         switch (rx && Kx > 0 ? (Ox.NUM_SAMPLES = "" + Kx, cx._features.needTypeSuffixInShaderConstants && (Ox.NUM_SAMPLES = Ox.NUM_SAMPLES + "u"), Ox.REALTIME_FILTERING = !0, xx.iblCdfGenerator && (Ox.IBL_CDF_FILTERING = !0)) : Ox.REALTIME_FILTERING = !1, Ox.INVERTCUBICMAP = 6 == … [truncated]
-           case 0:
-             Ox.REFLECTIONMAP_EXPLICIT = !0;
-             break;
-           case 2:
-             Ox.REFLECTIONMAP_PLANAR = !0;
-             break;
-           case 4:
- ... (23 more removed lines; see GitHub link above)
+     function me(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Be = ee.getInternalTexture();
+       if (!Be) return null;
+       const fe = ee._readPixelsSync(Me, Pe);
+       return fe ? de(fe, ee.getSize(), Be.invertY) : null
```

#### 150. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2016-L2035` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L748-L754) · [Before (L2016-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2016-L2035)

```diff
- 
-     function nx(xx, Hx, Ox, rx, Kx, cx, Jx) {
-       switch (Jx.needNormals = !0, void 0 === Kx["LIGHT" + rx] && (Jx.needRebuild = !0), Kx["LIGHT" + rx] = !0, Kx["SPOTLIGHT" + rx] = !1, Kx["HEMILIGHT" + rx] = !1, Kx["POINTLIGHT" + rx] = !1, Kx["DIRLIGHT" + rx] = !1, Kx["AREALIGHT" + rx] = !1, Kx["CLUSTLIGHT" + rx] = !1, Ox.pr … [truncated]
-         case hx.e.FALLOFF_GLTF:
-           Kx["LIGHT_FALLOFF_GLTF" + rx] = !0;
-           break;
-         case hx.e.FALLOFF_PHYSICAL:
-           Kx["LIGHT_FALLOFF_PHYSICAL" + rx] = !0;
-           break;
-         case hx.e.FALLOFF_STANDARD:
-           Kx["LIGHT_FALLOFF_STANDARD" + rx] = !0
-       }
-       if (cx && !Ox.specular.equalsFloats(0, 0, 0) && (Jx.specularEnabled = !0), Kx["SHADOW" + rx] = !1, Kx["SHADOWCSM" + rx] = !1, Kx["SHADOWCSMDEBUG" + rx] = !1, Kx["SHADOWCSMNUM_CASCADES" + rx] = !1, Kx["SHADOWCSMUSESHADOWMAXZ" + rx] = !1, Kx["SHADOWCSMNOBLEND" + rx] = !1, Kx[ … [truncated]
-         const Hx = Ox.getShadowGenerator(xx.activeCamera) ?? Ox.getShadowGenerator();
-         if (Hx) {
-           const xx = Hx.getShadowMap();
- ... (4 more removed lines; see GitHub link above)
+     async function Oe(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Be = ee.getInternalTexture();
+       if (!Be) return null;
+       const fe = await ee.readPixels(Me, Pe);
+       return fe ? de(fe, ee.getSize(), Be.invertY) : null
```

#### 151. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2037-L2048` → after: `L756-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L756-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L756-L789) · [Before (L2037-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2037-L2048)

```diff
- 
-     function lx(xx, Hx, Ox, rx, Kx) {
-       let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         tx = function(xx, Hx) {
-           let Ox = !1;
-           if (xx.activeCamera) {
-             const rx = Hx.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               Kx = Hx.CAMERA_PERSPECTIVE ? 1 : 0,
-               hx = 1 === xx.activeCamera.mode ? 1 : 0,
-               cx = 0 === xx.activeCamera.mode ? 1 : 0;
-             (rx ^ hx || Kx ^ cx) && (Hx.CAMERA_ORTHOGRAPHIC = 1 === hx, Hx.CAMERA_PERSPECTIVE = 1 === cx, Ox = !0)
+     var Re = Pe(43442),
+       ue = Pe(43032);
+     let Ze = (() => {
+         var ee;
+         let Me, Pe, de, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe = Qe.b,
+           we = [],
+           Je = [],
+           Xe = [],
+           le = [],
+           Ge = [],
+           Ve = [],
+           ye = [],
+           Le = [],
+           Ce = [],
+           We = [],
+           Ye = [],
+ ... (18 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2050-L2081` → after: `L791-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L791-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L791-L851) · [Before (L2050-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2050-L2081)

```diff
-           return Ox
-         }(xx, rx);
-       !1 !== hx && (tx = (0, cx.j)(Ox, xx, rx)), rx.DEPTHPREPASS !== !Hx.getColorWrite() && (rx.DEPTHPREPASS = !rx.DEPTHPREPASS, tx = !0), rx.INSTANCES !== Kx && (rx.INSTANCES = Kx, tx = !0), rx.THIN_INSTANCES !== Jx && (rx.THIN_INSTANCES = Jx, tx = !0), tx && rx.markAsUnprocesse … [truncated]
-     }
-     const ex = 40,
-       px = 64,
-       Ex = new WeakMap,
-       Rx = new WeakSet;
- 
-     function Ux(xx, Hx, Ox, Kx) {
-       let hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         Jx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!Hx._areAttributesDirty && Hx._needNormals === Hx._normals && Hx._needUVs === Hx._uvs) return !1;
-       Hx._normals = Hx._needNormals, Hx._uvs = Hx._needUVs, Hx.NORMAL = Hx._needNormals && xx.isVerticesDataPresent("normal"), Hx._needNormals && xx.isVerticesDataPresent("tangent") && (Hx.TANGENT = !0);
-       for (let rx = 1; rx <= 6; ++rx) Hx["UV" + rx] = !!Hx._needUVs && xx.isVerticesDataPresent(`uv${1===rx?"":rx}`);
- ... (16 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
+           }
+           get mimeType() {
+             return this._mimeType
+           }
+           set isBlocking(ee) {
+             this._isBlocking = ee
+           }
+           get isBlocking() {
+             return this._isBlocking
+           }
+           get invertY() {
+             return this._invertY
+           }
+           constructor(Me, Pe, fe, Ne) {
+ ... (45 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2083-L2092` → after: `L853-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L853-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L853-L900) · [Before (L2083-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2083-L2092)

```diff
-             const cx = !0 === Hx.MULTIVIEW,
-               Jx = 2 * Hx.BonesPerMesh + (cx ? 1 : 0);
-             if (Ex.get(xx.skeleton) !== Jx) {
-               Ex.set(xx.skeleton, Jx);
-               const Ox = Kx.rj().getCaps().maxVertexUniformVectors;
-               if (Ox && !Rx.has(xx.skeleton)) {
-                 const Kx = 4 * Hx.BonesPerMesh,
-                   hx = cx ? px : ex,
-                   Jx = Math.max(Ox - hx, 0);
-                 (Kx > Jx || cx && 3 * Kx > Ox) && (Rx.add(xx.skeleton), rx.d.Warn(`Skeleton "${xx.skeleton.name}": ${xx.skeleton.bones.length} bones stored as vertex uniforms use ${Kx} of ~${Jx} usable uniform vectors${cx?" (multiview)":""} on a device reporting ${Ox}. This can e … [truncated]
+           }
+           updateURL(ee) {
+             let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               Pe = arguments.length > 2 ? arguments[2] : void 0,
+               Be = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.oW().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Me, this._forcedExtension = Be, this.delayLoadState = 4;
+             const fe = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               fe ? fe() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Pe && Pe()
+             }, this.delayLoad()
+           }
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const ee = this.oW();
+             if (!ee) return;
+             let Me = this.url;
+ ... (32 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2096-L2325` → after: `L907-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L907-L922) · [Before (L2096-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2096-L2325)

```diff
-         } else Hx.NUM_BONE_INFLUENCERS = 0, Hx.BonesPerMesh = 0, void 0 !== Hx.BONETEXTURE && (Hx.BONETEXTURE = !1)
-       }(xx, Hx), hx && function(xx, Hx) {
-         const Ox = xx.morphTargetManager;
-         Ox ? (Hx.MORPHTARGETS_UV = Ox.supportsUVs && Hx.UV1, Hx.MORPHTARGETS_UV2 = Ox.supportsUV2s && Hx.UV2, Hx.MORPHTARGETS_TANGENT = Ox.supportsTangents && Hx.TANGENT, Hx.MORPHTARGETS_NORMAL = Ox.supportsNormals && Hx.NORMAL, Hx.MORPHTARGETS_POSITION = Ox.supportsPositions, Hx … [truncated]
-       }(xx, Hx), Jx && function(xx, Hx) {
-         const Ox = xx.bakedVertexAnimationManager;
-         Hx.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Ox || !Ox.isEnabled)
-       }(xx, Hx), !0
-     }
- 
-     function qx(xx, Hx) {
-       if (xx.activeCamera) {
-         const Ox = Hx.MULTIVIEW;
-         Hx.MULTIVIEW = null !== xx.activeCamera.outputRenderTarget && xx.activeCamera.outputRenderTarget.getViewCount() > 1, Hx.MULTIVIEW != Ox && Hx.markAsUnprocessed()
-       }
-     }
- ... (214 more removed lines; see GitHub link above)
+           clone() {
+             const Me = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return ue.e.Clone((() => new ee(this._texture ? this._texture.url : null, this.oW(), Me)), this)
```

#### 155. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2327-L2333` → after: `L924-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L924-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L924-L935) · [Before (L2327-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2327-L2333)

```diff
-         }
-         static extractMinAndMax(xx, Hx, Ox, rx, Kx, hx) {
-           for (let cx = Hx, Jx = Hx * rx; cx < Hx + Ox; cx++, Jx += rx) {
-             const Hx = xx[Jx],
-               Ox = xx[Jx + 1],
-               rx = xx[Jx + 2];
-             Kx.minimizeInPlaceFromFloats(Hx, Ox, rx), hx.maximizeInPlaceFromFloats(Hx, Ox, rx)
+           serialize() {
+             const Me = this.name;
+             ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const Pe = super.serialize(ee._SerializeInternalTextureUniqueId);
+             if (!Pe) return null;
+             if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Pe.base64String = this._buffer, Pe.name = Pe.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const ee = this.mimeType || "image/png";
+               Pe.base64String = `data:${ee};base64,${(0,ie.k)(this._buffer)}`
+             } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Pe.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? me(this) : Oe(this));
+             return Pe.invertY = this._invertY, Pe.samplingMode = this.samplingMode, Pe._creationFlags = this._creationFlags, Pe._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (Pe.internalTextureUniqueId = this._texture?.uniqueId), Pe.internalTexture … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2335-L2379` → after: `L937-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L937-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L937-L1228) · [Before (L2335-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2335-L2379)

```diff
-         }
-       }, (() => {
-         const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hx = [hx.i.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
-         }))], Ox = [hx.i.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, rx.h)(xx, null, Hx, {
-           kind: "method",
-           name: "extractMinAndMaxIndexed",
-           static: !0,
-           private: !1,
-           access: {
-             has: xx => "extractMinAndMaxIndexed" in xx,
-             get: xx => xx.extractMinAndMaxIndexed
-           },
- ... (29 more removed lines; see GitHub link above)
+           getClassName() {
+             return "Texture"
+           }
+           dispose() {
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+           }
+           static Parse(Me, Pe, Be) {
+             if (Me.customType) {
+               const ee = Ke.c.Instantiate(Me.customType).Parse(Me, Pe, Be);
+               return Me.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Me.samplingMode && ee.updateSamplingMode(Me.samplingMode), ee
+             }
+             if (Me.isCube && !Me.isRenderTarget) return ee._CubeTextureParser(Me, Pe, Be);
+             const fe = void 0 !== Me.internalTextureUniqueId;
+             if (!Me.name && !Me.isRenderTarget && !fe) return null;
+             let Ee;
+             if (fe) {
+ ... (276 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2381-L2389` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1230-L1231) · [Before (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2381-L2389)

```diff
-     function tx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         hx = arguments.length > 4 ? arguments[4] : void 0;
-       const Jx = new Kx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         tx = new Kx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return hx || (hx = 3), cx.extractMinAndMax(xx, Hx, Ox, hx, Jx, tx), rx && (Jx.x -= Jx.x * rx.x + rx.y, Jx.y -= Jx.y * rx.x + rx.y, Jx.z -= Jx.z * rx.x + rx.y, tx.x += tx.x * rx.x + rx.y, tx.y += tx.y * rx.x + rx.y, tx.z += tx.z * rx.x + rx.y), {
-         minimum: Jx,
-         maximum: tx
-       }
+     function re() {
+       Se || (Se = !0, (0, Fe.h)("BABYLON.Texture", Ze), ue.e._TextureParser = Ze.Parse)
```

#### 158. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2392` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1234) · [Before (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2392)

```diff
-   43047: (xx, Hx, Ox) => {
+   43028: (ee, Me, Pe) => {
```

#### 159. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2394` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1236) · [Before (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2394)

```diff
-       e: () => Dx
+       b: () => Be
```

#### 160. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2403-L2506` → after: `L1239-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1239-L1240) · [Before (L2403-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2403-L2506)

```diff
-       get materialDefines() {
-         const xx = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof xx ? null : xx
-       }
-       set materialDefines(xx) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = xx
-       }
-       _getDrawWrapper(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         xx = xx ?? this._engine.currentRenderPassId;
-         let Ox = this._drawWrappers[xx];
-         return !Ox && Hx && (this._drawWrappers[xx] = Ox = new tx.b(this._mesh.qL().rj())), Ox
-       }
-       _removeDrawWrapper(xx) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[xx]?.dispose(Hx), this._drawWrappers[xx] = void 0
- ... (88 more removed lines; see GitHub link above)
+       constructor(ee, Me) {
+         this.width = ee, this.height = Me
```

#### 161. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2508-L2510` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1242-L1243) · [Before (L2508-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2508-L2510)

```diff
-       updateBoundingInfo(xx) {
-         let Hx = this.Kw();
-         return Hx || (this.refreshBoundingInfo(), Hx = this.Kw()), Hx && Hx.update(xx), this
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 162. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2512-L2514` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1245-L1246) · [Before (L2512-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2512-L2514)

```diff
-       isInFrustum(xx) {
-         const Hx = this.Kw();
-         return !!Hx && Hx.isInFrustum(xx, this._mesh.cullingStrategy)
+       getClassName() {
+         return "Size"
```

#### 163. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2516-L2518` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1248-L1250) · [Before (L2516-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2516-L2518)

```diff
-       isCompletelyInFrustum(xx) {
-         const Hx = this.Kw();
-         return !!Hx && Hx.isCompletelyInFrustum(xx)
+       getHashCode() {
+         let ee = 0 | this.width;
+         return ee = 397 * ee ^ this.height, ee
```

#### 164. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2520-L2521` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1252-L1253) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2520-L2521)

```diff
-       render(xx) {
-         return this._renderingMesh.render(this, xx, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
+       tV(ee) {
+         this.width = ee.width, this.height = ee.height
```

#### 165. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2523-L2534` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1255-L1256) · [Before (L2523-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2523-L2534)

```diff
-       _getLinesIndexBuffer(xx, Hx) {
-         if (!this._linesIndexBuffer) {
-           const Ox = 6 * Math.floor(this.indexCount / 3),
-             rx = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(Ox) : new Uint16Array(Ox);
-           let Kx = 0;
-           if (0 === xx.length)
-             for (let xx = this.indexStart; xx < this.indexStart + this.indexCount; xx += 3) rx[Kx++] = xx, rx[Kx++] = xx + 1, rx[Kx++] = xx + 1, rx[Kx++] = xx + 2, rx[Kx++] = xx + 2, rx[Kx++] = xx;
-           else
-             for (let Hx = this.indexStart; Hx < this.indexStart + this.indexCount; Hx += 3) rx[Kx++] = xx[Hx], rx[Kx++] = xx[Hx + 1], rx[Kx++] = xx[Hx + 1], rx[Kx++] = xx[Hx + 2], rx[Kx++] = xx[Hx + 2], rx[Kx++] = xx[Hx];
-           this._linesIndexBuffer = Hx.createIndexBuffer(rx), this._linesIndexCount = rx.length
-         }
-         return this._linesIndexBuffer
+       FPe(ee, Me) {
+         return this.width = ee, this.height = Me, this
```

#### 166. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2536-L2538` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1258-L1259) · [Before (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2536-L2538)

```diff
-       canIntersects(xx) {
-         const Hx = this.Kw();
-         return !!Hx && xx.intersectsBox(Hx.boundingBox)
+       set(ee, Me) {
+         return this.FPe(ee, Me)
```

#### 167. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2540-L2554` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1261-L1262) · [Before (L2540-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2540-L2554)

```diff
-       intersects(xx, Hx, Ox, rx, Kx) {
-         const hx = this.Sj();
-         if (!hx) return null;
-         let cx = 3,
-           Jx = !1;
-         switch (hx.fillMode) {
-           case 3:
-           case 5:
-           case 6:
-           case 8:
-             return null;
-           case 7:
-             cx = 1, Jx = !0
-         }
-         return 4 === hx.fillMode ? Ox.length ? this._intersectLines(xx, Hx, Ox, this._mesh.intersectionThreshold, rx) : this._intersectUnIndexedLines(xx, Hx, Ox, this._mesh.intersectionThreshold, rx) : !Ox.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(xx, Hx … [truncated]
+       multiplyByFloats(ee, Me) {
+         return new Be(this.width * ee, this.height * Me)
```

#### 168. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2556-L2564` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1264-L1265) · [Before (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2556-L2564)

```diff
-       _intersectLines(xx, Hx, Ox, rx, Kx) {
-         let cx = null;
-         for (let Jx = this.indexStart; Jx < this.indexStart + this.indexCount; Jx += 2) {
-           const tx = Hx[Ox[Jx]],
-             Sx = Hx[Ox[Jx + 1]],
-             Dx = xx.intersectionSegment(tx, Sx, rx);
-           if (!(Dx < 0) && ((Kx || !cx || Dx < cx.distance) && (cx = new hx.d(null, null, Dx), cx.faceId = Jx / 2, Kx))) break
-         }
-         return cx
+       clone() {
+         return new Be(this.width, this.height)
```

#### 169. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2566-L2599` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1267-L1268) · [Before (L2566-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2566-L2599)

```diff
-       _intersectUnIndexedLines(xx, Hx, Ox, rx, Kx) {
-         let cx = null;
-         for (let Jx = this.verticesStart; Jx < this.verticesStart + this.verticesCount; Jx += 2) {
-           const Ox = Hx[Jx],
-             tx = Hx[Jx + 1],
-             Sx = xx.intersectionSegment(Ox, tx, rx);
-           if (!(Sx < 0) && ((Kx || !cx || Sx < cx.distance) && (cx = new hx.d(null, null, Sx), cx.faceId = Jx / 2, Kx))) break
-         }
-         return cx
-       }
-       _intersectTriangles(xx, Hx, Ox, rx, Kx, hx, cx) {
-         let Jx = null,
-           tx = -1;
-         for (let Sx = this.indexStart; Sx < this.indexStart + this.indexCount - (3 - rx); Sx += rx) {
-           tx++;
-           const rx = Ox[Sx],
- ... (18 more removed lines; see GitHub link above)
+       equals(ee) {
+         return !!ee && (this.width === ee.width && this.height === ee.height)
```

#### 170. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2601-L2614` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1270-L1271) · [Before (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2601-L2614)

```diff
-       _intersectUnIndexedTriangles(xx, Hx, Ox, rx, Kx) {
-         let hx = null;
-         for (let cx = this.verticesStart; cx < this.verticesStart + this.verticesCount; cx += 3) {
-           const Ox = Hx[cx],
-             Jx = Hx[cx + 1],
-             tx = Hx[cx + 2];
-           if (Kx && !Kx(Ox, Jx, tx, xx, -1, -1, -1)) continue;
-           const Sx = xx.intersectsTriangle(Ox, Jx, tx);
-           if (Sx) {
-             if (Sx.distance < 0) continue;
-             if ((rx || !hx || Sx.distance < hx.distance) && (hx = Sx, hx.faceId = cx / 3, rx)) break
-           }
-         }
-         return hx
+       get surface() {
+         return this.width * this.height
```

#### 171. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2616-L2617` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1273-L1274) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2616-L2617)

```diff
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       static Zero() {
+         return new Be(0, 0)
```

#### 172. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2619-L2626` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1276-L1277) · [Before (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2619-L2626)

```diff
-       clone(xx, Hx) {
-         const Ox = new Dx(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, xx, Hx, !1);
-         if (!this.IsGlobal) {
-           const xx = this.Kw();
-           if (!xx) return Ox;
-           Ox._boundingInfo = new cx.c(xx.minimum, xx.maximum)
-         }
-         return Ox
+       add(ee) {
+         return new Be(this.width + ee.width, this.height + ee.height)
```

#### 173. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2628-L2632` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1279-L1280) · [Before (L2628-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2628-L2632)

```diff
-       dispose() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.qL().rj()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const Hx = this._mesh.YG.indexOf(this);
-         this._mesh.YG.splice(Hx, 1), this.resetDrawCache(void 0, xx)
+       subtract(ee) {
+         return new Be(this.width - ee.width, this.height - ee.height)
```

#### 174. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2634-L2635` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1282-L1283) · [Before (L2634-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2634-L2635)

```diff
-       getClassName() {
-         return "SubMesh"
+       scale(ee) {
+         return new Be(this.width * ee, this.height * ee)
```

#### 175. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2637-L2646` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1285-L1288) · [Before (L2637-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2637-L2646)

```diff
-       static CreateFromIndices(xx, Hx, Ox, rx, Kx) {
-         let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           cx = Number.MAX_VALUE,
-           Jx = -Number.MAX_VALUE;
-         const tx = (Kx || rx).thx();
-         for (let Sx = Hx; Sx < Hx + Ox; Sx++) {
-           const xx = tx[Sx];
-           xx < cx && (cx = xx), xx > Jx && (Jx = xx)
-         }
-         return new Dx(xx, cx, Jx - cx + 1, Hx, Ox, rx, Kx, hx)
+       static Lerp(ee, Me, Pe) {
+         const fe = ee.width + (Me.width - ee.width) * Pe,
+           Ee = ee.height + (Me.height - ee.height) * Pe;
+         return new Be(fe, Ee)
```

#### 176. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L2648` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/304.js#L1290) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/304.js#L2648)

```diff
-     }(rx = Dx.prototype).projectToRef ?? (rx.projectToRef = (0, Sx.j)("SubMesh", "projectToRef"))
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   54943: (xx, Hx, Ox) => {
+   43251: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L188` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L9-L15) · [Before (L8-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L8-L188)

```diff
-     class rx {}
-     rx.AUTOSAMPLERSUFFIX = "Sampler", rx.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", rx.ALPHA_DISABLE = 0, rx.ALPHA_ADD = 1, rx.ALPHA_COMBINE = 2, rx.ALPHA_SUBTRACT = 3, rx.ALPHA_MULTIPLY = 4, rx.ALPHA_MAXIMIZED = 5, rx.ALPHA_ONEONE = 6, rx.ALPHA_PREMULTIPLIED = 7, rx.ALPH … [truncated]
-   },
-   54921: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => tx
-     });
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(39428),
-       cx = Ox(43013),
-       Jx = Ox(42992);
-     let tx = (() => {
-       var xx;
-       let Hx, Ox, tx, Sx, Dx = cx.e,
-         ox = [];
- ... (165 more removed lines; see GitHub link above)
+     var Be = Pe(41287),
+       fe = Pe(43032),
+       Ee = Pe(43218),
+       Ne = {};
+     class Qe {
+       constructor(ee) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L190-L191` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L17-L19) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L190-L191)

```diff
-       updateMipLevel(xx, Hx) {
-         this._getEngine().updateRawTexture(this._texture, xx, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Hx), this._waitingForData = !1
+       add(ee) {
+         const Me = ee.getSimpleName();
+         this.attached[Me] ? Be.d.Warn("camera input of type " + Me + " already exists on camera") : (this.attached[Me] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L193-L196` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L21-L25) · [Before (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L193-L196)

```diff
-       clone() {
-         if (!this._texture) return super.clone();
-         const xx = new Kx(null, this.getSize().width, this.getSize().height, this.format, this.qL(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
-         return xx._texture = this._texture, this._texture.incrementReferences(), xx
+       remove(ee) {
+         for (const Me in this.attached) {
+           const Pe = this.attached[Me];
+           if (Pe === ee) return Pe.detachControl(), Pe.camera = null, delete this.attached[Me], void this.rebuildInputCheck()
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L198-L199` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L27-L31) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L198-L199)

```diff
-       isReady() {
-         return super.isReady() && !this._waitingForData
+       removeByType(ee) {
+         for (const Me in this.attached) {
+           const Pe = this.attached[Me];
+           Pe.getClassName() === ee && (Pe.detachControl(), Pe.camera = null, delete this.attached[Me], this.rebuildInputCheck())
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L201-L202` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L33-L37) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L201-L202)

```diff
-       static CreateLuminanceTexture(xx, Hx, Ox, rx) {
-         return new Kx(xx, Hx, Ox, 1, rx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       _addCheckInputs(ee) {
+         const Me = this.checkInputs;
+         return () => {
+           Me(), ee()
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L204-L205` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L39-L40) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L204-L205)

```diff
-       static CreateLuminanceAlphaTexture(xx, Hx, Ox, rx) {
-         return new Kx(xx, Hx, Ox, 2, rx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       attachInput(ee) {
+         this.attachedToElement && ee.attachControl(this.noPreventDefault)
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L207-L208` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L42-L47) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L207-L208)

```diff
-       static CreateAlphaTexture(xx, Hx, Ox, rx) {
-         return new Kx(xx, Hx, Ox, 0, rx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       attachElement() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           ee = !Ee.d.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
+           for (const Me in this.attached) this.attached[Me].attachControl(ee)
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L210-L211` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L49-L52) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L210-L211)

```diff
-       static CreateRGBTexture(xx, Hx, Ox, rx) {
-         return new Kx(xx, Hx, Ox, 4, rx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       detachElement() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Me in this.attached) this.attached[Me].detachControl(), ee && (this.attached[Me].camera = null);
+         this.attachedToElement = !1
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L213-L214` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L54-L59) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L213-L214)

```diff
-       static CreateRGBATexture(xx, Hx, Ox, rx) {
-         return new Kx(xx, Hx, Ox, 5, rx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const ee in this.attached) {
+           const Me = this.attached[ee];
+           Me.checkInputs && (this.checkInputs = this._addCheckInputs(Me.checkInputs.bind(Me)))
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L216-L217` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L61-L62) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L216-L217)

```diff
-       static CreateRGBAStorageTexture(xx, Hx, Ox, rx) {
-         return new Kx(xx, Hx, Ox, 5, rx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L219-L223` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L64-L71) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L219-L223)

```diff
-       static CreateRTexture(xx, Hx, Ox, hx) {
-         let cx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Jx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           tx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rx.c.TRILINEAR_SAMPLINGMODE;
-         return new Kx(xx, Hx, Ox, 6, hx, cx, Jx, tx, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
+       serialize(ee) {
+         const Me = {};
+         for (const Pe in this.attached) {
+           const ee = this.attached[Pe],
+             Be = fe.e.Serialize(ee);
+           Me[ee.getClassName()] = Be
+         }
+         ee.inputsmgr = Me
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L225-L229` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L73-L92) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L225-L229)

```diff
-       static CreateRStorageTexture(xx, Hx, Ox, hx) {
-         let cx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Jx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           tx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rx.c.TRILINEAR_SAMPLINGMODE;
-         return new Kx(xx, Hx, Ox, 6, hx, cx, Jx, tx, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
+       parse(ee) {
+         const Me = ee.inputsmgr;
+         if (Me) {
+           this.clear();
+           for (const ee in Me) {
+             const Pe = Ne[ee];
+             if (Pe) {
+               const Be = Me[ee],
+                 Ee = fe.e.Parse((() => new Pe), Be, null);
+               this.add(Ee)
+             }
+           }
+         } else
+           for (const Pe in this.attached) {
+             const Me = Ne[this.attached[Pe].getClassName()];
+             if (Me) {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L233-L240` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L96) · [Before (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L233-L240)

```diff
-   54982: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => rx.e
-     });
-     var rx = Ox(43186);
-     (0, rx.f)()
-   },
-   54926: (xx, Hx, Ox) => {
+   43926: (ee, Me, Pe) => {
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L242` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L98) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L242)

```diff
-       d: () => rx.c
+       d: () => Ze
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L244-L245` → after: `L100-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L100-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L100-L466) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L244-L245)

```diff
-     var rx = Ox(43206);
-     (0, rx.d)()
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(42909),
+       Ne = Pe(39549),
+       Qe = Pe(43001),
+       Fe = Pe(43489),
+       ge = Pe(39593),
+       Ue = Pe(39579),
+       Ke = Pe(43032),
+       ke = Pe(42853),
+       ie = Pe(41287),
+       de = Pe(43056),
+       me = Pe(40391),
+       Oe = Pe(43094);
+     var Re = Pe(42912);
+     let ue = !1;
+ ... (351 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L247` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L468) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L247)

```diff
-   43206: (xx, Hx, Ox) => {
+   43964: (ee, Me, Pe) => {
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L252-L277` → after: `L472-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L472-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L472-L504) · [Before (L252-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L252-L277)

```diff
-     var rx, Kx, hx = Ox(39555),
-       cx = Ox(42912),
-       Jx = Ox(43156),
-       tx = Ox(43212),
-       Sx = Ox(43039),
-       Dx = Ox(43221),
-       ox = Ox(42595);
-     class ix extends Jx.c {
-       _isShaderMaterial(xx) {
-         return !!xx && "ShaderMaterial" === xx.getClassName()
-       }
-       constructor(xx) {
-         let Hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           rx = arguments.length > 5 ? arguments[5] : void 0,
-           Kx = arguments.length > 6 ? arguments[6] : void 0,
-           Jx = arguments.length > 7 ? arguments[7] : void 0;
- ... (10 more removed lines; see GitHub link above)
+     var Be = Pe(41287),
+       fe = Pe(43489),
+       Ee = Pe(42944),
+       Ne = Pe(42864),
+       Qe = Pe(42853);
+     let Fe = !1;
+     class ge extends fe.d {
+       constructor(ee, Me, Pe) {
+         let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           ge = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
+           Ue = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
+           Ke = arguments.length > 6 ? arguments[6] : void 0;
+         const ke = !Pe || Pe._isScene;
+         super(null, ke ? Pe : Pe?.PO, ke ? !Be : Pe, Ke, ge, void 0, void 0, void 0, void 0, Ue), Fe || (Fe = !0, Ne.ThinEngine.prototype.createDynamicTexture = function(ee, Me, Pe, Be) {
+           const fe = new Qe.b(this, 4);
+           return fe.baseWidth = ee, fe.baseHeight = Me, Pe && (ee = this.needPOTTextures ? (0, Ee.f)(ee, this._caps.maxTextureSize) : ee, Me = this.needPOTTextures ? (0, Ee.f)(Me, this._caps.maxTextureSize) : Me), fe.width = ee, fe.height = Me, fe.isReady = !1, fe.generateMipMaps … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L279-L283` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L506-L508) · [Before (L279-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L279-L283)

```diff
-           this.qL().rj().isWebGPU && !ix.ForceGLSL && (this._shaderLanguage = 1), tx.shaderLanguage = this._shaderLanguage, tx.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([Ox.e(668).then((() => Ox(55959))), Ox.e(674).then((() => Ox(55964)))]) : await Promise.all([Ox.e(650).then((() => Ox(55969))), Ox.e(656).then((() => Ox(55974)))])
-           };
-           const xx = new Dx.u("colorShader", this.qL(), "color", tx, !1);
-           xx.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(xx)
+           this._canvas = ie.createCanvas(1, 1), this._ownCanvas = !0;
+           const ee = Me;
+           ee.width || 0 === ee.width ? this._texture = ie.createDynamicTexture(ee.width, ee.height, Be, ge) : this._texture = ie.createDynamicTexture(Me, Me, Be, ge)
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L287-L316` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L514) · [Before (L287-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L287-L316)

```diff
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(xx) {
-         const Hx = this.material;
-         if (Hx === xx) return;
-         const Ox = Hx && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(xx), Ox && Hx?.dispose()
-       }
-       _setInternalMaterial(xx) {
-         this._setMaterial(xx), this.material && (this.material.fillMode = Sx.b.LineListDrawMode, this.material.disableLighting = !0)
-       }
-       get checkCollisions() {
-         return !1
- ... (14 more removed lines; see GitHub link above)
+         return "DynamicTexture"
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L318-L321` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L516-L517) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L318-L321)

```diff
-       _draw(xx, Hx, Ox) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const rx = this.qL().rj();
-         return this._unIndexed ? rx.drawArraysType(Sx.b.LineListDrawMode, xx.verticesStart, xx.verticesCount, Ox) : rx.drawElementsType(Sx.b.LineListDrawMode, xx.indexStart, xx.indexCount, Ox), this
+       get canRescale() {
+         return !0
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L323-L325` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L519-L520) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L323-L325)

```diff
-       dispose(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Hx) && this.material?.dispose(!1, !1, !0), super.dispose(xx)
+       _recreate(ee) {
+         this._canvas.width = ee.width, this._canvas.height = ee.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(ee.width, ee.height, this._generateMipMaps, this.samplingMode)
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L327-L334` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L522-L524) · [Before (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L327-L334)

```diff
-       clone(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Ox = arguments.length > 2 ? arguments[2] : void 0;
-         if (Hx && void 0 === Hx._addToSceneRootNodes) {
-           const Ox = Hx;
-           return Ox.source = this, new ix(xx, this.qL(), Ox.parent, Ox.source, Ox.doNotCloneChildren)
-         }
-         return new ix(xx, this.qL(), Hx, this, Ox)
+       scale(ee) {
+         const Me = this.getSize();
+         Me.width *= ee, Me.height *= ee, this._recreate(Me)
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L336-L342` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L526-L528) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L336-L342)

```diff
-       createInstance(xx) {
-         const Hx = new Xx(xx, this);
-         if (this.yV) {
-           Hx.yV = {};
-           for (const xx in this.yV) Hx.yV[xx] = this.yV[xx]
-         }
-         return Hx
+       scaleTo(ee, Me) {
+         const Pe = this.getSize();
+         Pe.width = ee, Pe.height = Me, this._recreate(Pe)
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L344-L345` → after: `L530-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L530-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L530-L540) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L344-L345)

```diff
-       serialize(xx) {
-         super.serialize(xx), xx.color = this.color.Jhx(), xx.alpha = this.alpha
+       getContext() {
+         return this._context
+       }
+       clear(ee) {
+         const Me = this.getSize();
+         ee && (this._context.fillStyle = ee), this._context.clearRect(0, 0, Me.width, Me.height)
+       }
+       update(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === ee || ee, Me, this._format || void 0, void 0, Pe)
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L347-L349` → after: `L542-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L542-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L542-L575) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L347-L349)

```diff
-       static Parse(xx, Hx) {
-         const Ox = new ix(xx.name, Hx);
-         return Ox.color = hx.e.FromArray(xx.color), Ox.alpha = xx.alpha, Ox
+       drawText(ee, Me, Pe, Be, fe, Ee, Ne) {
+         let Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const Fe = this.getSize();
+         if (Ee && (this._context.fillStyle = Ee, this._context.fillRect(0, 0, Fe.width, Fe.height)), this._context.font = Be, null === Me || void 0 === Me) {
+           const Pe = this._context.measureText(ee);
+           Me = (Fe.width - Pe.width) / 2
+         }
+         if (null === Pe || void 0 === Pe) {
+           const ee = parseInt(Be.replace(/\D/g, ""));
+           Pe = Fe.height / 2 + ee / 3.65
+         }
+         this._context.fillStyle = fe || "", this._context.fillText(ee, Me, Pe), Qe && this.update(Ne)
+       }
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L352-L355` → after: `L578-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L578-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L578-L586) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L352-L355)

```diff
-     ix.ForceGLSL = !1;
-     class Xx extends tx.c {
-       constructor(xx, Hx) {
-         super(xx, Hx), this.intersectionThreshold = Hx.intersectionThreshold
+   },
+   43939: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => fe
+     });
+     var Be = Pe(43489);
+     class fe extends Be.d {
+       get depth() {
+         return this._depth
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L357-L358` → after: `L588-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L588-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L588-L604) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       constructor(ee, Me, Pe, fe, Ee, Ne) {
+         let Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Be.d.TRILINEAR_SAMPLINGMODE,
+           Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           Ke = arguments.length > 10 ? arguments[10] : void 0,
+           ke = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, Ne, !Qe, Fe), this.format = Ee, this._texture = Ne.xd().createRawTexture2DArray(ee, Me, Pe, fe, Ee, Qe, Fe, ge, null, Ue, Ke ?? 0, ke), this._depth = fe, this.is2DArray = !0
+       }
+       update(ee) {
+         this.updateMipLevel(ee, 0)
+       }
+       updateMipLevel(ee, Me) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, Me)
+       }
+       static CreateRGBATexture(ee, Me, Pe, Be, Ee) {
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L361-L365` → after: `L607-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/305.js#L607-L620) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/305.js#L361-L365)

```diff
-     let Ix = !1;
- 
-     function jx() {
-       Ix || (Ix = !0, Jx.c._LinesMeshParser = (xx, Hx) => ix.Parse(xx, Hx))
-     }(rx = ix.prototype).enableEdgesRendering ?? (rx.enableEdgesRendering = (0, ox.j)("LinesMesh", "enableEdgesRendering")), (Kx = Xx.prototype).enableEdgesRendering ?? (Kx.enableEdgesRendering = (0, ox.j)("InstancedLinesMesh", "enableEdgesRendering"))
+   },
+   43936: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Be.d
+     });
+     var Be = Pe(43365);
+     (0, Be.e)()
+   },
+   43098: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Be.d
+     });
+     var Be = Pe(43100);
+     (0, Be.b)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   43221: (xx, Hx, Ox) => {
+   43203: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L6-L11)

```diff
-       d: () => Wx,
-       h: () => Px,
-       k: () => Tx,
-       o: () => ax,
-       s: () => fx,
-       u: () => Ax
+       d: () => ne
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L13-L45` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L8-L41) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L13-L45)

```diff
-     var rx = Ox(42758),
-       Kx = Ox(42849),
-       hx = Ox(39428),
-       cx = Ox(42912),
-       Jx = Ox(43225),
-       tx = Ox(43098),
-       Sx = Ox(42788),
-       Dx = Ox(43093),
-       ox = Ox(39456),
-       ix = Ox(43085),
-       Xx = Ox(43083),
-       Ix = Ox(43113),
-       jx = Ox(39478);
-     const Nx = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39549),
+       Ne = Pe(43212),
+       Qe = Pe(43251),
+       Fe = Pe(43179),
+       ge = Pe(43104);
+     let Ue = (() => {
+       var ee;
+       let Me, Pe, Ne, Qe, Ue, Ke, ke, ie, de, me, Oe, Re = [],
+         ue = [],
+         Ze = [],
+         Se = [],
+         re = [],
+         Ie = [],
+         De = [],
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L47-L133` → after: `L43-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L43-L57) · [Before (L47-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L47-L133)

```diff
-       }
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(xx) {
-         this._shaderPath = xx
-       }
-       get options() {
-         return this._options
-       }
-       get isMultiview() {
-         return this._multiview
-       }
-       getClassName() {
-         return "ShaderMaterial"
-       }
- ... (71 more removed lines; see GitHub link above)
+         attachControl(ee) {
+           ee = ge.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.oW(), this._engine = this._scene.xd(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((Me => {
+             const Pe = Me.event;
+             if (!Pe.metaKey)
+               if (Me.type === Fe.d.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(Pe.keyCode) || -1 !== this.keysDown.indexOf(Pe.keyCode) || -1 !== this.keysLeft.indexOf(Pe.keyCode) || -1 !== this.keysRight.indexOf(Pe.keyCode) || -1 !== this.keysUpward.indexOf(Pe.keyCode) || -1 !== this.keysDownward.indexOf(Pe.key … [truncated]
+                   -1 === this._keys.indexOf(Pe.keyCode) && this._keys.push(Pe.keyCode), ee || Pe.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(Pe.keyCode) || -1 !== this.keysDown.indexOf(Pe.keyCode) || -1 !== this.keysLeft.indexOf(Pe.keyCode) || -1 !== this.keysRight.indexOf(Pe.keyCode) || -1 !== this.keysUpward.indexOf(Pe.keyCode) || -1 !== this.keysDownward.indexOf(P … [truncated]
+               const Me = this._keys.indexOf(Pe.keyCode);
+               Me >= 0 && this._keys.splice(Me, 1), ee || Pe.preventDefault()
+             }
+           })))
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L135-L239` → after: `L59-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L59-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L59-L104) · [Before (L135-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L135-L239)

```diff
-         return this._matrixArrays[xx] = Ox, this
-       }
-       setMatrix3x3(xx, Hx) {
-         return this._checkUniform(xx), this._matrices3x3[xx] = Hx, this
-       }
-       setMatrix2x2(xx, Hx) {
-         return this._checkUniform(xx), this._matrices2x2[xx] = Hx, this
-       }
-       setArray2(xx, Hx) {
-         return this._checkUniform(xx), this._vectors2Arrays[xx] = Hx, this
-       }
-       setArray3(xx, Hx) {
-         return this._checkUniform(xx), this._vectors3Arrays[xx] = Hx, this
-       }
-       setArray4(xx, Hx) {
-         return this._checkUniform(xx), this._vectors4Arrays[xx] = Hx, this
- ... (89 more removed lines; see GitHub link above)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const ee = this.camera,
+               Me = ee.movement.input,
+               Pe = Me.getEntry("keyboard", "translate"),
+               Be = Me.getEntry("keyboard", "rotate"),
+               fe = Be?.sensitivity ?? 1,
+               Ne = ee._localDirection.FPe(0, 0, 0);
+             for (let Ee = 0; Ee < this._keys.length; Ee++) {
+               const Me = this._keys[Ee]; - 1 !== this.keysLeft.indexOf(Me) ? Ne.x -= 1 : -1 !== this.keysUp.indexOf(Me) ? Ne.z += 1 : -1 !== this.keysRight.indexOf(Me) ? Ne.x += 1 : -1 !== this.keysDown.indexOf(Me) ? Ne.z -= 1 : -1 !== this.keysUpward.indexOf(Me) ? Ne.y += 1 : -1 … [truncated]
+             }
+             if (Pe && (0 !== Ne.x || 0 !== Ne.y || 0 !== Ne.z)) {
+               const Me = ee._computeLocalCameraSpeed() * (Pe.sensitivity ?? 1);
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L241-L398` → after: `L106-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L106-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L106-L321) · [Before (L241-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L241-L398)

```diff
-           shaderLanguage: this._options.shaderLanguage,
-           extraInitializationsAsync: this._options.extraInitializationsAsync
-         }, Jx), rx ? Ox.setEffect(dx, ux, this._materialContext) : Wx && Wx.setEffect(dx, ux), this._onEffectCreatedObservable && (Nx.effect = dx, Nx.subMesh = Ox ?? xx?.YG[0] ?? null, this._onEffectCreatedObservable.notifyObservers(Nx))), Wx._wasPreviouslyUsingInstances = !!Hx,  … [truncated]
-       }
-       bindOnlyWorldMatrix(xx, Hx) {
-         const Ox = Hx ?? this.getEffect();
-         if (!Ox) return;
-         const rx = this._options.uniforms; - 1 !== rx.indexOf("world") && Ox.setMatrix("world", xx);
-         const Kx = this.qL(); - 1 !== rx.indexOf("worldView") && (xx.multiplyToRef(Kx.getViewMatrix(), this._cachedWorldViewMatrix), Ox.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== rx.indexOf("worldViewProjection") && (xx.multiplyToRef(Kx.getTransformMatrix(), thi … [truncated]
-       }
-       bindForSubMesh(xx, Hx, Ox) {
-         this.bind(xx, Hx, Ox._drawWrapperOverride?.effect, Ox)
-       }
-       bind(xx, Hx, Ox, rx) {
-         const Kx = rx && this._storeEffectOnSubMeshes,
-           hx = Ox ?? (Kx ? rx.effect : this.getEffect());
- ... (142 more removed lines; see GitHub link above)
+           metadata: Ee
+         }, Re, ue), (0, Be.j)(null, null, Pe, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "keysUpward" in ee,
+             get: ee => ee.keysUpward,
+             set: (ee, Me) => {
+               ee.keysUpward = Me
+             }
+           },
+           metadata: Ee
+         }, Ze, Se), (0, Be.j)(null, null, Ne, {
+           kind: "field",
+ ... (200 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L401-L470` → after: `L325-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L325-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L325-L450) · [Before (L401-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L401-L470)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(xx, Hx, Ox)
-       }
-       serialize() {
-         const xx = rx.c.Serialize(this);
-         let Hx;
-         for (Hx in xx.customType = "BABYLON.ShaderMaterial", xx.uniqueId = this.uniqueId, xx.options = this._options, xx.shaderPath = this._shaderPath, xx.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, xx.stencil = this.stencil.serialize(), xx.textures = {}, this._texture … [truncated]
-         for (Hx in xx.textureArrays = {}, this._textureArrays) {
-           xx.textureArrays[Hx] = [];
-           const Ox = this._textureArrays[Hx];
-           for (let rx = 0; rx < Ox.length; rx++) xx.textureArrays[Hx].push(Ox[rx].serialize())
-         }
-         for (Hx in xx.ints = {}, this._ints) xx.ints[Hx] = this._ints[Hx];
-         for (Hx in xx.uints = {}, this._uints) xx.uints[Hx] = this._uints[Hx];
-         for (Hx in xx.floats = {}, this._floats) xx.floats[Hx] = this._floats[Hx];
-         for (Hx in xx.floatsArrays = {}, this._floatsArrays) xx.floatsArrays[Hx] = this._floatsArrays[Hx];
-         for (Hx in xx.colors3 = {}, this._colors3) {
- ... (54 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const ge = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Me = [(0, fe.L)()], Pe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "buttons" in ee,
+             get: ee => ee.buttons,
+ ... (110 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L473-L479` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L797-L798) · [Before (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L473-L479)

```diff
-       for (cx in xx.colors3Arrays) {
-         const Hx = xx.colors3Arrays[cx].reduce(((xx, Hx, Ox) => (Ox % 3 === 0 ? xx.push([Hx]) : xx[xx.length - 1].push(Hx), xx)), []).map((xx => ({
-           r: xx[0],
-           g: xx[1],
-           b: xx[2]
-         })));
-         Kx.setColor3Array(cx, Hx)
+       addKeyboard() {
+         return this.add(new Ue), this
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L481-L488` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L800-L802) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L481-L488)

```diff
-       for (cx in xx.colors4) {
-         const Hx = xx.colors4[cx];
-         Kx.setColor4(cx, {
-           r: Hx[0],
-           g: Hx[1],
-           b: Hx[2],
-           a: Hx[3]
-         })
+       addMouse() {
+         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new ie(ee), this.add(this._mouseInput)), this
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L490-L497` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L804-L805) · [Before (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L490-L497)

```diff
-       for (cx in xx.colors4Arrays) {
-         const Hx = xx.colors4Arrays[cx].reduce(((xx, Hx, Ox) => (Ox % 4 === 0 ? xx.push([Hx]) : xx[xx.length - 1].push(Hx), xx)), []).map((xx => ({
-           r: xx[0],
-           g: xx[1],
-           b: xx[2],
-           a: xx[3]
-         })));
-         Kx.setColor4Array(cx, Hx)
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L499-L504` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L807-L808) · [Before (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L499-L504)

```diff
-       for (cx in xx.vectors2) {
-         const Hx = xx.vectors2[cx];
-         Kx.setVector2(cx, {
-           x: Hx[0],
-           y: Hx[1]
-         })
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new Re, this.add(this._mouseWheelInput)), this
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L506-L512` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L810-L811) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L506-L512)

```diff
-       for (cx in xx.vectors3) {
-         const Hx = xx.vectors3[cx];
-         Kx.setVector3(cx, {
-           x: Hx[0],
-           y: Hx[1],
-           z: Hx[2]
-         })
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L514-L521` → after: `L813-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L813-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L813-L817) · [Before (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L514-L521)

```diff
-       for (cx in xx.vectors4) {
-         const Hx = xx.vectors4[cx];
-         Kx.setVector4(cx, {
-           x: Hx[0],
-           y: Hx[1],
-           z: Hx[2],
-           w: Hx[3]
-         })
+       addTouch() {
+         return this.add(new ue), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L523-L569` → after: `L819-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/306.js#L819-L1033) · [Before (L523-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/306.js#L523-L569)

```diff
-       for (cx in xx.quaternions) Kx.setQuaternion(cx, hx.f.FromArray(xx.quaternions[cx]));
-       for (cx in xx.matrices) Kx.setMatrix(cx, hx.b.FromArray(xx.matrices[cx]));
-       const tx = Kx;
-       for (cx in xx.matrixArray) tx._matrixArrays[cx] = new Float32Array(xx.matrixArray[cx]);
-       for (cx in xx.matrices3x3) Kx.setMatrix3x3(cx, xx.matrices3x3[cx]);
-       for (cx in xx.matrices2x2) Kx.setMatrix2x2(cx, xx.matrices2x2[cx]);
-       for (cx in xx.vectors2Arrays) Kx.setArray2(cx, xx.vectors2Arrays[cx]);
-       for (cx in xx.vectors3Arrays) Kx.setArray3(cx, xx.vectors3Arrays[cx]);
-       for (cx in xx.vectors4Arrays) Kx.setArray4(cx, xx.vectors4Arrays[cx]);
-       for (cx in xx.quaternionsArrays) Kx.setArray4(cx, xx.quaternionsArrays[cx]);
-       return Kx
-     }
-     async function Tx(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((Kx, hx) => {
-         const cx = new Sx.c;
- ... (31 more removed lines; see GitHub link above)
+     }(Ze = De.prototype).addDeviceOrientation ?? (Ze.addDeviceOrientation = (0, Ie.g)("FreeCameraInputsManager", "addDeviceOrientation")), (Se = De.prototype).addVirtualJoystick ?? (Se.addVirtualJoystick = (0, Ie.g)("FreeCameraInputsManager", "addVirtualJoystick")), (re = De.prot … [truncated]
+     var be = Pe(42912),
+       ve = Pe(39593);
+     let ne = (() => {
+         var ee;
+         let Me, Pe, Qe, Fe, Ue = Ne.c,
+           Ke = [],
+           ke = [],
+           ie = [],
+           de = [],
+           me = [],
+           Oe = [],
+           Re = [],
+           ue = [];
+         return ee = class extends Ue {
+           get angularSensibility() {
+ ... (199 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   43236: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => MO
+   43268: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => ke
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L154` → after: `L8-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L8-L121) · [Before (L8-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L8-L154)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1271),
-       hx = Ox.n(Kx);
-     const cx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Jx = 3e3;
- 
-     function tx(xx) {
-       return xx.down && xx.inPlay && !xx.bound
-     }
- 
-     function Sx(xx, Hx) {
-       let Ox = 0,
-         rx = xx.length;
-       for (; Ox < rx;) {
-         const Kx = Ox + rx >> 1;
-         xx[Kx].atMs <= Hx ? Ox = Kx + 1 : rx = Kx
- ... (131 more removed lines; see GitHub link above)
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39549),
+       Ne = Pe(39674),
+       Qe = Pe(43225),
+       Fe = Pe(43134),
+       ge = Pe(39593),
+       Ue = Pe(43197),
+       Ke = Pe(43032);
+     let ke = (() => {
+       var ee, Me;
+       let Pe, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be = Qe.c,
+         ve = [],
+         ne = [],
+         Ae = [],
+         ae = [],
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L156-L173` → after: `L123-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L123-L125) · [Before (L156-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L156-L173)

```diff
-         }), [xx])
-       }(Hx, dx, zx), (0, rx.useEffect)((() => {
-         const xx = zx.current,
-           Hx = new ResizeObserver((() => {
-             Yx(xx.clientWidth)
-           }));
-         return Hx.observe(xx), () => {
-           Hx.disconnect()
-         }
-       }), []);
-       const bx = (0, rx.useMemo)((() => 0 === Wx ? null : function(xx, Hx, Ox) {
-           const rx = Math.max(1, Math.min(Ox, Math.floor(Hx.durationMs / Ix))),
-             Kx = Hx.durationMs / rx,
-             hx = new Array(rx).fill(0);
-           for (const cx of xx) Hx.contains(cx.atMs) && hx[Math.min(rx - 1, Math.floor(Hx.toPosition(cx.atMs) / Kx))]++;
-           return {
- ... (2 more removed lines; see GitHub link above)
+           if (this.transferTexturesToEffect(Pe, Ee), Me.shadowsEnabled && this.shadowEnabled && fe) {
+             const ee = this.getShadowGenerator(Me.activeCamera) ?? this.getShadowGenerator();
+             ee && (ee.bindShadowLight(Ee, Pe), Qe = !0)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L175-L204` → after: `L127-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L127-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L127-L162) · [Before (L175-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L175-L204)

```diff
-         }(Ox, ix, Math.round(Wx))), [Ox, ix, Wx]),
-         Mx = Hx.lowFps,
-         Qx = (0, rx.useMemo)((() => null === bx ? null : (xx, Hx, Ox, rx) => {
-           ! function(xx, Hx, Ox, rx, Kx, hx) {
-             xx.clearRect(0, 0, Ox, rx);
-             const cx = Ox / Hx.fps.length;
-             Hx.fps.forEach(((Hx, Ox) => {
-               if (null === Hx) return;
-               const Jx = Math.max(1, Math.min(Hx, jx) / jx * rx);
-               xx.fillStyle = Hx < Kx ? hx.lowFps : hx.fps, xx.fillRect(Ox * cx, rx - Jx, Math.max(1, cx), Jx)
-             }))
-           }(xx, bx, Hx, Ox, Mx, {
-             fps: Tx(rx, "--brv-fps"),
-             lowFps: Tx(rx, "--brv-low-fps")
-           })
-         }), [bx, Mx]),
- ... (14 more removed lines; see GitHub link above)
+           Qe ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+         }
+         getClassName() {
+           return "Light"
+         }
+         toString(ee) {
+           let Me = "Name: " + this.name;
+           if (Me += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let Pe = 0; Pe < this.animations.length; Pe++) Me += ", animation[0]: " + this.animations[Pe].toString(ee);
+           return Me
+         }
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.mG() || this._resyncMeshes()
+         }
+         qD(ee) {
+           super.qD(ee), this._resyncMeshes()
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L206-L219` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L164) · [Before (L206-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L206-L219)

```diff
-           }(Kx.keys, ix, Math.max(1, Math.round(Wx)));
-           return (Hx, Ox, rx, Kx) => {
-             ! function(xx, Hx, Ox, rx, Kx) {
-               xx.clearRect(0, 0, Ox, rx);
-               const hx = Ox / Hx.presses.length;
-               Hx.presses.forEach(((Ox, cx) => {
-                 if (0 === Ox) return;
-                 const Jx = Hx.unbound[cx] > 0;
-                 xx.globalAlpha = Jx ? 1 : Math.min(1, .35 + .15 * Ox), xx.fillStyle = Jx ? Kx.unbound : Kx.presses, xx.fillRect(cx * hx, 0, Math.max(Jx ? 2 : 1, hx), rx)
-               })), xx.globalAlpha = 1
-             }(Hx, xx, Ox, rx, {
-               presses: Tx(Kx, "--brv-key-press"),
-               unbound: Tx(Kx, "--brv-key-unbound")
-             })
+             this._shadowGenerators = null
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L221-L232` → after: `L166-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L166-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L166-L190) · [Before (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L221-L232)

```diff
-         }), [Kx, ix, Wx]),
-         sx = (0, rx.useMemo)((() => function(xx) {
-           const Hx = [];
-           for (const rx of xx) {
-             var Ox;
-             if (!tx(rx)) continue;
-             let xx = Hx.at(-1);
-             (void 0 === xx || rx.atMs - xx.endMs > Jx) && (xx = {
-               startMs: rx.atMs,
-               endMs: rx.atMs,
-               counts: new Map
-             }, Hx.push(xx)), xx.endMs = rx.atMs, xx.counts.set(rx.code, (null !== (Ox = xx.counts.get(rx.code)) && void 0 !== Ox ? Ox : 0) + 1)
+           if (this.oW().stopAnimation(this), this._parentContainer) {
+             const ee = this._parentContainer.lights.indexOf(this);
+             ee > -1 && this._parentContainer.lights.splice(ee, 1), this._parentContainer = null
+           }
+           for (const Pe of this.oW().meshes) Pe._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.oW().removeLight(this), super.dispose(ee, Me)
+         }
+         getTypeID() {
+           return 0
+         }
+         getScaledIntensity() {
+           return this._photometricScale * this.intensity
+         }
+         clone(Me) {
+           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const Be = ee.GetConstructorFromName(this.getTypeID(), Me, this.oW());
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L234-L243` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L192-L211) · [Before (L234-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L234-L243)

```diff
-           return Hx.map((xx => {
-             let {
-               startMs: Hx,
-               endMs: Ox,
-               counts: rx
-             } = xx;
-             return {
-               startMs: Hx,
-               endMs: Ox,
-               keys: [...rx].sort(ox)
+           if (this.includedOnlyMeshes.length > 0) {
+             ee.includedOnlyMeshesIds = [];
+             for (const Me of this.includedOnlyMeshes) ee.includedOnlyMeshesIds.push(Me.id)
+           }
+           return Ke.e.AppendSerializedAnimations(this, ee), ee.OO = this.serializeAnimationRanges(), ee.isEnabled = this.isEnabled(), ee
+         }
+         static GetConstructorFromName(ee, Me, Pe) {
+           const Be = Qe.c.Construct("Light_Type_" + ee, Me, Pe);
+           return Be || null
+         }
+         static Parse(Me, Pe) {
+           let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+           const fe = ee.GetConstructorFromName(Me.type, Me.name, Pe);
+           if (!fe) return null;
+           const Ee = Ke.e.Parse(fe, Me, Pe, Be);
+           if (Me.excludedMeshesIds && (Ee._excludedMeshesIds = Me.excludedMeshesIds), Me.includedOnlyMeshesIds && (Ee._includedOnlyMeshesIds = Me.includedOnlyMeshesIds), void 0 !== Me.parentId && (Ee._waitingParentId = Me.parentId), void 0 !== Me.parentInstanceIndex && (Ee._waiti … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L245-L253` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L213) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L245-L253)

```diff
-           }))
-         }(Kx.keys.filter((xx => ix.contains(xx.atMs))))), [Kx.keys, ix]),
-         nx = xx => ix.toPosition(xx) / Gx * 100,
-         lx = xx => nx(xx) / 100 * Wx,
-         ex = xx => {
-           const Hx = zx.current.getBoundingClientRect();
-           return {
-             px: xx - Hx.left,
-             positionMs: Math.max(0, Math.min(Hx.width, xx - Hx.left)) / Hx.width * Gx
+             Qe.c.ParseAnimationRanges(Ee, Me, Pe)
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L255-L303` → after: `L215-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L215-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L215-L275) · [Before (L255-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L255-L303)

```diff
-         },
-         px = null === Fx || 0 === Wx ? null : {
-           px: Fx,
-           positionMs: Math.max(0, Math.min(Wx, Fx)) / Wx * Gx
-         },
-         Ex = null === px || null === bx ? null : function(xx, Hx) {
-           const Ox = Math.max(0, Math.min(xx.fps.length - 1, Math.floor(Hx / xx.bucketMs))),
-             rx = xx.fps[Ox];
-           return null === rx ? null : Math.round(rx)
-         }(bx, px.positionMs),
-         Rx = null !== px && Sx.some((xx => px.px >= lx(xx.startMs) && px.px < lx(xx.endMs))),
-         Ux = null === px ? void 0 : hx.find((xx => {
-           var Hx;
-           return px.px >= lx(xx.atMs) - Ax && px.px <= lx(null !== (Hx = xx.endMs) && void 0 !== Hx ? Hx : xx.atMs) + Ax
-         })),
-         qx = null === px ? void 0 : sx.find((xx => px.px >= lx(xx.startMs) - Ax && px.px <= lx(xx.endMs) + Ax));
- ... (33 more removed lines; see GitHub link above)
+           return Me.autoAnimate && Pe.beginAnimation(Ee, Me.autoAnimateFrom, Me.autoAnimateTo, Me.autoAnimateLoop, Me.autoAnimateSpeed || 1), void 0 !== Me.isEnabled && Ee.qD(Me.isEnabled), Ee._onParsed(Me, Pe, Be), Ee
+         }
+         _onParsed(ee, Me) {}
+         _hookArrayForExcluded(ee) {
+           var Me = this;
+           const Pe = ee.push;
+           ee.push = function() {
+             for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
+             const Ne = Pe.apply(ee, fe);
+             if (Me._clusteredContainer) return Ne;
+             for (const ee of fe) ee._resyncLightSource(Me);
+             return Ne
+           };
+           const Be = ee.splice;
+           ee.splice = (Me, Pe) => {
+             const fe = Be.call(ee, Me, Pe ?? ee.length);
+ ... (45 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L305-L312` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L277-L288) · [Before (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L305-L312)

```diff
-             }, xx.startMs)
-           })), Sx.map((xx => {
-             const Hx = nx(xx.startMs);
-             return (0, Nx.jsx)("div", {
-               className: "brv-seekbar-video-gap",
-               style: {
-                 left: `${Hx}%`,
-                 width: nx(xx.endMs) - Hx + "%"
+               break;
+             case ee.LIGHTTYPEID_DIRECTIONALLIGHT:
+               switch (Be) {
+                 case ee.INTENSITYMODE_ILLUMINANCE:
+                   Me = 1;
+                   break;
+                 case ee.INTENSITYMODE_LUMINANCE: {
+                   let ee = this.radius;
+                   ee = Math.max(ee, .001);
+                   Me = 2 * Math.PI * (1 - Math.cos(ee));
+                   break
+                 }
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L314-L320` → after: `L290-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L290-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L290-L348) · [Before (L314-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L314-L320)

```diff
-             }, xx.startMs)
-           })), (0, Nx.jsx)("div", {
-             className: "brv-seekbar-progress"
-           }), null !== px && (0, Nx.jsx)("div", {
-             className: "brv-seekbar-hover",
-             style: {
-               left: px.px
+               break;
+             case ee.LIGHTTYPEID_HEMISPHERICLIGHT:
+             case ee.LIGHTTYPEID_RECT_AREALIGHT:
+               Me = 1
+           }
+           return Me
+         }
+         _reorderLightsInScene() {
+           const ee = this.oW();
+           0 != this._renderPriority && (ee.requireLightSorting = !0), this.oW().sortLightsByPriority()
+         }
+         areLightTexturesReady() {
+           return !0
+         }
+         _isReady() {
+           return !0
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L347-L370` → after: `L351-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L351-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L351-L473) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L347-L370)

```diff
-           children: [fx(px.positionMs), null !== Ex && ` \xb7 ${Dx.fps(Ex)}`, void 0 !== Ux && ` \xb7 ${ax(Ux,Dx)}`, Rx && ` \xb7 ${Dx.videoGap}`, void 0 !== qx && ` \xb7 ${Dx.unboundKeys((Lx=qx.keys,Lx.map((xx=>{let[Hx,Ox]=xx;return Ox>1?`${Xx(Hx)} \xd7${Ox}`:Xx(Hx)})).join(", " … [truncated]
-         })]
-       });
-       var Lx
-     }
-     var Wx = Ox(5775),
-       Yx = Ox(1360),
-       Fx = Ox(5656),
-       ux = Ox(1636),
-       dx = Ox(1778),
-       Gx = Ox(1641),
-       bx = Ox(7818),
-       Mx = Ox(6288),
-       Qx = Ox(6279);
-     const mx = [.5, 1, 2, 4, 8, 16];
-     var sx = Ox(43245);
- ... (8 more removed lines; see GitHub link above)
+           metadata: Me
+         }, ye, Le), (0, Be.j)(null, null, Pe, {
+           kind: "field",
+           name: "diffuse",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "diffuse" in ee,
+             get: ee => ee.diffuse,
+             set: (ee, Me) => {
+               ee.diffuse = Me
+             }
+           },
+           metadata: Me
+         }, ne, Ae), (0, Be.j)(null, null, ke, {
+           kind: "field",
+ ... (107 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L372-L374` → after: `L475-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L475-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L475-L488) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L372-L374)

```diff
-       }
-       return Ox
-     }
+       })(), ee.FALLOFF_DEFAULT = Ue.e.FALLOFF_DEFAULT, ee.FALLOFF_PHYSICAL = Ue.e.FALLOFF_PHYSICAL, ee.FALLOFF_GLTF = Ue.e.FALLOFF_GLTF, ee.FALLOFF_STANDARD = Ue.e.FALLOFF_STANDARD, ee.LIGHTMAP_DEFAULT = Ue.e.LIGHTMAP_DEFAULT, ee.LIGHTMAP_SPECULAR = Ue.e.LIGHTMAP_SPECULAR, ee.LIG … [truncated]
+     })()
+   },
+   43225: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ke
+     });
+     var Be = Pe(43010),
+       fe = Pe(39549),
+       Ee = Pe(43017),
+       Ne = Pe(39579),
+       Qe = Pe(39574),
+       Fe = Pe(42895),
+       ge = Pe(43032);
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L376-L388` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L490-L491) · [Before (L376-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L376-L388)

```diff
-       constructor(xx) {
-         this.bN = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.bN = nx(xx), this.positionStarts = [];
-         let Hx = 0;
-         for (const Ox of this.bN) this.positionStarts.push(Hx), Hx += Ox.endMs - Ox.startMs;
-         this.durationMs = Hx
-       }
-       get startMs() {
-         var xx, Hx;
-         return null !== (xx = null === (Hx = this.bN[0]) || void 0 === Hx ? void 0 : Hx.startMs) && void 0 !== xx ? xx : 0
-       }
-       get endMs() {
-         var xx, Hx;
-         return null !== (xx = null === (Hx = this.bN.at(-1)) || void 0 === Hx ? void 0 : Hx.endMs) && void 0 !== xx ? xx : 0
+       constructor() {
+         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Ne.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L390-L393` → after: `L493-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L493-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L493-L508) · [Before (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L390-L393)

```diff
-       toPosition(xx) {
-         for (let Hx = 0; Hx < this.bN.length; Hx++) {
-           const Ox = this.bN[Hx];
-           if (xx < Ox.endMs) return this.positionStarts[Hx] + Math.max(0, xx - Ox.startMs)
+     }
+     let Ke = (() => {
+       var ee;
+       let Me, Pe, Ke, ke, ie, de = [],
+         me = [],
+         Oe = [],
+         Re = [],
+         ue = [],
+         Ze = [],
+         Se = [],
+         re = [],
+         Ie = [],
+         De = [];
+       return ee = class {
+         static AddNodeConstructor(ee, Me) {
+           this._NodeConstructors[ee] = Me
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L395-L409` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L510-L512) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(xx) {
-         const Hx = Math.max(0, Math.min(this.durationMs, xx));
-         for (let Ox = this.bN.length - 1; Ox >= 0; Ox--)
-           if (Hx >= this.positionStarts[Ox]) return this.bN[Ox].startMs + (Hx - this.positionStarts[Ox]);
-         return this.startMs
-       }
-       contains(xx) {
-         return this.bN.some((Hx => xx >= Hx.startMs && xx < Hx.endMs))
-       }
-       nextPlayableTime(xx) {
-         for (const Hx of this.bN) {
-           if (xx < Hx.startMs) return Hx.startMs;
-           if (xx < Hx.endMs) return xx
+         static Construct(ee, Me, Pe, Be) {
+           const fe = this._NodeConstructors[ee];
+           return fe ? fe(Me, Pe, Be) : null
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L411-L478` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L514-L515) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function ex(xx) {
-       return [...xx].sort(((xx, Hx) => xx.startMs - Hx.startMs))
-     }
- 
-     function px(xx, Hx) {
-       let Ox = 1 / 0,
-         rx = -1 / 0;
-       const Kx = xx => {
-         Ox = Math.min(Ox, xx), rx = Math.max(rx, xx)
-       };
-       for (const hx of [...xx.videoSegments, ...xx.telemetryChunks]) Kx(hx.startMs), Kx(hx.endMs);
-       for (const hx of xx.domEvents) Kx(Hx.toEpoch(hx.timestamp));
- ... (52 more removed lines; see GitHub link above)
+         set accessibilityTag(ee) {
+           this._accessibilityTag = ee, this.onAccessibilityTagChangedObservable.notifyObservers(ee)
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L480-L689` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L517-L518) · [Before (L480-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L480-L689)

```diff
-         this.samples.sort(((xx, Hx) => xx.domMs - Hx.domMs))
-       }
-       toEpoch(xx) {
-         return xx + this.offsetAtDom(xx)
-       }
-       toDom(xx) {
-         return xx - this.offsetAtDom(xx)
-       }
-       offsetAtDom(xx) {
-         var Hx, Ox;
-         let rx = 0,
-           Kx = this.samples.length - 1;
-         for (; rx < Kx;) {
-           const Hx = Math.ceil((rx + Kx) / 2);
-           this.samples[Hx].domMs <= xx ? rx = Hx : Kx = Hx - 1
-         }
- ... (194 more removed lines; see GitHub link above)
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L691-L696` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L520-L521) · [Before (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L691-L696)

```diff
-       }
-       replaceUrls(xx) {
-         this.urls.reset(rH(xx));
-         for (const Hx of this.chunks) {
-           const Ox = xx.find((xx => xx.startMs === Hx.chunk.startMs && xx.endMs === Hx.chunk.endMs));
-           void 0 !== Ox && (Hx.chunk = Ox, "failed" === Hx.status && (Hx.status = "idle"))
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L698-L740` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L523-L533) · [Before (L698-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L698-L740)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(xx) {
-         var Hx;
-         if (void 0 === xx.sequence) return null !== (Hx = xx.url) && void 0 !== Hx ? Hx : null;
-         const Ox = this.urls.get(xx.sequence);
-         return "string" === typeof Ox ? null : Ox.url
-       }
-       startLoad(xx, Hx, Ox) {
-         xx.status = "loading", xx.attempts++, this.loading++, Ox(Hx).then((Hx => {
-           this.destroyed || (xx.status = "loaded", xx.telemetry = Hx, this.merge(), this.onLoaded())
-         })).catch((Hx => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${xx.chunk.startMs}-${xx.chunk.endMs}.`, Hx), xx.status = xx.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (27 more removed lines; see GitHub link above)
+         set doNotSerialize(ee) {
+           this._nodeDataStorage._doNotSerialize = ee
+         }
+         mG() {
+           return this._nodeDataStorage._isDisposed
+         }
+         set parent(ee) {
+           if (this._parentNode === ee) return;
+           const Me = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const Me = this._parentNode._children.indexOf(this); - 1 !== Me && this._parentNode._children.splice(Me, 1), ee || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L742-L857` → after: `L535-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L535-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L535-L562) · [Before (L742-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L742-L857)

```diff
-         }(HH(xx.telemetry), xx.endMs)));
-         this.merged = HH(Ox), this.hidden = Ox.flatMap(((Hx, Ox) => function(xx, Hx) {
-           const Ox = [];
-           let rx = null;
-           for (const {
-               atMs: Kx,
-               event: hx
-             }
-             of xx.events) "hidden" === hx && null === rx ? rx = Kx : "visible" === hx && null !== rx && (Ox.push({
-             startMs: rx,
-             endMs: Kx
-           }), rx = null);
-           return null !== rx && Ox.push({
-             startMs: rx,
-             endMs: Hx
-           }), nx(Ox)
- ... (100 more removed lines; see GitHub link above)
+           this._parentNode = ee, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Me || this._removeFromSceneRootNodes()), this … [truncated]
+         }
+         get parent() {
+           return this._parentNode
+         }
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
+         }
+         set inheritVisibility(ee) {
+           this._nodeDataStorage._inheritVisibility = ee
+         }
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+         }
+         set isVisible(ee) {
+           this._nodeDataStorage._isVisible = ee
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L859-L905` → after: `L564-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L564-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L564-L667) · [Before (L859-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L859-L905)

```diff
-           return nx(Kx).filter((xx => xx.endMs - xx.startMs >= rx))
-         }(this.activityTimes, Hx, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(xx) {
-           const {
-             timeline: Hx
-           } = xx;
-           return [...Cx(xx.domEvents, xx.domClock), ...xx.telemetry.events.filter((xx => {
-             let {
-               event: Hx
-             } = xx;
-             return "contextLost" === Hx
-           })).map((xx => {
-             let {
-               atMs: Hx
-             } = xx;
-             return {
-               kind: "graphicsCrash",
- ... (31 more removed lines; see GitHub link above)
+         }
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
+         }
+         set animationPropertiesOverride(ee) {
+           this._animationPropertiesOverride = ee
+         }
+         getClassName() {
+           return "Node"
+         }
+         set onDispose(ee) {
+           this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
+         }
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
+         }
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L908-L919` → after: `L670-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L670-L676) · [Before (L908-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L908-L919)

```diff
-       }
-       settle(xx) {
-         const Hx = xx.iframe.contentDocument;
-         if (null === Hx || void 0 === Hx || !Hx.documentElement.classList.contains("rrweb-paused")) return;
-         const Ox = xx.getMetaData().startTime + xx.getCurrentTime();
-         ! function(xx, Hx, Ox, rx) {
-           for (const Kx of xx) {
-             const xx = Kx.effect,
-               hx = Ox.get(Hx.getId(xx.target)),
-               cx = void 0 === hx ? 1 / 0 : rx - hx,
-               Jx = Math.min(Math.max(cx, Number(Kx.currentTime)), Number(xx.getComputedTiming().endTime));
-             Number.isFinite(Jx) && (Kx.currentTime = Jx)
+         qD(ee) {
+           if (this._nodeDataStorage._isEnabled === ee) return;
+           const Me = this._hasEffectiveEnabledStateObservers(),
+             Pe = Me ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = ee, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ee), Me) {
+             const ee = this.isEnabled();
+             ee !== Pe && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ee)
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L921-L931` → after: `L678-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L678-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L678-L688) · [Before (L921-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L921-L931)

```diff
-         }(Hx.getAnimations(), xx.getMirror(), this.addedAt, Ox)
-       }
-       record(xx) {
-         if (xx.type === sx.b.FullSnapshot) this.addedAt.clear();
-         else if (xx.type === sx.b.IncrementalSnapshot && xx.data.source === sx.f.Mutation) {
-           for (const {
-               id: Hx
-             }
-             of xx.data.removes) this.addedAt.delete(Hx);
-           for (const {
-               node: Hx
+         }
+         isDescendantOf(ee) {
+           return !!this.parent && (this.parent === ee || this.parent.isDescendantOf(ee))
+         }
+         _getDescendants(ee) {
+           let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Pe = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let Be = 0; Be < this._children.length; Be++) {
+               const fe = this._children[Be];
+               Pe && !Pe(fe) || ee.push(fe), Me || fe._getDescendants(ee, !1, Pe)
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L935-L1161` → after: `L691-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L691-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L691-L709) · [Before (L935-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L935-L1161)

```diff
-       }
-     }
-     const tH = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       SH = new Set(["srcset", "imagesrcset"]),
-       DH = new Set(["to", "from", "by", "values"]),
-       oH = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       iH = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       XH = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       IH = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       jH = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       NH = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       AH = /^data:image\/(?!svg)/i,
-       fH = "about:invalid";
- 
-     function TH(xx, Hx) {
-       let {
- ... (211 more removed lines; see GitHub link above)
+         getDescendants(ee, Me) {
+           const Pe = [];
+           return this._getDescendants(Pe, ee, Me), Pe
+         }
+         getChildMeshes(ee, Me) {
+           const Pe = [];
+           return this._getDescendants(Pe, ee, (ee => (!Me || Me(ee)) && void 0 !== ee.cullingStrategy)), Pe
+         }
+         getChildren(ee) {
+           let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(Me, ee)
+         }
+         _setReady(ee) {
+           ee !== this._nodeDataStorage._isReady && (ee ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
+         }
+         getAnimationByName(ee) {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1164-L1352` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L713-L716) · [Before (L1164-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1164-L1352)

```diff
-       }(xx, Ox);
-       let hx = null;
-       for (const [Jx, tx] of Object.entries(Kx)) {
-         const xx = EH(tx, Jx, Ox);
-         xx !== tx && (hx ??= {
-           ...Kx
-         }, hx[Jx] = xx)
-       }
-       const {
-         id: cx
-       } = Kx;
-       if (null !== Ox.pointer && "number" === typeof cx && Ox.styleTextIds.has(cx))
-         for (const Jx of ["textContent", "value"]) {
-           const xx = Kx[Jx],
-             Hx = "string" === typeof xx ? lH(xx, Ox.pointer) : xx;
-           Hx !== xx && (hx ??= {
- ... (173 more removed lines; see GitHub link above)
+         createAnimationRange(Me, Pe, Be) {
+           if (!this._ranges[Me]) {
+             this._ranges[Me] = ee._AnimationRangeFactory(Me, Pe, Be);
+             for (let ee = 0, fe = this.animations.length; ee < fe; ee++) this.animations[ee] && this.animations[ee].createRange(Me, Pe, Be)
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1355-L1453` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L719-L722) · [Before (L1355-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1355-L1453)

```diff
-       })()))), rx.slice(0, Kx)
-     }
- 
-     function gH(xx) {
-       const Hx = [];
-       let Ox = 0;
-       for (const Dx of xx) Hx.push(Ox), Ox += Dx.byteLength;
-       let rx = 0;
-       const Kx = Ox => {
-           for (; Hx[rx] > Ox;) rx--;
-           for (; rx + 1 < Hx.length && Hx[rx + 1] <= Ox;) rx++;
-           return xx[rx][Ox - Hx[rx]]
-         },
-         hx = xx => Kx(xx) * 2 ** 24 + 65536 * Kx(xx + 1) + 256 * Kx(xx + 2) + Kx(xx + 3);
-       let cx = 0,
-         Jx = !1,
- ... (83 more removed lines; see GitHub link above)
+         deleteAnimationRange(ee) {
+           let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let Pe = 0, Be = this.animations.length; Pe < Be; Pe++) this.animations[Pe] && this.animations[Pe].deleteRange(ee, Me);
+           this._ranges[ee] = null
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1455-L1490` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L724-L725) · [Before (L1455-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1455-L1490)

```diff
-       }
-       return null
-     }
- 
-     function HO(xx, Hx) {
-       return (Hx - xx.startMs) / 1e3
-     }
- 
-     function OO(xx) {
-       return Math.max(.4, .1 * xx)
-     }
- 
-     function rO(xx) {
-       return Math.max(.0625, Math.min(16, xx))
-     }
-     class KO {
- ... (20 more removed lines; see GitHub link above)
+         getAnimationRange(ee) {
+           return this._ranges[ee] || null
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1492-L1520` → after: `L727-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L727-L736) · [Before (L1492-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1492-L1520)

```diff
-       }
-       failedAt(xx) {
-         const Hx = xO(this.segments, xx);
-         return null !== Hx && this.failed.has(Hx.sequence)
-       }
-       replaceSegments(xx, Hx) {
-         for (const Ox of this.slots.values()) this.release(Ox);
-         this.slots.clear(), this.failed.clear(), this.segments = vH(xx), this.segmentUrls.reset(this.segments), this.still = Hx
-       }
-       update(xx) {
-         var Hx, Ox;
-         this.segmentUrls.update(this.segments, xx, this.clock.speed);
-         const rx = xO(this.segments, xx),
-           Kx = function(xx, Hx) {
-             const Ox = xx.find((xx => xx.startMs > Hx));
-             return void 0 === Ox ? null : Ox.startMs - Hx <= ("parts" in Ox ? 15e3 : 8e3) ? Ox : null
- ... (13 more removed lines; see GitHub link above)
+         clone(Me, Pe, Be) {
+           const fe = ge.e.Clone((() => new ee(Me, this.oW())), this);
+           if (Pe && (fe.parent = Pe), !Be) {
+             const ee = this.getDescendants(!0);
+             for (let Pe = 0; Pe < ee.length; Pe++) {
+               const Be = ee[Pe];
+               Be.clone(Me + "." + Be.name, fe)
+             }
+           }
+           return fe
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1522-L1536` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L738-L742) · [Before (L1522-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1522-L1536)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: xx,
-           sumAbsDriftMs: Hx,
-           maxAbsDriftMs: Ox,
-           withinOneFrame: rx,
-           seeks: Kx
-         } = this.stats;
-         return {
-           frames: xx,
-           meanAbsDriftMs: 0 === xx ? 0 : Hx / xx,
-           maxAbsDriftMs: Ox,
-           withinOneFrame: 0 === xx ? 1 : rx / xx,
-           seeks: Kx
+         getAnimationRanges() {
+           const ee = [];
+           let Me;
+           for (Me in this._ranges) ee.push(this._ranges[Me]);
+           return ee
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1538-L1545` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L744-L746) · [Before (L1538-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1538-L1545)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         beginAnimation(ee, Me, Pe, Be) {
+           const fe = this.getAnimationRange(ee);
+           return fe ? this._scene.beginAnimation(this, fe.from, fe.to, Me, Pe, Be) : null
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1547-L1589` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L748-L754) · [Before (L1547-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1547-L1589)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const xx of this.slots.values()) this.release(xx);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(xx, Hx) {
-         const {
-           video: Ox
-         } = xx;
-         if (Ox.seeking) return;
-         const {
-           playing: rx,
-           speed: Kx
- ... (27 more removed lines; see GitHub link above)
+         serializeAnimationRanges() {
+           const ee = [];
+           for (const Me in this._ranges) {
+             const Pe = this._ranges[Me];
+             if (!Pe) continue;
+             const Be = {};
+             Be.name = Me, Be.from = Pe.from, Be.to = Pe.to, ee.push(Be)
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1591-L1626` → after: `L756-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L756-L765) · [Before (L1591-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1591-L1626)

```diff
-         }({
-           targetS: Hx,
-           currentS: Ox.currentTime,
-           playing: hx,
-           speed: Kx,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === cx.kind) {
-           const Hx = this.seekLatencyS * Kx,
-             Jx = rx ? hx ? Math.min(Hx, OO(Kx) / 2) : Hx : 0;
-           xx.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, hx && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Ox.currentTime = Math.max(0, cx.mediaTimeS + Jx)
-         } else "rate" === cx.kind && Math.abs(Ox.playbackRate - cx.playbackRate) > .001 && (Ox.playbackRate = cx.playbackRate);
-         hx && Ox.paused && Ox.currentTime < Ox.duration ? (Ox.playbackRate = rO(Kx), Ox.play().catch((xx => {
-           console.warn("Replay video refused to play.", xx)
-         }))) : hx || Ox.paused || Ox.pause()
-       }
- ... (20 more removed lines; see GitHub link above)
+           return ee
+         }
+         computeWorldMatrix(ee) {
+           return this._worldMatrix || (this._worldMatrix = fe.e.Identity()), this._worldMatrix
+         }
+         dispose(ee) {
+           let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !ee) {
+             const Pe = this.getDescendants(!0);
+             for (const Be of Pe) Be.dispose(ee, Me)
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1628-L1679` → after: `L767-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L767-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L767-L797) · [Before (L1628-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1628-L1679)

```diff
-         })), Kx.addEventListener("loadeddata", (() => {
-           this.slots.get(xx.sequence) === hx && this.failed.delete(xx.sequence)
-         })), Kx.addEventListener("error", (() => {
-           this.slots.get(xx.sequence) === hx && (console.error(`Replay video segment ${xx.sequence} failed to load.`, Kx.error), this.markFailed(xx))
-         })), this.watchFrames(hx), this.element.appendChild(Kx), this.slots.set(xx.sequence, hx), hx
-       }
-       loadParts(xx, Hx) {
-         this.blobs.load(xx.segment.sequence, Hx, xx.abort.signal).then((Hx => {
-           if (this.slots.get(xx.segment.sequence) === xx) return null === Hx ? (console.error(`Replay video segment ${xx.segment.sequence} has no playable parts.`), void this.markFailed(xx.segment)) : void this.playBlob(xx, Hx)
-         }), (Hx => {
-           this.slots.get(xx.segment.sequence) === xx && (console.error(`Replay video segment ${xx.segment.sequence} failed to load.`, Hx), this.markFailed(xx.segment))
-         }))
-       }
-       playBlob(xx, Hx) {
-         xx.objectUrl = URL.createObjectURL(Hx), xx.video.src = xx.objectUrl
-       }
- ... (36 more removed lines; see GitHub link above)
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.zW.notifyObservers(this), this.zW.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const Pe of this._behaviors) Pe.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(ee, Me, Pe) {
+           if (Me.OO)
+             for (let Be = 0; Be < Me.OO.length; Be++) {
+               const Pe = Me.OO[Be];
+               ee.createAnimationRange(Pe.name, Pe.from, Pe.to)
+             }
+         }
+         getHierarchyBoundingVectors() {
+           let ee, Me, Pe = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           this.oW().incrementRenderId(), this.computeWorldMatrix(!0);
+           const Ee = this;
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1681-L1715` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L799-L801) · [Before (L1681-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1681-L1715)

```diff
-           this.lastPresented = {
-             slot: xx,
-             mediaTimeS: Kx.mediaTime,
-             clockMediaTimeS: Jx
-           }, Hx.requestVideoFrameCallback(Ox)
-         };
-         Hx.requestVideoFrameCallback(Ox)
-       }
-     }
-     const hO = 1 / 30,
-       cO = ["#noa-canvas", "#noa-container"];
-     class JO {
-       constructor(xx, Hx) {
-         var Ox, rx, Kx, hx, cx, Jx, tx, Sx;
-         let Dx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           return {
+             min: ee,
+             max: Me
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1760-L2152` → after: `L804-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L804-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L804-L815) · [Before (L1760-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L1760-L2152)

```diff
-       }
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
- ... (377 more removed lines; see GitHub link above)
+       }, (() => {
+         const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Me = [(0, Ee.L)()], Pe = [(0, Ee.L)()], Ke = [(0, Ee.L)()], ke = [(0, Ee.L)()], ie = [(0, Ee.L)()], (0, Be.j)(null, null, Me, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "name" in ee,
+             get: ee => ee.name,
+             set: (ee, Me) => {
+               ee.name = Me
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2154-L2179` → after: `L817-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L817-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L817-L828) · [Before (L2154-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L2154-L2179)

```diff
-           }(xx);
-           null !== Hx && null !== Xx && null !== jx && (xx.preventDefault(), function(xx, Hx, Ox, rx) {
-             switch (Hx.type) {
-               case "togglePlay":
-                 xx.togglePlay();
-                 break;
-               case "seekBy":
-                 xx.seekBy(Hx.deltaMs);
-                 break;
-               case "stepFrame":
-                 xx.stepFrame(Hx.direction);
-                 break;
-               case "setSpeed":
-                 xx.setSpeed(Hx.speed);
-                 break;
-               case "chapter":
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: fe
+         }, de, me), (0, Be.j)(null, null, Pe, {
+           kind: "field",
+           name: "id",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "id" in ee,
+             get: ee => ee.id,
+             set: (ee, Me) => {
+               ee.id = Me
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2192-L2342` → after: `L831-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L831-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L831-L842) · [Before (L2192-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L2192-L2342)

```diff
-           children: [null !== jx && null !== jx.notice && (0, Nx.jsx)("div", {
-             className: "brv-overlay",
-             children: cx[jx.notice]
-           }), null !== Xx && Tx && Wx && (0, Nx.jsx)(XO, {
-             controller: Xx,
-             labels: cx
-           })]
-         }), null !== Xx && null !== jx && (0, Nx.jsxs)(Nx.Fragment, {
-           children: [(0, Nx.jsx)(zx, {
-             controller: Xx,
-             frames: Xx.frames,
-             input: Xx.input,
-             markers: Xx.markers,
-             inactiveRanges: Xx.inactiveRanges,
-             videoGaps: Xx.videoGaps,
-             labels: cx
- ... (135 more removed lines; see GitHub link above)
+           metadata: fe
+         }, Oe, Re), (0, Be.j)(null, null, Ke, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "uniqueId" in ee,
+             get: ee => ee.uniqueId,
+             set: (ee, Me) => {
+               ee.uniqueId = Me
+             }
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2344-L2376` → after: `L844-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L844-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L844-L855) · [Before (L2344-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L2344-L2376)

```diff
-           wait: xx => new Promise((Hx => {
-             setTimeout(Hx, xx)
-           })),
-           isCancelled: () => xx
-         }).then((Hx => {
-           if (!xx && null !== Hx) {
-             const xx = (0, bx.s)(Hx.replay, Hx.domEvents, (xx => cx("studio:replayVisit", {
-               number: xx
-             })));
-             tx({
-               status: "loaded",
-               value: xx
-             })
-           }
-         })).catch((Hx => {
-           console.error("Failed to load studio replay", Hx), xx || tx({
- ... (17 more removed lines; see GitHub link above)
+           metadata: fe
+         }, ue, Ze), (0, Be.j)(null, null, ke, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "state" in ee,
+             get: ee => ee.state,
+             set: (ee, Me) => {
+               ee.state = Me
+             }
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2378-L2487` → after: `L857-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L857-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L857-L868) · [Before (L2378-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L2378-L2487)

```diff
-           children: cx("general:tryAgain")
-         })]
-       }) : (0, Nx.jsx)(TO, {
-         className: "StudioReplayPlayer",
-         data: Jx.value,
-         labels: ox,
-         options: ix,
-         autoPlay: hx || Sx > 0
-       })
-     }
- 
-     function WO(xx) {
-       let {
-         onPlay: Hx
-       } = xx;
-       const {
- ... (94 more removed lines; see GitHub link above)
+           metadata: fe
+         }, Se, re), (0, Be.j)(null, null, ie, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: ee => "metadata" in ee,
+             get: ee => ee.metadata,
+             set: (ee, Me) => {
+               ee.metadata = Me
+             }
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L2489-L2639` → after: `L870-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L870-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/307.js#L870-L880) · [Before (L2489-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/307.js#L2489-L2639)

```diff
-           children: Kx("general:tryAgain")
-         })]
-       }) : (0, Nx.jsx)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: (0, Nx.jsx)(ux.c, {})
-       })
-     }
- 
-     function QO(xx) {
-       var Hx, Ox;
-       let {
-         gameAnalyticsId: Kx,
-         userContext: cx
-       } = xx;
-       const {
-         t: Jx
- ... (135 more removed lines; see GitHub link above)
+           metadata: fe
+         }, Ie, De), fe && Object.defineProperty(ee, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: fe
+         })
+       })(), ee._AnimationRangeFactory = (ee, Me, Pe) => {
+         throw (0, Fe.j)("AnimationRange")
+       }, ee._NodeConstructors = {}, ee
+     })()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L5)

```diff
-   43245: (xx, Hx, Ox) => {
+   43885: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L7-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L6) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L7-L9)

```diff
-       b: () => dc,
-       f: () => Gc,
-       h: () => Jt
+       c: () => We
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L11-L66` → after: `L8-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L8-L94) · [Before (L11-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L11-L66)

```diff
-     var rx, Kx = Object.defineProperty,
-       hx = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? Kx(xx, Hx, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Ox
-       }) : xx[Hx] = Ox)(xx, "symbol" !== typeof Hx ? Hx + "" : Hx, Ox),
-       cx = Object.defineProperty,
-       Jx = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? cx(xx, Hx, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Ox
-       }) : xx[Hx] = Ox)(xx, "symbol" !== typeof Hx ? Hx + "" : Hx, Ox),
-       tx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(tx || {});
-     const Sx = {
- ... (40 more removed lines; see GitHub link above)
+     var Be = Pe(43010),
+       fe = Pe(43017),
+       Ee = Pe(39579),
+       Ne = Pe(39549),
+       Qe = Pe(39582),
+       Fe = Pe(43225),
+       ge = Pe(43411),
+       Ue = Pe(43177),
+       Ke = Pe(42920),
+       ke = Pe(39558);
+     class ie {
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+ ... (71 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L69-L156` → after: `L97-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L97-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L97-L117) · [Before (L69-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L69-L156)

```diff
-     const Ix = {};
- 
-     function jx(xx, Hx, Ox) {
-       var rx, Kx;
-       const hx = null == (rx = Ix[xx]) ? void 0 : rx[Ox];
-       if (hx) return hx.call(Hx);
-       const cx = Xx(xx),
-         Jx = null == (Kx = Object.getOwnPropertyDescriptor(cx, Ox)) ? void 0 : Kx.get;
-       return Jx ? ((Ix[xx] || (Ix[xx] = {}))[Ox] = Jx, Jx.call(Hx)) : Hx[Ox]
-     }
-     const Nx = {};
- 
-     function Ax(xx, Hx, Ox) {
-       const rx = `${xx}.${String(Ox)}`;
-       if (Nx[rx]) return Nx[rx].bind(Hx);
-       const Kx = Xx(xx)[Ox];
- ... (72 more removed lines; see GitHub link above)
+     Pe(43894);
+     class de {
+       constructor() {
+         this._easingMode = de.EASINGMODE_EASEIN
+       }
+       setEasingMode(ee) {
+         const Me = Math.min(Math.max(ee, 0), 2);
+         this._easingMode = Me
+       }
+       getEasingMode() {
+         return this._easingMode
+       }
+       easeInCore(ee) {
+         throw new Error("You must implement this method")
+       }
+       ease(ee) {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L169-L183` → after: `L122-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L122-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L122-L126) · [Before (L169-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L169-L183)

```diff
- 
-     function zx(xx) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
-     }
- 
-     function Wx(xx) {
-       try {
-         const Ox = xx.rules || xx.cssRules;
-         if (!Ox) return null;
-         let rx = xx.href;
-         !rx && xx.ownerNode && (rx = xx.ownerNode.baseURI);
-         const Kx = Array.from(Ox, (xx => Yx(xx, rx))).join("");
-         return (Hx = Kx).includes(" background-clip: text;") && !Hx.includes(" -webkit-background-clip: text;") && (Hx = Hx.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Hx
-       } catch (Ox) {
-         return null
+     de.EASINGMODE_EASEIN = 0, de.EASINGMODE_EASEOUT = 1, de.EASINGMODE_EASEINOUT = 2;
+     var me = Pe(43898);
+     class Oe {
+       constructor() {
+         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L185-L213` → after: `L128-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L128-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L128-L170) · [Before (L185-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L185-L213)

```diff
-       var Hx
-     }
- 
-     function Yx(xx, Hx) {
-       if (function(xx) {
-           return "styleSheet" in xx
-         }(xx)) {
-         let Hx;
-         try {
-           Hx = Wx(xx.styleSheet) || function(xx) {
-             const {
-               cssText: Hx
-             } = xx;
-             if (Hx.split('"').length < 3) return Hx;
-             const Ox = ["@import", `url(${JSON.stringify(xx.href)})`];
-             return "" === xx.layerName ? Ox.push("layer") : xx.layerName && Ox.push(`layer(${xx.layerName})`), xx.supportsText && Ox.push(`supports(${xx.supportsText})`), xx.media.length && Ox.push(xx.media.mediaText), Ox.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       get name() {
+         return "Bouncing"
+       }
+       get autoTransitionRange() {
+         return this._autoTransitionRange
+       }
+       set autoTransitionRange(ee) {
+         if (this._autoTransitionRange === ee) return;
+         this._autoTransitionRange = ee;
+         const Me = this._attachedCamera;
+         Me && (ee ? this._onMeshTargetChangedObserver = Me.onMeshTargetChangedObservable.add((ee => {
+           if (ee && (ee.computeWorldMatrix(!0), ee.TY)) {
+             const Me = ee.TY().diagonalLength;
+             this.lowerRadiusTransitionRange = .05 * Me, this.upperRadiusTransitionRange = .05 * Me
+           }
+         })) : this._onMeshTargetChangedObserver && Me.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L218` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L185) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L218)

```diff
-         Jx(this, "idNodeMap", new Map), Jx(this, "nodeMetaMap", new WeakMap)
+         this.onTargetFramingAnimationEndObservable = new Ee.d, this._mode = Re.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L220-L223` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L187-L188) · [Before (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L220-L223)

```diff
-       getId(xx) {
-         var Hx;
-         if (!xx) return -1;
-         return (null == (Hx = this.getMeta(xx)) ? void 0 : Hx.id) ?? -1
+       get name() {
+         return "Framing"
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L225-L226` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L190-L191) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L225-L226)

```diff
-       qKx(xx) {
-         return this.idNodeMap.get(xx) || null
+       set mode(ee) {
+         this._mode = ee
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L228-L229` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L193-L194) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L228-L229)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get mode() {
+         return this._mode
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L231-L232` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L196-L197) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L231-L232)

```diff
-       getMeta(xx) {
-         return this.nodeMetaMap.get(xx) || null
+       set radiusScale(ee) {
+         this._radiusScale = ee
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L234-L236` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L199-L200) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L234-L236)

```diff
-       removeNodeFromMap(xx) {
-         const Hx = this.getId(xx);
-         this.idNodeMap.delete(Hx), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
+       get radiusScale() {
+         return this._radiusScale
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L238-L239` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L202-L203) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L238-L239)

```diff
-       has(xx) {
-         return this.idNodeMap.has(xx)
+       set positionScale(ee) {
+         this._positionScale = ee
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L242` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L205-L206) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L241-L242)

```diff
-       hasNode(xx) {
-         return this.nodeMetaMap.has(xx)
+       get positionScale() {
+         return this._positionScale
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L244-L246` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/308.js#L208-L209) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/308.js#L244-L246)

```diff
-       add(xx, Hx) {
-         const Ox = Hx.id;
-         this.idNodeMap.set(Ox, xx), this.nodeMetaMap.set(xx, Hx)
+       set defaultElevation(ee) {
+         this._defaultElevation = ee
```
