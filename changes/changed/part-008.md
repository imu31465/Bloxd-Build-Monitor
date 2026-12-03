# Changed — Bundle Modifications Report (Part 008 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `8 / 87` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (258 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L455-L460) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L10)

```diff
-       return Math.max(.1 * UU, 1)
+       var uU = -1,
+         FU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L13-L14` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L475-L481) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L13-L14)

```diff
-     function DU(UU, oU) {
-       return !UU && oU
+     function NU(UU) {
+       var uU = -1,
+         FU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L16-L20` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L483) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L16-L20)

```diff
-     yU.d(oU, {
-       d: () => DU,
-       h: () => RU,
-       l: () => qU
-     })
+     NU.prototype.clear = tU, NU.prototype.delete = aU, NU.prototype.get = gU, NU.prototype.has = pU, NU.prototype.set = nU, UU.exports = NU
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22-L46` → after: `L485-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L485-L496) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L22-L46)

```diff
-   39586: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU,
-       g: () => VU
-     });
-     let qU = null;
-     const RU = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       DU = {
-         crosshairAccuracy: UU => {
-           const oU = RU.crosshairAccuracy.at(-1);
-           oU ? oU.hook(UU) : qU = UU
-         },
- ... (9 more removed lines; see GitHub link above)
+   7434: (UU, uU, FU) => {
+     var tU = FU(6891)(FU(6738), "Promise");
+     UU.exports = tU
+   },
+   7442: (UU, uU, FU) => {
+     var tU = FU(6891)(FU(6738), "Set");
+     UU.exports = tU
+   },
+   7267: (UU, uU, FU) => {
+     var tU = FU(6869),
+       aU = FU(7271),
+       gU = FU(7273);
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L48-L55` → after: `L498-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L498-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L498-L541) · [Before (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L48-L55)

```diff
-     function VU(UU, oU) {
-       const yU = {
-           hook: oU
-         },
-         VU = RU[UU];
-       if (VU.push(yU), "crosshairAccuracy" === UU && null !== qU) {
-         const UU = qU;
-         qU = null, DU.crosshairAccuracy(UU)
+     function pU(UU) {
+       var uU = -1,
+         FU = null == UU ? 0 : UU.length;
+       for (this.__data__ = new tU; ++uU < FU;) this.add(UU[uU])
+     }
+     pU.prototype.add = pU.prototype.push = aU, pU.prototype.has = gU, UU.exports = pU
+   },
+   7218: (UU, uU, FU) => {
+     var tU = FU(6950),
+       aU = FU(7223),
+       gU = FU(7226),
+       pU = FU(7228),
+       nU = FU(7234),
+       NU = FU(7241);
+ 
+     function dU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L58` → after: `L543-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L543-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L543-L557) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L57-L58)

```diff
-       return () => {
-         const UU = VU.indexOf(yU); - 1 !== UU && VU.splice(UU, 1)
+       return UU.apply(uU, FU)
+     }
+   },
+   7935: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length; ++FU < tU;)
+         if (!uU(UU[FU], FU, UU)) return !1;
+       return !0
+     }
+   },
+   7324: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length, aU = 0, gU = []; ++FU < tU;) {
+         var pU = UU[FU];
+         uU(pU, FU, UU) && (gU[aU++] = pU)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L61-L62` → after: `L561-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L561-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L561-L591) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L61-L62)

```diff
- 
-     function kU() {
+   },
+   7656: (UU, uU, FU) => {
+     var tU = FU(7664);
+     UU.exports = function(UU, uU) {
+       return !!(null == UU ? 0 : UU.length) && tU(UU, uU, 0) > -1
+     }
+   },
+   7683: UU => {
+     UU.exports = function(UU, uU, FU) {
+       for (var tU = -1, aU = null == UU ? 0 : UU.length; ++tU < aU;)
+         if (FU(uU, UU[tU])) return !0;
+       return !1
+     }
+   },
+   7345: (UU, uU, FU) => {
+     var tU = FU(7352),
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L66-L74` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L595-L598) · [Before (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L66-L74)

```diff
-   36374: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => DU,
-       f: () => RU
-     });
-     var qU = yU(21);
- 
-     function RU(UU, oU) {
-       return UU && !oU
+   7049: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length, aU = Array(tU); ++FU < tU;) aU[FU] = uU(UU[FU], FU, UU);
+       return aU
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L76-L78` → after: `L600-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L600-L604) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L76-L78)

```diff
- 
-     function DU() {
-       return RU(qU.e.get("isTouchScreen"), qU.e.get("clientEscMenuOptions").touchActionButtons)
+   },
+   7176: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = uU.length, aU = UU.length; ++FU < tU;) UU[aU + FU] = uU[FU];
+       return UU
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L81-L1219` → after: `L607-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L607-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L607-L2504) · [Before (L81-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L81-L1219)

```diff
-   40721: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => TU,
-       f: () => VU
-     });
-     var qU = yU(11146),
-       RU = yU(11120),
-       DU = yU(411);
-     const VU = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
- ... (1123 more removed lines; see GitHub link above)
+   7276: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length; ++FU < tU;)
+         if (uU(UU[FU], FU, UU)) return !0;
+       return !1
+     }
+   },
+   7752: UU => {
+     UU.exports = function(UU) {
+       return UU.split("")
+     }
+   },
+   6961: (UU, uU, FU) => {
+     var tU = FU(6966);
+     UU.exports = function(UU, uU) {
+       for (var FU = UU.length; FU--;)
+ ... (1882 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1221-L1232` → after: `L2506-L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2506-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2506-L2807) · [Before (L1221-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1221-L1232)

```diff
-       "Mango Door|meta|rot4|open": {
-         positions: [{
-           block: "Mango Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       jU = Object.prototype.toString;
+ 
+     function QU(UU) {
+       let {
+         areArrayBuffersEqual: uU,
+         areArraysEqual: FU,
+         areDataViewsEqual: tU,
+         areDatesEqual: aU,
+         areErrorsEqual: gU,
+         areFunctionsEqual: pU,
+         areMapsEqual: nU,
+         areNumbersEqual: NU,
+         areObjectsEqual: dU,
+         arePrimitiveWrappersEqual: AU,
+         areRegExpsEqual: oU,
+         areSetsEqual: WU,
+ ... (286 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1234-L1245` → after: `L2809-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2809-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2809-L2812) · [Before (L1234-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1234-L1245)

```diff
-       "White Bed": {
-         positions: [{
-           block: "White Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       mU = function(UU, uU) {
+         return Object.keys(uU).reduce((function(FU, tU) {
+           return OU(OU({}, FU), {}, TU({}, tU, UU(tU, uU[tU])))
+         }), {})
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1247-L1258` → after: `L2814-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2814-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2814-L2879) · [Before (L1247-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1247-L1258)

```diff
-       "White Bed|meta|rot2": {
-         positions: [{
-           block: "White Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       wU = function(UU, uU, FU) {
+         return UU.map((function(UU) {
+           return "".concat((tU = UU, tU.replace(/([A-Z])/g, (function(UU) {
+             return "-".concat(UU.toLowerCase())
+           }))), " ").concat(uU, "ms ").concat(FU);
+           var tU
+         })).join(",")
+       };
+ 
+     function YU(UU, uU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, uU) {
+         var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null != FU) {
+           var tU, aU, gU, pU, nU = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1260-L1271` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2881-L2886) · [Before (L1260-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1260-L1271)

```diff
-       "White Bed|meta|rot3": {
-         positions: [{
-           block: "White Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       tu = function(UU, uU) {
+         return UU.map((function(UU, FU) {
+           return UU * Math.pow(uU, FU)
+         })).reduce((function(UU, uU) {
+           return UU + uU
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1273-L1284` → after: `L2888-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2888-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2888-L2892) · [Before (L1273-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1273-L1284)

```diff
-       "White Bed|meta|rot4": {
-         positions: [{
-           block: "White Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       au = function(UU, uU) {
+         return function(FU) {
+           var tU = Fu(UU, uU);
+           return tu(tU, FU)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1286-L1297` → after: `L2894-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2894-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2894-L2945) · [Before (L1286-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1286-L1297)

```diff
-       "Orange Bed": {
-         positions: [{
-           block: "Orange Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       gu = function() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         var tU = uU[0],
+           aU = uU[1],
+           gU = uU[2],
+           pU = uU[3];
+         if (1 === uU.length) switch (uU[0]) {
+           case "linear":
+             tU = 0, aU = 0, gU = 1, pU = 1;
+             break;
+           case "ease":
+             tU = .25, aU = .1, gU = .25, pU = 1;
+             break;
+           case "ease-in":
+             tU = .42, aU = 0, gU = 1, pU = 1;
+             break;
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1299-L1310` → after: `L2947-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2947-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L2947-L3086) · [Before (L1299-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1299-L1310)

```diff
-       "Orange Bed|meta|rot2": {
-         positions: [{
-           block: "Orange Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       pu = function() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         var tU = uU[0];
+         if ("string" === typeof tU) switch (tU) {
+           case "ease":
+           case "ease-in-out":
+           case "ease-out":
+           case "ease-in":
+           case "linear":
+             return gu(tU);
+           case "spring":
+             return function() {
+               var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+                 uU = UU.stiff,
+                 FU = void 0 === uU ? 100 : uU,
+                 tU = UU.damping,
+ ... (124 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1312-L1323` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L3088-L3089) · [Before (L1312-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1312-L1323)

```diff
-       "Orange Bed|meta|rot3": {
-         positions: [{
-           block: "Orange Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       eu = function(UU) {
+         return UU.from !== UU.to
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1325-L1336` → after: `L3091-L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3091-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L3091-L5126) · [Before (L1325-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1325-L1336)

```diff
-       "Orange Bed|meta|rot4": {
-         positions: [{
-           block: "Orange Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       bu = function UU(uU, FU, tU) {
+         var aU = mU((function(UU, FU) {
+           if (eu(FU)) {
+             var tU = Wu(uU(FU.from, FU.to, FU.Re), 2),
+               aU = tU[0],
+               gU = tU[1];
+             return Au(Au({}, FU), {}, {
+               from: aU,
+               Re: gU
+             })
+           }
+           return FU
+         }), FU);
+         return tU < 1 ? mU((function(UU, uU) {
+           return eu(uU) ? Au(Au({}, uU), {}, {
+             Re: Lu(uU.Re, aU[UU].Re, tU),
+ ... (2020 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1338-L1349` → after: `L5128-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5128-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L5128-L5417) · [Before (L1338-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1338-L1349)

```diff
-       "Magenta Bed": {
-         positions: [{
-           block: "Magenta Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       orientation: "bottom",
+       ticks: [],
+       stroke: "#666",
+       tickLine: !0,
+       axisLine: !0,
+       Bo: !0,
+       mirror: !1,
+       minTickGap: 5,
+       tickSize: 6,
+       tickMargin: 2,
+       interval: "preserveEnd"
+     })
+   },
+   8075: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => JU
+ ... (274 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1351-L1362` → after: `L5419-L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5419-L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L5419-L5432) · [Before (L1351-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1351-L1362)

```diff
-       "Magenta Bed|meta|rot2": {
-         positions: [{
-           block: "Magenta Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       cU = function(UU, uU) {
+         var FU = UU.yAxis,
+           tU = UU.width,
+           aU = UU.height,
+           gU = UU.offset;
+         return (0, dU.G)((0, AU.e)(bU(bU(bU({}, oU.b.defaultProps), FU), {}, {
+           ticks: (0, dU.U)(FU, !0),
+           viewBox: {
+             x: 0,
+             y: 0,
+             width: tU,
+             height: aU
+           }
+         })), gU.top, gU.top + gU.height, uU)
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1364-L1371` → after: `L5434-L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5434-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L5434-L6770) · [Before (L1364-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1364-L1371)

```diff
-       "Magenta Bed|meta|rot3": {
-         positions: [{
-           block: "Magenta Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot3",
+       zU = {
+         horizontal: !0,
+         vertical: !0,
+         horizontalPoints: [],
+         verticalPoints: [],
+         stroke: "#ccc",
+         fill: "none",
+         verticalFill: [],
+         horizontalFill: []
+       };
+ 
+     function JU(UU) {
+       var uU, FU, aU, NU, dU, AU, oU = (0, WU.j)(),
+         KU = (0, WU.g)(),
+         xU = (0, WU.o)(),
+         eU = bU(bU({}, UU), {}, {
+ ... (1321 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1374-L1375` → after: `L6773-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6773-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L6773-L6820) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1374-L1375)

```diff
-           z: 1
-         }]
+           width: FU,
+           height: NU
+         },
+         ticksGenerator: function(UU) {
+           return (0, nU.U)(UU, !0)
+         }
+       }))
+     }
+     var qU = function(UU) {
+       function uU() {
+         return function(UU, uU) {
+           if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+         }(this, uU), AU(this, uU, arguments)
+       }
+       return function(UU, uU) {
+         if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1377-L1388` → after: `L6822-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6822-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L6822-L6934) · [Before (L1377-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1377-L1388)

```diff
-       "Magenta Bed|meta|rot4": {
-         positions: [{
-           block: "Magenta Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1,
+       allowDuplicatedCategory: !0
+     })
+   },
+   8070: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => qU
+     });
+     var tU = FU(55),
+       aU = FU(6704),
+       gU = FU(8011),
+       pU = FU(8059),
+       nU = FU(7814);
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1390-L1401` → after: `L6936-L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6936-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L6936-L6976) · [Before (L1390-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1390-L1401)

```diff
-       "Light Blue Bed": {
-         positions: [{
-           block: "Light Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       qU = function(UU) {
+         function uU() {
+           return function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, uU), AU(this, uU, arguments)
+         }
+         return function(UU, uU) {
+           if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
+           UU.prototype = Object.create(uU && uU.prototype, {
+             constructor: {
+               value: UU,
+               writable: !0,
+               configurable: !0
+             }
+           }), Object.defineProperty(UU, "prototype", {
+             writable: !1
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1403-L1414` → after: `L6978-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6978-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L6978-L8052) · [Before (L1403-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1403-L1414)

```diff
-       "Light Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1
+     })
+   },
+   8066: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => LU
+     });
+     var tU = FU(6898),
+       aU = FU.n(tU),
+       gU = FU(6805),
+       pU = FU(7806),
+       nU = FU(7634),
+       NU = FU(7913);
+ 
+ ... (1059 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1416-L1421` → after: `L8054-L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8054-L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8054-L8114) · [Before (L1416-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1416-L1421)

```diff
-       "Light Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       HU = function(UU) {
+         function uU(UU) {
+           var FU;
+           return function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, uU), lU(FU = MU(this, uU, [UU]), "handleDrag", (function(UU) {
+             FU.leaveTimer && (clearTimeout(FU.leaveTimer), FU.leaveTimer = null), FU.state.isTravellerMoving ? FU.handleTravellerMove(UU) : FU.state.isSlideMoving && FU.handleSlideDrag(UU)
+           })), lU(FU, "handleTouchMove", (function(UU) {
+             null != UU.changedTouches && UU.changedTouches.length > 0 && FU.handleDrag(UU.changedTouches[0])
+           })), lU(FU, "handleDragEnd", (function() {
+             FU.setState({
+               isTravellerMoving: !1,
+               isSlideMoving: !1
+             }, (function() {
+               var UU = FU.props,
+                 uU = UU.endIndex,
+ ... (45 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1423-L1434` → after: `L8116-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8116-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8116-L8132) · [Before (L1423-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1423-L1434)

```diff
-           block: "_Light Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Light Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getIndex",
+           value: function(UU) {
+             var FU = UU.startX,
+               tU = UU.endX,
+               aU = this.state.scaleValues,
+               gU = this.props,
+               pU = gU.gap,
+               nU = gU.data.length - 1,
+               NU = Math.min(FU, tU),
+               dU = Math.max(FU, tU),
+               AU = uU.getIndexInRange(aU, NU),
+               oU = uU.getIndexInRange(aU, dU);
+             return {
+               startIndex: AU - AU % pU,
+               endIndex: oU === nU ? nU : oU - oU % pU
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1436-L1447` → after: `L8134-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8134-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8134-L8142) · [Before (L1436-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1436-L1447)

```diff
-           block: "_Light Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Yellow Bed": {
-         positions: [{
-           block: "Yellow Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getTextOfTick",
+           value: function(UU) {
+             var uU = this.props,
+               FU = uU.data,
+               tU = uU.tickFormatter,
+               aU = uU.dataKey,
+               gU = (0, yU.ab)(FU[UU], aU, UU);
+             return nU()(tU) ? tU(gU, UU) : gU
+           }
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1449-L1460` → after: `L8144-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8144-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8144-L8147) · [Before (L1449-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1449-L1460)

```diff
-           block: "_Yellow Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Yellow Bed|meta|rot2": {
-         positions: [{
-           block: "Yellow Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "attachDragEndListener",
+           value: function() {
+             window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1462-L1473` → after: `L8149-L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8149-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8149-L8152) · [Before (L1462-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1462-L1473)

```diff
-           block: "_Yellow Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Yellow Bed|meta|rot3": {
-         positions: [{
-           block: "Yellow Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "detachDragEndListener",
+           value: function() {
+             window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 33. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1475-L1486` → after: `L8154-L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8154-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8154-L8178) · [Before (L1475-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1475-L1486)

```diff
-           block: "_Yellow Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Yellow Bed|meta|rot4": {
-         positions: [{
-           block: "Yellow Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleSlideDrag",
+           value: function(UU) {
+             var uU = this.state,
+               FU = uU.slideMoveStartX,
+               tU = uU.startX,
+               aU = uU.endX,
+               gU = this.props,
+               pU = gU.x,
+               nU = gU.width,
+               NU = gU.travellerWidth,
+               dU = gU.startIndex,
+               AU = gU.endIndex,
+               oU = gU.onChange,
+               WU = UU.pageX - FU;
+             WU > 0 ? WU = Math.min(WU, pU + nU - NU - aU, pU + nU - NU - tU) : WU < 0 && (WU = Math.max(WU, pU - tU, pU - aU));
+             var KU = this.getIndex({
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1488-L1499` → after: `L8180-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8180-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8180-L8189) · [Before (L1488-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1488-L1499)

```diff
-           block: "_Yellow Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Lime Bed": {
-         positions: [{
-           block: "Lime Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerDragStart",
+           value: function(UU, uU) {
+             var FU = TU(uU) ? uU.changedTouches[0] : uU;
+             this.setState({
+               isSlideMoving: !1,
+               isTravellerMoving: !0,
+               movingTravellerId: UU,
+               brushMoveStartX: FU.pageX
+             }), this.attachDragEndListener()
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1501-L1512` → after: `L8191-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8191-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8191-L8221) · [Before (L1501-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1501-L1512)

```diff
-           block: "_Lime Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Lime Bed|meta|rot2": {
-         positions: [{
-           block: "Lime Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMove",
+           value: function(UU) {
+             var uU = this.state,
+               FU = uU.brushMoveStartX,
+               tU = uU.movingTravellerId,
+               aU = uU.endX,
+               gU = uU.startX,
+               pU = this.state[tU],
+               nU = this.props,
+               NU = nU.x,
+               dU = nU.width,
+               AU = nU.travellerWidth,
+               oU = nU.onChange,
+               WU = nU.gap,
+               KU = nU.data,
+               xU = {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1514-L1525` → after: `L8223-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8223-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8223-L8244) · [Before (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1514-L1525)

```diff
-           block: "_Lime Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Lime Bed|meta|rot3": {
-         positions: [{
-           block: "Lime Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMoveKeyboard",
+           value: function(UU, uU) {
+             var FU = this,
+               tU = this.state,
+               aU = tU.scaleValues,
+               gU = tU.startX,
+               pU = tU.endX,
+               nU = this.state[uU],
+               NU = aU.indexOf(nU);
+             if (-1 !== NU) {
+               var dU = NU + UU;
+               if (!(-1 === dU || dU >= aU.length)) {
+                 var AU = aU[dU];
+                 "startX" === uU && AU >= pU || "endX" === uU && AU <= gU || this.setState(lU({}, uU, AU), (function() {
+                   FU.props.onChange(FU.getIndex({
+                     startX: FU.state.startX,
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1527-L1538` → after: `L8246-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8246-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8246-L8263) · [Before (L1527-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1527-L1538)

```diff
-           block: "_Lime Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Lime Bed|meta|rot4": {
-         positions: [{
-           block: "Lime Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderBackground",
+           value: function() {
+             var UU = this.props,
+               uU = UU.x,
+               FU = UU.y,
+               aU = UU.width,
+               gU = UU.height,
+               pU = UU.fill,
+               nU = UU.stroke;
+             return tU.createElement("rect", {
+               stroke: nU,
+               fill: pU,
+               x: uU,
+               y: FU,
+               width: aU,
+               height: gU
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1540-L1551` → after: `L8265-L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8265-L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8265-L8285) · [Before (L1540-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1540-L1551)

```diff
-           block: "_Lime Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Pink Bed": {
-         positions: [{
-           block: "Pink Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderPanorama",
+           value: function() {
+             var UU = this.props,
+               uU = UU.x,
+               FU = UU.y,
+               aU = UU.width,
+               gU = UU.height,
+               pU = UU.data,
+               nU = UU.children,
+               NU = UU.padding,
+               dU = tU.Children.only(nU);
+             return dU ? tU.cloneElement(dU, {
+               x: uU,
+               y: FU,
+               width: aU,
+               height: gU,
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1553-L1564` → after: `L8287-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8287-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8287-L8334) · [Before (L1553-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1553-L1564)

```diff
-           block: "_Pink Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Pink Bed|meta|rot2": {
-         positions: [{
-           block: "Pink Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTravellerLayer",
+           value: function(UU, FU) {
+             var aU, gU, pU = this,
+               nU = this.props,
+               NU = nU.y,
+               dU = nU.travellerWidth,
+               AU = nU.height,
+               oU = nU.traveller,
+               WU = nU.ariaLabel,
+               KU = nU.data,
+               xU = nU.startIndex,
+               LU = nU.endIndex,
+               eU = Math.max(UU, this.props.x),
+               bU = kU(kU({}, (0, PU.e)(this.props, !1)), {}, {
+                 x: eU,
+                 y: NU,
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1566-L1577` → after: `L8336-L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8336-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8336-L8362) · [Before (L1566-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1566-L1577)

```diff
-           block: "_Pink Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Pink Bed|meta|rot3": {
-         positions: [{
-           block: "Pink Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderSlide",
+           value: function(UU, uU) {
+             var FU = this.props,
+               aU = FU.y,
+               gU = FU.height,
+               pU = FU.stroke,
+               nU = FU.travellerWidth,
+               NU = Math.min(UU, uU) + nU,
+               dU = Math.max(Math.abs(uU - UU) - nU, 0);
+             return tU.createElement("rect", {
+               className: "recharts-brush-slide",
+               onMouseEnter: this.handleEnterSlideOrTraveller,
+               onMouseLeave: this.handleLeaveSlideOrTraveller,
+               onMouseDown: this.handleSlideDragStart,
+               onTouchStart: this.handleSlideDragStart,
+               style: {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1579-L1590` → after: `L8364-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8364-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8364-L8393) · [Before (L1579-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1579-L1590)

```diff
-           block: "_Pink Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Pink Bed|meta|rot4": {
-         positions: [{
-           block: "Pink Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderText",
+           value: function() {
+             var UU = this.props,
+               uU = UU.startIndex,
+               FU = UU.endIndex,
+               aU = UU.y,
+               gU = UU.height,
+               pU = UU.travellerWidth,
+               nU = UU.stroke,
+               NU = this.state,
+               dU = NU.startX,
+               AU = NU.endX,
+               oU = {
+                 pointerEvents: "none",
+                 fill: nU
+               };
+ ... (14 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1592-L1603` → after: `L8395-L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8395-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8395-L8464) · [Before (L1592-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1592-L1603)

```diff
-           block: "_Pink Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Gray Bed": {
-         positions: [{
-           block: "Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "render",
+           value: function() {
+             var UU = this.props,
+               uU = UU.data,
+               FU = UU.className,
+               aU = UU.children,
+               gU = UU.x,
+               pU = UU.y,
+               nU = UU.width,
+               NU = UU.height,
+               dU = UU.alwaysShowText,
+               AU = this.state,
+               oU = AU.startX,
+               WU = AU.endX,
+               KU = AU.isTextActive,
+               xU = AU.isSlideMoving,
+ ... (54 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1605-L1616` → after: `L8466-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8466-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8466-L8469) · [Before (L1605-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1605-L1616)

```diff
-           block: "_Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTraveller",
+           value: function(UU, FU) {
+             return tU.isValidElement(UU) ? tU.cloneElement(UU, FU) : nU()(UU) ? UU(FU) : uU.renderDefaultTraveller(FU)
+           }
```

#### 44. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1618-L1629` → after: `L8471-L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8471-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8471-L8537) · [Before (L1618-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1618-L1629)

```diff
-           block: "_Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getDerivedStateFromProps",
+           value: function(UU, uU) {
+             var FU = UU.data,
+               tU = UU.width,
+               aU = UU.x,
+               gU = UU.travellerWidth,
+               pU = UU.updateId,
+               nU = UU.startIndex,
+               NU = UU.endIndex;
+             if (FU !== uU.prevData || pU !== uU.prevUpdateId) return kU({
+               prevData: FU,
+               prevTravellerWidth: gU,
+               prevUpdateId: pU,
+               prevX: aU,
+               prevWidth: tU
+             }, FU && FU.length ? function(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1631-L1635` → after: `L8539-L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8539-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8539-L8562) · [Before (L1631-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1631-L1635)

```diff
-           block: "_Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "getIndexInRange",
+           value: function(UU, uU) {
+             for (var FU = 0, tU = UU.length - 1; tU - FU > 1;) {
+               var aU = Math.floor((FU + tU) / 2);
+               UU[aU] > uU ? tU = aU : FU = aU
+             }
+             return uU >= UU[tU] ? tU : FU
+           }
+         }], aU && BU(FU.prototype, aU), gU && BU(FU, gU), Object.defineProperty(FU, "prototype", {
+           writable: !1
+         }), FU;
+         var FU, aU, gU
+       }(tU.PureComponent);
+     lU(HU, "displayName", "Brush"), lU(HU, "defaultProps", {
+       height: 40,
+       travellerWidth: 5,
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1637-L1648` → after: `L8564-L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L8564-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L8564-L9015) · [Before (L1637-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1637-L1648)

```diff
-       "Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       leaveTimeOut: 1e3,
+       alwaysShowText: !1
+     });
+     var mU = FU(7806),
+       wU = FU(7891),
+       YU = FU(7902),
+       VU = FU(7910),
+       DU = FU(7913),
+       Uu = FU(7070);
+ 
+     function uu() {
+       return uu = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var uU = 1; uU < arguments.length; uU++) {
+           var FU = arguments[uU];
+           for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
+         }
+ ... (436 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1650-L1661` → after: `L9017-L9201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9017-L9201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9017-L9201) · [Before (L1650-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1650-L1661)

```diff
-       "Light Gray Bed": {
-         positions: [{
-           block: "Light Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       zu = FU(7907),
+       Ju = FU(7096),
+       Su = FU(30),
+       Zu = new(FU.n(Su)()),
+       ju = "recharts.syncMouseEvents",
+       Qu = FU(7101);
+ 
+     function ru(UU) {
+       return ru = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, ru(UU)
+     }
+ 
+     function Iu(UU, uU) {
+ ... (169 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1663-L1674` → after: `L9203-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9203-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9203-L9568) · [Before (L1663-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1663-L1674)

```diff
-       "Light Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Yu = function(UU) {
+         var uU = UU.x,
+           FU = void 0 === uU ? 0 : uU,
+           aU = UU.y,
+           gU = void 0 === aU ? 0 : aU,
+           pU = UU.top,
+           nU = void 0 === pU ? 0 : pU,
+           NU = UU.left,
+           dU = void 0 === NU ? 0 : NU,
+           AU = UU.width,
+           oU = void 0 === AU ? 0 : AU,
+           WU = UU.height,
+           KU = void 0 === WU ? 0 : WU,
+           xU = UU.className,
+           LU = function(UU) {
+             for (var uU = 1; uU < arguments.length; uU++) {
+ ... (350 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1676-L1687` → after: `L9570-L9572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9570-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9570-L9572) · [Before (L1676-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1676-L1687)

```diff
-       "Light Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       EF = {
+         width: "100%",
+         height: "100%"
```

#### 50. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1689-L1700` → after: `L9574-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9574-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9574-L9607) · [Before (L1689-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1689-L1700)

```diff
-       "Light Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       yF = {
+         x: 0,
+         y: 0
+       };
+ 
+     function cF(UU) {
+       return UU
+     }
+     var zF = function(UU, uU) {
+       var FU = uU.graphicalItems,
+         tU = uU.dataStartIndex,
+         aU = uU.dataEndIndex,
+         gU = (null !== FU && void 0 !== FU ? FU : []).reduce((function(UU, uU) {
+           var FU = uU.props.data;
+           return FU && FU.length ? [].concat(qF(UU), qF(FU)) : UU
+         }), []);
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1702-L1713` → after: `L9609-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9609-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9609-L9661) · [Before (L1702-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1702-L1713)

```diff
-       "Cyan Bed": {
-         positions: [{
-           block: "Cyan Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       ZF = function(UU, uU, FU, tU) {
+         var aU = tU || {
+             x: UU.chartX,
+             y: UU.chartY
+           },
+           gU = function(UU, uU) {
+             return "horizontal" === uU ? UU.x : "vertical" === uU ? UU.y : "centric" === uU ? UU.angle : UU.radius
+           }(aU, FU),
+           pU = UU.orderedTooltipTicks,
+           nU = UU.tooltipAxis,
+           NU = UU.tooltipTicks,
+           dU = (0, yU.h)(gU, pU, NU, nU);
+         if (dU >= 0 && NU) {
+           var AU = NU[dU] && NU[dU].value,
+             oU = SF(UU, uU, dU, AU),
+             WU = function(UU, uU, FU, tU) {
+ ... (37 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1715-L1726` → after: `L9663-L9747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9663-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9663-L9747) · [Before (L1715-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1715-L1726)

```diff
-       "Cyan Bed|meta|rot2": {
-         positions: [{
-           block: "Cyan Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       jF = function(UU, uU) {
+         var FU = uU.axes,
+           tU = uU.graphicalItems,
+           aU = uU.axisType,
+           pU = uU.axisIdKey,
+           nU = uU.stackGroups,
+           NU = uU.dataStartIndex,
+           AU = uU.dataEndIndex,
+           oU = UU.layout,
+           WU = UU.children,
+           KU = UU.stackOffset,
+           xU = (0, yU.cb)(oU, aU);
+         return FU.reduce((function(uU, FU) {
+           var LU, eU = void 0 !== FU.type.defaultProps ? sF(sF({}, FU.type.defaultProps), FU.props) : FU.props,
+             bU = eU.type,
+             qU = eU.dataKey,
+ ... (69 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1728-L1739` → after: `L9749-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9749-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9749-L9813) · [Before (L1728-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1728-L1739)

```diff
-       "Cyan Bed|meta|rot3": {
-         positions: [{
-           block: "Cyan Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       QF = function(UU, uU) {
+         var FU = uU.axisType,
+           tU = void 0 === FU ? "xAxis" : FU,
+           aU = uU.AxisComp,
+           gU = uU.graphicalItems,
+           pU = uU.stackGroups,
+           nU = uU.dataStartIndex,
+           NU = uU.dataEndIndex,
+           AU = UU.children,
+           WU = "".concat(tU, "Id"),
+           KU = (0, PU.f)(AU, aU),
+           xU = {};
+         return KU && KU.length ? xU = jF(UU, {
+           axes: KU,
+           graphicalItems: gU,
+           axisType: tU,
+ ... (49 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1741-L1752` → after: `L9815-L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9815-L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9815-L9828) · [Before (L1741-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1741-L1752)

```diff
-       "Cyan Bed|meta|rot4": {
-         positions: [{
-           block: "Cyan Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       rF = function(UU) {
+         var uU = UU.children,
+           FU = UU.defaultShowTooltip,
+           tU = (0, PU.g)(uU, HU),
+           aU = 0,
+           gU = 0;
+         return UU.data && 0 !== UU.data.length && (gU = UU.data.length - 1), tU && tU.props && (tU.props.startIndex >= 0 && (aU = tU.props.startIndex), tU.props.endIndex >= 0 && (gU = tU.props.endIndex)), {
+           chartX: 0,
+           chartY: 0,
+           dataStartIndex: aU,
+           dataEndIndex: gU,
+           activeTooltipIndex: -1,
+           isTooltipActive: Boolean(FU)
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1754-L1765` → after: `L9830-L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9830-L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9830-L9843) · [Before (L1754-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1754-L1765)

```diff
-       "Purple Bed": {
-         positions: [{
-           block: "Purple Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       IF = function(UU) {
+         return "horizontal" === UU ? {
+           numericAxisName: "yAxis",
+           cateAxisName: "xAxis"
+         } : "vertical" === UU ? {
+           numericAxisName: "xAxis",
+           cateAxisName: "yAxis"
+         } : "centric" === UU ? {
+           numericAxisName: "radiusAxis",
+           cateAxisName: "angleAxis"
+         } : {
+           numericAxisName: "angleAxis",
+           cateAxisName: "radiusAxis"
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1767-L1778` → after: `L9845-L9846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9845-L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9845-L9846) · [Before (L1767-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1767-L1778)

```diff
-       "Purple Bed|meta|rot2": {
-         positions: [{
-           block: "Purple Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       kF = function(UU, uU) {
+         return "xAxis" === uU ? UU[uU].width : "yAxis" === uU ? UU[uU].height : void 0
```

#### 57. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1780-L1791` → after: `L9848-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9848-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L9848-L11140) · [Before (L1780-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1780-L1791)

```diff
-       "Purple Bed|meta|rot3": {
-         positions: [{
-           block: "Purple Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       BF = function(UU) {
+         var uU = UU.chartName,
+           FU = UU.GraphicalChild,
+           aU = UU.defaultTooltipEventType,
+           pU = void 0 === aU ? "axis" : aU,
+           NU = UU.validateTooltipEventTypes,
+           dU = void 0 === NU ? ["axis"] : NU,
+           AU = UU.axisComponents,
+           WU = UU.legendContent,
+           xU = UU.formatAxisMap,
+           hU = UU.defaultProps,
+           EU = function(UU, uU) {
+             var FU = uU.graphicalItems,
+               tU = uU.stackGroups,
+               aU = uU.offset,
+               pU = uU.updateId,
+ ... (1277 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1793-L1804` → after: `L11142-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11142-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L11142-L11173) · [Before (L1793-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1793-L1804)

```diff
-       "Purple Bed|meta|rot4": {
-         positions: [{
-           block: "Purple Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       hU = function(UU, uU, FU) {
+         var aU, pU, nU = UU.position,
+           NU = UU.viewBox,
+           dU = UU.offset,
+           oU = UU.className,
+           WU = NU,
+           LU = WU.cx,
+           eU = WU.cy,
+           bU = WU.innerRadius,
+           qU = WU.outerRadius,
+           CU = WU.startAngle,
+           vU = WU.endAngle,
+           iU = WU.clockWise,
+           sU = (bU + qU) / 2,
+           PU = function(UU, uU) {
+             return (0, KU.E)(uU - UU) * Math.min(Math.abs(uU - UU), 360)
+ ... (16 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1806-L1817` → after: `L11175-L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11175-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L11175-L11220) · [Before (L1806-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1806-L1817)

```diff
-       "Blue Bed": {
-         positions: [{
-           block: "Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       EU = function(UU) {
+         var uU = UU.viewBox,
+           FU = UU.offset,
+           tU = UU.position,
+           aU = uU,
+           gU = aU.cx,
+           pU = aU.cy,
+           nU = aU.innerRadius,
+           NU = aU.outerRadius,
+           dU = (aU.startAngle + aU.endAngle) / 2;
+         if ("outside" === tU) {
+           var AU = (0, xU.i)(gU, pU, NU + FU, dU),
+             oU = AU.x;
+           return {
+             x: oU,
+             y: AU.y,
+ ... (30 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1819-L1830` → after: `L11222-L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11222-L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L11222-L11336) · [Before (L1819-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1819-L1830)

```diff
-       "Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       yU = function(UU) {
+         var uU = UU.viewBox,
+           FU = UU.parentViewBox,
+           tU = UU.offset,
+           aU = UU.position,
+           gU = uU,
+           pU = gU.x,
+           nU = gU.y,
+           NU = gU.width,
+           AU = gU.height,
+           oU = AU >= 0 ? 1 : -1,
+           WU = oU * tU,
+           xU = oU > 0 ? "end" : "start",
+           LU = oU > 0 ? "start" : "end",
+           eU = NU >= 0 ? 1 : -1,
+           bU = eU * tU,
+ ... (99 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1832-L1837` → after: `L11338-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11338-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L11338-L11816) · [Before (L1832-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1832-L1837)

```diff
-       "Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       cU = function(UU) {
+         return "cx" in UU && (0, KU.y)(UU.cx)
+       };
+ 
+     function zU(UU) {
+       var uU, FU = UU.offset,
+         aU = iU({
+           offset: void 0 === FU ? 5 : FU
+         }, CU(UU, eU)),
+         pU = aU.viewBox,
+         NU = aU.position,
+         dU = aU.value,
+         KU = aU.children,
+         xU = aU.content,
+         LU = aU.className,
+         bU = void 0 === LU ? "" : LU,
+ ... (463 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1839-L1843` → after: `L11818-L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11818-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L11818-L12461) · [Before (L1839-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1839-L1843)

```diff
-           block: "_Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "renderItems",
+           value: function() {
+             var UU = this,
+               uU = this.props,
+               FU = uU.payload,
+               aU = uU.iconSize,
+               dU = uU.layout,
+               oU = uU.formatter,
+               KU = uU.inactiveColor,
+               xU = {
+                 x: 0,
+                 y: 0,
+                 width: iU,
+                 height: iU
+               },
+               LU = {
+ ... (628 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1845-L1856` → after: `L12463-L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12463-L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L12463-L12658) · [Before (L1845-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1845-L1856)

```diff
-       "Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       iU = Object.keys(vU),
+       sU = "NaN";
+     var GU = function() {
+       function UU(uU, FU) {
+         ! function(UU, uU) {
+           if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+         }(this, UU), this.num = uU, this.unit = FU, this.num = uU, this.unit = FU, Number.isNaN(uU) && (this.unit = ""), "" === FU || qU.test(FU) || (this.num = NaN, this.unit = ""), iU.includes(FU) && (this.num = function(UU, uU) {
+           return UU * vU[uU]
+         }(uU, FU), this.unit = "px")
+       }
+       return uU = UU, tU = [{
+         key: "parse",
+         value: function(uU) {
+           var FU, tU = WU(null !== (FU = CU.exec(uU)) && void 0 !== FU ? FU : [], 3),
+             aU = tU[1],
+             gU = tU[2];
+ ... (180 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1858-L1868` → after: `L12660-L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12660-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L12660-L12662) · [Before (L1858-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1858-L1868)

```diff
-       "Brown Bed": {
-         positions: [{
-           block: "Brown Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
+       IU = function(UU) {
+         return [{
+           words: gU()(UU) ? [] : UU.toString().split(QU)
```

#### 65. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1871-L1882` → after: `L12665-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12665-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L12665-L12737) · [Before (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1871-L1882)

```diff
-       "Brown Bed|meta|rot2": {
-         positions: [{
-           block: "Brown Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       kU = function(UU) {
+         var uU = UU.width,
+           FU = UU.scaleToFit,
+           tU = UU.children,
+           aU = UU.style,
+           gU = UU.breakAll,
+           pU = UU.maxLines;
+         if ((uU || FU) && !NU.b.isSsr) {
+           var dU = rU({
+             breakAll: gU,
+             children: tU,
+             style: aU
+           });
+           return dU ? function(UU, uU, FU, tU, aU) {
+             var gU = UU.maxLines,
+               pU = UU.children,
+ ... (57 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1884-L1889` → after: `L12739-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L12739-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L12739-L13226) · [Before (L1884-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1884-L1889)

```diff
-       "Brown Bed|meta|rot3": {
-         positions: [{
-           block: "Brown Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       BU = "#808080",
+       MU = function(UU) {
+         var uU = UU.x,
+           FU = void 0 === uU ? 0 : uU,
+           aU = UU.y,
+           gU = void 0 === aU ? 0 : aU,
+           NU = UU.lineHeight,
+           AU = void 0 === NU ? "1em" : NU,
+           oU = UU.capHeight,
+           WU = void 0 === oU ? "0.71em" : oU,
+           KU = UU.scaleToFit,
+           xU = void 0 !== KU && KU,
+           LU = UU.textAnchor,
+           eU = void 0 === LU ? "start" : LU,
+           bU = UU.verticalAnchor,
+           qU = void 0 === bU ? "end" : bU,
+ ... (472 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1891-L1902` → after: `L13228-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13228-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13228-L13231) · [Before (L1891-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1891-L1902)

```diff
-           block: "_Brown Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Brown Bed|meta|rot4": {
-         positions: [{
-           block: "Brown Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentDidMount",
+           value: function() {
+             document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
+           }
```

#### 68. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1904-L1915` → after: `L13233-L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13233-L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13233-L13236) · [Before (L1904-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1904-L1915)

```diff
-           block: "_Brown Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Green Bed": {
-         positions: [{
-           block: "Green Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentWillUnmount",
+           value: function() {
+             document.removeEventListener("keydown", this.handleKeyDown)
+           }
```

#### 69. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1917-L1921` → after: `L13238-L13516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13238-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13238-L13516) · [Before (L1917-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1917-L1921)

```diff
-           block: "_Green Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+           key: "componentDidUpdate",
+           value: function() {
+             var UU, uU;
+             this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (uU = this.props.coordinate) || void 0 === uU ? void 0 : uU.y) === this.state. … [truncated]
+           }
+         }, {
+           key: "render",
+           value: function() {
+             var UU = this,
+               uU = this.props,
+               FU = uU.active,
+               aU = uU.allowEscapeViewBox,
+               gU = uU.animationDuration,
+               pU = uU.animationEasing,
+               nU = uU.children,
+               NU = uU.coordinate,
+ ... (263 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1923-L1934` → after: `L13518-L13523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13518-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13518-L13523) · [Before (L1923-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1923-L1934)

```diff
-       "Green Bed|meta|rot2": {
-         positions: [{
-           block: "Green Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       animationDuration: 400,
+       animationEasing: "ease",
+       contentStyle: {},
+       coordinate: {
+         x: 0,
+         y: 0
```

#### 71. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1936-L1947` → after: `L13525-L13534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13525-L13534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13525-L13534) · [Before (L1936-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1936-L1947)

```diff
-       "Green Bed|meta|rot3": {
-         positions: [{
-           block: "Green Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       cursor: !0,
+       cursorStyle: {},
+       filterNull: !0,
+       isAnimationActive: !IU.b.isSsr,
+       itemStyle: {},
+       labelStyle: {},
+       offset: 10,
+       reverseDirection: {
+         x: !1,
+         y: !1
```

#### 72. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1949-L1960` → after: `L13536-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13536-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13536-L13543) · [Before (L1949-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1949-L1960)

```diff
-       "Green Bed|meta|rot4": {
-         positions: [{
-           block: "Green Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       separator: " : ",
+       trigger: "hover",
+       useTranslate3d: !1,
+       viewBox: {
+         x: 0,
+         y: 0,
+         height: 0,
+         width: 0
```

#### 73. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1962-L1973` → after: `L13545-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13545-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13545-L13721) · [Before (L1962-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1962-L1973)

```diff
-       "Red Bed": {
-         positions: [{
-           block: "Red Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       wrapperStyle: {}
+     })
+   },
+   7623: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU
+     });
+     var tU = FU(55),
+       aU = FU(6704),
+       gU = FU(7076),
+       pU = ["children", "className"];
+ 
+     function nU() {
+       return nU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var uU = 1; uU < arguments.length; uU++) {
+           var FU = arguments[uU];
+ ... (161 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1975-L1986` → after: `L13723-L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13723-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13723-L13730) · [Before (L1975-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1975-L1986)

```diff
-       "Red Bed|meta|rot2": {
-         positions: [{
-           block: "Red Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       vU = function() {
+         return (0, tU.useContext)(eU)
+       };
+     var iU = function(UU) {
+         var uU = (0, tU.useContext)(WU);
+         null == uU && (0, aU.b)(!1);
+         var FU = uU[UU];
+         return null == FU && (0, aU.b)(!1), FU
```

#### 75. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1988-L1999` → after: `L13732-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13732-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13732-L13734) · [Before (L1988-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L1988-L1999)

```diff
-       "Red Bed|meta|rot3": {
-         positions: [{
-           block: "Red Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       sU = function() {
+         var UU = (0, tU.useContext)(WU);
+         return (0, oU.k)(UU)
```

#### 76. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2001-L2012` → after: `L13736-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13736-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13736-L13740) · [Before (L2001-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2001-L2012)

```diff
-       "Red Bed|meta|rot4": {
-         positions: [{
-           block: "Red Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       GU = function() {
+         var UU = (0, tU.useContext)(KU);
+         return pU()(UU, (function(UU) {
+           return NU()(UU.domain, Number.isFinite)
+         })) || (0, oU.k)(UU)
```

#### 77. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2014-L2025` → after: `L13742-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13742-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13742-L13746) · [Before (L2014-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2014-L2025)

```diff
-       "Black Bed": {
-         positions: [{
-           block: "Black Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       PU = function(UU) {
+         var uU = (0, tU.useContext)(KU);
+         null == uU && (0, aU.b)(!1);
+         var FU = uU[UU];
+         return null == FU && (0, aU.b)(!1), FU
```

#### 78. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2027-L2038` → after: `L13748-L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13748-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13748-L13749) · [Before (L2027-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2027-L2038)

```diff
-       "Black Bed|meta|rot2": {
-         positions: [{
-           block: "Black Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hU = function() {
+         return (0, tU.useContext)(xU)
```

#### 79. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2040-L2051` → after: `L13751-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13751-L13752) · [Before (L2040-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2040-L2051)

```diff
-       "Black Bed|meta|rot3": {
-         positions: [{
-           block: "Black Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       EU = function() {
+         return (0, tU.useContext)(LU)
```

#### 80. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2053-L2064` → after: `L13754-L13755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13754-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13754-L13755) · [Before (L2053-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2053-L2064)

```diff
-       "Black Bed|meta|rot4": {
-         positions: [{
-           block: "Black Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       yU = function() {
+         return (0, tU.useContext)(qU)
```

#### 81. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2066-L2077` → after: `L13757-L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13757-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13757-L13786) · [Before (L2066-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2066-L2077)

```diff
-       "Tall Grass": {
-         positions: [{
-           block: "Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       cU = function() {
+         return (0, tU.useContext)(bU)
+       }
+   },
+   8032: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => wU
+     });
+     var tU = FU(55);
+ 
+     function aU() {}
+ 
+     function gU(UU, uU, FU) {
+       UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + uU) / 6, (UU._y0 + 4 * UU._y1 + FU) / 6)
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2079-L2090` → after: `L13788-L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13788-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13788-L13789) · [Before (L2079-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2079-L2090)

```diff
-       "Jungle Tall Grass": {
-         positions: [{
-           block: "Jungle Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Jungle Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 83. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2092-L2103` → after: `L13791-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13791-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13791-L13792) · [Before (L2092-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2092-L2103)

```diff
-       "White Strongbed": {
-         positions: [{
-           block: "White Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 84. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2105-L2116` → after: `L13794-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13794-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13794-L13800) · [Before (L2105-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2105-L2116)

```diff
-       "White Strongbed|meta|rot2": {
-         positions: [{
-           block: "White Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 3:
+             gU(this, this._x1, this._y1);
+           case 2:
+             this._context.lineTo(this._x1, this._y1)
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 85. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2118-L2129` → after: `L13802-L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13802-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13802-L13821) · [Before (L2118-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2118-L2129)

```diff
-       "White Strongbed|meta|rot3": {
-         positions: [{
-           block: "White Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
+           default:
+             gU(this, UU, uU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
+       }
+     }, nU.prototype = {
+ ... (4 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2131-L2142` → after: `L13823-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13823-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13823-L13833) · [Before (L2131-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2131-L2142)

```diff
-       "White Strongbed|meta|rot4": {
-         positions: [{
-           block: "White Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 1:
+             this._context.moveTo(this._x2, this._y2), this._context.closePath();
+             break;
+           case 2:
+             this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
+             break;
+           case 3:
+             this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4)
+         }
```

#### 87. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2144-L2155` → after: `L13835-L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13835-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13835-L13853) · [Before (L2144-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2144-L2155)

```diff
-       "Orange Strongbed": {
-         positions: [{
-           block: "Orange Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._x2 = UU, this._y2 = uU;
+             break;
+           case 1:
+             this._point = 2, this._x3 = UU, this._y3 = uU;
+             break;
+           case 2:
+             this._point = 3, this._x4 = UU, this._y4 = uU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + uU) / 6);
+             break;
+           default:
+             gU(this, UU, uU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2157-L2168` → after: `L13855-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13855-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13855-L13856) · [Before (L2157-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2157-L2168)

```diff
-       "Orange Strongbed|meta|rot2": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 89. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2170-L2181` → after: `L13858-L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13858-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13858-L13859) · [Before (L2170-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2170-L2181)

```diff
-       "Orange Strongbed|meta|rot3": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 90. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2183-L2194` → after: `L13861-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13861-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13861-L13862) · [Before (L2183-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2183-L2194)

```diff
-       "Orange Strongbed|meta|rot4": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 91. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2196-L2207` → after: `L13864-L13990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13864-L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13864-L13990) · [Before (L2196-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2196-L2207)

```diff
-       "Magenta Strongbed": {
-         positions: [{
-           block: "Magenta Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1;
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3;
+             var FU = (this._x0 + 4 * this._x1 + UU) / 6,
+               tU = (this._y0 + 4 * this._y1 + uU) / 6;
+             this._line ? this._context.lineTo(FU, tU) : this._context.moveTo(FU, tU);
+             break;
+           case 3:
+             this._point = 4;
+ ... (111 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2209-L2220` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13992-L13993) · [Before (L2209-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2209-L2220)

```diff
-       "Magenta Strongbed|meta|rot2": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         this._point && this._context.closePath()
```

#### 93. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2222-L2233` → after: `L13995-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L13995-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L13995-L14000) · [Before (L2222-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2222-L2233)

```diff
-       "Magenta Strongbed|meta|rot3": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         UU = +UU, uU = +uU, this._point ? this._context.lineTo(UU, uU) : (this._point = 1, this._context.moveTo(UU, uU))
+       }
+     }, oU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 94. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2235-L2246` → after: `L14002-L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14002-L14003) · [Before (L2235-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2235-L2246)

```diff
-       "Magenta Strongbed|meta|rot4": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 95. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2248-L2259` → after: `L14005-L14006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14005-L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14005-L14006) · [Before (L2248-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2248-L2259)

```diff
-       "Light Blue Strongbed": {
-         positions: [{
-           block: "Light Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._point = 0
```

#### 96. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2261-L2272` → after: `L14008-L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14008-L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14008-L14009) · [Before (L2261-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2261-L2272)

```diff
-       "Light Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 97. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2274-L2285` → after: `L14011-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14011-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14011-L14024) · [Before (L2274-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2274-L2285)

```diff
-       "Light Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             this._context.lineTo(UU, uU)
+         }
+       }
+     }, bU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 98. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2287-L2298` → after: `L14026-L14027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14026-L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14026-L14027) · [Before (L2287-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2287-L2298)

```diff
-       "Light Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 99. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2300-L2311` → after: `L14029-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14029-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14029-L14030) · [Before (L2300-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2300-L2311)

```diff
-       "Yellow Strongbed": {
-         positions: [{
-           block: "Yellow Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
```

#### 100. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2313-L2324` → after: `L14032-L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14032-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14032-L14039) · [Before (L2313-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2313-L2324)

```diff
-       "Yellow Strongbed|meta|rot2": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 2:
+             this._context.lineTo(this._x1, this._y1);
+             break;
+           case 3:
+             eU(this, this._t0, LU(this, this._t0))
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 101. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2326-L2337` → after: `L14041-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14041-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14041-L14064) · [Before (L2326-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2326-L2337)

```diff
-       "Yellow Strongbed|meta|rot3": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         var FU = NaN;
+         if (uU = +uU, (UU = +UU) !== this._x1 || uU !== this._y1) {
+           switch (this._point) {
+             case 0:
+               this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+               break;
+             case 1:
+               this._point = 2;
+               break;
+             case 2:
+               this._point = 3, eU(this, LU(this, FU = xU(this, UU, uU)), FU);
+               break;
+             default:
+               eU(this, this._t0, FU = xU(this, UU, uU))
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2339-L2350` → after: `L14066-L14067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14066-L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14066-L14067) · [Before (L2339-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2339-L2350)

```diff
-       "Yellow Strongbed|meta|rot4": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       closePath: function() {
+         this._context.closePath()
```

#### 103. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2352-L2363` → after: `L14069-L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14069-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14069-L14070) · [Before (L2352-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2352-L2363)

```diff
-       "Lime Strongbed": {
-         positions: [{
-           block: "Lime Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineTo: function(UU, uU) {
+         this._context.lineTo(uU, UU)
```

#### 104. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2365-L2376` → after: `L14072-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14072-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14072-L14077) · [Before (L2365-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2365-L2376)

```diff
-       "Lime Strongbed|meta|rot2": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       bezierCurveTo: function(UU, uU, FU, tU, aU, gU) {
+         this._context.bezierCurveTo(uU, UU, tU, FU, gU, aU)
+       }
+     }, vU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 105. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2378-L2389` → after: `L14079-L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14079-L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14079-L14080) · [Before (L2378-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2378-L2389)

```diff
-       "Lime Strongbed|meta|rot3": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 106. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2391-L2402` → after: `L14082-L14083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14082-L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14082-L14083) · [Before (L2391-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2391-L2402)

```diff
-       "Lime Strongbed|meta|rot4": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x = [], this._y = []
```

#### 107. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2404-L2415` → after: `L14085-L14093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14085-L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14085-L14093) · [Before (L2404-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2404-L2415)

```diff
-       "Pink Strongbed": {
-         positions: [{
-           block: "Pink Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         var UU = this._x,
+           uU = this._y,
+           FU = UU.length;
+         if (FU)
+           if (this._line ? this._context.lineTo(UU[0], uU[0]) : this._context.moveTo(UU[0], uU[0]), 2 === FU) this._context.lineTo(UU[1], uU[1]);
+           else
+             for (var tU = iU(UU), aU = iU(uU), gU = 0, pU = 1; pU < FU; ++gU, ++pU) this._context.bezierCurveTo(tU[0][gU], aU[0][gU], tU[1][gU], aU[1][gU], UU[pU], uU[pU]);
+         (this._line || 0 !== this._line && 1 === FU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
```

#### 108. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2417-L2428` → after: `L14095-L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14095-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14095-L14100) · [Before (L2417-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2417-L2428)

```diff
-       "Pink Strongbed|meta|rot2": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, uU) {
+         this._x.push(+UU), this._y.push(+uU)
+       }
+     }, sU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 109. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2430-L2441` → after: `L14102-L14103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14102-L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14102-L14103) · [Before (L2430-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2430-L2441)

```diff
-       "Pink Strongbed|meta|rot3": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 110. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2443-L2454` → after: `L14105-L14106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14105-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14105-L14106) · [Before (L2443-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2443-L2454)

```diff
-       "Pink Strongbed|meta|rot4": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x = this._y = NaN, this._point = 0
```

#### 111. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2456-L2467` → after: `L14108-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14108-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14108-L14109) · [Before (L2456-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2456-L2467)

```diff
-       "Gray Strongbed": {
-         positions: [{
-           block: "Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
```

#### 112. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2469-L2480` → after: `L14111-L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14111-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14111-L14326) · [Before (L2469-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2469-L2480)

```diff
-       "Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             if (this._t <= 0) this._context.lineTo(this._x, uU), this._context.lineTo(UU, uU);
+             else {
+               var FU = this._x * (1 - this._t) + UU * this._t;
+               this._context.lineTo(FU, this._y), this._context.lineTo(FU, uU)
+             }
+         }
+         this._x = UU, this._y = uU
+       }
+ ... (200 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2482-L2493` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14328-L14329) · [Before (L2482-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2482-L2493)

```diff
-       "Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       OU = function(UU) {
+         return UU.x === +UU.x && UU.y === +UU.y
```

#### 114. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2495-L2506` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14331-L14332) · [Before (L2495-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2495-L2506)

```diff
-       "Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       TU = function(UU) {
+         return UU.x
```

#### 115. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2508-L2519` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14334-L14335) · [Before (L2508-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2508-L2519)

```diff
-       "Light Gray Strongbed": {
-         positions: [{
-           block: "Light Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       HU = function(UU) {
+         return UU.y
```

#### 116. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2521-L2532` → after: `L14337-L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14337-L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14337-L14369) · [Before (L2521-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2521-L2532)

```diff
-       "Light Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       mU = function(UU) {
+         var uU, FU = UU.type,
+           tU = void 0 === FU ? "linear" : FU,
+           aU = UU.points,
+           gU = void 0 === aU ? [] : aU,
+           pU = UU.baseLine,
+           nU = UU.layout,
+           NU = UU.connectNulls,
+           dU = void 0 !== NU && NU,
+           AU = function(UU, uU) {
+             if (jU()(UU)) return UU;
+             var FU = "curve".concat(SU()(UU));
+             return "curveMonotone" !== FU && "curveBump" !== FU || !uU ? lU[FU] || WU : lU["".concat(FU).concat("vertical" === uU ? "Y" : "X")]
+           }(tU, nU),
+           oU = dU ? gU.filter((function(UU) {
+             return OU(UU)
+ ... (17 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2534-L2545` → after: `L14371-L14544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14371-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14371-L14544) · [Before (L2534-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2534-L2545)

```diff
-       "Light Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       wU = function(UU) {
+         var uU = UU.className,
+           FU = UU.points,
+           aU = UU.path,
+           gU = UU.pathRef;
+         if ((!FU || !FU.length) && !aU) return null;
+         var pU = FU && FU.length ? mU(UU) : aU;
+         return tU.createElement("path", MU({}, (0, IU.e)(UU, !1), (0, rU.i)(UU), {
+           className: (0, QU.c)("recharts-curve", uU),
+           d: pU,
+           ref: gU
+         }))
+       }
+   },
+   7783: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (158 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2547-L2558` → after: `L14546-L14561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14546-L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14546-L14561) · [Before (L2547-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2547-L2558)

```diff
-       "Light Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       LU = function(UU, uU) {
+         if (!UU || !uU) return !1;
+         var FU = UU.x,
+           tU = UU.y,
+           aU = uU.x,
+           gU = uU.y,
+           pU = uU.width,
+           nU = uU.height;
+         if (Math.abs(pU) > 0 && Math.abs(nU) > 0) {
+           var NU = Math.min(aU, aU + pU),
+             dU = Math.max(aU, aU + pU),
+             AU = Math.min(gU, gU + nU),
+             oU = Math.max(gU, gU + nU);
+           return FU >= NU && FU <= dU && tU >= AU && tU <= oU
+         }
+         return !1
```

#### 119. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2560-L2571` → after: `L14563-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14563-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14563-L14573) · [Before (L2560-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2560-L2571)

```diff
-       "Cyan Strongbed": {
-         positions: [{
-           block: "Cyan Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       eU = {
+         x: 0,
+         y: 0,
+         width: 0,
+         height: 0,
+         radius: 0,
+         isAnimationActive: !1,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 120. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2573-L2584` → after: `L14575-L14731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14575-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14575-L14731) · [Before (L2573-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2573-L2584)

```diff
-       "Cyan Strongbed|meta|rot2": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       bU = function(UU) {
+         var uU = WU(WU({}, eU), UU),
+           FU = (0, tU.useRef)(),
+           nU = dU((0, tU.useState)(-1), 2),
+           AU = nU[0],
+           oU = nU[1];
+         (0, tU.useEffect)((function() {
+           if (FU.current && FU.current.getTotalLength) try {
+             var UU = FU.current.getTotalLength();
+             UU && oU(UU)
+           } catch (uU) {}
+         }), []);
+         var KU = uU.x,
+           LU = uU.y,
+           bU = uU.width,
+           qU = uU.height,
+ ... (141 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2586-L2597` → after: `L14733-L14751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14733-L14751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14733-L14751) · [Before (L2586-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2586-L2597)

```diff
-       "Cyan Strongbed|meta|rot3": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       xU = function(UU) {
+         var uU = UU.cx,
+           FU = UU.cy,
+           tU = UU.innerRadius,
+           aU = UU.outerRadius,
+           gU = UU.startAngle,
+           NU = function(UU, uU) {
+             return (0, nU.E)(uU - UU) * Math.min(Math.abs(uU - UU), 359.999)
+           }(gU, UU.endAngle),
+           dU = gU + NU,
+           AU = (0, pU.i)(uU, FU, aU, gU),
+           oU = (0, pU.i)(uU, FU, aU, dU),
+           WU = "M ".concat(AU.x, ",").concat(AU.y, "\n    A ").concat(aU, ",").concat(aU, ",0,\n    ").concat(+(Math.abs(NU) > 180), ",").concat(+(gU > dU), ",\n    ").concat(oU.x, ",").concat(oU.y, "\n  ");
+         if (tU > 0) {
+           var KU = (0, pU.i)(uU, FU, tU, gU),
+             xU = (0, pU.i)(uU, FU, tU, dU);
+ ... (3 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2599-L2610` → after: `L14753-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14753-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14753-L14762) · [Before (L2599-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2599-L2610)

```diff
-       "Cyan Strongbed|meta|rot4": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       LU = {
+         cx: 0,
+         cy: 0,
+         innerRadius: 0,
+         outerRadius: 0,
+         startAngle: 0,
+         endAngle: 0,
+         cornerRadius: 0,
+         forceCornerRadius: !1,
+         cornerIsExternal: !1
```

#### 123. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2612-L2623` → after: `L14764-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14764-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14764-L14898) · [Before (L2612-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2612-L2623)

```diff
-       "Purple Strongbed": {
-         positions: [{
-           block: "Purple Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       eU = function(UU) {
+         var uU = oU(oU({}, LU), UU),
+           FU = uU.cx,
+           pU = uU.cy,
+           NU = uU.innerRadius,
+           AU = uU.outerRadius,
+           WU = uU.cornerRadius,
+           eU = uU.forceCornerRadius,
+           bU = uU.cornerIsExternal,
+           qU = uU.startAngle,
+           CU = uU.endAngle,
+           vU = uU.className;
+         if (AU < NU || qU === CU) return null;
+         var iU, sU = (0, aU.c)("recharts-sector", vU),
+           GU = AU - NU,
+           PU = (0, nU.m)(WU, GU, 0, !0);
+ ... (119 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2625-L2636` → after: `L14900-L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14900-L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14900-L14904) · [Before (L2625-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2625-L2636)

```diff
-       "Purple Strongbed|meta|rot2": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       WU = {
+         draw(UU, uU) {
+           const FU = NU(uU / 5) / 2;
+           UU.moveTo(-3 * FU, -FU), UU.lineTo(-FU, -FU), UU.lineTo(-FU, -3 * FU), UU.lineTo(FU, -3 * FU), UU.lineTo(FU, -FU), UU.lineTo(3 * FU, -FU), UU.lineTo(3 * FU, FU), UU.lineTo(FU, FU), UU.lineTo(FU, 3 * FU), UU.lineTo(-FU, 3 * FU), UU.lineTo(-FU, FU), UU.lineTo(-3 * FU, FU) … [truncated]
+         }
```

#### 125. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2638-L2649` → after: `L14906-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14906-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14906-L14913) · [Before (L2638-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2638-L2649)

```diff
-       "Purple Strongbed|meta|rot3": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       KU = NU(1 / 3),
+       xU = 2 * KU,
+       LU = {
+         draw(UU, uU) {
+           const FU = NU(uU / xU),
+             tU = FU * KU;
+           UU.moveTo(0, -FU), UU.lineTo(tU, 0), UU.lineTo(0, FU), UU.lineTo(-tU, 0), UU.closePath()
+         }
```

#### 126. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2651-L2662` → after: `L14915-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14915-L14920) · [Before (L2651-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2651-L2662)

```diff
-       "Purple Strongbed|meta|rot4": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       eU = {
+         draw(UU, uU) {
+           const FU = NU(uU),
+             tU = -FU / 2;
+           UU.rect(tU, tU, FU, FU)
+         }
```

#### 127. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2664-L2675` → after: `L14922-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14922-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14922-L14938) · [Before (L2664-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2664-L2675)

```diff
-       "Blue Strongbed": {
-         positions: [{
-           block: "Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       bU = nU(dU / 10) / nU(7 * dU / 10),
+       qU = nU(AU / 10) * bU,
+       CU = -pU(AU / 10) * bU,
+       vU = {
+         draw(UU, uU) {
+           const FU = NU(.8908130915292852 * uU),
+             tU = qU * FU,
+             aU = CU * FU;
+           UU.moveTo(0, -FU), UU.lineTo(tU, aU);
+           for (let gU = 1; gU < 5; ++gU) {
+             const uU = AU * gU / 5,
+               NU = pU(uU),
+               dU = nU(uU);
+             UU.lineTo(dU * FU, -NU * FU), UU.lineTo(NU * tU - dU * aU, dU * tU + NU * aU)
+           }
+           UU.closePath()
+ ... (1 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2677-L2688` → after: `L14940-L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14940-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14940-L14945) · [Before (L2677-L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2677-L2688)

```diff
-       "Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       iU = NU(3),
+       sU = {
+         draw(UU, uU) {
+           const FU = -NU(uU / (3 * iU));
+           UU.moveTo(0, 2 * FU), UU.lineTo(-iU * FU, -FU), UU.lineTo(iU * FU, -FU), UU.closePath()
+         }
```

#### 129. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2690-L2701` → after: `L14947-L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14947-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L14947-L15056) · [Before (L2690-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2690-L2701)

```diff
-       "Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       GU = -.5,
+       PU = NU(3) / 2,
+       hU = 1 / NU(12),
+       EU = 3 * (hU / 2 + 1),
+       yU = {
+         draw(UU, uU) {
+           const FU = NU(uU / EU),
+             tU = FU / 2,
+             aU = FU * hU,
+             gU = tU,
+             pU = FU * hU + FU,
+             nU = -gU,
+             dU = pU;
+           UU.moveTo(tU, aU), UU.lineTo(gU, pU), UU.lineTo(nU, dU), UU.lineTo(GU * tU - PU * aU, PU * tU + GU * aU), UU.lineTo(GU * gU - PU * pU, PU * gU + GU * pU), UU.lineTo(GU * nU - PU * dU, PU * nU + GU * dU), UU.lineTo(GU * tU + PU * aU, GU * aU - PU * tU), UU.lineTo(GU * gU … [truncated]
+         }
+       };
+ ... (94 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2703-L2714` → after: `L15058-L15255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15058-L15255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15058-L15255) · [Before (L2703-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2703-L2714)

```diff
-       "Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       XU = Math.PI / 180,
+       RU = function(UU) {
+         var uU = UU.type,
+           FU = void 0 === uU ? "circle" : uU,
+           aU = UU.size,
+           pU = void 0 === aU ? 64 : aU,
+           nU = UU.sizeType,
+           NU = void 0 === nU ? "area" : nU,
+           dU = IU(IU({}, BU(UU, jU)), {}, {
+             type: FU,
+             size: pU,
+             sizeType: NU
+           }),
+           AU = dU.className,
+           WU = dU.cx,
+           KU = dU.cy,
+ ... (182 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2716-L2727` → after: `L15257-L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15257-L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15257-L15266) · [Before (L2716-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2716-L2727)

```diff
-       "Brown Strongbed": {
-         positions: [{
-           block: "Brown Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       PU = {
+         x: 0,
+         y: 0,
+         upperWidth: 0,
+         lowerWidth: 0,
+         height: 0,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 132. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2729-L2740` → after: `L15268-L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15268-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15268-L15333) · [Before (L2729-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2729-L2740)

```diff
-       "Brown Strongbed|meta|rot2": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hU = function(UU) {
+         var uU = iU(iU({}, PU), UU),
+           FU = (0, tU.useRef)(),
+           aU = qU((0, tU.useState)(-1), 2),
+           gU = aU[0],
+           pU = aU[1];
+         (0, tU.useEffect)((function() {
+           if (FU.current && FU.current.getTotalLength) try {
+             var UU = FU.current.getTotalLength();
+             UU && pU(UU)
+           } catch (uU) {}
+         }), []);
+         var nU = uU.x,
+           NU = uU.y,
+           dU = uU.upperWidth,
+           AU = uU.lowerWidth,
+ ... (50 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2742-L2753` → after: `L15335-L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15335-L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15335-L15660) · [Before (L2742-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2742-L2753)

```diff
-       "Brown Strongbed|meta|rot3": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       EU = FU(7991),
+       yU = FU(7623),
+       cU = FU(7711),
+       zU = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];
+ 
+     function JU(UU) {
+       return JU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, JU(UU)
+     }
+ 
+     function SU(UU, uU) {
+       if (null == UU) return {};
+       var FU, tU, aU = function(UU, uU) {
+ ... (310 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2755-L2766` → after: `L15662-L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15662-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15662-L15672) · [Before (L2755-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2755-L2766)

```diff
-       "Brown Strongbed|meta|rot4": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       qU = function(UU, uU) {
+         var FU = UU.x,
+           tU = UU.y,
+           aU = uU.x,
+           gU = uU.y;
+         return {
+           x: Math.min(FU, aU),
+           y: Math.min(tU, gU),
+           width: Math.abs(aU - FU),
+           height: Math.abs(gU - tU)
+         }
```

#### 135. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2768-L2773` → after: `L15674-L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15674-L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15674-L15681) · [Before (L2768-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2768-L2773)

```diff
-       "Green Strongbed": {
-         positions: [{
-           block: "Green Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+       CU = function(UU) {
+         var uU = UU.x1,
+           FU = UU.y1,
+           tU = UU.x2,
+           aU = UU.y2;
+         return qU({
+           x: uU,
+           y: FU
```

#### 136. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2775-L2779` → after: `L15683-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15683-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15683-L15685) · [Before (L2775-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2775-L2779)

```diff
-           block: "_Green Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+           x: tU,
+           y: aU
+         })
```

#### 137. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2781-L2786` → after: `L15687-L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15687-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15687-L15697) · [Before (L2781-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2781-L2786)

```diff
-       "Green Strongbed|meta|rot2": {
-         positions: [{
-           block: "Green Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+       vU = function() {
+         function UU(uU) {
+           ! function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, UU), this.scale = uU
+         }
+         return uU = UU, FU = [{
+           key: "domain",
+           get: function() {
+             return this.scale.domain
+           }
```

#### 138. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2788-L2799` → after: `L15699-L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15699-L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15699-L15702) · [Before (L2788-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2788-L2799)

```diff
-           block: "_Green Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Green Strongbed|meta|rot3": {
-         positions: [{
-           block: "Green Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "range",
+           get: function() {
+             return this.scale.range
+           }
```

#### 139. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2801-L2812` → after: `L15704-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15704-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15704-L15707) · [Before (L2801-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2801-L2812)

```diff
-           block: "_Green Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Green Strongbed|meta|rot4": {
-         positions: [{
-           block: "Green Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMin",
+           get: function() {
+             return this.range()[0]
+           }
```

#### 140. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2814-L2825` → after: `L15709-L15712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15709-L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15709-L15712) · [Before (L2814-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2814-L2825)

```diff
-           block: "_Green Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Red Strongbed": {
-         positions: [{
-           block: "Red Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMax",
+           get: function() {
+             return this.range()[1]
+           }
```

#### 141. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2827-L2838` → after: `L15714-L15717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15714-L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15714-L15717) · [Before (L2827-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2827-L2838)

```diff
-           block: "_Red Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Red Strongbed|meta|rot2": {
-         positions: [{
-           block: "Red Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "bandwidth",
+           get: function() {
+             return this.scale.bandwidth
+           }
```

#### 142. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2840-L2851` → after: `L15719-L15742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15719-L15742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15719-L15742) · [Before (L2840-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2840-L2851)

```diff
-           block: "_Red Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Red Strongbed|meta|rot3": {
-         positions: [{
-           block: "Red Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "apply",
+           value: function(UU) {
+             var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+               FU = uU.bandAware,
+               tU = uU.position;
+             if (void 0 !== UU) {
+               if (tU) switch (tU) {
+                 case "start":
+                 default:
+                   return this.scale(UU);
+                 case "middle":
+                   var aU = this.bandwidth ? this.bandwidth() / 2 : 0;
+                   return this.scale(UU) + aU;
+                 case "end":
+                   var gU = this.bandwidth ? this.bandwidth() : 0;
+                   return this.scale(UU) + gU
+ ... (8 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2853-L2857` → after: `L15744-L16227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15744-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L15744-L16227) · [Before (L2853-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2853-L2857)

```diff
-           block: "_Red Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "isInRange",
+           value: function(UU) {
+             var uU = this.range(),
+               FU = uU[0],
+               tU = uU[uU.length - 1];
+             return FU <= tU ? UU >= FU && UU <= tU : UU >= tU && UU <= FU
+           }
+         }], tU = [{
+           key: "create",
+           value: function(uU) {
+             return new UU(uU)
+           }
+         }], FU && WU(uU.prototype, FU), tU && WU(uU, tU), Object.defineProperty(uU, "prototype", {
+           writable: !1
+         }), uU;
+         var uU, FU, tU
+ ... (468 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2859-L2870` → after: `L16229-L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16229-L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16229-L16230) · [Before (L2859-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2859-L2870)

```diff
-       "Red Strongbed|meta|rot4": {
-         positions: [{
-           block: "Red Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       displayable() {
+         return this.rgb().displayable()
```

#### 145. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2872-L2883` → after: `L16232-L16235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16232-L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16232-L16235) · [Before (L2872-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2872-L2883)

```diff
-       "Black Strongbed": {
-         positions: [{
-           block: "Black Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       hex: IU,
+       formatHex: IU,
+       formatHex8: function() {
+         return this.rgb().formatHex8()
```

#### 146. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2885-L2896` → after: `L16237-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16237-L16238) · [Before (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2885-L2896)

```diff
-       "Black Strongbed|meta|rot2": {
-         positions: [{
-           block: "Black Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       formatHsl: function() {
+         return YU(this).formatHsl()
```

#### 147. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2898-L2909` → after: `L16240-L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16240-L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16240-L16244) · [Before (L2898-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2898-L2909)

```diff
-       "Black Strongbed|meta|rot3": {
-         positions: [{
-           block: "Black Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       formatRgb: kU,
+       toString: kU
+     }), vU(fU, RU, iU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? PU : Math.pow(PU, UU), new fU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 148. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2911-L2922` → after: `L16246-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16246-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16246-L16247) · [Before (L2911-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2911-L2922)

```diff
-       "Black Strongbed|meta|rot4": {
-         positions: [{
-           block: "Black Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       darker(UU) {
+         return UU = null == UU ? GU : Math.pow(GU, UU), new fU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 149. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2924-L2935` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16249-L16250) · [Before (L2924-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2924-L2935)

```diff
-       "Leaf Bed": {
-         positions: [{
-           block: "Leaf Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       rgb() {
+         return this
```

#### 150. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2937-L2948` → after: `L16252-L16253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16252-L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16252-L16253) · [Before (L2937-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2937-L2948)

```diff
-       "Leaf Bed|meta|rot2": {
-         positions: [{
-           block: "Leaf Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       clamp() {
+         return new fU(HU(this.r), HU(this.g), HU(this.b), TU(this.opacity))
```

#### 151. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2950-L2961` → after: `L16255-L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16255-L16256) · [Before (L2950-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2950-L2961)

```diff
-       "Leaf Bed|meta|rot3": {
-         positions: [{
-           block: "Leaf Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       displayable() {
+         return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
```

#### 152. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2963-L2974` → after: `L16258-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16258-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16258-L16261) · [Before (L2963-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2963-L2974)

```diff
-       "Leaf Bed|meta|rot4": {
-         positions: [{
-           block: "Leaf Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       hex: lU,
+       formatHex: lU,
+       formatHex8: function() {
+         return `#${mU(this.r)}${mU(this.g)}${mU(this.b)}${mU(255*(isNaN(this.opacity)?1:this.opacity))}`
```

#### 153. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2976-L2987` → after: `L16263-L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16263-L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16263-L16269) · [Before (L2976-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2976-L2987)

```diff
-       "Vending Machine": {
-         positions: [{
-           block: "Vending Machine",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       formatRgb: OU,
+       toString: OU
+     })), vU(VU, (function(UU, uU, FU, tU) {
+       return 1 === arguments.length ? YU(UU) : new VU(UU, uU, FU, null == tU ? 1 : tU)
+     }), iU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? PU : Math.pow(PU, UU), new VU(this.h, this.s, this.l * UU, this.opacity)
```

#### 154. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2989-L3000` → after: `L16271-L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16271-L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16271-L16272) · [Before (L2989-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L2989-L3000)

```diff
-       "Vending Machine|meta|rot2": {
-         positions: [{
-           block: "Vending Machine|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot2",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       darker(UU) {
+         return UU = null == UU ? GU : Math.pow(GU, UU), new VU(this.h, this.s, this.l * UU, this.opacity)
```

#### 155. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3002-L3013` → after: `L16274-L16280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16274-L16280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16274-L16280) · [Before (L3002-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3002-L3013)

```diff
-       "Vending Machine|meta|rot3": {
-         positions: [{
-           block: "Vending Machine|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       rgb() {
+         var UU = this.h % 360 + 360 * (this.h < 0),
+           uU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
+           FU = this.l,
+           tU = FU + (FU < .5 ? FU : 1 - FU) * uU,
+           aU = 2 * FU - tU;
+         return new fU(uu(UU >= 240 ? UU - 240 : UU + 120, aU, tU), uu(UU, aU, tU), uu(UU < 120 ? UU + 240 : UU - 120, aU, tU), this.opacity)
```

#### 156. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3015-L3026` → after: `L16282-L16283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16282-L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16282-L16283) · [Before (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3015-L3026)

```diff
-       "Vending Machine|meta|rot4": {
-         positions: [{
-           block: "Vending Machine|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot4",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       clamp() {
+         return new VU(DU(this.h), Uu(this.s), Uu(this.l), TU(this.opacity))
```

#### 157. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3028-L3100` → after: `L16285-L16286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16285-L16286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16285-L16286) · [Before (L3028-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3028-L3100)

```diff
-       ...kU("White"),
-       ...kU("Orange"),
-       ...kU("Magenta"),
-       ...kU("Light Blue"),
-       ...kU("Yellow"),
-       ...kU("Lime"),
-       ...kU("Pink"),
-       ...kU("Gray"),
-       ...kU("Light Gray"),
-       ...kU("Cyan"),
-       ...kU("Purple"),
-       ...kU("Blue"),
-       ...kU("Brown"),
-       ...kU("Green"),
-       ...kU("Red"),
-       ...kU("Black"),
- ... (57 more removed lines; see GitHub link above)
+       displayable() {
+         return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
```

#### 158. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3102-L3128` → after: `L16288-L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16288-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16288-L16590) · [Before (L3102-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3102-L3128)

```diff
-       "Auto Miner|meta|rot2": {
-         positions: [{
-           block: "Auto Miner|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot2",
-           x: -1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot2",
-           x: -2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       formatHsl() {
+         const UU = TU(this.opacity);
+         return `${1===UU?"hsl(":"hsla("}${DU(this.h)}, ${100*Uu(this.s)}%, ${100*Uu(this.l)}%${1===UU?")":`, ${UU})`}`
+       }
+     }));
+     const tu = UU => () => UU;
+ 
+     function au(UU, uU) {
+       return function(FU) {
+         return UU + FU * uU
+       }
+     }
+ 
+     function gu(UU) {
+       return 1 === (UU = +UU) ? pu : function(uU, FU) {
+         return FU - uU ? function(UU, uU, FU) {
+ ... (287 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3130-L3156` → after: `L16592-L16605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16592-L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16592-L16605) · [Before (L3130-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3130-L3156)

```diff
-       "Auto Miner|meta|rot3": {
-         positions: [{
-           block: "Auto Miner|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 1
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 2
- ... (11 more removed lines; see GitHub link above)
+       e: (UU, uU) => UU.toExponential(uU),
+       f: (UU, uU) => UU.toFixed(uU),
+       g: (UU, uU) => UU.toPrecision(uU),
+       o: UU => Math.round(UU).toString(8),
+       p: (UU, uU) => ru(100 * UU, uU),
+       r: ru,
+       s: function(UU, uU) {
+         var FU = ju(UU, uU);
+         if (!FU) return cu = void 0, UU.toPrecision(uU);
+         var tU = FU[0],
+           aU = FU[1],
+           gU = aU - (cu = 3 * Math.max(-8, Math.min(8, Math.floor(aU / 3)))) + 1,
+           pU = tU.length;
+         return gU === pU ? tU : gU > pU ? tU + new Array(gU - pU + 1).join("0") : gU > 0 ? tU.slice(0, gU) + "." + tU.slice(gU) : "0." + new Array(1 - gU).join("0") + ju(UU, Math.max(0, uU + gU - 1))[0]
```

#### 160. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3158-L3184` → after: `L16607-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16607-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L16607-L17392) · [Before (L3158-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3158-L3184)

```diff
-       "Auto Miner|meta|rot4": {
-         positions: [{
-           block: "Auto Miner|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot4",
-           x: 1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot4",
-           x: 2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       X: UU => Math.round(UU).toString(16).toUpperCase(),
+       x: UU => Math.round(UU).toString(16)
+     };
+ 
+     function ku(UU) {
+       return UU
+     }
+     var Bu, Mu, Xu, Ru = Array.prototype.map,
+       fu = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
+ 
+     function lu(UU) {
+       var uU, FU, tU = void 0 === UU.grouping || void 0 === UU.thousands ? ku : (uU = Ru.call(UU.grouping, Number), FU = UU.thousands + "", function(UU, tU) {
+           for (var aU = UU.length, gU = [], pU = 0, nU = uU[0], NU = 0; aU > 0 && nU > 0 && (NU + nU + 1 > tU && (nU = Math.max(1, tU - NU)), gU.push(UU.substring(aU -= nU, aU + nU)), !((NU += nU + 1) > tU));) nU = uU[pU = (pU + 1) % uU.length];
+           return gU.reverse().join(FU)
+         }),
+         aU = void 0 === UU.currency ? "" : UU.currency[0] + "",
+ ... (770 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3186-L3243` → after: `L17394-L17975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L17394-L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L17394-L17975) · [Before (L3186-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3186-L3243)

```diff
-       ... function() {
-         const UU = "Lunite Auto Miner";
-         return {
-           [UU]: {
-             positions: [{
-               block: UU,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body",
-               x: 0,
-               y: 1,
-               z: -1
-             }, {
-               block: "_Lunite Auto Miner Drill Front",
- ... (42 more removed lines; see GitHub link above)
+       zt = /^\s*\d+/,
+       Jt = /^%/,
+       St = /[\\^$*+?|[\]().{}]/g;
+ 
+     function Zt(UU, uU, FU) {
+       var tU = UU < 0 ? "-" : "",
+         aU = (tU ? -UU : UU) + "",
+         gU = aU.length;
+       return tU + (gU < FU ? new Array(FU - gU + 1).join(uU) + aU : aU)
+     }
+ 
+     function jt(UU) {
+       return UU.replace(St, "\\$&")
+     }
+ 
+     function Qt(UU) {
+ ... (566 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3245-L3271` → after: `L17977-L18021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R17977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L17977-L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L17977-L18021) · [Before (L3245-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3245-L3271)

```diff
-           [`${UU}|meta|rot3`]: {
-             positions: [{
-               block: `${UU}|meta|rot3`,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body|meta|rot3",
-               x: 0,
-               y: 1,
-               z: 1
-             }, {
-               block: "_Lunite Auto Miner Drill Front|meta|rot3",
-               x: 0,
-               y: 1,
-               z: 2
- ... (11 more removed lines; see GitHub link above)
+           vU = {
+             a: function(UU) {
+               return pU[UU.getUTCDay()]
+             },
+             A: function(UU) {
+               return gU[UU.getUTCDay()]
+             },
+             b: function(UU) {
+               return NU[UU.getUTCMonth()]
+             },
+             B: function(UU) {
+               return nU[UU.getUTCMonth()]
+             },
+             c: null,
+             d: Pa,
+             e: Pa,
+ ... (29 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3273-L3299` → after: `L18023-L18100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18023-L18100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18023-L18100) · [Before (L3273-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3273-L3299)

```diff
-           [`${UU}|meta|rot4`]: {
-             positions: [{
-               block: `${UU}|meta|rot4`,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body|meta|rot4",
-               x: 1,
-               y: 1,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Drill Front|meta|rot4",
-               x: 2,
-               y: 1,
-               z: 0
- ... (11 more removed lines; see GitHub link above)
+           iU = {
+             a: function(UU, uU, FU) {
+               var tU = KU.exec(uU.slice(FU));
+               return tU ? (UU.w = xU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+             },
+             A: function(UU, uU, FU) {
+               var tU = oU.exec(uU.slice(FU));
+               return tU ? (UU.w = WU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+             },
+             b: function(UU, uU, FU) {
+               var tU = bU.exec(uU.slice(FU));
+               return tU ? (UU.m = qU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+             },
+             B: function(UU, uU, FU) {
+               var tU = LU.exec(uU.slice(FU));
+               return tU ? (UU.m = eU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+ ... (62 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3302-L3337` → after: `L18103-L18109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18103-L18109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18103-L18109) · [Before (L3302-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3302-L3337)

```diff
-       }(),
-       ... function() {
-         const UU = {
-             1: UU => ({
-               x: 0,
-               z: UU
-             }),
-             2: UU => ({
-               x: UU,
-               z: 0
-             }),
-             3: UU => ({
-               x: 0,
-               z: -UU
-             }),
-             4: UU => ({
- ... (20 more removed lines; see GitHub link above)
+ 
+         function PU(UU, uU, FU, tU) {
+           for (var aU, gU, pU = 0, nU = uU.length, NU = FU.length; pU < nU;) {
+             if (tU >= NU) return -1;
+             if (37 === (aU = uU.charCodeAt(pU++))) {
+               if (aU = uU.charAt(pU++), !(gU = iU[aU in ct ? uU.charAt(pU++) : aU]) || (tU = gU(UU, FU, tU)) < 0) return -1
+             } else if (aU != FU.charCodeAt(tU++)) return -1
```

#### 165. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3340-L3368` → after: `L18113-L18136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18113-L18136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18113-L18136) · [Before (L3340-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3340-L3368)

```diff
-         return oU
-       }(),
-       ... function() {
-         const UU = {};
-         for (let oU = 1; oU <= qU.k; oU++) {
-           const yU = (0, qU.Wb)(oU),
-             RU = qU.o[oU - 1],
-             DU = [{
-               block: yU,
-               x: 0,
-               y: 0,
-               z: 0
-             }];
-           for (const UU of qU.h)
-             for (let oU = 1; oU <= RU; oU++) {
-               if ("southwest" === UU && 1 === oU) continue;
- ... (13 more removed lines; see GitHub link above)
+         return CU.x = sU(FU, CU), CU.X = sU(tU, CU), CU.c = sU(uU, CU), vU.x = sU(FU, vU), vU.X = sU(tU, vU), vU.c = sU(uU, vU), {
+           format: function(UU) {
+             var uU = sU(UU += "", CU);
+             return uU.toString = function() {
+               return UU
+             }, uU
+           },
+           parse: function(UU) {
+             var uU = GU(UU += "", !1);
+             return uU.toString = function() {
+               return UU
+             }, uU
+           },
+           utcFormat: function(UU) {
+             var uU = sU(UU += "", vU);
+             return uU.toString = function() {
+ ... (8 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3371-L3483` → after: `L18139-L18151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18139-L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18139-L18151) · [Before (L3371-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3371-L3483)

```diff
-         return UU
-       }(),
-       "Solar Panel": {
-         positions: [{
-           block: "Solar Panel",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE",
-           x: 1,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel NW",
-           x: 0,
- ... (97 more removed lines; see GitHub link above)
+       }(UU), Et = ht.format, ht.parse, yt = ht.utcFormat, ht.utcParse
+     }({
+       dateTime: "%x, %X",
+       date: "%-m/%-d/%Y",
+       time: "%-I:%M:%S %p",
+       periods: ["AM", "PM"],
+       days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
+       shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
+       months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
+       shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
+     });
+     var Lg = FU(7898),
+       eg = FU(7766);
```

#### 167. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3486-L3643` → after: `L18154-L18155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18154-L18155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18154-L18155) · [Before (L3486-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3486-L3643)

```diff
-       return {
-         [`${UU} Banner`]: {
-           positions: [{
-             block: `${UU} Banner`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${UU} Banner Flag|meta|rot1|bot`,
-             x: 0,
-             y: 1,
-             z: 0
-           }]
-         },
-         [`${UU} Banner|meta|rot2|bot`]: {
-           positions: [{
- ... (142 more removed lines; see GitHub link above)
+       for (var uU = UU.length, FU = new Array(uU); --uU >= 0;) FU[uU] = uU;
+       return FU
```

#### 168. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3646-L3741` → after: `L18158-L18159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18158-L18159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18158-L18159) · [Before (L3646-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3646-L3741)

```diff
-     function MU(UU) {
-       const oU = (0, DU.Ec)(UU);
-       return {
-         [oU]: {
-           positions: [{
-             block: oU,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${oU} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${oU} Top Right`,
- ... (80 more removed lines; see GitHub link above)
+     function qg(UU, uU) {
+       return UU[uU]
```

#### 169. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3745-L3820` → after: `L18163-L18164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18163-L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18163-L18164) · [Before (L3745-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3745-L3820)

```diff
-       const oU = `_${UU} Back`,
-         yU = `_${UU} Dish`;
-       return {
-         [UU]: {
-           positions: [{
-             block: UU,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: oU,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
-             block: yU,
- ... (60 more removed lines; see GitHub link above)
+       const uU = [];
+       return uU.key = UU, uU
```

#### 170. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3824-L3842` → after: `L18192-L18263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18192-L18263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18192-L18263) · [Before (L3824-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3824-L3842)

```diff
-       const oU = `Small ${UU} Pod`;
-       return {
-         [oU]: {
-           positions: [{
-             block: oU,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${UU} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${UU} Pod Top`,
-             x: 0,
- ... (3 more removed lines; see GitHub link above)
+       return function(UU) {
+         if (Array.isArray(UU)) return Tg(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
+       }(UU) || function(UU, uU) {
+         if (!UU) return;
+         if ("string" === typeof UU) return Tg(UU, uU);
+         var FU = Object.prototype.toString.call(UU).slice(8, -1);
+         "Object" === FU && UU.constructor && (FU = UU.constructor.name);
+         if ("Map" === FU || "Set" === FU) return Array.from(UU);
+         if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return Tg(UU, uU)
+       }(UU) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3844-L3857` → after: `L18265-L18276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18265-L18276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18265-L18276) · [Before (L3844-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3844-L3857)

```diff
-       }
-     }
-     for (const hU in VU) {
-       for (const UU of VU[hU].positions)
-         if (UU.id = RU.i[UU.block].id, hU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${hU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       VU[RU.i[hU].id] = VU[hU]
-     }
-     const TU = {};
-     for (const hU in VU)
-       for (const {
-           block: UU,
-           x: oU,
-           y: yU,
-           z: qU
+       },
+       ap = function(UU) {
+         return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
+       },
+       gp = function(UU) {
+         var uU = null,
+           FU = null;
+         return function() {
+           for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
+           return uU && aU.every((function(UU, FU) {
+             return UU === uU[FU]
+           })) ? FU : (uU = aU, FU = UU.apply(void 0, aU))
```

#### 172. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3859-L3883` → after: `L18278-L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18278-L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18278-L18299) · [Before (L3859-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3859-L3883)

```diff
-         of VU[hU].positions) {
-         const DU = {
-           mainMultiblock: hU,
-           compX: oU,
-           compY: yU,
-           compZ: qU
-         };
-         TU[UU] = DU, TU[RU.i[UU].id] = DU
-       }
-   },
-   41147: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => MU,
-       h: () => kU
-     });
-     var qU = yU(11120),
- ... (9 more removed lines; see GitHub link above)
+       };
+     const pp = {
+       rangeStep: function(UU, uU, FU) {
+         for (var tU = new(lg())(UU), aU = 0, gU = []; tU.lt(uU) && aU < 1e5;) gU.push(tU.toNumber()), tU = tU.add(FU), aU++;
+         return gU
+       },
+       getDigitCount: function(UU) {
+         return 0 === UU ? 1 : Math.floor(new(lg())(UU).abs().log(10).toNumber()) + 1
+       },
+       interpolateNumber: Dg((function(UU, uU, FU) {
+         var tU = +UU;
+         return tU + FU * (+uU - tU)
+       })),
+       uninterpolateNumber: Dg((function(UU, uU, FU) {
+         var tU = uU - +UU;
+         return (FU - UU) / (tU = tU || 1 / 0)
+ ... (6 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3886-L3913` → after: `L18302-L18308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18302-L18308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18302-L18308) · [Before (L3886-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3886-L3913)

```diff
-       const oU = qU.i[UU];
-       return !!oU && UU !== qU.c && !oU.model && !oU.bP && !1 !== oU.solid && !oU.YC
-     }
-     class MU {
-       constructor(UU) {
-         this.model = UU, this.reshapeOffsets = [...VU, [0, -1, 0]]
-       }
-       handles(UU) {
-         const oU = qU.i[UU];
-         return (null === oU || void 0 === oU ? void 0 : oU.model) === this.model && void 0 !== oU.attachedTop
-       }
-       affects(UU) {
-         return this.handles(UU) || kU(UU) || (0, DU.s)(qU.i[UU])
-       }
-       shape(UU, oU, yU, VU, MU) {
-         let ZU = this.handles(UU(oU, yU + 1, VU)) ? RU.f : 0;
- ... (12 more removed lines; see GitHub link above)
+       return function(UU) {
+         if (Array.isArray(UU)) return Ap(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
+       }(UU) || dp(UU) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 174. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3915-L3916` → after: `L18310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18310) · [Before (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3915-L3916)

```diff
-   },
-   40941: (UU, oU, yU) => {
+ 
```

#### 175. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3918-L3937` → after: `L18312-L18328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18312-L18328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18312-L18328) · [Before (L3918-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3918-L3937)

```diff
-       var yU;
-       oU || (oU = {});
-       const qU = null !== (yU = oU.customAttributes) && void 0 !== yU ? yU : {};
-       var RU, DU, VU;
-       "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (qU.shotsLeft = null !== (RU = null !== (DU = qU.shotsLeft) && void 0 !== DU ? DU : null === (VU = qU.gunStats) || void 0 === VU ? void 0 : VU.clipSize) && void 0 !== RU ? RU : UU.clipSize);
-       if (qU.enchantmentTier && (qU.enchantmentTier = qU.enchantmentTier.toString()), qU.enchantments)
-         for (const TU in qU.enchantments) {
-           const UU = qU.enchantments[TU];
-           if ("number" !== typeof UU) {
-             const oU = parseInt(UU);
-             isNaN(oU) || oU < 0 ? qU.enchantments[TU] = void 0 : qU.enchantments[TU] = oU > 1e9 ? 1e9 : oU
-           }
-         }
-       if (qU.enchantmentData)
-         for (const TU in qU.enchantmentData) {
-           const UU = qU.enchantmentData[TU];
- ... (4 more removed lines; see GitHub link above)
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, uU) {
+         if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(UU))) return;
+         var FU = [],
+           tU = !0,
+           aU = !1,
+           gU = void 0;
+         try {
+           for (var pU, nU = UU[Symbol.iterator](); !(tU = (pU = nU.next()).done) && (FU.push(pU.value), !uU || FU.length !== uU); tU = !0);
+         } catch (NU) {
+           aU = !0, gU = NU
+         } finally {
+           try {
+             tU || null == nU.return || nU.return()
+           } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3945` → after: `L18331-L18334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18331-L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18331-L18334) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3945)

```diff
-       return oU.customAttributes = qU, oU
+         return FU
+       }(UU, uU) || dp(UU, uU) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 177. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3965-L3966` → after: `L18337-L18342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18337-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18337-L18342) · [Before (L3965-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3965-L3966)

```diff
-     function MU(UU) {
-       return VU <= UU && UU <= kU
+     function dp(UU, uU) {
+       if (UU) {
+         if ("string" === typeof UU) return Ap(UU, uU);
+         var FU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? Ap(UU, uU) : void 0
+       }
```

#### 178. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3974-L3976` → after: `L18345-L18348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18345-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18345-L18348) · [Before (L3974-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3974-L3976)

```diff
-     function CU(UU) {
-       var oU, yU;
-       return "string" === typeof(null === UU || void 0 === UU || null === (oU = UU.persisted) || void 0 === oU || null === (yU = oU.shared) || void 0 === yU ? void 0 : yU.text)
+     function Ap(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
```

#### 179. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3980` → after: `L18352-L18357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18352-L18357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18352-L18357) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3980)

```diff
-       return CU(UU) && "" !== UU.persisted.shared.text.trim()
+       var uU = Np(UU, 2),
+         FU = uU[0],
+         tU = uU[1],
+         aU = FU,
+         gU = tU;
+       return FU > tU && (aU = tU, gU = FU), [aU, gU]
```

#### 180. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3983-L3986` → after: `L18360-L18367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18360-L18367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18360-L18367) · [Before (L3983-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3983-L3986)

```diff
-     function KU(UU, oU) {
-       let [yU, , qU] = oU;
-       const [DU, , VU] = RU.A[UU][PU];
-       return yU * DU + qU * VU
+     function Wp(UU, uU, FU) {
+       if (UU.lte(0)) return new(lg())(0);
+       var tU = pp.getDigitCount(UU.toNumber()),
+         aU = new(lg())(10).pow(tU),
+         gU = UU.div(aU),
+         pU = 1 !== tU ? .05 : .1,
+         nU = new(lg())(Math.ceil(gU.div(pU).toNumber())).add(FU).mul(pU).mul(aU);
+       return uU ? nU : new(lg())(Math.ceil(nU))
```

#### 181. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3990` → after: `L18371-L18380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18371-L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18371-L18380) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3990)

```diff
-       return yU[1] - oU[1] || KU(UU, oU) - KU(UU, yU)
+       var tU = 1,
+         aU = new(lg())(UU);
+       if (!aU.isint() && FU) {
+         var gU = Math.abs(UU);
+         gU < 1 ? (tU = new(lg())(10).pow(pp.getDigitCount(UU) - 1), aU = new(lg())(Math.floor(aU.div(tU).toNumber())).mul(tU)) : gU > 1 && (aU = new(lg())(Math.floor(UU)))
+       } else 0 === UU ? aU = new(lg())(Math.floor((uU - 1) / 2)) : FU || (aU = new(lg())(Math.floor(UU)));
+       var pU = Math.floor((uU - 1) / 2);
+       return tp(Fp((function(UU) {
+         return aU.add(new(lg())(UU - pU).mul(tU)).toNumber()
+       })), Up)(0, uU)
```

#### 182. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3993-L3998` → after: `L18383-L18399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18383-L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18383-L18399) · [Before (L3993-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L3993-L3998)

```diff
-     function eU(UU, oU, yU, DU, kU) {
-       var MU;
-       let nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU(oU[0], oU[1], oU[2]);
-       if (!(ZU[nU - VU] & 1 << yU)) return null;
-       const [TU, hU, PU] = RU.A[kU][yU], pU = [oU[0] + TU, oU[1] + hU, oU[2] + PU], mU = UU(pU[0], pU[1], pU[2]), CU = null === (MU = qU.i[mU]) || void 0 === MU ? void 0 : MU.meta;
-       return (null === CU || void 0 === CU ? void 0 : CU.rootId) === DU && CU.rot === kU && ZU[mU - VU] & 1 << (1 ^ yU) ? pU : null
+     function xp(UU, uU, FU, tU) {
+       var aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+       if (!Number.isFinite((uU - UU) / (FU - 1))) return {
+         step: new(lg())(0),
+         tickMin: new(lg())(0),
+         tickMax: new(lg())(0)
+       };
+       var gU, pU = Wp(new(lg())(uU).sub(UU).div(FU - 1), tU, aU);
+       gU = UU <= 0 && uU >= 0 ? new(lg())(0) : (gU = new(lg())(UU).add(uU).div(2)).sub(new(lg())(gU).mod(pU));
+       var nU = Math.ceil(gU.sub(UU).div(pU).toNumber()),
+         NU = Math.ceil(new(lg())(uU).sub(gU).div(pU).toNumber()),
+         dU = nU + NU + 1;
+       return dU > FU ? xp(UU, uU, FU, tU, aU + 1) : (dU < FU && (NU = uU > 0 ? NU + (FU - dU) : NU, nU = uU > 0 ? nU : nU + (FU - dU)), {
+         step: pU,
+         tickMin: gU.sub(new(lg())(nU).mul(pU)),
+         tickMax: gU.add(new(lg())(NU).mul(pU))
+ ... (1 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4001-L4026` → after: `L18466-L18488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18466-L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18466-L18488) · [Before (L4001-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4001-L4026)

```diff
-     function lU(UU, oU, yU, DU) {
-       const VU = UU(oU, yU, DU);
-       if (!MU(VU)) return null;
-       const {
-         rootId: kU,
-         rot: ZU
-       } = qU.i[VU].meta, TU = (oU, yU) => {
-         let qU = oU,
-           RU = 1;
-         for (let DU = eU(UU, qU, yU, kU, ZU); DU && RU < nU; DU = eU(UU, qU, yU, kU, ZU)) qU = DU, RU++;
-         return {
-           end: qU,
-           cells: RU
-         }
-       }, CU = TU(TU([oU, yU, DU], hU).end, pU).end, wU = TU(CU, PU).cells, [KU, , FU] = RU.A[ZU][PU];
-       let lU = 1;
- ... (10 more removed lines; see GitHub link above)
+     function ip(UU) {
+       return ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, ip(UU)
+     }
+ 
+     function sp(UU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return Gp(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+       }(UU) || function(UU, uU) {
+         if (!UU) return;
+         if ("string" === typeof UU) return Gp(UU, uU);
+ ... (7 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4030-L4043` → after: `L18492-L18494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18492-L18494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18492-L18494) · [Before (L4030-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4030-L4043)

```diff
-       for (const yU of function(UU) {
-           let {
-             anchor: oU,
-             rot: yU,
-             width: qU,
-             height: DU
-           } = UU;
-           const [VU, , kU] = RU.A[yU][PU], MU = [];
-           for (let RU = 0; RU < DU; RU++)
-             for (let UU = 0; UU < qU; UU++) MU.push([oU[0] + VU * UU, oU[1] - RU, oU[2] + kU * UU]);
-           return MU
-         }(UU))
-         if (CU(oU(yU[0], yU[1], yU[2]))) return yU;
-       return null
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
```

#### 185. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4046-L4066` → after: `L18497-L18503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18497-L18503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18497-L18503) · [Before (L4046-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4046-L4066)

```diff
-     function rU(UU, oU, yU, RU, DU) {
-       const VU = UU(yU, RU, DU);
-       if (!MU(VU)) return null;
-       const {
-         rootId: kU,
-         rot: ZU
-       } = qU.i[VU].meta, nU = [
-         [yU, RU, DU]
-       ], hU = new Set([nU[0].join()]);
-       let PU = nU[0],
-         pU = null;
-       for (let qU = 0; qU < nU.length; qU++) {
-         const yU = nU[qU];
-         if (FU(ZU, yU, PU) < 0 && (PU = yU), CU(oU(yU[0], yU[1], yU[2]))) {
-           const oU = lU(UU, yU[0], yU[1], yU[2]);
-           (!pU || FU(ZU, oU.anchor, pU.anchor) < 0) && (pU = oU)
- ... (5 more removed lines; see GitHub link above)
+     function Pp(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
```

#### 186. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4068-L4072` → after: `L18505-L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18505-L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18505-L18515) · [Before (L4068-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4068-L4072)

```diff
-       return pU ??= lU(UU, PU[0], PU[1], PU[2]), {
-         cells: nU,
-         topLeft: PU,
-         rect: pU,
-         textCell: sU(pU, oU)
+       return FU
+     }
+ 
+     function hp(UU) {
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? Pp(Object(FU), !0).forEach((function(uU) {
+           Ep(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : Pp(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
```

#### 187. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4076-L4093` → after: `L18520-L18553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18520-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18520-L18553) · [Before (L4076-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4076-L4093)

```diff
-     function aU(UU, oU, yU, VU, kU) {
-       if (null !== yU && MU(yU)) {
-         const {
-           rootName: UU,
-           rot: oU
-         } = qU.i[yU].meta;
-         if (RU.A[oU].some((UU => {
-             let [oU, yU, qU] = UU;
-             return oU === VU[0] && yU === VU[1] && qU === VU[2]
-           }))) return {
-           root: UU,
-           rot: oU
-         }
-       }
-       const [ZU, nU] = RU.n[kU], TU = UU(oU[0] - ZU, oU[1], oU[2] - nU);
-       return {
- ... (2 more removed lines; see GitHub link above)
+     function Ep(UU, uU, FU) {
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+           if ("object" != ip(UU) || !UU) return UU;
+           var FU = UU[Symbol.toPrimitive];
+           if (void 0 !== FU) {
+             var tU = FU.call(UU, uU || "default");
+             if ("object" != ip(tU)) return tU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === uU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == ip(uU) ? uU : uU + ""
+       }(uU)) in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4096-L4135` → after: `L18561-L18603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18561-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18561-L18603) · [Before (L4096-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4096-L4135)

```diff
-   },
-   40547: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => OU,
-       g: () => aU,
-       k: () => QU,
-       j: () => YU,
-       l: () => AU,
-       p: () => JU,
-       r: () => bU,
-       v: () => HU
-     });
-     var qU = yU(7938),
-       RU = yU(40554),
-       DU = yU(411);
-     const VU = {
- ... (24 more removed lines; see GitHub link above)
+     var zp = function(UU) {
+         var uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           tU = arguments.length > 2 ? arguments[2] : void 0,
+           aU = arguments.length > 3 ? arguments[3] : void 0,
+           gU = -1,
+           pU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : 0;
+         if (pU <= 1) return 0;
+         if (aU && "angleAxis" === aU.axisType && Math.abs(Math.abs(aU.range[1] - aU.range[0]) - 360) <= 1e-6)
+           for (var nU = aU.range, NU = 0; NU < pU; NU++) {
+             var dU = NU > 0 ? tU[NU - 1].coordinate : tU[pU - 1].coordinate,
+               AU = tU[NU].coordinate,
+               oU = NU >= pU - 1 ? tU[0].coordinate : tU[NU + 1].coordinate,
+               WU = void 0;
+             if ((0, qp.E)(AU - dU) !== (0, qp.E)(oU - AU)) {
+               var KU = [];
+               if ((0, qp.E)(oU - AU) === (0, qp.E)(nU[1] - nU[0])) {
+ ... (27 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4137-L4142` → after: `L18605-L18649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18605-L18649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18605-L18649) · [Before (L4137-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4137-L4142)

```diff
-       kU = {
-         [qU.h.WOOD]: {},
-         [qU.h.OBSIDIAN]: {
-           effect: {
-             name: "Boating",
-             icon: "Obsidian Boating"
+       Jp = function(UU) {
+         var uU, FU, tU = UU.type.displayName,
+           aU = null !== (uU = UU.type) && void 0 !== uU && uU.defaultProps ? hp(hp({}, UU.type.defaultProps), UU.props) : UU.props,
+           gU = aU.stroke,
+           pU = aU.fill;
+         switch (tU) {
+           case "Line":
+             FU = gU;
+             break;
+           case "Area":
+           case "Radar":
+             FU = gU && "none" !== gU ? gU : pU;
+             break;
+           default:
+             FU = pU
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4144-L4160` → after: `L18651-L18873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18651-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18651-L18873) · [Before (L4144-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4144-L4160)

```diff
-         },
-         [qU.h.SPEED]: {
-           fluidSpeedMultiplier: 60,
-           airSpeedMultiplier: 56,
-           movementForceMultiplier: .07,
-           steering: {
-             turnRate: 1.6,
-             corneringSpeedDamping: .2,
-             gripStrength: 4.5,
-             gripInFluid: !0
-           },
-           horizontalBounciness: .2,
-           fluidDragVertical: 1,
-           fluidSkip: {
-             minSpeed: 11,
-             launchSpeedFraction: .4,
- ... (1 more removed lines; see GitHub link above)
+         return gU
+       },
+       Zp = function(UU) {
+         var uU = UU.barGap,
+           FU = UU.barCategoryGap,
+           tU = UU.bandSize,
+           aU = UU.sizeList,
+           gU = void 0 === aU ? [] : aU,
+           pU = UU.maxBarSize,
+           nU = gU.length;
+         if (nU < 1) return null;
+         var NU, dU = (0, qp.m)(uU, tU, 0, !0),
+           AU = [];
+         if (gU[0].barSize === +gU[0].barSize) {
+           var oU = !1,
+             WU = tU / nU,
+ ... (207 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4164-L4168` → after: `L18883-L18894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18883-L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18883-L18894) · [Before (L4164-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4164-L4168)

```diff
-       MU = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
+       lp = 1e-4,
+       Op = function(UU) {
+         var uU = UU.domain();
+         if (uU && !(uU.length <= 2)) {
+           var FU = uU.length,
+             tU = UU.range(),
+             aU = Math.min(tU[0], tU[1]) - lp,
+             gU = Math.max(tU[0], tU[1]) + lp,
+             pU = UU(uU[0]),
+             nU = UU(uU[FU - 1]);
+           (pU < aU || pU > gU || nU < aU || nU > gU) && UU.domain([uU[0], uU[FU - 1]])
+         }
```

#### 192. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4170-L4194` → after: `L18896-L18900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18896-L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18896-L18900) · [Before (L4170-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4170-L4194)

```diff
-       ZU = {
-         KZ: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
-         canRun: !1,
-         jumpMultiplier: 2.25,
-         canAutoStep: !0,
-         riderOffset: [0, .25, -.5],
-         pose: "driving",
-         effect: {
-           name: "Driving",
-           icon: "Red Kart"
- ... (9 more removed lines; see GitHub link above)
+       Tp = function(UU, uU) {
+         if (!UU) return null;
+         for (var FU = 0, tU = UU.length; FU < tU; FU++)
+           if (UU[FU].item === uU) return UU[FU].position;
+         return null
```

#### 193. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4196-L4199` → after: `L18902-L18907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18902-L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18902-L18907) · [Before (L4196-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4196-L4199)

```diff
-       nU = {
-         ...MU,
-         gripStrength: 5,
-         turnRate: 2.2
+       Hp = function(UU, uU) {
+         if (!uU || 2 !== uU.length || !(0, qp.y)(uU[0]) || !(0, qp.y)(uU[1])) return UU;
+         var FU = Math.min(uU[0], uU[1]),
+           tU = Math.max(uU[0], uU[1]),
+           aU = [UU[0], UU[1]];
+         return (!(0, qp.y)(UU[0]) || UU[0] < FU) && (aU[0] = FU), (!(0, qp.y)(UU[1]) || UU[1] > tU) && (aU[1] = tU), aU[0] > tU && (aU[0] = tU), aU[1] < FU && (aU[1] = FU), aU
```

#### 194. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4202-L4210` → after: `L18910-L18952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18910-L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18910-L18952) · [Before (L4202-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4202-L4210)

```diff
-         KZ: 3,
-         gravityMultiplier: 4,
-         jumpMultiplier: 3,
-         speedMultiplier: 10,
-         fluidSpeedMultiplier: .04,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Off Roader"
+         sign: function(UU) {
+           var uU = UU.length;
+           if (!(uU <= 0))
+             for (var FU = 0, tU = UU[0].length; FU < tU; ++FU)
+               for (var aU = 0, gU = 0, pU = 0; pU < uU; ++pU) {
+                 var nU = rg()(UU[pU][FU][1]) ? UU[pU][FU][0] : UU[pU][FU][1];
+                 nU >= 0 ? (UU[pU][FU][0] = aU, UU[pU][FU][1] = aU + nU, aU = UU[pU][FU][1]) : (UU[pU][FU][0] = gU, UU[pU][FU][1] = gU + nU, gU = UU[pU][FU][1])
+               }
+         },
+         expand: function(UU, uU) {
+           if ((tU = UU.length) > 0) {
+             for (var FU, tU, aU, gU = 0, pU = UU[0].length; gU < pU; ++gU) {
+               for (aU = FU = 0; FU < tU; ++FU) aU += UU[FU][gU][1] || 0;
+               if (aU)
+                 for (FU = 0; FU < tU; ++FU) UU[FU][gU][1] /= aU
+             }
+ ... (27 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4212-L4220` → after: `L18954-L19053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R18954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L18954-L19053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L18954-L19053) · [Before (L4212-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4212-L4220)

```diff
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: nU,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .025,
-           maxIntensity: .5,
-           durationMs: 250
+         positive: function(UU) {
+           var uU = UU.length;
+           if (!(uU <= 0))
+             for (var FU = 0, tU = UU[0].length; FU < tU; ++FU)
+               for (var aU = 0, gU = 0; gU < uU; ++gU) {
+                 var pU = rg()(UU[gU][FU][1]) ? UU[gU][FU][0] : UU[gU][FU][1];
+                 pU >= 0 ? (UU[gU][FU][0] = aU, UU[gU][FU][1] = aU + pU, aU = UU[gU][FU][1]) : (UU[gU][FU][0] = 0, UU[gU][FU][1] = 0)
+               }
+         }
+       },
+       wp = function(UU, uU, FU) {
+         var tU = uU.map((function(UU) {
+             return UU.props.dataKey
+           })),
+           aU = mp[FU],
+           gU = function() {
+ ... (84 more added lines; see GitHub link above)
```

#### 196. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4224-L4236` → after: `L19064-L19074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19064-L19074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19064-L19074) · [Before (L4224-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4224-L4236)

```diff
-     function hU(UU, oU) {
-       return {
-         ...TU,
-         speedMultiplier: oU,
-         fluidSpeedMultiplier: .02,
-         effect: {
-           name: "Driving",
-           icon: UU
-         },
-         horizontalBounciness: 0,
-         steering: {
-           ...nU,
-           turnRate: 1.65
+     function Dp(UU) {
+       var uU = UU.axis,
+         FU = UU.ticks,
+         tU = UU.bandSize,
+         aU = UU.entry,
+         gU = UU.index,
+         pU = UU.dataKey;
+       if ("category" === uU.type) {
+         if (!uU.allowDuplicatedCategory && uU.dataKey && !hg()(aU[uU.dataKey])) {
+           var nU = (0, qp.i)(FU, "value", aU[uU.dataKey]);
+           if (nU) return nU.coordinate + tU / 2
```

#### 197. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4240-L4298` → after: `L19081-L19157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19081-L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19081-L19157) · [Before (L4240-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4240-L4298)

```diff
-     const PU = {
-       [qU.i.KART]: {},
-       [qU.i.OFF_ROADER]: TU,
-       [qU.i.CAR]: {
-         KZ: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
-         riderOffset: [0, 0, -.25],
-         effect: {
-           name: "Driving",
-           icon: "Light Blue Car"
-         },
-         horizontalBounciness: .45,
-         steering: {
- ... (43 more removed lines; see GitHub link above)
+     var Un = function(UU) {
+         var uU = UU.axis,
+           FU = UU.ticks,
+           tU = UU.offset,
+           aU = UU.bandSize,
+           gU = UU.entry,
+           pU = UU.index;
+         if ("category" === uU.type) return FU[pU] ? FU[pU].coordinate + tU : null;
+         var nU = yp(gU, uU.dataKey, uU.domain[pU]);
+         return hg()(nU) ? null : uU.scale(nU) - aU / 2 + tU
+       },
+       un = function(UU) {
+         var uU = UU.numericAxis,
+           FU = uU.scale.domain();
+         if ("number" === uU.type) {
+           var tU = Math.min(FU[0], FU[1]),
+ ... (61 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4301` → after: `L19186-L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19186-L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19186-L19192) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4301)

```diff
-     };
+   },
+   7806: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => WU,
+       g: () => oU
+     });
+     var tU = FU(7634);
```

#### 199. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4304-L4312` → after: `L19195-L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19195-L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19195-L19208) · [Before (L4304-L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4304-L4312)

```diff
-       return {
-         model: "cameraDirection",
-         maxSpeed: UU,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+       return aU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, aU(UU)
+     }
+ 
+     function gU(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
```

#### 200. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4315-L4331` → after: `L19212-L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19212-L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19212-L19328) · [Before (L4315-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4315-L4331)

```diff
-     const mU = {
-         gravityMultiplier: 0,
-         width: .5,
-         height: 1.4,
-         canRun: !0,
-         canAutoStep: !0,
-         pose: "gliding",
-         effect: {
-           name: "Gliding",
-           icon: "Gliding"
-         },
-         airborneMode: {
-           activeMovementType: qU.m.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
-         },
- ... (1 more removed lines; see GitHub link above)
+ 
+     function pU(UU) {
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? gU(Object(FU), !0).forEach((function(uU) {
+           nU(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : gU(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
+       }
+       return UU
+     }
+ 
+     function nU(UU, uU, FU) {
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+ ... (101 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4333-L4343` → after: `L19330-L19331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19330-L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19330-L19331) · [Before (L4333-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4333-L4343)

```diff
-       CU = {
-         [qU.l.WOOD]: {},
-         [qU.l.IRON]: {
-           airborneMovement: pU(17)
-         },
-         [qU.l.GOLD]: {
-           airborneMovement: pU(21)
-         },
-         [qU.l.DIAMOND]: {
-           airborneMovement: pU(25)
-         }
+       xU = function(UU) {
+         return aU()(UU) && UU.indexOf("%") === UU.length - 1
```

#### 202. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4345-L4361` → after: `L19333-L19334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19333-L19334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19333-L19334) · [Before (L4345-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4345-L4361)

```diff
-       wU = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...FU("Red"),
-         airborneMode: {
-           activeMovementType: qU.m.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
-         },
-         airborneMovement: {
-           model: "heading"
-         },
-         airborneFallSpeedLimit: {
-           maxFallSpeed: 3,
-           slowDownSeconds: .15,
-           compensateGravity: !0
- ... (1 more removed lines; see GitHub link above)
+       LU = function(UU) {
+         return AU()(UU) && !pU()(UU)
```

#### 203. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4363-L4393` → after: `L19336-L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19336-L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19336-L19337) · [Before (L4363-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4363-L4393)

```diff
-       KU = {
-         [qU.e.YELLOW]: FU("Yellow"),
-         [qU.e.WHITE]: FU("White"),
-         [qU.e.RED]: FU("Red"),
-         [qU.e.PURPLE]: FU("Purple"),
-         [qU.e.PINK]: FU("Pink"),
-         [qU.e.ORANGE]: FU("Orange"),
-         [qU.e.MAGENTA]: FU("Magenta"),
-         [qU.e.LIME]: FU("Lime"),
-         [qU.e.LIGHT_GRAY]: FU("Light Gray"),
-         [qU.e.LIGHT_BLUE]: FU("Light Blue"),
-         [qU.e.GREEN]: FU("Green"),
-         [qU.e.GRAY]: FU("Gray"),
-         [qU.e.CYAN]: FU("Cyan"),
-         [qU.e.BROWN]: FU("Brown"),
-         [qU.e.BLUE]: FU("Blue"),
- ... (15 more removed lines; see GitHub link above)
+       eU = function(UU) {
+         return WU()(UU)
```

#### 204. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4395-L4396` → after: `L19339-L19340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19339-L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19339-L19340) · [Before (L4395-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4395-L4396)

```diff
-       [qU.o.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
+       bU = function(UU) {
+         return LU(UU) || aU()(UU)
```

#### 205. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4398-L4399` → after: `L19342-L19355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19342-L19355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19342-L19355) · [Before (L4398-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4398-L4399)

```diff
-       [qU.o.ROTATION_3]: {
-         fixedHeading: Math.PI
+       qU = 0,
+       CU = function(UU) {
+         var uU = ++qU;
+         return "".concat(UU || "").concat(uU)
+       },
+       vU = function(UU, uU) {
+         var FU, tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           gU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (!LU(UU) && !aU()(UU)) return tU;
+         if (xU(UU)) {
+           var nU = UU.indexOf("%");
+           FU = uU * parseFloat(UU.slice(0, nU)) / 100
+         } else FU = +UU;
+         return pU()(FU) && (FU = tU), gU && FU > uU && (FU = uU), FU
```

#### 206. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4407-L4421` → after: `L19358-L19366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19358-L19366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19358-L19366) · [Before (L4407-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4407-L4421)

```diff
-         return UU[UU.Unset = 0] = "Unset", UU[UU.Off = 1] = "Off", UU[UU.On = 2] = "On", UU
-       }(sU || {});
-     class rU {
-       constructor(UU, oU) {
-         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
-           ...RU.g,
-           ...UU
-         };
-         const yU = {};
-         for (const RU in oU) {
-           const UU = Number(RU);
-           yU[UU] = {
-             ...this.baseSettings,
-             ...oU[UU]
-           }
+         if (!UU) return null;
+         var uU = Object.keys(UU);
+         return uU && uU.length ? UU[uU[0]] : null
+       },
+       sU = function(UU) {
+         if (!Array.isArray(UU)) return !1;
+         for (var uU = UU.length, FU = {}, tU = 0; tU < uU; tU++) {
+           if (FU[UU[tU]]) return !0;
+           FU[UU[tU]] = !0
```

#### 207. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4423-L4437` → after: `L19368-L19374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19368-L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19368-L19374) · [Before (L4423-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4423-L4437)

```diff
-         this.tierSettings = {
-           ...yU
-         };
-         const qU = {},
-           DU = {};
-         for (const RU in this.baseSettings) {
-           const UU = this.baseSettings[RU];
-           if ("number" !== typeof UU) continue;
-           let oU = UU,
-             yU = UU;
-           for (const qU in this.tierSettings) {
-             const UU = this.tierSettings[qU][RU];
-             "number" === typeof UU && (UU > yU && (yU = UU), UU < oU && (oU = UU))
-           }
-           qU[RU] = oU, DU[RU] = yU
+         return !1
+       },
+       GU = function(UU, uU) {
+         return LU(UU) && LU(uU) ? function(FU) {
+           return UU + FU * (uU - UU)
+         } : function() {
+           return uU
```

#### 208. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4439-L4456` → after: `L19376-L19391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19376-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19376-L19391) · [Before (L4439-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4439-L4456)

```diff
-         this.minSettings = {
-           ...qU
-         }, this.maxSettings = {
-           ...DU
-         };
-         const VU = this.buildTierLookups((UU => UU.speedMultiplierByBlock), aU),
-           kU = this.buildTierLookups((UU => UU.canAutoStepByBlock), OU);
-         this.baseBlockLookups = {
-           speedMultiplier: VU.base,
-           canAutoStep: kU.base
-         };
-         const MU = {};
-         for (const RU in this.tierSettings) {
-           const UU = Number(RU);
-           MU[UU] = {
-             speedMultiplier: VU.tiers[UU],
- ... (2 more removed lines; see GitHub link above)
+       };
+ 
+     function PU(UU, uU, FU) {
+       return UU && UU.length ? UU.find((function(UU) {
+         return UU && ("function" === typeof uU ? uU(UU) : NU()(UU, uU)) === FU
+       })) : null
+     }
+     var hU = function(UU) {
+         if (!UU || !UU.length) return null;
+         for (var uU = UU.length, FU = 0, tU = 0, aU = 0, gU = 0, pU = 1 / 0, nU = -1 / 0, NU = 0, dU = 0, AU = 0; AU < uU; AU++) FU += NU = UU[AU].cx || 0, tU += dU = UU[AU].cy || 0, aU += NU * dU, gU += NU * NU, pU = Math.min(pU, NU), nU = Math.max(nU, NU);
+         var oU = uU * gU !== FU * FU ? (uU * aU - FU * tU) / (uU * gU - FU * FU) : 0;
+         return {
+           xmin: pU,
+           xmax: nU,
+           a: oU,
+           b: (tU - oU * FU) / uU
```

#### 209. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4458-L4470` → after: `L19393-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19393-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19393-L19395) · [Before (L4458-L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4458-L4470)

```diff
-         this.tierBlockLookups = MU
-       }
-       getAllSettingsForTier(UU) {
-         return null === UU ? this.baseSettings : this.tierSettings[UU]
-       }
-       getBlockLookupsForTier(UU) {
-         return null === UU ? this.baseBlockLookups : this.tierBlockLookups[UU]
-       }
-       getMinSetting(UU) {
-         return this.minSettings[UU]
-       }
-       getMaxSetting(UU) {
-         return this.maxSettings[UU]
+       },
+       EU = function(UU, uU) {
+         return LU(UU) && LU(uU) ? UU - uU : aU()(UU) && aU()(uU) ? UU.localeCompare(uU) : UU instanceof Date && uU instanceof Date ? UU.getTime() - uU.getTime() : String(UU).localeCompare(String(uU))
```

#### 210. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4472-L4483` → after: `L19397-L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19397-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19397-L19413) · [Before (L4472-L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4472-L4483)

```diff
-       buildTierLookups(UU, oU) {
-         const yU = UU(this.baseSettings),
-           qU = oU(yU),
-           RU = {};
-         for (const DU in this.tierSettings) {
-           const VU = Number(DU),
-             kU = UU(this.tierSettings[VU]);
-           RU[VU] = kU === yU ? qU : oU(kU)
-         }
-         return {
-           base: qU,
-           tiers: RU
+   },
+   7634: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     var tU = {
+       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
+       get: function(UU) {
+         return tU[UU]
+       },
+       set: function(UU, uU) {
+         if ("string" === typeof UU) tU[UU] = uU;
+         else {
+           var FU = Object.keys(UU);
+           FU && FU.length && FU.forEach((function(uU) {
+             tU[uU] = UU[uU]
+ ... (1 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4487-L4492` → after: `L19417-L19433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19417-L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19417-L19433) · [Before (L4487-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4487-L4492)

```diff
- 
-     function aU(UU) {
-       return (0, DU.fd)(UU) ? null : (0, DU.tb)(lU.m, (oU => {
-         var yU;
-         return null !== (yU = UU[(0, lU.g)(oU)]) && void 0 !== yU ? yU : 1
-       }), Float64Array)
+   },
+   7910: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => tU
+     });
+     var tU = function(UU, uU) {
+       var FU = UU.alwaysShow,
+         tU = UU.ifOverflow;
+       return FU && (tU = "extendDomain"), tU === uU
+     }
+   },
+   7070: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     var tU = function(UU, uU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4496-L4499` → after: `L19445-L19449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19445-L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19445-L19449) · [Before (L4496-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4496-L4499)

```diff
-       return (0, DU.fd)(UU) ? null : (0, DU.tb)(lU.m, (oU => {
-         const yU = UU[(0, lU.g)(oU)];
-         return void 0 === yU ? sU.Unset : yU ? sU.On : sU.Off
-       }), Uint8Array)
+       return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, tU(UU)
```

#### 213. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4502-L4510` → after: `L19452-L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19452-L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19452-L19458) · [Before (L4502-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4502-L4510)

```diff
-     function JU(UU, oU, yU) {
-       if (UU) {
-         let yU = !1;
-         for (let qU = 0; qU < oU.length; qU++) {
-           const RU = UU[oU[qU]];
-           if (RU === sU.On) return !0;
-           RU === sU.Off && (yU = !0)
-         }
-         if (yU) return !1
+     function aU(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
```

#### 214. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4574-L4584` → after: `L19464-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19464-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19464-L19470) · [Before (L4574-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4574-L4584)

```diff
-       return GU[UU]
-     }
- 
-     function QU(UU, oU) {
-       return GU[UU].getAllSettingsForTier(oU)
-     }
- 
-     function* AU() {
-       for (const UU in GU) {
-         const oU = Number(UU);
-         yield oU
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? aU(Object(FU), !0).forEach((function(uU) {
+           pU(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : aU(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
```

#### 215. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4589-L4594` → after: `L19476-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19476-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19476-L19493) · [Before (L4589-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4589-L4594)

```diff
-       const qU = oU ? UU.fluidSpeedMultiplier : yU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
-       return UU.speedMultiplier * qU
-     }
- 
-     function bU(UU, oU, yU) {
-       return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? oU : yU
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+           if ("object" != tU(UU) || !UU) return UU;
+           var FU = UU[Symbol.toPrimitive];
+           if (void 0 !== FU) {
+             var aU = FU.call(UU, uU || "default");
+             if ("object" != tU(aU)) return aU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === uU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == tU(uU) ? uU : uU + ""
+       }(uU)) in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4597` → after: `L19583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19583) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4597)

```diff
-   40562: (UU, oU, yU) => {
+   7076: (UU, uU, FU) => {
```

#### 217. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4599` → after: `L19585-L19594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19585-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19585-L19594) · [Before (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4599)

```diff
-       b: () => VU
+       e: () => jU,
+       f: () => yU,
+       g: () => cU,
+       j: () => GU,
+       m: () => kU,
+       p: () => ZU,
+       q: () => QU,
+       t: () => BU,
+       u: () => IU,
+       x: () => zU
```

#### 218. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4601` → after: `L19596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19596) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4601)

```diff
-     var qU = yU(422),
+     var tU = FU(6826),
```

#### 219. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4603-L4621` → after: `L19598-L19612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19598-L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19598-L19612) · [Before (L4603-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4603-L4621)

```diff
-       DU = yU(2298);
-     let VU;
-     var kU, MU, ZU, nU, TU, hU, PU, pU, mU;
-     const CU = [1, 2, 0, 8, "c", 155, 7, "e", 6, 57, 255, "length", "undefined", 144, 63, "fromCodePoint", 12, "push", 80, 96, 3, "h", 185, 194, 91, 5, 105, 8191, 88, 13, 14, 4, "b", 188, 42, 221, "i", "g", 237, "d", void 0, 21, 1023, "a", 103, 65536, 10, 55296, 56320, 218, 227,  … [truncated]
- 
-     function wU(...UU) {
-       return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
-         for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = '*2%,x"wp^89@DYRt_leHCr05${#i~TFSv.byk6PBf3!Zm=1j]}>Q[|L(+hcNIV?/X&;n:7OJ<uoqEWAUaszKgMd4)`G', UU[CU[1]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[1]].length, UU[CU[9]] = [], UU[CU[7]] = CU[2], UU[CU[8]] = CU[2], UU[CU[6]] = -CU[0 … [truncated]
-           if (UU[-CU[5]] = UU[CU[0]].indexOf(UU[CU[1]][UU[CU[3]]]), UU[-CU[5]] !== -CU[0])
-             if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[-CU[5]];
-             else {
-               YU(UU[CU[6]] += UU[-CU[5]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[CU[8]], UU[CU[8]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
-               do {
-                 YU(UU[CU[9]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[CU[8]] -= CU[3])
-               } while (UU[CU[8]] > CU[6]);
-               UU[CU[6]] = -CU[0]
- ... (3 more removed lines; see GitHub link above)
+       gU = FU(7067),
+       pU = FU.n(gU),
+       nU = FU(6809),
+       NU = FU.n(nU),
+       dU = FU(6898),
+       AU = FU.n(dU),
+       oU = FU(6725),
+       WU = FU.n(oU),
+       KU = FU(55),
+       xU = FU(7078),
+       LU = FU(6805),
+       eU = FU(7096),
+       bU = FU(7101),
+       qU = ["children"],
+       CU = ["children"];
```

#### 220. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4623-L4624` → after: `L19614-L19629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19614-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19614-L19629) · [Before (L4623-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4623-L4624)

```diff
-     function KU(...UU) {
-       return UU[CU[11]] = CU[0], typeof nU !== CU[12] && nU ? (new nU).decode(new TU(UU[CU[2]])) : typeof hU !== CU[12] && hU ? hU.from(UU[CU[2]]).toString("utf-8") : mU(UU[CU[2]])
+     function vU(UU, uU) {
+       if (null == UU) return {};
+       var FU, tU, aU = function(UU, uU) {
+         if (null == UU) return {};
+         var FU = {};
+         for (var tU in UU)
+           if (Object.prototype.hasOwnProperty.call(UU, tU)) {
+             if (uU.indexOf(tU) >= 0) continue;
+             FU[tU] = UU[tU]
+           } return FU
+       }(UU, uU);
+       if (Object.getOwnPropertySymbols) {
+         var gU = Object.getOwnPropertySymbols(UU);
+         for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
+       }
+       return aU
```

#### 221. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4627-L4890` → after: `L19632-L19665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19632-L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19632-L19665) · [Before (L4627-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4627-L4890)

```diff
-     function FU() {}
-     YU(kU = {}, MU = ["t}OS&10Xs/T?5zw", 'bo">`.Jq?+^_jRblVL)LkfAevD[Nsk~yi1u^9d^FN?{70"9', "yt)Lu(~DXIzW_I*e", 'r/uQ@sX$Zlw:`}#kd,Wo~[Y/il;a+K2ShLj8a?af"', "g{0x*U<e./P,2gQ3A+>ii", "Z:O}!LdfQD2iuk`_.LJ~X]sy{cfNr_^", "RZ6o.Nl{fCScP{f6`Q8</cBy#R`ISRu{Zf}wrN}H{CNa*", "%;lF@P&5v;MvC … [truncated]
-       var UU, oU, yU, qU = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }];
-       YU(UU = void 0, oU = []);
-       try {
-         YU(UU = Object, oU[CU[17]]("".__proto__.constructor.name))
-       } catch (TU) {}
-       UU: for (yU = CU[2]; yU < qU[CU[11]]; yU++) try {
- ... (248 more removed lines; see GitHub link above)
+     function iU(UU) {
+       return iU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, iU(UU)
+     }
+     var sU = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+ ... (18 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4893-L4929` → after: `L19668-L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19668-L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19668-L19676) · [Before (L4893-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4893-L4929)

```diff
-     function YU() {
-       YU = function() {}
-     }
-     VU = (...UU) => {
-       function oU(...UU) {
-         return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
-           for (YU(UU[CU[11]] = CU[0], UU[CU[73]] = 'B,=WTt]hlaMvOC%1#&YP2/}0c6~7!*$)3:d(FuJoSz[I;xmU4"qe._rEiypjwLk<QK5?@|VD^ZnGH`Af{R9Xb8N+s>g', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[20]] = UU[CU[32]].length, UU[CU[39]] = [], UU[CU[57]] = CU[2], UU[-CU[44]] = CU[2], UU[-CU[ … [truncated]
-             if (UU[CU[74]] = UU[CU[73]].indexOf(UU[CU[32]][UU[CU[21]]]), UU[CU[74]] !== -CU[0])
-               if (UU[-CU[75]] < CU[2]) UU[-CU[75]] = UU[CU[74]];
-               else {
-                 YU(UU[-CU[75]] += UU[CU[74]] * CU[24], UU[CU[57]] |= UU[-CU[75]] << UU[-CU[44]], UU[-CU[44]] += (UU[-CU[75]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
-                 do {
-                   YU(UU[CU[39]].push(UU[CU[57]] & CU[10]), UU[CU[57]] >>= CU[3], UU[-CU[44]] -= CU[3])
-                 } while (UU[-CU[44]] > CU[6]);
-                 UU[-CU[75]] = -CU[0]
-               } return UU[-CU[75]] > -CU[0] && UU[CU[39]].push((UU[CU[57]] | UU[-CU[75]] << UU[-CU[44]]) & CU[10]), KU(UU[CU[39]])
- ... (21 more removed lines; see GitHub link above)
+     function yU(UU, uU) {
+       var FU = [],
+         tU = [];
+       return tU = Array.isArray(uU) ? uU.map((function(UU) {
+         return GU(UU)
+       })) : [GU(uU)], EU(UU).forEach((function(UU) {
+         var uU = aU()(UU, "type.displayName") || aU()(UU, "type.name"); - 1 !== tU.indexOf(uU) && FU.push(UU)
+       })), FU
+     }
```

#### 223. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4931-L4932` → after: `L19678-L19720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19678-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19678-L19720) · [Before (L4931-L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4931-L4932)

```diff
-         function yU(...UU) {
-           return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = oU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+     function cU(UU, uU) {
+       var FU = yU(UU, uU);
+       return FU && FU[0]
+     }
+     var zU = function(UU) {
+         if (!UU || !UU.props) return !1;
+         var uU = UU.props,
+           FU = uU.width,
+           tU = uU.height;
+         return !(!(0, LU.y)(FU) || FU <= 0 || !(0, LU.y)(tU) || tU <= 0)
+       },
+       JU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       SU = function(UU) {
+         return UU && UU.type && NU()(UU.type) && JU.indexOf(UU.type) >= 0
+       },
+       ZU = function(UU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4934-L4937` → after: `L19722-L19733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19722-L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19722-L19733) · [Before (L4934-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4934-L4937)

```diff
-         const qU = new Set(process.argv.slice(CU[1]));
-         if (!qU.has(yU(119))) {
-           if (qU.size !== CU[0]) return CU[72];
-           if (!qU.has("-v")) return CU[72]
+         return !0
+       },
+       rU = function(UU, uU) {
+         if (pU()(UU) && pU()(uU)) return !0;
+         if (!pU()(UU) && !pU()(uU)) {
+           var FU = UU.props || {},
+             tU = FU.children,
+             aU = vU(FU, qU),
+             gU = uU.props || {},
+             nU = gU.children,
+             NU = vU(gU, CU);
+           return tU && nU ? (0, eU.c)(aU, NU) && QU(tU, nU) : !tU && !nU && (0, eU.c)(aU, NU)
```

#### 225. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4939-L4950` → after: `L19735-L19750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19735-L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19735-L19750) · [Before (L4939-L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4939-L4950)

```diff
-         return await (async (oU, yU) => {
-           function qU(...UU) {
-             for (YU(UU[CU[11]] = CU[0], UU[-CU[76]] = 'N;Oe9WBT{u+A5k(mgry^>P,bdl_7qH$j.46[]`FJ2U@RDI1|/"v!cLCfKionhG?aMV0)}zsS~pZ=E<%*#Xt&Qw3:Y8x', UU[CU[1]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[1]].length, UU[CU[39]] = [], UU[CU[78]] = CU[2], UU[CU[61]] = CU[2], UU[CU[37 … [truncated]
-               if (UU[CU[77]] = UU[-CU[76]].indexOf(UU[CU[1]][UU[CU[21]]]), UU[CU[77]] !== -CU[0])
-                 if (UU[CU[37]] < CU[2]) UU[CU[37]] = UU[CU[77]];
-                 else {
-                   YU(UU[CU[37]] += UU[CU[77]] * CU[24], UU[CU[78]] |= UU[CU[37]] << UU[CU[61]], UU[CU[61]] += (UU[CU[37]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
-                   do {
-                     YU(UU[CU[39]].push(UU[CU[78]] & CU[10]), UU[CU[78]] >>= CU[3], UU[CU[61]] -= CU[3])
-                   } while (UU[CU[61]] > CU[6]);
-                   UU[CU[37]] = -CU[0]
-                 } return UU[CU[37]] > -CU[0] && UU[CU[39]].push((UU[CU[78]] | UU[CU[37]] << UU[CU[61]]) & CU[10]), KU(UU[CU[39]])
+         return !1
+       },
+       IU = function(UU, uU) {
+         var FU = [],
+           tU = {};
+         return EU(UU).forEach((function(UU, aU) {
+           if (SU(UU)) FU.push(UU);
+           else if (UU) {
+             var gU = GU(UU.type),
+               pU = uU[gU] || {},
+               nU = pU.handler,
+               NU = pU.once;
+             if (nU && (!NU || !tU[gU])) {
+               var dU = nU(UU, gU, aU);
+               FU.push(dU), tU[gU] = !0
+             }
```

#### 226. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4953-L5035` → after: `L19782-L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19782-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19782-L19788) · [Before (L4953-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L4953-L5035)

```diff
-           function RU(...UU) {
-             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = qU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
-           }
-           return yU === await UU() ? RU(122) + "l)" : ""
-         })(), CU[105]
-       });
-       const yU = UU[CU[2]][wU(123)][oU(124) + oU(125) + oU(126)](UU[CU[0]]);
-       UU[CU[43]] = UU[CU[2]][oU(CU[79])][oU(CU[54]) + oU(CU[91]) + oU(CU[92]) + oU(CU[93])](yU);
-       const qU = UU[CU[43]] === CU[83] ? UU[CU[2]][oU(CU[79])][oU(CU[84]) + oU(CU[85]) + oU(CU[86]) + oU(CU[87])](UU[CU[0]], oU(CU[80]) + oU(CU[81]) + oU(CU[82]) + CU[7]) : UU[CU[43]][oU(CU[80]) + oU(CU[81]) + oU(CU[82]) + CU[7]],
-         VU = UU[CU[43]] === CU[83] ? UU[CU[2]][oU(CU[79])][oU(CU[84]) + oU(CU[85]) + oU(CU[86]) + oU(CU[87])](UU[CU[0]], oU(CU[88]) + oU(CU[89]) + oU(CU[90])) : UU[CU[43]][oU(CU[88]) + oU(CU[89]) + oU(CU[90])];
-       YU(RU()[oU(142)](eU, CU[2], CU[2], UU[CU[25]]), RU().KC(eU, eU, RU()[oU(143)], UU[CU[20]].heading), RU()[oU(CU[13])](JU, UU[CU[31]].HC), JU[CU[0]] = CU[2]);
-       const ZU = UU[CU[1]][oU(145) + oU(146)]();
-       if (YU(UU[CU[43]] = UU[CU[2]][oU(CU[79])][oU(CU[54]) + oU(CU[91]) + oU(CU[92]) + oU(CU[93])](yU), UU[CU[32]] = UU[CU[43]] === CU[83] ? UU[CU[2]][oU(CU[79])][oU(CU[96]) + oU(CU[97]) + oU(CU[98])](UU[CU[0]], oU(CU[94]) + oU(CU[95])) : UU[CU[43]][oU(CU[94]) + oU(CU[95])]), !ZU … [truncated]
-         function pU(...UU) {
-           for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = '4A0RWD8QJh]Y31)7P!;|yonmEKsVNjS"FL[(gkX_}{Bb>$C~^ewzvtcx#=?6GI*&/5MU2Z`Hqi+<uf,9@a%dl:O.rTp', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[-CU[102]] = UU[CU[32]].length, UU[-CU[104]] = [], UU[CU[38]] = CU[2], UU[CU[8]] = CU[2], UU[-CU … [truncated]
-             if (UU[CU[103]] = UU[CU[0]].indexOf(UU[CU[32]][UU[CU[3]]]), UU[CU[103]] !== -CU[0])
- ... (67 more removed lines; see GitHub link above)
+     function pU(UU) {
+       return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, pU(UU)
+     }
```

#### 227. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5037-L5039` → after: `L19790-L19799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19790-L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19790-L19799) · [Before (L5037-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5037-L5039)

```diff
-         function zU(UU) {
-           return typeof kU[UU] === CU[12] ? kU[UU] = NU(MU[UU]) : kU[UU]
-         }
+     function nU(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
+       }
+       return FU
+     }
```

#### 228. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5041-L5113` → after: `L19801-L19811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19801-L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19801-L19811) · [Before (L5041-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5041-L5113)

```diff
-         function vU(...UU) {
-           YU(UU[CU[11]] = CU[2], UU[CU[32]] = function(...UU) {
-             for (YU(UU[CU[11]] = CU[0], UU[CU[43]] = UU[CU[2]].length, UU[-CU[114]] = [], UU[CU[20]] = CU[2], UU[CU[113]] = CU[2], UU[CU[2]].sort(((UU, oU) => UU - oU))), UU[CU[7]] = CU[2]; UU[CU[7]] < UU[CU[43]]; UU[CU[7]]++)
-               if (!(UU[CU[7]] > CU[2] && UU[CU[2]][UU[CU[7]]] === UU[CU[2]][UU[CU[7]] - CU[0]]))
-                 for (YU(UU[CU[20]] = UU[CU[7]] + CU[0], UU[CU[113]] = UU[CU[43]] - CU[0]); UU[CU[20]] < UU[CU[113]];)
-                   if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] < CU[2]) UU[CU[20]]++;
-                   else if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] > CU[2]) UU[CU[113]]--;
-             else {
-               for (UU[-CU[114]].push([UU[CU[2]][UU[CU[7]]], UU[CU[2]][UU[CU[20]]], UU[CU[2]][UU[CU[113]]]]); UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[20]]] === UU[CU[2]][UU[CU[20]] + CU[0]];) UU[CU[20]]++;
-               for (; UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[113]]] === UU[CU[2]][UU[CU[113]] - CU[0]];) UU[CU[113]]--;
-               YU(UU[CU[20]]++, UU[CU[113]]--)
-             }
-             return UU[-CU[114]]
-           }, console.log(UU[CU[32]]))
-         }
-         zU(CU[115]) + "r" in FU && vU(), UU[CU[46]] *= UU[CU[32]]
- ... (57 more removed lines; see GitHub link above)
+     function NU(UU) {
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? nU(Object(FU), !0).forEach((function(uU) {
+           dU(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : nU(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
+       }
+       return UU
+     }
```

#### 229. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5115-L5116` → after: `L19813-L19821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19813-L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19813-L19821) · [Before (L5115-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5115-L5116)

```diff
-           function SU(...UU) {
-             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = jU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+     function dU(UU, uU, FU) {
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+           if ("object" != pU(UU) || !UU) return UU;
+           var FU = UU[Symbol.toPrimitive];
+           if (void 0 !== FU) {
+             var tU = FU.call(UU, uU || "default");
+             if ("object" != pU(tU)) return tU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 230. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5118-L5127` → after: `L19823-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19823-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19823-L19851) · [Before (L5118-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5118-L5127)

```diff
- 
-           function dU(...UU) {
-             YU(UU[CU[11]] = CU[2], UU[-CU[80]] = function(UU) {
-               var oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU = UU.length;
-               if (TU < CU[1]) return CU[2];
-               if (YU(oU = Math.max(...UU), yU = Math.min(...UU)), oU === yU) return CU[2];
-               for (YU(qU = Array(TU - CU[0]).fill(Number.MAX_SAFE_INTEGER), RU = Array(TU - CU[0]).fill(Number.MIN_SAFE_INTEGER), DU = Math.ceil((oU - yU) / (TU - CU[0])), VU = CU[2]), kU = CU[2]; kU < TU; kU++) UU[kU] !== yU && UU[kU] !== oU && YU(VU = Math.floor((UU[kU] - yU) / … [truncated]
-               for (YU(MU = Number.MIN_SAFE_INTEGER, ZU = yU), nU = CU[2]; nU < TU - CU[0]; nU++) qU[nU] === Number.MAX_SAFE_INTEGER && RU[nU] === Number.MIN_SAFE_INTEGER || YU(MU = Math.max(MU, qU[nU] - ZU), ZU = RU[nU]);
-               return MU = Math.max(MU, oU - ZU)
-             }, console.log(UU[-CU[80]]))
+           return ("string" === uU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == pU(uU) ? uU : uU + ""
+       }(uU)) in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[uU] = FU, UU
+     }
+     var AU = function(UU) {
+       var uU = UU.children,
+         FU = UU.formattedGraphicalItems,
+         pU = UU.legendWidth,
+         nU = UU.legendContent,
+         dU = (0, gU.g)(uU, tU.d);
+ ... (13 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5129` → after: `L19853-L19867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19853-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19853-L19867) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5129)

```diff
-           gU(CU[78]) in FU && dU(), IU *= UU[CU[1]][SU(181) + SU(182)]
+         })))
+       }), []) : (FU || []).map((function(UU) {
+         var uU = UU.item,
+           FU = uU.type.defaultProps,
+           tU = void 0 !== FU ? NU(NU({}, FU), uU.props) : {},
+           gU = tU.dataKey,
+           pU = tU.name,
+           nU = tU.legendType;
+         return {
+           inactive: tU.hide,
+           dataKey: gU,
+           type: WU.iconType || nU || "square",
+           color: (0, aU.P)(uU),
+           value: pU || gU,
+           payload: tU
```

#### 232. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5131-L5134` → after: `L19869-L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19869-L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19869-L19872) · [Before (L5131-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5131-L5134)

```diff
-         let BU = UU[CU[1]][gU(183) + gU(184) + "ss"] * hU;
-         hU < .3 && (BU *= hU), IU > BU && (IU = BU), YU(RU()[gU(CU[22])](nU, nU, IU), UU[CU[31]][gU(CU[69]) + gU(187)](nU))
-       }
-       UU[CU[31]][oU(CU[33]) + CU[121]] = UU[CU[1]][oU(189) + oU(CU[81]) + CU[121]] * (ZU ? qU : VU)
+       })), NU(NU(NU({}, WU), tU.d.getWithHeight(dU, pU)), {}, {
+         payload: AU,
+         item: dU
+       })
```

#### 233. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5137` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19875) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5137)

```diff
-   40554: (UU, oU, yU) => {
+   7641: (UU, uU, FU) => {
```

#### 234. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5139-L5140` → after: `L19877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19877) · [Before (L5139-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5139-L5140)

```diff
-       c: () => MU,
-       g: () => kU
+       e: () => nU
```

#### 235. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5142-L5184` → after: `L19879-L19882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19879-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19879-L19882) · [Before (L5142-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5142-L5184)

```diff
-     var qU = yU(40562),
-       RU = yU(2298);
-     const DU = 2,
-       VU = 1,
-       kU = {
-         KZ: 1,
-         fluidDrag: -1,
-         fluidDragHorizontal: -1,
-         fluidDragVertical: -1,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.8,
-         canRun: !0,
-         jumpMultiplier: 1,
-         upwardImpulseOnUse: 0,
-         canAutoStep: !0,
- ... (27 more removed lines; see GitHub link above)
+     var tU = FU(7644),
+       aU = FU.n(tU),
+       gU = FU(6898),
+       pU = FU.n(gU);
```

#### 236. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5186-L5196` → after: `L19884-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19884-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19884-L19885) · [Before (L5186-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5186-L5196)

```diff
-     function MU(UU, oU, yU, kU, MU, ZU, nU) {
-       if (MU.speed) return (0, qU.b)(oU, yU, kU, MU, ZU, nU, UU), void(MU.ticksToReachMaxIdleFriction = DU);
-       const TU = kU.isOnGround(),
-         hU = oU.bloxd.getSyncedClientOptions(oU.bloxd.getPlayerReader(yU)),
-         PU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "groundFrictionScale") : hU.groundFrictionScale,
-         pU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "airFrictionScale") : hU.airFrictionScale,
-         mU = TU ? PU : pU,
-         CU = Math.max(VU, mU),
-         wU = MU.ticksToReachMaxIdleFriction / DU,
-         KU = (0, RU.z)(CU, mU, wU);
-       ZU.friction = UU.standingFriction * ((null === hU ? oU.bloxd.getClientPredictedOption(yU, "airMomentumConservation") : hU.airMomentumConservation) ? KU : mU), MU.ticksToReachMaxIdleFriction > 0 && MU.ticksToReachMaxIdleFriction--
+     function nU(UU, uU, FU) {
+       return !0 === uU ? aU()(UU, FU) : pU()(uU) ? aU()(UU, uU) : UU
```

#### 237. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5199` → after: `L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19888) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5199)

```diff
-   41141: (UU, oU, yU) => {
+   7101: (UU, uU, FU) => {
```

#### 238. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5203-L5210` → after: `L19893-L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19893-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19893-L19894) · [Before (L5203-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5203-L5210)

```diff
-       g: () => OU,
-       h: () => JU,
-       k: () => CU,
-       m: () => PU,
-       p: () => mU,
-       q: () => GU,
-       t: () => YU,
-       x: () => pU
+       i: () => oU,
+       k: () => WU
```

#### 239. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5212-L5218` → after: `L19896-L19908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19896-L19908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19896-L19908) · [Before (L5212-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5212-L5218)

```diff
-     var qU = yU(7938),
-       RU = yU(39925),
-       DU = yU(11120),
-       VU = yU(40547);
-     const kU = (0, DU.j)("Water"),
-       MU = (0, DU.j)("Lava"),
-       ZU = (0, DU.j)("Air"),
+     var tU = FU(55),
+       aU = FU(6725),
+       gU = FU.n(aU);
+ 
+     function pU(UU) {
+       return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, pU(UU)
+     }
+     var nU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       NU = ["points", "pathLength"],
```

#### 240. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5220-L5226` → after: `L19910-L19912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19910-L19912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19910-L19912) · [Before (L5220-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5220-L5226)

```diff
-         physicsState: {
-           type: qU.n.CAR,
-           tier: qU.i.KART
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null
+         svg: ["viewBox", "children"],
+         polygon: NU,
+         polyline: NU
```

#### 241. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5228-L5236` → after: `L19914-L19953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19914-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19914-L19953) · [Before (L5228-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5228-L5236)

```diff
-       TU = {
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .75, -.35]
-         }]
-       };
+       AU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       oU = function(UU, uU) {
+         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
+         var FU = UU;
+         if ((0, tU.isValidElement)(UU) && (FU = UU.props), !gU()(FU)) return null;
+         var aU = {};
+         return Object.keys(FU).forEach((function(UU) {
+           AU.includes(UU) && (aU[UU] = uU || function(uU) {
+             return FU[UU](FU, uU)
+           })
+         })), aU
+       },
+       WU = function(UU, uU, FU) {
+         if (!gU()(UU) || "object" !== pU(UU)) return null;
+         var tU = null;
+         return Object.keys(UU).forEach((function(aU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5238-L5257` → after: `L19955-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19955-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19955-L19981) · [Before (L5238-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5238-L5257)

```diff
-     function hU(UU, oU, yU) {
-       return {
-         meshItemName: `INTERNAL_MESH_${UU}`,
-         physicsState: {
-           type: qU.n.CAR,
-           tier: oU
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
- ... (4 more removed lines; see GitHub link above)
+     function bU(UU) {
+       if ("object" === typeof UU && null !== UU) {
+         var uU = UU.$$typeof;
+         switch (uU) {
+           case tU:
+             switch (UU = UU.type) {
+               case gU:
+               case nU:
+               case pU:
+               case WU:
+               case KU:
+                 return UU;
+               default:
+                 switch (UU = UU && UU.$$typeof) {
+                   case AU:
+                   case dU:
+ ... (11 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5261-L5467` → after: `L19985-L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L19985-L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L19985-L20069) · [Before (L5261-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5261-L5467)

```diff
-     const PU = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: qU.n.BOAT,
-             tier: qU.h.WOOD
-           },
-           validBlockIds: [kU, MU],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
-             type: qU.n.BOAT,
-             tier: qU.h.OBSIDIAN
- ... (191 more removed lines; see GitHub link above)
+     FU = Symbol.for("react.module.reference"), uU.isFragment = function(UU) {
+       return bU(UU) === gU
+     }
+   },
+   7078: (UU, uU, FU) => {
+     UU.exports = FU(7087)
+   },
+   6704: (UU, uU, FU) => {
+     function tU(UU) {
+       var uU, FU, aU = "";
+       if ("string" == typeof UU || "number" == typeof UU) aU += UU;
+       else if ("object" == typeof UU)
+         if (Array.isArray(UU)) {
+           var gU = UU.length;
+           for (uU = 0; uU < gU; uU++) UU[uU] && (FU = tU(UU[uU])) && (aU && (aU += " "), aU += FU)
+         } else
+ ... (69 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5470-L5472` → after: `L20072-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20072-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20072-L20075) · [Before (L5470-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5470-L5472)

```diff
-       for (const oU of RU.b)
-         if (PU[oU].meshItemName === UU) return oU;
-       return null
+       var uU = UU.copy;
+       return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
+         return pU(uU())
+       }, UU
```

#### 245. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5476-L5481` → after: `L20084-L20093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20084-L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20084-L20093) · [Before (L5476-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5476-L5481)

```diff
-       const yU = UU.validBlockIds;
-       if (Array.isArray(yU)) return yU.includes(oU);
-       if (oU === ZU) return !1;
-       if ("solidBlocks" === yU) return !0 !== DU.i[oU].bP;
-       if ("solidBlocksOrFluid" === yU) return !0;
-       throw new Error(`Unsupported validBlockIds for ${oU}: ${JSON.stringify(yU)}`)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(UU);
+           break;
+         default:
+           this.range(uU).domain(UU)
+       }
+       return this
```

#### 246. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5605-L5607` → after: `L20096-L20106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20096-L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20096-L20106) · [Before (L5605-L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5605-L5607)

```diff
-     function FU(UU) {
-       var oU;
-       return null === UU || void 0 === UU ? null : null !== (oU = KU[UU]) && void 0 !== oU ? oU : null
+     function aU(UU, uU) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
+           break;
+         default:
+           this.domain(UU), "function" === typeof uU ? this.interpolator(uU) : this.range(uU)
+       }
+       return this
```

#### 247. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5609-L5645` → after: `L20108-L20144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20108-L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20108-L20144) · [Before (L5609-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5609-L5645)

```diff
-     const eU = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       lU = {
-         "Wood Hang Glider": {
-           ...eU,
-           physicsState: {
-             type: qU.n.GLIDER,
-             tier: qU.l.WOOD
-           }
-         },
-         "Iron Hang Glider": {
- ... (21 more removed lines; see GitHub link above)
+     FU.d(uU, {
+       c: () => aU,
+       e: () => tU
+     })
+   },
+   7828: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => AU,
+       f: () => dU
+     });
+     class tU extends Map {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (21 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5647-L5649` → after: `L20146-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20146-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20146-L20152) · [Before (L5647-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5647-L5649)

```diff
-     function sU(UU) {
-       var oU;
-       return null === UU || void 0 === UU ? null : null !== (oU = lU[UU]) && void 0 !== oU ? oU : null
+     function aU(UU, uU) {
+       let {
+         _intern: FU,
+         _key: tU
+       } = UU;
+       const aU = tU(uU);
+       return FU.has(aU) ? FU.get(aU) : uU
```

#### 249. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5654-L5655` → after: `L20155-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20155-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20155-L20161) · [Before (L5654-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5654-L5655)

```diff
-     function OU(UU) {
-       return rU.has(UU)
+     function gU(UU, uU) {
+       let {
+         _intern: FU,
+         _key: tU
+       } = UU;
+       const aU = tU(uU);
+       return FU.has(aU) ? FU.get(aU) : (FU.set(aU, uU), uU)
```

#### 250. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5658-L5659` → after: `L20164-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20164-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20164-L20170) · [Before (L5658-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5658-L5659)

```diff
-     function JU(UU) {
-       return aU.has(UU)
+     function pU(UU, uU) {
+       let {
+         _intern: FU,
+         _key: tU
+       } = UU;
+       const aU = tU(uU);
+       return FU.has(aU) && (uU = FU.get(aU), FU.delete(aU)), uU
```

#### 251. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5663-L5665` → after: `L20174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20174) · [Before (L5663-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5663-L5665)

```diff
-       return UU === qU.n.DEFAULT || function(UU) {
-         return rU.has(UU) || aU.has(UU)
-       }(UU)
+       return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
```

#### 252. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5668-L5669` → after: `L20179-L20204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20179-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20179-L20204) · [Before (L5668-L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5668-L5669)

```diff
-     function YU(UU) {
-       return !GU(UU) && UU !== qU.n.SLEEPING
+     function AU() {
+       var UU = new tU,
+         uU = [],
+         FU = [],
+         aU = dU;
+ 
+       function gU(tU) {
+         let gU = UU.get(tU);
+         if (void 0 === gU) {
+           if (aU !== dU) return aU;
+           UU.set(tU, gU = uU.push(tU) - 1)
+         }
+         return FU[gU % FU.length]
+       }
+       return gU.domain = function(FU) {
+         if (!arguments.length) return uU.slice();
+ ... (10 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5672` → after: `L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20207) · [Before (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5672)

```diff
-   7938: (UU, oU, yU) => {
+   7898: (UU, uU, FU) => {
```

#### 254. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5674-L5680` → after: `L20209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20209) · [Before (L5674-L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5674-L5680)

```diff
-       e: () => VU,
-       h: () => RU,
-       i: () => MU,
-       l: () => DU,
-       m: () => ZU,
-       n: () => qU,
-       o: () => kU
+       d: () => tU
```

#### 255. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5682-L5705` → after: `L20211-L20222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20211-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20211-L20222) · [Before (L5682-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5682-L5705)

```diff
-     let qU = function(UU) {
-         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
-       }({}),
-       RU = function(UU) {
-         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
-       }({}),
-       DU = function(UU) {
-         return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
-       }({}),
-       VU = function(UU) {
-         return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", U … [truncated]
-       }({}),
-       kU = function(UU) {
-         return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
-       }({}),
-       MU = function(UU) {
- ... (8 more removed lines; see GitHub link above)
+     Array.prototype.slice;
+ 
+     function tU(UU) {
+       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
+     }
+   },
+   7766: (UU, uU, FU) => {
+     function tU(UU) {
+       return function() {
+         return UU
+       }
+     }
```

#### 256. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5707-L5710` → after: `L20224-L20229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20224-L20229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20224-L20229) · [Before (L5707-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5707-L5710)

```diff
-       b: () => DU,
-       f: () => VU,
-       g: () => RU,
-       k: () => kU
+       e: () => tU
+     })
+   },
+   7775: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU
```

#### 257. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5712-L5714` → after: `L20231-L20309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20231-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20231-L20309) · [Before (L5712-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5712-L5714)

```diff
-     var qU = yU(415);
-     const RU = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...yU(730).t.map((UU => `${UU} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       DU = ["Obby RPG"];
+     const tU = Math.PI,
+       aU = 2 * tU,
+       gU = 1e-6,
+       pU = aU - gU;
+ 
+     function nU(UU) {
+       this._ += UU[0];
+       for (let uU = 1, FU = UU.length; uU < FU; ++uU) this._ += arguments[uU] + UU[uU]
+     }
+     class NU {
+       constructor(UU) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? nU : function(UU) {
+           let uU = Math.floor(UU);
+           if (!(uU >= 0)) throw new Error(`invalid digits: ${UU}`);
+           if (uU > 15) return nU;
+           const FU = 10 ** uU;
+ ... (63 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5717-L5723` → after: `L20312-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R20312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L20312-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/138.js#L20312-L20338) · [Before (L5717-L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/138.js#L5717-L5723)

```diff
-       const oU = UU.indexOf("|");
-       return -1 === oU ? {
-         item: UU,
-         clientPredictedThrower: null
-       } : {
-         item: UU.slice(0, oU),
-         clientPredictedThrower: UU.slice(oU + 1)
+       let uU = 3;
+       return UU.digits = function(FU) {
+         if (!arguments.length) return uU;
+         if (null == FU) uU = null;
+         else {
+           const UU = Math.floor(FU);
+           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${FU}`);
+           uU = UU
+         }
+         return UU
+       }, () => new NU(uU)
+     }
+     NU.prototype
+   },
+   7606: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/139.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/139.js#L4-L6)

```diff
-   7940: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU
+   8111: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       Graph: () => MU,
+       debug: () => zF,
+       default: () => SF,
+       graphlib: () => gU,
+       layout: () => KF,
+       util: () => JF,
+       version: () => gu
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/139.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/139.js#L8-L47)

```diff
-     const qU = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var tU = Object.defineProperty,
+       aU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? tU(UU, uU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FU
+       }) : UU[uU] = FU)(UU, "symbol" != typeof uU ? uU + "" : uU, FU),
+       gU = {};
+     ((UU, uU) => {
+       for (var FU in uU) tU(UU, FU, {
+         get: uU[FU],
+         enumerable: !0
+       })
+     })(gU, {
+       Graph: () => MU,
+       alg: () => bU
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L50-L148` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L460-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/139.js#L460-L2529) · [Before (L50-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/139.js#L50-L148)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
-       middleTextTop: "",
- ... (83 more removed lines; see GitHub link above)
+       sU = () => 1;
+ 
+     function GU(UU, uU, FU, tU) {
+       return function(UU, uU, FU, tU) {
+         let aU, gU, pU = {},
+           nU = new iU,
+           NU = function(UU) {
+             let uU = UU.v !== aU ? UU.v : UU.w,
+               tU = pU[uU];
+             if (!tU) return;
+             let NU = FU(UU),
+               dU = gU.distance + NU;
+             if (NU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + NU);
+             dU < tU.distance && (tU.distance = dU, tU.predecessor = aU, nU.decrease(uU, dU))
+           };
+         for (UU.nodes().forEach((function(UU) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L150-L173` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2531-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/139.js#L2531-L2549) · [Before (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/139.js#L150-L173)

```diff
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
-       _health: null,
- ... (8 more removed lines; see GitHub link above)
+       hF = ["labelpos"];
+ 
+     function EF(UU) {
+       let uU = new MU({
+           multigraph: !0,
+           compound: !0
+         }),
+         FU = cF(UU.graph());
+       return uU.setGraph(Object.assign({}, CF, yF(FU, qF), uu(FU, vF))), UU.nodes().forEach((FU => {
+         let tU = yF(cF(UU.node(FU)), iF);
+         Object.keys(sF).forEach((UU => {
+           void 0 === tU[UU] && (tU[UU] = sF[UU])
+         })), uU.setNode(FU, tU);
+         let aU = UU.parent(FU);
+         void 0 !== aU && uU.setParent(FU, aU)
+       })), UU.edges().forEach((FU => {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   7961: (UU, oU, yU) => {
+   39997: (UU, uU, FU) => {
+     function tU(UU, uU, FU, tU) {
+       return !(FU && !UU.aimable) && (!uU || UU.gun && "head" !== tU)
+     }
+ 
+     function aU(UU) {
+       return Math.max(.1 * UU, 1)
+     }
+ 
+     function gU(UU, uU) {
+       return !UU && uU
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L8` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L17-L25) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L6-L8)

```diff
-       d: () => VU,
-       f: () => RU,
-       h: () => DU
+       e: () => gU,
+       i: () => aU,
+       m: () => tU
+     })
+   },
+   40004: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => nU,
+       d: () => pU
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L10-L13` → after: `L27-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L27-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L27-L58) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L10-L13)

```diff
-     var qU = yU(921);
-     class RU extends Error {
-       constructor(UU) {
-         super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
+     let tU = null;
+     const aU = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       gU = {
+         crosshairAccuracy: UU => {
+           const uU = aU.crosshairAccuracy.at(-1);
+           uU ? uU.hook(UU) : tU = UU
+         },
+         turnDamageIndicators: UU => {
+           var uU;
+           null === (uU = aU.turnDamageIndicators.at(-1)) || void 0 === uU || uU.hook(UU)
+         },
+         turnSoundCues: UU => {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L18` → after: `L61-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L61-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L61-L3481) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L16-L18)

```diff
-     const DU = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
+ 
+     function nU() {
+       return gU
+     }
+   },
+   36680: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       f: () => aU
+     });
+     var tU = FU(22);
+ 
+     function aU(UU, uU) {
+       return UU && !uU
+     }
+ 
+ ... (3405 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20-L21` → after: `L3483-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3483-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3483-L3642) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+     };
+ 
+     function nU(UU) {
+       return {
+         [`${UU} Banner`]: {
+           positions: [{
+             block: `${UU} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${UU} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+ ... (144 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L23-L24` → after: `L3644-L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3644-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3644-L3740) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+     }
+ 
+     function NU(UU) {
+       const uU = (0, gU.fc)(UU);
+       return {
+         [uU]: {
+           positions: [{
+             block: uU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${uU} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L26-L28` → after: `L3742-L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3742-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3742-L3819) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const UU of this.waiting) UU()
+     }
+ 
+     function dU(UU) {
+       const uU = `_${UU} Back`,
+         FU = `_${UU} Dish`;
+       return {
+         [UU]: {
+           positions: [{
+             block: UU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: uU,
+             x: 0,
+             y: 0,
+ ... (62 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L30-L31` → after: `L3821-L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3821-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3821-L3843) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L30-L31)

```diff
-       remove() {
-         this.count--
+     }
+ 
+     function AU(UU) {
+       const uU = `Small ${UU} Pod`;
+       return {
+         [uU]: {
+           positions: [{
+             block: uU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${UU} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L33-L41` → after: `L3845-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3845-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3845-L3866) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L33-L41)

```diff
-       whenSlow(UU) {
-         return this.count > 0 || UU.aborted ? Promise.resolve(!UU.aborted) : new Promise((oU => {
-           const yU = () => {
-             this.waiting.delete(yU), oU(!UU.aborted)
-           };
-           this.waiting.add(yU), UU.addEventListener("abort", yU, {
-             once: !0
-           })
-         }))
+     }
+     for (const WU in pU) {
+       for (const UU of pU[WU].positions)
+         if (UU.id = aU.j[UU.block].id, WU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${WU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       pU[aU.j[WU].id] = pU[WU]
+     }
+     const oU = {};
+     for (const WU in pU)
+       for (const {
+           block: UU,
+           x: uU,
+           y: FU,
+           z: tU
+         }
+         of pU[WU].positions) {
+         const gU = {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L43` → after: `L3868-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3868-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3868-L3888) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L43)

```diff
-     };
+   },
+   41559: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => NU,
+       f: () => nU
+     });
+     var tU = FU(11314),
+       aU = FU(11367),
+       gU = FU(11370);
+     const pU = aU.s.map((UU => {
+       let {
+         dx: uU,
+         dz: FU
+       } = UU;
+       return [uU, 0, FU]
+     }));
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L46-L48` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3891) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L46-L48)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new qU.c(45e3, UU), this.slow = new qU.c(8e3, (() => {
-           this.countedSlow = !0, DU.add()
-         }))
+         this.model = UU, this.reshapeOffsets = [...pU, [0, -1, 0]]
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L50-L51` → after: `L3893-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3893-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3893-L3895) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L50-L51)

```diff
-       restart() {
-         DU.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       handles(UU) {
+         const uU = tU.j[UU];
+         return (null === uU || void 0 === uU ? void 0 : uU.model) === this.model && void 0 !== uU.attachedTop
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L53-L54` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3897-L3898) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       affects(UU) {
+         return this.handles(UU) || nU(UU) || (0, gU.y)(tU.j[UU])
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L56-L63` → after: `L3900-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3900-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3900-L3912) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L56-L63)

```diff
-       answered() {
-         this.stop(), DU.answer()
-       }
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), DU.answer()
-       }
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, DU.remove())
+       shape(UU, uU, FU, pU, NU) {
+         let dU = this.handles(UU(uU, FU + 1, pU)) ? aU.i : 0;
+         return aU.s.forEach(((NU, AU) => {
+           let {
+             dx: oU,
+             dz: WU
+           } = NU;
+           const KU = UU(uU + oU, FU, pU + WU);
+           (this.handles(KU) || nU(KU) || function(UU, uU) {
+             const FU = tU.j[UU];
+             return (0, gU.y)(FU) && (0, gU.r)(FU.meta.rot) === (0 !== aU.s[uU].dx)
+           }(KU, AU)) && (dU |= 1 << AU)
+         })), (0, tU.l)((0, aU.k)(tU.j[NU].meta.rootName, dU))
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L67` → after: `L3916-L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3916-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3916-L3951) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L67)

```diff
-   38595: (UU, oU, yU) => {
+   41342: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       var FU;
+       uU || (uU = {});
+       const tU = null !== (FU = uU.customAttributes) && void 0 !== FU ? FU : {};
+       var aU, gU, pU;
+       "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (tU.shotsLeft = null !== (aU = null !== (gU = tU.shotsLeft) && void 0 !== gU ? gU : null === (pU = tU.gunStats) || void 0 === pU ? void 0 : pU.clipSize) && void 0 !== aU ? aU : UU.clipSize);
+       if (tU.enchantmentTier && (tU.enchantmentTier = tU.enchantmentTier.toString()), tU.enchantments)
+         for (const oU in tU.enchantments) {
+           const UU = tU.enchantments[oU];
+           if ("number" !== typeof UU) {
+             const uU = parseInt(UU);
+             isNaN(uU) || uU < 0 ? tU.enchantments[oU] = void 0 : tU.enchantments[oU] = uU > 1e9 ? 1e9 : uU
+           }
+         }
+       if (tU.enchantmentData)
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L69` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3953) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L69)

```diff
-       e: () => qU,
+       c: () => GU,
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L71` → after: `L3955-L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3955-L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3955-L3956) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L71)

```diff
-       i: () => DU,
+       j: () => NU,
+       k: () => oU,
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L74-L75` → after: `L3959-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3959-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3959-L3963) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L74-L75)

```diff
-     const qU = 1024,
-       RU = 1024 * qU;
+     var tU = FU(11314),
+       aU = FU(11343),
+       gU = FU(41559);
+     const pU = (0, tU.l)("Noticeboard"),
+       nU = (0, tU.l)("Standing Noticeboard|meta|rot4|lrud");
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L78` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3966) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L78)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, UU / RU)))
+       return pU <= UU && UU <= nU
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L82` → after: `L3975-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3975-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L3975-L4094) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L82)

```diff
-       return (UU / RU).toFixed(1)
+       var uU, FU;
+       return "string" === typeof(null === UU || void 0 === UU || null === (uU = UU.persisted) || void 0 === uU || null === (FU = uU.shared) || void 0 === FU ? void 0 : FU.text)
+     }
+ 
+     function bU(UU) {
+       return eU(UU) && "" !== UU.persisted.shared.text.trim()
+     }
+ 
+     function qU(UU, uU) {
+       let [FU, , tU] = uU;
+       const [gU, , pU] = aU.t[UU][KU];
+       return FU * gU + tU * pU
+     }
+ 
+     function CU(UU, uU, FU) {
+       return FU[1] - uU[1] || qU(UU, uU) - qU(UU, FU)
+ ... (104 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L85` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4097) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L85)

```diff
-   38859: (UU, oU, yU) => {
+   40961: (UU, uU, FU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L89-L93` → after: `L4101-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4101-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4101-L4106) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L89-L93)

```diff
-       k: () => kU,
-       n: () => VU,
-       o: () => ZU,
-       p: () => nU,
-       s: () => hU
+       q: () => zU,
+       m: () => cU,
+       u: () => JU,
+       y: () => EU,
+       z: () => ZU,
+       D: () => SU
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L95-L105` → after: `L4108-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4108-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4108-L4301) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L95-L105)

```diff
-     var qU = yU(224);
-     const RU = 32 * yU(38595).g,
-       DU = 6144,
-       VU = 4608,
-       kU = 512,
-       MU = function() {
-         const UU = hU(qU.f.maxChunkHorizAddDistance + 1, qU.f.maxChunkVertAddDistance + 1);
-         let oU = UU;
-         for (; TU(oU) < UU;) oU++;
-         return oU
-       }();
+     var tU = FU(8141),
+       aU = FU(40967),
+       gU = FU(384);
+     const pU = {
+         YA: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(gU.Ac.map((UU => [UU, !0]))),
+         pose: "sitting",
+ ... (178 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L108` → after: `L4304-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4304-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4304-L4485) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L108)

```diff
-       return Math.floor(RU * UU / DU)
+       return {
+         model: "cameraDirection",
+         maxSpeed: UU,
+         minSpeed: .5,
+         pitchAcceleration: .0125,
+         friction: 0,
+         impulseDecayTicks: 100,
+         biasMagnitude: 1.5,
+         excessVelocityBleedPerTick: .5
+       }
+     }
+     const LU = {
+         gravityMultiplier: 0,
+         width: .5,
+         height: 1.4,
+         canRun: !0,
+ ... (166 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L112-L120` → after: `L4489-L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4489-L4492) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L112-L120)

```diff
-       const oU = TU(UU);
-       let yU = qU.f.maxChunkHorizAddDistance,
-         RU = qU.f.maxChunkVertAddDistance;
-       if (hU(yU + 1, RU + 1) <= oU) return null;
-       for (; hU(yU + 1, RU + 1) > oU && (yU > 0 || RU > 0);) yU > RU ? yU-- : RU--;
-       return {
-         horizontal: yU,
-         vertical: RU
-       }
+       return (0, gU.Hc)(UU) ? null : (0, gU.$)(iU.o, (uU => {
+         var FU;
+         return null !== (FU = UU[(0, iU.h)(uU)]) && void 0 !== FU ? FU : 1
+       }), Float64Array)
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L124` → after: `L4496-L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4496-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4496-L4499) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L124)

```diff
-       return UU - Math.floor(UU / 6)
+       return (0, gU.Hc)(UU) ? null : (0, gU.$)(iU.o, (uU => {
+         const FU = UU[(0, iU.h)(uU)];
+         return void 0 === FU ? sU.Unset : FU ? sU.On : sU.Off
+       }), Uint8Array)
```

#### 27. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L127-L132` → after: `L4502-L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4502-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4502-L4511) · [Before (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L127-L132)

```diff
-     function hU(UU, oU) {
-       const yU = Math.max(UU, oU);
-       let qU = 0;
-       for (let RU = -yU; RU <= yU; RU++)
-         for (let DU = -yU; DU <= yU; DU++)
-           for (let VU = -yU; VU <= yU; VU++) PU(UU, oU, RU, DU, VU) && qU++;
+     function EU(UU, uU, FU) {
+       if (UU) {
+         let FU = !1;
+         for (let tU = 0; tU < uU.length; tU++) {
+           const aU = UU[uU[tU]];
+           if (aU === sU.On) return !0;
+           aU === sU.Off && (FU = !0)
+         }
+         if (FU) return !1
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L136-L138` → after: `L4573-L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4573-L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4573-L4574) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L136-L138)

```diff
-     function PU(UU, oU, yU, qU, RU) {
-       const DU = yU * yU + RU * RU;
-       return UU === oU ? DU + qU * qU <= UU * UU : UU > oU ? Math.abs(qU) <= oU && DU + qU * qU <= UU * UU : DU <= UU * UU && DU + qU * qU <= oU * oU
+     function cU(UU) {
+       return yU[UU]
```

#### 29. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L174-L207` → after: `L4578-L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4578-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4578-L4584) · [Before (L174-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L174-L207)

```diff
-       const {
-         os: yU,
-         deviceMemory: qU
-       } = UU;
-       if ("ios" === yU) switch ((0, VU.c)(UU)) {
-         case "ipad_m":
-           return {
-             footprintBytes: JU(PU.e, oU), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: rU, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: sU, basis: "iphone-6gb", namesLimit: !0
- ... (18 more removed lines; see GitHub link above)
+       return yU[UU].getAllSettingsForTier(uU)
+     }
+ 
+     function* JU() {
+       for (const UU in yU) {
+         const uU = Number(UU);
+         yield uU
```

#### 30. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L211-L213` → after: `L4588-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4588-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4588-L4590) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L211-L213)

```diff
-     function OU(UU) {
-       var oU;
-       return KU + (0, pU.j)(null !== (oU = UU.jsFloor) && void 0 !== oU ? oU : null) - pU.f
+     function SU(UU, uU, FU) {
+       const tU = uU ? UU.fluidSpeedMultiplier : FU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
+       return UU.speedMultiplier * tU
```

#### 31. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L216-L217` → after: `L4593-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4593-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4593-L4594) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L216-L217)

```diff
-     function JU(UU) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU) + UU * FU
+     function ZU(UU, uU, FU) {
+       return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? uU : FU
```

#### 32. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L220-L228` → after: `L4608-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4608-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4608-L4624) · [Before (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L220-L228)

```diff
-     function GU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xU(),
-         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU.siteUsed;
-       if ("android" !== UU.os || "mobileAndroid" === oU) return !0;
-       const {
-         footprintBytes: yU,
-         basis: qU
-       } = aU(UU, OU(UU));
-       return "android" === qU || yU > 2 * wU
+     function bU(...UU) {
+       return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(UU) {
+         var uU, FU, tU, aU, gU, pU, nU;
+         for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
+           var NU = 'xw7[%._y~j&At`eFv>DHcT8hu(r/@*{XBd!:f}Z+1gL"5Y;^OGU0q4,9E6ls3J$#KVmWN?Rn2|zMCk=aQp)]b<iSPIo'.indexOf(uU[nU]);
+           if (NU !== -eU[1])
+             if (pU < eU[0]) pU = NU;
+             else {
+               cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
+               do {
+                 cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
+               } while (gU > eU[15]);
+               pU = -eU[1]
+             }
+         }
+         return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L231-L233` → after: `L4627-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4627-L4628) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L231-L233)

```diff
-     function YU(UU, oU) {
-       const yU = Math.min(UU, JU(PU.e, oU));
-       return oU + Math.max(0, yU - oU) / 2
+     function qU(...UU) {
+       return UU[eU[4]] = eU[1], typeof AU !== eU[10] && AU ? (new AU).decode(new oU(UU[eU[0]])) : typeof WU !== eU[10] && WU ? WU.from(UU[eU[0]]).toString("utf-8") : LU(UU[eU[0]])
```
