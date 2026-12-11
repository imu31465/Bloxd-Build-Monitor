# Changed — Bundle Modifications Report (Part 039 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `39 / 117` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L16` → after: `L141-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L141-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L141-L173) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L16)

```diff
-     const Lf = new class {
+     const Rx = (0, vx.memo)((function(xx) {
+       let {
+         children: Ex,
+         restedEffect: Hx,
+         Fo: Kx,
+         setChosenRestedEffect: rx
+       } = xx;
+       return Hx === Kx ? (0, Gx.jsx)(px.m, {
+         onClick: xx => {
+           xx.stopPropagation()
+         },
+         children: Ex
+       }) : (0, Gx.jsx)(px.i, {
+         onClick: xx => {
+           rx(Hx), xx.stopPropagation()
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L18` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L175) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L18)

```diff
-         this.count = 0, this.answers = 0, this.waiting = new Set
+         this.fullTiltSinceMs = null
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20-L21` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L177-L183) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+       update(xx, Ex, Hx) {
+         const Kx = (0, Tx.k)(xx, Ex.lookDeadzone);
+         if (Math.hypot(Kx.x, Kx.y) < .9 || Math.abs(Kx.x) < Math.abs(Kx.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Hx);
+         const rx = (vx = Ex.lookSensitivityX, Math.min(1, 100 / vx));
+         var vx;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Hx - this.fullTiltSinceMs - 250 * rx) / (200 * rx)))
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L23-L24` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L185-L186) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L26-L28` → after: `L188-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L188-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L188-L294) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const ff of this.waiting) ff()
+     }
+     const hx = (xx, Ex, Hx, Kx, rx) => {
+         let vx = 1;
+         return "boost" === Hx.lookCurve ? vx = xx.update(Ex, Hx, rx) : xx.reset(),
+           function(xx, Ex) {
+             let {
+               yawBoost: Hx = 1,
+               aiming: Kx = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const rx = (0, Tx.i)((0, Tx.k)(xx, Ex.lookDeadzone), Ex.lookCurve),
+               vx = 220 * Math.PI / 180,
+               Bx = Kx ? Ex.aimLookSensitivity / 100 : 1,
+               ox = Ex.lookSensitivityX / 100 * Bx,
+               fx = Ex.lookSensitivityY / 100 * Bx;
+             return {
+               yawRadPerSec: rx.x * vx * ox * Hx * (Ex.invertLookX ? -1 : 1),
+ ... (91 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L30-L31` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L296-L297) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L30-L31)

```diff
-       remove() {
-         this.count--
+       update(xx, Ex) {
+         return xx ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Ex, Ex - this.lostAtMs >= 250)
```

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L33-L41` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L299-L300) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L33-L41)

```diff
-       whenSlow(ff) {
-         return this.count > 0 || ff.aborted ? Promise.resolve(!ff.aborted) : new Promise((tf => {
-           const If = () => {
-             this.waiting.delete(If), tf(!ff.aborted)
-           };
-           this.waiting.add(If), ff.addEventListener("abort", If, {
-             once: !0
-           })
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L43` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L302) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L43)

```diff
-     };
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L48` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L304-L305) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L45-L48)

```diff
-       constructor(ff) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new bf.d(45e3, ff), this.slow = new bf.d(8e3, (() => {
-           this.countedSlow = !0, Lf.add()
-         }))
+       constructor(xx, Ex) {
+         this.press = xx, this.release = Ex, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L50-L51` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L307-L309) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L50-L51)

```diff
-       restart() {
-         Lf.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       update(xx, Ex, Hx, Kx) {
+         if (xx && null === this.downAtMs) return this.downAtMs = Hx, this.latched = Kx, void(this.token = this.press(Kx));
+         null !== this.downAtMs && (this.latched ? xx && this.end() : !Ex && Hx - this.downAtMs >= 40 && this.end())
```

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L53-L54` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L311-L312) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L56-L57` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L314-L315) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L56-L57)

```diff
-       answered() {
-         this.stop(), Lf.answer()
+       unlatch() {
+         this.latched = !1
```

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L59-L60` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L317-L318) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), Lf.answer()
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L62-L63` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L320-L322) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Lf.remove())
+       end() {
+         const xx = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(xx)
```

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L67` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L915) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L67)

```diff
-   39541: (ff, tf, If) => {
+   42092: (xx, Ex, Hx) => {
```

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L69-L71` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L917-L919) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L69-L71)

```diff
-       e: () => bf,
-       f: () => ef,
-       g: () => Lf
+       d: () => cx,
+       g: () => fx,
+       k: () => ox
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L73-L74` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L921-L924) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L73-L74)

```diff
-     const bf = 1024,
-       ef = 1024 * bf;
+     var Kx = Hx(1460),
+       rx = Hx(42067);
+     const vx = new TextDecoder,
+       Bx = new TextEncoder;
```

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L76-L77` → after: `L926-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L926-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L926-L933) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L76-L77)

```diff
-     function Lf(ff) {
-       return (ff / ef).toFixed(1)
+     function ox(xx, Ex) {
+       const Hx = xx.queries.entityName(Ex);
+       if (Hx === rx.Ec) return;
+       const Bx = xx.memoryData(xx.scratch(), 4 + Hx, 4, "entity_name's answer");
+       if (!Bx) return;
+       const ox = Bx.getUint32(0, !0),
+         fx = vx.decode(new Uint8Array(Bx.buffer, Bx.byteOffset + 4, Hx));
+       return (0, Kx.d)(fx, !1, ox === rx.Hd ? null : ox)
```

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L101-L102` → after: `L936-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L936-L940) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L101-L102)

```diff
-     function df(ff) {
-       return Math.floor(ef * ff / Lf)
+     function fx(xx, Ex, Hx) {
+       const Kx = Bx.encode(Hx);
+       if (Kx.length > rx.zb) return !1;
+       const vx = xx.memoryView(Uint8Array, xx.scratch(), Kx.length, "has_effect's name");
+       return !!vx && (vx.set(Kx), 1 === xx.queries.hasEffect(Ex, Kx.length))
```

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L105-L114` → after: `L943-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L943-L947) · [Before (L105-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L105-L114)

```diff
-     function sf(ff) {
-       const tf = Df(ff);
-       let If = bf.d.maxChunkHorizAddDistance,
-         ef = bf.d.maxChunkVertAddDistance;
-       if (zf(If + 1, ef + 1) <= tf) return null;
-       for (; zf(If + 1, ef + 1) > tf && (If > 0 || ef > 0);) If > ef ? If-- : ef--;
-       return {
-         horizontal: If,
-         vertical: ef
-       }
+     function cx(xx, Ex, Hx, Kx) {
+       const Bx = xx.queries.blockData(Ex, Hx, Kx);
+       if (Bx === rx.Ec) return;
+       const ox = xx.memoryView(Uint8Array, xx.scratch(), Bx, "block_data's answer");
+       return ox ? JSON.parse(vx.decode(ox)) : void 0
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L118` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L959) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L118)

```diff
-       return ff - Math.floor(ff / 6)
+       Kx = xx
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L121-L128` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L962-L963) · [Before (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L121-L128)

```diff
-     function zf(ff, tf) {
-       const If = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && tf >= 2 && ff >= 2.5,
-         bf = Math.max(ff, tf);
-       let ef = 0;
-       for (let Lf = -bf; Lf <= bf; Lf++)
-         for (let nf = -bf; nf <= bf; nf++)
-           for (let Ef = -bf; Ef <= bf; Ef++) uf(ff, tf, Lf, If && 1 === Math.abs(nf) ? 0 : nf, Ef) && ef++;
-       return ef
+     function vx(xx) {
+       Kx === xx && (Kx = null)
```

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L131-L133` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L966-L968) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L131-L133)

```diff
-     function uf(ff, tf, If, bf, ef) {
-       const Lf = If * If + ef * ef;
-       return ff === tf ? Lf + bf * bf <= ff * ff : ff > tf ? Math.abs(bf) <= tf && Lf + bf * bf <= ff * ff : Lf <= ff * ff && Lf + bf * bf <= tf * tf
+     function Bx() {
+       var xx;
+       null === (xx = Kx) || void 0 === xx || xx()
```

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L136` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L971) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L136)

```diff
-   39803: (ff, tf, If) => {
+   42079: (xx, Ex, Hx) => {
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L138-L139` → after: `L973-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L973-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L973-L986) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L138-L139)

```diff
-       c: () => Af,
-       f: () => gf,
+       $: () => Zx,
+       B: () => Vx,
+       D: () => nx,
+       F: () => bx,
+       G: () => tx,
+       J: () => Dx,
+       N: () => ux,
+       P: () => ax,
+       T: () => Yx,
+       V: () => Qx,
+       Z: () => Xx,
+       cb: () => Ix,
+       d: () => rx,
+       eb: () => dx,
```

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L144` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L995-L996) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L144)

```diff
-       w: () => Zf
+       w: () => wx,
+       z: () => Ax
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L146-L168` → after: `L998-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L998-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L998-L1028) · [Before (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L146-L168)

```diff
-     var bf = If(876),
-       ef = If(99),
-       Lf = If(799),
-       nf = If(963),
-       Ef = If(5312),
-       af = If(6152),
-       df = If(1194),
-       sf = If(1510),
-       Df = If(6154),
-       zf = If(2850),
-       uf = If(6172),
-       Xf = If(39812),
-       of = If(39820),
-       Cf = If(39826);
-     const wf = 1048576,
-       Uf = 1024 * wf,
- ... (7 more removed lines; see GitHub link above)
+     var Kx = Hx(3688);
+     const rx = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L171-L209` → after: `L1031-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1031-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1031-L1038) · [Before (L171-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L171-L209)

```diff
-       const {
-         os: If,
-         deviceMemory: bf
-       } = ff;
-       if (ff.oldIosLowMem) return {
-         footprintBytes: lf,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === If) switch ((0, nf.g)(ff)) {
-         case "ipad_m":
-           return {
-             footprintBytes: Yf(Xf.b, tf), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
- ... (23 more removed lines; see GitHub link above)
+       return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Ex(xx))) : xx : Array.from(xx, (xx => Ex(xx)))
+     }
+ 
+     function Bx(xx) {
+       if ("string" !== typeof xx) return xx;
+       for (let Ex = 0; Ex < xx.length; Ex++) {
+         const Hx = xx.charCodeAt(Ex);
+         if (Hx >= 55296 && Hx <= 57343) return fx.decode(ox.encode(xx))
```

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L214-L215` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1046) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L214-L215)

```diff
-       var tf;
-       return Jf + (0, of.g)(null !== (tf = ff.jsFloor) && void 0 !== tf ? tf : null) - of.f
+       return xx
```

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L219` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1051) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L219)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf) + ff * rf
+       return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L222-L230` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1054-L1055) · [Before (L222-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L222-L230)

```diff
-     function Af() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yf(),
-         tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.siteUsed;
-       if ("android" !== ff.os || "mobileAndroid" === tf) return !0;
-       const {
-         footprintBytes: If,
-         basis: bf
-       } = Bf(ff, Qf(ff));
-       return "android" === bf || If > 2 * Uf
+     function hx(xx) {
+       return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
```

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L233-L235` → after: `L1058-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1058-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1058-L1060) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L233-L235)

```diff
-     function Sf(ff, tf) {
-       const If = Math.min(ff, Yf(Xf.b, tf));
-       return tf + Math.max(0, If - tf) / 2
+     function Px(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.TT), Bx(Ex.pT)];
+       var Ex
```

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L238-L262` → after: `L1063-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1063-L1065) · [Before (L238-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L238-L262)

```diff
-     function Vf(ff, tf, If) {
-       var ef, Lf, nf, af, df;
-       let sf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const zf = Qf(ff);
-       let {
-         footprintBytes: of,
-         basis: Cf,
-         namesLimit: wf
-       } = Bf(ff, zf);
-       If && (of = Sf(of, zf), Cf += "+killed", wf = !0), null !== tf && Yf(tf, zf) < of && (of = Yf(tf, zf), Cf += "+learned", wf = !0), Cf += (0, uf.A)(null !== (ef = ff.x32) && void 0 !== ef ? ef : null) + (0, Df.j)(null !== (Lf = ff.lowRam) && void 0 !== Lf ? Lf : null) + (0,  … [truncated]
-       const Uf = function(ff) {
-           let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf;
-           const If = Math.floor((ff - tf) / rf);
-           return Math.min(Xf.b, Math.max(Xf.e, If))
-         }(of, zf),
-         Tf = wf && Uf < Xf.b ? Math.min(Uf, Xf.c) : Uf,
- ... (9 more removed lines; see GitHub link above)
+     function Zx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.id, Ex.Eo];
+       var Ex
```

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L268-L280` → after: `L1068-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1068-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1068-L1070) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L268-L280)

```diff
-     function yf() {
-       var ff, tf, If;
-       return jf ??= {
-         os: (0, ef.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, nf.j)(),
-         oldIosLowMem: (0, zf.h)()
-       }, {
-         ...jf,
-         x32: null !== (ff = (0, uf.x)()) && void 0 !== ff ? ff : void 0,
-         lowRam: null !== (tf = (0, Df.g)()) && void 0 !== tf ? tf : void 0,
-         jsFloor: null !== (If = (0, Ef.e)()) && void 0 !== If ? If : void 0
-       }
+     function jx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.KE, Bx(Ex.rE), Ex.vE, Bx(Ex.cE), Ex.PE, Ex.ZE, Ex.Jo, Bx(Ex.eo), Bx(Ex.mo)];
+       var Ex
```

#### 38. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L284` → after: `L1073-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1073-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1073-L1075) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L283-L284)

```diff
-     function mf() {
-       return Vf(yf(), (0, af.i)(), (0, df.N)("wasm").length > 0, Zf())
+     function Yx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.oT, cx), Ex.fT];
+       var Ex
```

#### 39. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L287-L288` → after: `L1078-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1078-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1078-L1080) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L287-L288)

```diff
-     function hf() {
-       return Pf ??= (0, Cf.k)(Vf(yf(), null, !1, Zf()).chunkCap), Pf
+     function Sx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.WB, (xx => Bx(xx))), Bx(Ex.iB), Ex.zB];
+       var Ex
```

#### 40. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L296-L312` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1083-L1085) · [Before (L296-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L296-L312)

```diff
-     function Gf() {
-       let ff = null;
-       try {
-         var tf;
-         ff = JSON.parse(null !== (tf = (0, sf.o)((0, sf.w)(), vf)) && void 0 !== tf ? tf : "null")
-       } catch {
-         return Nf
-       }
-       if ("object" !== typeof ff || null === ff) return Nf;
-       const {
-         halvedAt: If,
-         reloadSpent: bf
-       } = ff;
-       return {
-         halvedAt: "number" === typeof If && Number.isFinite(If) ? If : null,
-         reloadSpent: !0 === bf
- ... (1 more removed lines; see GitHub link above)
+     function dx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.zT, cx), Bx(Ex.NT), Bx(Ex.CT), Ex.sT];
+       var Ex
```

#### 41. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L315-L316` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1088-L1090) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L315-L316)

```diff
-     function Zf() {
-       return null !== Gf().halvedAt
+     function Gx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nH), Bx(Ex.wH)];
+       var Ex
```

#### 42. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L327` → after: `L1094-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1094-L1095) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L320-L327)

```diff
-       const tf = (0, sf.w)(),
-         If = JSON.stringify(ff);
-       try {
-         null === tf || void 0 === tf || tf.setItem(vf, If)
-       } catch {
-         return !1
-       }
-       return (0, sf.o)(tf, vf) === If
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.JB)];
+       var Ex
```

#### 43. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L330-L340` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1098-L1099) · [Before (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L330-L340)

```diff
-     function Mf() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const If = Gf();
-       return null === If.halvedAt ? xf({
-         halvedAt: ff,
-         reloadSpent: tf
-       }) ? (Pf = null, Rf = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : If.reloadSpent ? "spent" : xf({
-         ...If,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function ax(xx) {
+       return Bx(xx)
```

#### 44. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L343-L344` → after: `L1102-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1102-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1102-L1104) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L343-L344)

```diff
-     function Wf() {
-       return Rf ??= mf(), Rf
+     function Rx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nB), Bx(Ex.wB), Bx(Ex.policy), Bx(Ex.DB), vx(Ex.FB, (xx => Bx(xx)))];
+       var Ex
```

#### 45. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L349` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1107-L1108) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L347-L349)

```diff
-     function qf() {
-       var ff;
-       return (null !== (ff = Rf) && void 0 !== ff ? ff : mf()).basis
+     function tx(xx) {
+       return px(xx)
```

#### 46. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L352-L353` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1111-L1112) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L352-L353)

```diff
-     function gf(ff, tf) {
-       return ff.setChunkCap(tf.chunkCap)
+     function Ax(xx) {
+       return px(xx)
```

#### 47. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L370-L372` → after: `L1115-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1115-L1117) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L370-L372)

```diff
-     function df() {
-       var ff, tf;
-       return null !== (ff = null === (tf = performance.memory) || void 0 === tf ? void 0 : tf.Xw) && void 0 !== ff ? ff : null
+     function bx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ao)];
+       var Ex
```

#### 48. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L376` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1121) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L376)

```diff
-       return "floor" === ff ? Ef : nf
+       return xx
```

#### 49. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L378-L428` → after: `L1123-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1123-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1123-L1126) · [Before (L378-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L378-L428)

```diff
-     class Df {
-       constructor(ff, tf) {
-         this.budgetBytes = ff, this.reads = tf, this.estimate = null, this.shedAt = null
-       }
-       read(ff) {
-         var tf;
-         const If = this.reads.storedChunks(),
-           bf = this.reads.gpuBytes(),
-           nf = Math.max(null !== (tf = this.reads.jsHeapBytes()) && void 0 !== tf ? tf : 0, this.reads.jsHeapFloorBytes),
-           Ef = ef + ff + nf + bf + If * Lf;
-         this.estimate = {
-           wasmBytes: ff,
-           jsHeapBytes: nf,
-           gpuBytes: bf,
-           storedChunks: If,
-           totalBytes: Ef
- ... (35 more removed lines; see GitHub link above)
+ 
+     function nx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ko), Bx(Ex.Mo)];
+       var Ex
```

#### 50. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L449` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1130) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L449)

```diff
-       return "footprint" !== ff && "gcPressure" !== ff
+       return Bx(xx)
```

#### 51. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L453` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1134) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L453)

```diff
-       return Df(ff) ? "wasm memory was refused" : "gcPressure" === ff ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       return hx(xx)
```

#### 52. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L462-L463` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1138) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L462-L463)

```diff
-       const tf = Cf + (0, ef.l)(ff) + ff * wf;
-       return Math.ceil((2 * of + tf) / Lf) * Lf
+       return hx(xx)
```

#### 53. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L476` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1142-L1143) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L476)

```diff
-       return ff >= ef.b ? Jf : rf
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.Fo)];
+       var Ex
```

#### 54. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L480-L481` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1146-L1150) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L480-L481)

```diff
-     function kf(ff, tf, If) {
-       return ff + tf + Of > If
+     function qx(xx) {
+       return (Tx ??= (0, Kx.h)().map((xx => xx.name)), Tx).map((Ex => {
+         return "string" === typeof(Hx = xx[Ex]) ? Bx(Hx) : vx(Hx, cx);
+         var Hx
+       }))
```

#### 55. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L483-L688` → after: `L1152-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1152-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1152-L1159) · [Before (L483-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L483-L688)

```diff
-     const Kf = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? ff => {
-         requestIdleCallback(ff)
-       } : null
-     };
-     class lf {
-       constructor(ff, tf, If) {
-         let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kf;
-         this.memory = ff, this.readPeakStoredChunks = tf, this.onError = If, this.clock = bf, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(ff, tf, If) {
-         this.shedding = {
- ... (190 more removed lines; see GitHub link above)
+ 
+     function gx(xx) {
+       return Bx(xx)
+     }
+ 
+     function Vx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.LB), Bx(Ex.OB)];
+       var Ex
```

#### 56. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L692-L693` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1163-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/155.js#L1163-L1164) · [Before (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/155.js#L692-L693)

```diff
-       const tf = (ff, tf) => `${ff}/${(0,bf.g)(tf)}`;
-       return `memory ${(0,bf.g)(ff.memoryBytes)} live ${(0,bf.g)(ff.liveBytes)} peak ${(0,bf.g)(ff.peakLiveBytes)} unused ${(0,bf.g)(ff.unusedBytes)} ceiling ${(0,bf.g)(ff.ceilingBytes)} MiB; grows upFront ${tf(ff.grows.upFront,ff.grownBytes.upFront)} ahead ${tf(ff.grows.ahead,ff … [truncated]
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.PT, Ex.ZT, Ex.jT];
+       var Ex
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L4-L6)

```diff
-   39971: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => it
+   9160: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx,
+       f: () => ox
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L8-L41` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L9-L11) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L8-L41)

```diff
-     var bf = If(440),
-       ef = If(4680),
-       Lf = If(4649),
-       nf = If(4700),
-       Ef = If(5861),
-       af = If(1379),
-       df = If(36),
-       sf = If(2142),
-       Df = If(1651),
-       zf = If(1768),
-       uf = If(1293),
-       Xf = If.n(uf),
-       of = If(2061),
-       Cf = If(77),
-       wf = If(88),
-       Uf = If(2819),
- ... (18 more removed lines; see GitHub link above)
+     var Kx = Hx(113);
+     const rx = "AW-16469618203",
+       vx = !(0, Kx.isMobileApp)();
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L43-L251` → after: `L13-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L13-L33) · [Before (L43-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L43-L251)

```diff
-     function hf(ff) {
-       var tf;
-       let {
-         eventName: If,
-         children: bf
-       } = ff;
-       const {
-         t: ef
-       } = (0, af.B)(), Lf = Qf.h[If], [nf, Ef] = (0, Cf.useState)((() => Date.now() >= Lf.endsAt.getTime())), [df, sf] = (0, Cf.useState)("overall"), Df = function(ff, tf) {
-         const {
-           userContext: If,
-           isUserContextUpdating: bf
-         } = (0, Tf.c)(), ef = `${ff}:${tf}`, [Lf, nf] = (0, Cf.useState)({
-           requestKey: ef,
-           leaderboard: {
-             status: "loading"
- ... (193 more removed lines; see GitHub link above)
+     function Bx() {
+       vx && window.gtag("config", rx)
+     }
+ 
+     function ox() {
+       vx && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
+     }
+   },
+   40465: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => Bx,
+       g: () => ox
+     });
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L255-L299` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L37-L40) · [Before (L255-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L255-L299)

```diff
-       let {
-         event: tf,
-         progress: If
-       } = ff;
-       const {
-         t: bf
-       } = (0, af.B)(), ef = null !== If && tf.prizeGoals.some(((ff, tf) => If[tf] >= ff.target));
-       let Lf = 1 === tf.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return ef && (Lf = "gameEvents:prizeEarned"), (0, Pf.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, Pf.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: bf(Lf)
-         }), (0, Pf.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: tf.prizeGoals.map(((ff, tf) => {
- ... (29 more removed lines; see GitHub link above)
+       if (Kx === xx) return !1;
+       Kx = xx;
+       for (const Ex of rx) Ex();
+       return !0
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L308-L401` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L44) · [Before (L308-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L308-L401)

```diff
-       let {
-         gameNameWithVariation: tf
-       } = ff;
-       const If = (0, Nf.G)(tf),
-         [bf, ef] = (0, Cf.useState)(null);
-       if ((0, Cf.useEffect)((() => {
-           if (!If) return;
-           let ff = !0;
-           return (0, Gf.h)(If).then((tf => {
-             ff && ef(tf)
-           })).catch((ff => {
-             console.error(`Failed to load the page copy for ${If.name}`, ff)
-           })), () => {
-             ff = !1
-           }
-         }), [If]), !If || !bf || bf.name !== If.name) return null;
- ... (78 more removed lines; see GitHub link above)
+       rx.push(xx)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L403-L427` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L46-L55) · [Before (L403-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L403-L427)

```diff
-     var qf = If(1686),
-       gf = If(99),
-       pf = If(1303),
-       Ff = If(37479),
-       Hf = If(2017),
-       ft = If(1853),
-       tt = If(1845),
-       It = If(1952),
-       bt = If(1784),
-       et = If(1641),
-       Lt = If(2793),
-       nt = If(753),
-       Et = If(743),
-       dt = If(452),
-       ct = If(1273),
-       st = If(1873),
- ... (9 more removed lines; see GitHub link above)
+   },
+   40446: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       e: () => Bx,
+       i: () => fx
+     });
+     var Kx = Hx(40455);
+     let rx = 0;
+     const vx = new Set;
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L430-L451` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L58-L68) · [Before (L430-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L430-L451)

```diff
-       let {
-         preview: tf,
-         isBroken: If
-       } = ff;
-       const bf = null === tf ? null : (0, Lf.f)(tf, "small"),
-         nf = (0, ef.f)(null !== bf && void 0 !== bf ? bf : Lf.u);
-       return null === tf ? (0, Pf.jsx)("div", {
-         className: Xf()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: If
-         }),
-         children: (0, Pf.jsx)(qf.b, {
-           name: If ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Pf.jsx)("div", {
-         className: Xf()("FeaturedGamesPopupSlotThumbnail", Ef.g),
-         style: (0, Ef.e)(nf),
- ... (6 more removed lines; see GitHub link above)
+       rx++;
+       const Ex = (0, Kx.f)(),
+         Hx = () => {
+           if (Ex(), rx--, 0 === rx)
+             for (const xx of [...vx]) xx()
+         };
+       return xx.then(Hx, Hx), xx
+     }
+ 
+     function ox() {
+       return rx > 0
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L455-L560` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L72-L79) · [Before (L455-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L455-L560)

```diff
-       let {
-         schematicId: tf,
-         gameName: If
-       } = ff;
-       const {
-         userContext: ef
-       } = (0, Tf.c)(), Lf = (0, Jt.b)(), [nf, Ef] = (0, Cf.useState)(null), [af, df] = (0, Cf.useState)(null), [sf, Df] = (0, Cf.useState)(!1), uf = (0, Cf.useCallback)((() => {
-         df(null), Yf.d.getFeaturedGames(ef).then((ff => {
-           Lf.current && Ef(ff.slots)
-         })).catch((ff => {
-           console.error("Failed to get featured games", ff), Lf.current && df("Failed to load featured games")
-         }))
-       }), [ef, Lf]);
-       (0, Cf.useEffect)((() => {
-         uf()
-       }), [uf]);
- ... (90 more removed lines; see GitHub link above)
+       return new Promise((Ex => {
+         let Hx = !1;
+         const Kx = () => {
+             Hx || (Hx = !0, clearTimeout(Bx), vx.delete(Kx), setTimeout(Ex, 0))
+           },
+           Bx = setTimeout(Kx, xx);
+         0 !== rx ? vx.add(Kx) : Kx()
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L562-L566` → after: `L81-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L81-L87) · [Before (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L562-L566)

```diff
-     var Ot = If(6550),
-       kt = If(6337),
-       Kt = If(5750);
-     const lt = 8,
-       Bt = 12;
+   },
+   40434: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx,
+       c: () => vx
+     });
+     const Kx = 2;
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L569-L591` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L90-L91) · [Before (L569-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L569-L591)

```diff
-       let {
-         customLobbies: tf,
-         favouriteLobbies: If,
-         toggleLikeLobby: bf,
-         showReport: ef
-       } = ff;
-       const [Lf, nf] = (0, Cf.useState)(lt);
-       return (0, Cf.useEffect)((() => {
-         if (Lf >= tf.length) return;
-         let ff = !0;
-         return (0, Kt.f)().then((() => {
-           ff && nf(Lf + Bt)
-         })), () => {
-           ff = !1
-         }
-       }), [Lf, tf.length]), (0, Pf.jsx)(Pf.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       var Ex;
+       return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== Ex ? Ex : "")
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L593-L605` → after: `L93-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L93-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L93-L155) · [Before (L593-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L593-L605)

```diff
-     var Yt = If(6343),
-       At = If(6359),
-       St = If(6324),
-       Vt = If(5899),
-       jt = If(6487),
-       Rt = If(2814),
-       Pt = If(1987);
-     var yt = If(11495);
-     var mt = If(402);
-     const ht = {
-       skyblock: [If(39980).c]
-     };
-     var vt = If(730);
+ 
+     function vx() {
+       return rx(navigator.connection)
+     }
+ 
+     function Bx() {
+       return xx = navigator.connection, Ex = navigator.hardwareConcurrency, void 0 !== xx && rx(xx) && "cellular" !== xx.type && void 0 !== Ex && Ex > 0 && Ex <= Kx;
+       var xx, Ex
+     }
+   },
+   40429: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       loadCharacterCustomisationUI: () => FE,
+       loadCharacterPreview: () => XE,
+       loadGameAheadOfCode: () => DE,
+       matchmakeAndPlay: () => IE,
+ ... (47 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L607-L622` → after: `L157-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L157-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L157-L178) · [Before (L607-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L607-L622)

```diff
-       listedVariations: null,
-       backgroundImage: Lf.u,
-       badges: [],
-       category: null,
-       title: null,
-       variationTitle: null,
-       description: null,
-       ownerSocialPreviewWithoutLocation: null,
-       ccu: null,
-       favourites: null,
-       isFavourite: null,
-       useRejoinLastLobbyButton: null,
-       showWorldsInsteadOfCustomLobbies: null,
-       canCreateCustomLobbies: null,
-       countdownInformation: null
-     };
+         timeout: {
+           ok: "retry_ok:timeout",
+           failed: "retry_failed:timeout",
+           unreadable: "retry_skipped_flag_unreadable:timeout"
+         },
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
+         },
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         },
+         place_gone: {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L625-L642` → after: `L181-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L181-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L181-L235) · [Before (L625-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L625-L642)

```diff
-       const If = ot.h[ff.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Lf.f)(ff, "large"),
-         badges: [],
-         category: ff.gameCategory,
-         title: void 0 !== (null === If || void 0 === If ? void 0 : If.title) ? tf(If.title) : ff.name,
-         variationTitle: null,
-         description: void 0 !== (null === If || void 0 === If ? void 0 : If.description) ? tf(If.description) : ff.description,
-         ownerSocialPreviewWithoutLocation: "owner" in ff ? ff.owner : null,
-         ccu: ff.ccu,
-         favourites: ff.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in ff ? ff.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       if (!xx.isError() || Ex.direct || Ex.review) return null;
+       const {
+         code: Hx,
+         debugResult: Kx
+       } = xx.asError(), {
+         SK: vx,
+         gameRefused: Bx,
+         rematch: ox,
+         gameServerUnreachable: fx,
+         joinFailure: cx,
+         error: Tx
+       } = Kx;
+       return !0 === vx || !0 === Bx || !0 === ox ? null : Hx === rx.q.REQUEST_TO_MATCHMAKING ? (0, Wx.c)(Tx) && !Ex.updateRejoin && !0 !== Kx.serverWaitEnded ? "matchmake" : null : Hx !== rx.q.CONNECT_TO_GAME_SERVER || void 0 === cx ? null : "refused" === cx.at ? cx.code === ex.e … [truncated]
+     }
+     const Cx = {
+       readFlag: () => (0, Ox.j)(mx.b, {
+ ... (39 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L646-L653` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L239) · [Before (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L646-L653)

```diff
-       var tf, If, bf;
-       return null !== (tf = null !== (If = (0, mt.i)() ? function(ff) {
-         for (const [tf, If] of Object.entries(ht)) {
-           const bf = [tf, ...If.map((ff => (0, dt.Rb)(tf, ff)))];
-           if (bf.includes(ff)) return bf
-         }
-         return null
-       }(ff) : null) && void 0 !== If ? If : null === (bf = ot.e[ff]) || void 0 === bf ? void 0 : bf.listedVariations) && void 0 !== tf ? tf : null
+       null !== xx && Ix.f.afterAliasJoinLeft(performance.now() - xx)
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L658-L665` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L243-L246) · [Before (L658-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L658-L665)

```diff
-       const {
-         gameNameWithVariation: ff
-       } = (0, ft.x)();
-       if ((0, Cf.useEffect)(Vt.r, []), ff && (0, nt.u)(ff)) return (0, Pf.jsx)(Mt, {
-         urlId: ff
-       }, ff);
-       const tf = ff && (0, Et.l)(ff) ? ff : "firstParty";
-       return (0, Pf.jsx)(qt, {}, tf)
+       return Kx.b.errorWithCode("Left the game while it loaded", rx.q.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         SK: !0
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L668-L705` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L249-L255) · [Before (L668-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L668-L705)

```diff
-     function Mt(ff) {
-       let {
-         urlId: tf
-       } = ff;
-       const {
-         t: If
-       } = (0, af.B)(), {
-         userContext: bf,
-         isUserContextUpdating: ef
-       } = (0, Tf.c)(), Lf = (0, Cf.useMemo)((() => (0, Hf.j)(tf)), [tf]);
-       (0, Cf.useMemo)((() => {
-         if (null === Lf) return;
-         const ff = pf.userContextManager.peekCurrentUserContext();
-         (null !== ff ? Yf.d.getGame(ff, Lf.schematicId) : pf.userContextManager.getCurrentUserContext().then((ff => Yf.d.getGame(ff, Lf.schematicId)))).catch((ff => {
-           null === (0, Yf.i)(ff) && console.error(`Failed to get the custom game ${Lf.schematicId}`, ff), (0, Hf.h)(tf)
-         }))
- ... (22 more removed lines; see GitHub link above)
+     function HE(xx, Ex, Hx, Kx, rx) {
+       const vx = KE(xx);
+       !(0, Gx.F)(vx) && (0, Ux.h)() && qx.d.getLobbyKnownPlayers(Hx, Ex, vx).then((xx => {
+         !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.aborted) && (0, Ux.l)(xx.knownPlayers, rx)
+       })).catch((xx => {
+         console.warn("Couldn't read the lobby's friends and network players", xx), !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.aborted) && (0, Ux.l)([], rx)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L708-L709` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L258-L259) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L708-L709)

```diff
-     function Wt(ff, tf) {
-       (0, tt.navigateToHomePage)(), (0, yt.h)(ff, tf)
+     function KE(xx) {
+       return xx instanceof ux.h ? xx.getLobbyName() : xx
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L712-L744` → after: `L266-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L266-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L266-L290) · [Before (L712-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L712-L744)

```diff
-     function qt(ff) {
-       var tf, If, nf, uf, Qf, Af, Sf, Vf;
-       let {
-         gameNameWithVariation: Rf,
-         knownCustomGame: yf = null
-       } = ff;
-       const {
-         t: mf
-       } = (0, af.B)();
-       (0, Xt.h)();
-       const vf = (0, Xt.j)(),
-         {
-           userContext: Gf,
-           isUserContextUpdating: Zf
-         } = (0, Tf.c)(),
-         xf = (0, St.d)(),
- ... (17 more removed lines; see GitHub link above)
+     function vE(xx, Ex, Hx, vx) {
+       let Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         ox = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Bx,
+         fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         cx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, nx.k)();
+       const Tx = performance.now();
+       return (0, Mx.e)(async function(xx, Ex, Hx, vx) {
+         let Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           cx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         if (!(0, Gx.F)(xx) && !(xx instanceof ux.h) && xx.length > Rx.J) return console.error("Invalid lobby ID:", xx), Kx.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", rx.q.REQUEST_TO_MATCHMAKING, {
+           severity: "low"
+         });
+         let Tx = (0, Ux.d)(Bx);
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L747-L883` → after: `L299-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L299-L303) · [Before (L747-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L747-L883)

```diff
-         }), [Hf]);
-       (0, Cf.useEffect)((() => {
-         const ff = Hf.gameNameWithVariation;
-         bt.gameNameWithVariation !== ff && ff !== (0, dt.Tb)(ff) && Mf((0, Nf.B)(bt.gameNameWithVariation), {
-           replace: !0
-         })
-       }), [bt.gameNameWithVariation, Hf.gameNameWithVariation, Mf]);
-       const nt = (0, Rt.o)({
-         kind: "play",
-         gameNameWithVariation: bt.gameNameWithVariation,
-         lobbyName: null
-       });
-       var Ct;
-       Ct = Hf.gameNameWithVariation, (0, Cf.useEffect)((() => (Pt.c.setViewingGame(Ct), () => {
-         Pt.c.setViewingGame(null)
-       })), [Ct]);
- ... (121 more removed lines; see GitHub link above)
+           const Zx = BE(Ix.f.hostFor(Bx));
+           return Zx.isError() ? (px(), Zx.asError().forward()) : Kx.b.value({
+             endpoint: Zx.getValue(),
+             gameNameWithVariation: cx,
+             lobbyName: ox
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L885-L1348` → after: `L305-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L305-L310) · [Before (L885-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L885-L1348)

```diff
-         });
-       (0, Cf.useEffect)((() => {
-         if (!Vt || Zf) return;
-         let ff = !0;
-         const tf = (0, Et.s)(bt.gameNameWithVariation);
-         return Yf.d.getGame(Gf, tf).then((tf => {
-           ff && (tf.takenDown ? Mt({
-             ownGame: tf
-           }) : DI(tf))
-         })).catch((tf => {
-           const If = null !== (0, Yf.i)(tf);
-           If || console.error("Failed to get Custom Game information", tf), ff && (If ? Mt({
-             ownGame: null
-           }) : (0, tt.navigateToHomePage)())
-         })), Yf.d.getFavouriteGames(Gf).then((If => {
-           ff && pt((ff => ({
- ... (448 more removed lines; see GitHub link above)
+         })).catch((xx => (console.error("Bad response from the matchmaking server:", xx), px(), (0, Jx.g)(xx))))
+       }(xx, Ex, Hx, vx, ox, Bx, fx, cx).then((xx => ({
+         result: xx,
+         at: performance.now(),
+         askedAt: Tx
+       }))))
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1352-L1380` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L314-L317) · [Before (L1352-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1352-L1380)

```diff
-       let {
-         variation: tf,
-         isSelected: If,
-         children: bf
-       } = ff;
-       const af = ot.e[tf],
-         sf = (0, Lf.m)(tf, (0, Lf.q)(af)),
-         Df = (0, ef.f)(sf),
-         zf = (0, nf.f)([(0, Lf.j)(tf, (0, Lf.e)(af))]);
-       return (0, Pf.jsxs)(tt.LinkPreserveSearch, {
-         to: (0, Nf.B)(tf),
-         replace: !0,
-         className: Xf()("GameInformationVariation", Ef.g, {
-           SelectedGameInformationVariation: If
-         }),
-         onClick: ff => {
- ... (13 more removed lines; see GitHub link above)
+       const Ex = gx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xx);
+       return Ex.isError() ? Kx.b.errorWithCode(Ex.asError().message, rx.q.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : Kx.b.value(Ex.getValue())
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1382-L1398` → after: `L319-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L319-L326) · [Before (L1382-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1382-L1398)

```diff
-   },
-   8617: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Uf
-     });
-     var bf = If(77),
-       ef = If(1768),
-       Lf = If(1827),
-       nf = If(2728),
-       Ef = If(1299),
-       af = If(1776),
-       df = If(1651),
-       sf = If(1686),
-       Df = If(1293),
-       zf = If.n(Df),
-       uf = If(8614),
- ... (1 more removed lines; see GitHub link above)
+     window.leaveGame = () => {
+       (0, Xx.k)("/")
+     };
+     var oE = Hx(2460),
+       fE = Hx(452),
+       cE = Hx(40465),
+       TE = Hx(1987),
+       pE = Hx(2407);
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1400-L1442` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L328-L329) · [Before (L1400-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1400-L1442)

```diff
-     function of(ff) {
-       let {
-         info: tf,
-         className: If
-       } = ff;
-       const {
-         statusText: bf,
-         rowText: ef
-       } = (0, uf.h)();
-       return (0, Xf.jsxs)("div", {
-         className: zf()("GameApprovalInfoDetails", If),
-         children: [(0, Xf.jsxs)("div", {
-           className: zf()("GameApprovalInfoSummary", tf.overallPassed ? "Passed" : "Failed"),
-           children: [(0, Xf.jsx)(sf.b, {
-             name: tf.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, Xf.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+     function hE() {
+       return !1 !== oE.d.get("canCustomiseChar")
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1444-L1445` → after: `L331-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L331-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L331-L337) · [Before (L1444-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1444-L1445)

```diff
-     var Cf = If(1379),
-       wf = If(1641);
+     let PE = !1;
+     var ZE = Hx(6649),
+       jE = Hx(1435),
+       YE = Hx(891),
+       SE = Hx(40474),
+       dE = Hx(11714);
+     let GE = !1;
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1447-L1455` → after: `L339-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L339-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L339-L355) · [Before (L1447-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1447-L1455)

```diff
-     function Uf(ff) {
-       wf.NotificationProvider.showCustomPopup({
-         body: () => (0, Xf.jsx)(Jf, {
-           ...ff
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+     function uE() {
+       return {
+         joinStarted: Bx.d,
+         language: jE.c.get().getCurrentLanguageCode()
+       }
+     }
+ 
+     function aE() {
+       return new Promise((xx => {
+         (0, ZE.o)(xx)
+       }))
+     }
+ 
+     function RE() {
+       (0, Bx.d)() || (0, dE.loadWasmPlayAhead)().catch((xx => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", xx)
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1459-L1547` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L359-L361) · [Before (L1459-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1459-L1547)

```diff
-       let {
-         schematicId: tf,
-         canOverride: If,
-         onApprovalChanged: Df
-       } = ff;
-       const {
-         t: zf
-       } = (0, Cf.B)(), {
-         userContext: uf
-       } = (0, Ef.c)(), wf = (0, nf.b)(), [Uf, Jf] = (0, bf.useState)(null), [rf, Tf] = (0, bf.useState)(null), [Of, kf] = (0, bf.useState)(!1), Kf = (0, bf.useCallback)((() => {
-         Tf(null), Lf.d.getGameApprovalInfo(uf, tf).then((ff => {
-           wf.current && Jf(ff)
-         })).catch((ff => {
-           console.error("Failed to get game approval info", ff), wf.current && Tf(zf("studio:approvalLoadFailed"))
-         }))
-       }), [uf, tf, wf, zf]);
- ... (73 more removed lines; see GitHub link above)
+       GE || (0, SE.e)({
+         step: "skip",
+         reason: xx
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1550-L1565` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L364-L366) · [Before (L1550-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1550-L1565)

```diff
-   },
-   8614: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Ef,
-       h: () => nf
-     });
-     var bf = If(452),
-       ef = If(1379);
-     const Lf = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     var AE = Hx(5896),
+       bE = Hx(1215),
+       QE = Hx(1331);
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1568-L1588` → after: `L369-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L369-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L369-L489) · [Before (L1568-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1568-L1588)

```diff
-       const {
-         t: ff,
-         selectedLanguage: tf
-       } = (0, ef.B)();
-       return {
-         statusText: tf => ff(Lf[tf]),
-         rowText: If => {
-           const Lf = (ff, If) => (0, bf.cb)((0, ef.q)(tf.code, ff), 0, If),
-             nf = (tf, If) => null === If ? tf : ff("studio:approvalWithMinDays", {
-               value: tf,
-               days: If
-             });
-           switch (If.kind) {
-             case "ownerAccountAge": {
-               const tf = If.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
- ... (5 more removed lines; see GitHub link above)
+       QE.userContextManager.getCurrentUserContext().then((xx => {
+         xx.markTrafficCodeWanted()
+       }), (() => {}))
+     }
+     let wE = null;
+ 
+     function DE(xx, Ex) {
+       (wE ??= (0, Ox.j)(mx.n).then((xx => !0 === xx), (() => !1)), wE).then((async Hx => {
+         if (!Hx || !Ex()) return;
+         const Kx = await (0, dE.loadWasmPlay)();
+         Ex() && Kx.loadGameAheadOfCode(xx, Ex)
+       })).catch((() => {}))
+     }
+ 
+     function FE() {
+       return Promise.all([Hx.e(264), Hx.e(271)]).then((() => Hx(53365)))
+ ... (105 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1590-L1620` → after: `L491-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L491-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L491-L533) · [Before (L1590-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1590-L1620)

```diff
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: ff("studio:approvalSinceUnbannedLabel"), value: nf(Lf("studio:approvalSinceUnbannedLabel", If.sinceMs), If.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: tf
-               } = If;
-               if (null === tf) return {
-                 label: ff("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const bf = tf.weightedReporters.toFixed(1),
-                 ef = tf.threshold.toFixed(1),
-                 nf = ff("studio:approvalReportHoldLabel", {
-                   hours: tf.windowHours
- ... (15 more removed lines; see GitHub link above)
+             const rx = await (0, Jx.m)(Ex, (xx => Yx(!1, !1, !0, xx)), jx);
+             if (null === rx) return EE();
+             rx !== Ex && (Kx = rx), null !== Kx && (null === hx || void 0 === hx || hx.markAnswer("own", Kx)), Ex = rx;
+             const Bx = Ex.result;
+             if (Zx = Ex.at, fx.aborted || Dx.h.matchmakingEnded(Bx.isError() ? null : Ex.at), Bx.isError()) {
+               const xx = Bx.asError();
+               return console.log("Join room did not succeed, reason:", xx.message), xx.forward()
+             }
+             Px = Bx.getValue(), Ix.f.afterMatchmade(Px.endpoint)
+           } else {
+             Dx.h.skipPlayWait(), HE(Hx, vx, ox, fx, (0, Ux.d)());
+             const xx = BE(Bx.replace("https://", "").replace("http://", ""));
+             if (xx.isError()) return xx.asError().forward();
+             Px = {
+               endpoint: xx.getValue(),
+               gameNameWithVariation: vx,
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1627` → after: `L626-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L626-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L626-L653) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1627)

```diff
-     }
+     }((async function(xx, Ex) {
+       let {
+         place: Hx,
+         userContext: vx,
+         direct: Bx,
+         matchedAt: ox,
+         rematch: fx
+       } = xx;
+       const cx = Bx ? 1 / 0 : ox;
+       let Tx;
+       try {
+         Tx = await (0, dE.loadWasmPlay)()
+       } catch (px) {
+         return console.error("The wasm client did not load:", px), (0, Xx.p)({
+           websocketUrl: null
+         }), Kx.b.errorWithCode(String(px), rx.q.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1629-L1630` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L655-L656) · [Before (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1629-L1630)

```diff
-     function Ef(ff) {
-       return null === ff.manualOverride && ff.rows.some((ff => "reportHold" === ff.kind && !ff.passed))
+     function IE() {
+       return (0, dE.loadWasmPlay)().catch((() => {})), VE(...arguments)
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1633` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L659) · [Before (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1633)

```diff
-   37479: (ff, tf, If) => {
+   8866: (xx, Ex, Hx) => {
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1635` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L661-L662) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1635)

```diff
-       c: () => Lf
+       b: () => px,
+       f: () => Zx
```

#### 34. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1637-L1649` → after: `L664-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L664-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L664-L680) · [Before (L1637-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1637-L1649)

```diff
-     var bf = If(77),
-       ef = If(5750);
- 
-     function Lf() {
-       const [ff, tf] = (0, bf.useState)(!1);
-       return (0, bf.useLayoutEffect)((() => {
-         let ff = !0;
-         return (0, ef.f)().then((() => {
-           ff && tf(!0)
-         })), () => {
-           ff = !1
-         }
-       }), []), ff
+     var Kx = Hx(8873),
+       rx = Hx(42),
+       vx = Hx(799),
+       Bx = Hx(1415),
+       ox = Hx(2308),
+       fx = Hx(8868),
+       cx = Hx(2252);
+     const Tx = Date.UTC(2026, 11, 8),
+       px = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       hx = "gameServerRoute";
+     async function Px(xx) {
+       if (!xx.ok) {
+         const Ex = await xx.text().catch((() => ""));
+         return 403 === xx.status && Ex === Kx.e ? "ipv6Refused" : "other"
+       }
+       const Ex = await xx.json().catch((() => null));
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1652` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L881) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1652)

```diff
-   11495: (ff, tf, If) => {
+   40441: (xx, Ex, Hx) => {
```

#### 36. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1655` → after: `L884-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L884-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L884-L886) · [Before (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1655)

```diff
-       h: () => wf
+       g: () => Tx,
+       j: () => Px,
+       n: () => px
```

#### 37. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1657-L1669` → after: `L888-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L888-L898) · [Before (L1657-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1657-L1669)

```diff
-     var bf = If(723),
-       ef = If(876),
-       Lf = If(743),
-       nf = If(1273),
-       Ef = If(429),
-       af = If(2412),
-       df = If(2819),
-       sf = If(1827),
-       Df = If(1641),
-       zf = If(1303),
-       uf = If(11489),
-       Xf = If(1845),
-       of = If(1873);
+     var Kx = Hx(468),
+       rx = Hx(1105),
+       vx = Hx(1176),
+       Bx = Hx(42);
+     const ox = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       fx = "playSessionGameNameWithVariation",
+       cx = "wasMatchmakePlayer";
```

#### 38. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1671-L1702` → after: `L900-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L900-L902) · [Before (L1671-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1671-L1702)

```diff
-     function Cf(ff, tf) {
-       const If = !0 === tf.debugResult.gameRefused,
-         Lf = If || tf.code === bf.o.REQUEST_TO_MATCHMAKING ? (0, uf.h)(tf.message) : null;
-       if (null !== Lf) return Tf(ff, ff((0, uf.p)(Lf)), ff(uf.l[Lf])), !0;
-       if (If) return async function(ff) {
-         const {
-           gameNameWithVariation: tf,
-           lobbyName: If,
-           shownLobbyName: bf
-         } = af.gameBridge.latest("connectedGame"), ef = "classic" === tf && (0, Ef.t)(If) ? bf : await (0, df.h)(ff, tf, If);
-         return "" !== ef ? ff("general:cantJoinGame", {
-           game: ef
-         }) : ff("general:cantJoinThisGame")
-       }(ff).then((If => {
-         Tf(ff, If, tf.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function Tx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
+       (0, vx.h)(xx, ox)
```

#### 39. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1705-L1708` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L905-L906) · [Before (L1705-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1705-L1708)

```diff
-     function wf(ff, tf) {
-       !0 !== (null === tf || void 0 === tf ? void 0 : tf.takenDown) ? Tf(ff, ff("general:cantJoinThisGame"), ef.c.customGameTakenDown.text) : Jf(ff, "lock", ff("studio:gameTakenDownTitle", {
-         game: tf.name
-       }), ff("studio:viewInStudio"), tf.schematicId)
+     function px() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
```

#### 40. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1712` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L910-L911) · [Before (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1712)

```diff
-       return (0, Lf.s)(af.gameBridge.latest("connectedGame").gameNameWithVariation)
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
+       return (0, vx.e)(xx, ox)
```

#### 41. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1714-L1720` → after: `L913-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L913-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L913-L934) · [Before (L1714-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1714-L1720)

```diff
-     async function Jf(ff, tf, If, bf, ef) {
-       !0 === await Df.NotificationProvider.showPromptPopup({
-         icon: tf,
-         title: If,
-         confirmText: bf,
-         cancelText: ff("general:cancel")
-       }).getResult() && (0, Xf.navigatePreserveSearch)((0, of.t)((0, nf.e)(ef), "manage"))
+ 
+     function Px(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
+       const Hx = (0, vx.e)(Ex, ox),
+         Tx = function(xx) {
+           const Ex = xx.getItem(fx);
+           return "string" !== typeof Ex ? null : Ex
+         }(Ex),
+         px = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
+         }(Ex);
+       let hx;
+       return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
+           const rx = (0, Kx.Vb)(xx),
+             vx = (0, Kx.Vb)(Ex),
+             Bx = (0, Kx.Qb)(xx),
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1722-L1727` → after: `L936-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L936-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L936-L966) · [Before (L1722-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1722-L1727)

```diff
-     async function rf(ff) {
-       try {
-         return await sf.d.getGame(await zf.userContextManager.getCurrentUserContext(), ff, !0)
-       } catch (tf) {
-         return (0, sf.f)(tf) || console.error(`Failed to get game ${ff}`, tf), null
-       }
+   },
+   40438: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Ax,
+       d: () => bx
+     });
+     var Kx = Hx(742),
+       rx = Hx(142),
+       vx = Hx(992),
+       Bx = Hx(738),
+       ox = Hx(3698),
+       fx = Hx(468),
+       cx = Hx(746),
+       Tx = Hx(2275),
+       px = Hx(1530),
+       hx = Hx(6396),
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1730-L1737` → after: `L969-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L969-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L969-L1021) · [Before (L1730-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1730-L1737)

```diff
-     function Tf(ff, tf, If) {
-       Df.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: tf,
-         subtitle: If,
-         confirmText: ff("general:ok"),
-         cancelText: ""
-       })
+     function bx(xx, Ex, Hx, bx, Qx) {
+       const nx = (0, Kx.l)(Ex) ? (0, Kx.p)(Ex) : null,
+         wx = xx.isLoggedIn() && void 0 !== (0, rx.b)(vx.m, Zx.siteUsed) ? (0, ax.i)() : null,
+         {
+           review: Dx
+         } = (0, tx.c)(),
+         Fx = {
+           cookies: (0, jx.getAllCookiesForGameNameWithVariation)(Ex),
+           isMobile: (0, Px.isMobile)(),
+           isUsingCustomGameTexturePack: null !== nx && Qx(nx),
+           generalCookies: {
+             joinDiscord: !!dx.j.getItem("DiscordPressed"),
+             newGo: hx.c,
+             ...(0, ux.d)(xx.getMetricsCookies()),
+             trafficCode: bx,
+             compliance: Px.compliance
+ ... (37 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1740` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1024) · [Before (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1740)

```diff
-   11489: (ff, tf, If) => {
+   40474: (xx, Ex, Hx) => {
```

#### 45. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1742-L1748` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1026) · [Before (L1742-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1742-L1748)

```diff
-       c: () => Lf,
-       d: () => af,
-       f: () => nf,
-       g: () => sf,
-       h: () => Df,
-       l: () => uf,
-       p: () => zf
+       e: () => rx
```

#### 46. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1750-L1751` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1028) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1750-L1751)

```diff
-     var bf = If(876),
-       ef = If(6368);
+     var Kx = Hx(1524);
```

#### 47. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1754` → after: `L1031-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1031-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1031-L1043) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1754)

```diff
-       return nf(ff) === bf.c.gameOrPluginOnPlayerAuthRejected.code
+       const Ex = Math.round(performance.now());
+       if ("finish" === xx.step) {
+         const {
+           tookMs: Hx,
+           ...rx
+         } = xx;
+         (0, Kx.logClientMeasurement)("wasm_load_ahead", {
+           ms: Ex,
+           took: Math.round(Hx)
+         }, rx)
+       } else(0, Kx.logClientMeasurement)("wasm_load_ahead", {
+         ms: Ex
+       }, xx)
```

#### 48. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1758` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1057) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1758)

```diff
-       return "object" === typeof ff && null !== ff ? ff.code : void 0
+       return `${Kx}${xx}`
```

#### 49. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1763-L1768` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1061) · [Before (L1763-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1763-L1768)

```diff
-       return "refused" === (null === ff || void 0 === ff ? void 0 : ff.at) && Ef.has(ff.code)
-     }
-     let df = 0;
- 
-     function sf() {
-       return df++, 1 === df ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return xx.slice(Kx.length)
```

#### 50. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1772-L1773` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1065) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1772-L1773)

```diff
-       var tf;
-       return null !== (tf = Object.keys(ef.b).find((tf => ef.b[tf] === ff))) && void 0 !== tf ? tf : null
+       return xx.startsWith(rx("game-server-"))
```

#### 51. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1777-L1783` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1069) · [Before (L1777-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1777-L1783)

```diff
-       return "notWhitelisted" === ff ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const uf = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(xx)
```

#### 52. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1786` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1073) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1786)

```diff
-   39980: (ff, tf, If) => {
+   40457: (xx, Ex, Hx) => {
```

#### 53. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1788-L1789` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1075) · [Before (L1788-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1788-L1789)

```diff
-       c: () => ef,
-       e: () => bf
+       d: () => rx
```

#### 54. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1791-L1792` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/156.js#L1077-L1082) · [Before (L1791-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/156.js#L1791-L1792)

```diff
-     const bf = "skyblockSkills",
-       ef = "skills_test_gym"
+     var Kx = Hx(139);
+ 
+     function rx(xx) {
+       var Ex, Hx;
+       return null !== (Ex = null === (Hx = (0, Kx.r)(xx)) || void 0 === Hx ? void 0 : Hx.defaultListedVariation) && void 0 !== Ex ? Ex : xx
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   37198: (ff, tf, If) => {
+   8868: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L6-L8) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L6-L11)

```diff
-       b: () => af,
-       f: () => zf,
-       j: () => sf,
-       n: () => Ef,
-       o: () => Df,
-       s: () => nf
+       c: () => Bx,
+       d: () => rx,
+       f: () => vx
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L10-L13) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L13-L20)

```diff
-     var bf = If(2142);
-     let ef = !1;
-     const Lf = [];
- 
-     function nf(ff) {
-       if (ff !== ef) {
-         ef = ff;
-         for (const ff of Lf) ff()
+     var Kx = Hx(1107);
+     class rx extends Error {
+       constructor(xx) {
+         super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L23-L43` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L16-L64) · [Before (L23-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L23-L43)

```diff
- 
-     function Ef(ff) {
-       Lf.push(ff)
-     }
- 
-     function af() {
-       return ef
-     }
-     const df = [];
- 
-     function sf() {
-       for (const ff of df) ff()
-     }
- 
-     function Df(ff) {
-       df.push(ff)
- ... (5 more removed lines; see GitHub link above)
+     const vx = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const xx of this.waiting) xx()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L46-L56` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L67) · [Before (L46-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L46-L56)

```diff
-   11236: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf,
-       e: () => Lf
-     });
-     var bf = If(2389);
-     const ef = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Lf = ff => "string" === typeof ff.icon && "" !== ff.icon && "string" === typeof ff.keycode && ef.test(ff.keycode),
-       nf = ff => "Space" === ff ? "_" : bf.g[ff]
-   },
-   40284: (ff, tf, If) => {
+   39739: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L59-L60` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L70-L71) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L59-L60)

```diff
-       f: () => nf,
-       i: () => Ef
+       e: () => rx,
+       g: () => vx
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L62-L63` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L73-L74) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L62-L63)

```diff
-     let bf = !1;
-     const ef = [];
+     const Kx = 1024,
+       rx = 1024 * Kx;
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L65-L66` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L76-L77) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L65-L66)

```diff
-     function Lf() {
-       return bf
+     function vx(xx) {
+       return (xx / rx).toFixed(1)
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L70-L73` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L102) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L70-L73)

```diff
-       if (bf === ff) return !1;
-       bf = ff;
-       for (const tf of ef) tf();
-       return !0
+       return Math.floor(rx * xx / vx)
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L77-L122` → after: `L106-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L106-L113) · [Before (L77-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L77-L122)

```diff
-       ef.push(ff)
-     }
-   },
-   40933: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => bf
-     });
-     class bf {
-       constructor(ff) {
-         this.events = ff, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(ff, tf) {
-         if (null === ff) return this.recent.length = 0, void this.endEpisode(tf);
-         if (this.sampleSum += ff, this.sampleCount++, this.recent.push(ff), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ff), this.episode.sum += ff, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const If = function(ff) {
-           let tf = 0;
- ... (30 more removed lines; see GitHub link above)
+       const Ex = px(xx);
+       let Hx = Kx.f.maxChunkHorizAddDistance,
+         rx = Kx.f.maxChunkVertAddDistance;
+       if (hx(Hx + 1, rx + 1) <= Ex) return null;
+       for (; hx(Hx + 1, rx + 1) > Ex && (Hx > 0 || rx > 0);) Hx > rx ? Hx-- : rx--;
+       return {
+         horizontal: Hx,
+         vertical: rx
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L127` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L118) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L127)

```diff
-       return ff < 15 ? "<15" : ff < 30 ? "15-30" : ff < 50 ? "30-50" : "50+"
+       return xx - Math.floor(xx / 6)
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L130-L131` → after: `L121-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L121-L128) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L130-L131)

```diff
-     function Lf(ff) {
-       return Math.round(10 * ff) / 10
+     function hx(xx, Ex) {
+       const Hx = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Ex >= 2 && xx >= 2.5,
+         Kx = Math.max(xx, Ex);
+       let rx = 0;
+       for (let vx = -Kx; vx <= Kx; vx++)
+         for (let Bx = -Kx; Bx <= Kx; Bx++)
+           for (let ox = -Kx; ox <= Kx; ox++) Px(xx, Ex, vx, Hx && 1 === Math.abs(Bx) ? 0 : Bx, ox) && rx++;
+       return rx
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L140-L154` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L131-L133) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L140-L154)

```diff
-     function ef(ff) {
-       if ("error" === ff.type) {
-         const {
-           error: tf,
-           filename: If
-         } = ff;
-         return tf instanceof Error && (If.startsWith(window.location.origin) || If.startsWith("wasm://"))
-       }
-       const tf = ff.reason;
-       if (tf instanceof Error) {
-         var If;
-         const ff = `${tf.name}: ${tf.message}`;
-         return !(0, bf.u)(null !== (If = tf.stack) && void 0 !== If ? If : "") && !(0, bf.n)(ff) && !(0, bf.r)(ff)
-       }
-       return "string" === typeof tf && !(0, bf.n)(tf)
+     function Px(xx, Ex, Hx, Kx, rx) {
+       const vx = Hx * Hx + rx * rx;
+       return xx === Ex ? vx + Kx * Kx <= xx * xx : xx > Ex ? Math.abs(Kx) <= Ex && vx + Kx * Kx <= xx * xx : vx <= xx * xx && vx + Kx * Kx <= Ex * Ex
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L157` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L136) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L157)

```diff
-   40912: (ff, tf, If) => {
+   39996: (xx, Ex, Hx) => {
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L159` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L138-L144) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L159)

```diff
-       c: () => Vf
+       d: () => Dx,
+       f: () => Wx,
+       j: () => Ox,
+       n: () => Lx,
+       o: () => yx,
+       r: () => mx,
+       t: () => Jx
```

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L161-L190` → after: `L146-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L146-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L146-L178) · [Before (L161-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L161-L190)

```diff
-     var bf = If(22),
-       ef = If(2439),
-       Lf = If(40284),
-       nf = If(28),
-       Ef = If(1975),
-       af = If(40920),
-       df = If(37198),
-       sf = If(11236),
-       Df = If(2047),
-       zf = If(40357),
-       uf = If(3082),
-       Xf = If(40924),
-       of = If(2387),
-       Cf = If(36),
-       wf = If(40850),
-       Uf = If(8642),
- ... (14 more removed lines; see GitHub link above)
+     var Kx = Hx(873),
+       rx = Hx(113),
+       vx = Hx(799),
+       Bx = Hx(937),
+       ox = Hx(5462),
+       fx = Hx(6306),
+       cx = Hx(1168),
+       Tx = Hx(1534),
+       px = Hx(6310),
+       hx = Hx(2891),
+       Px = Hx(6315),
+       Zx = Hx(40002),
+       jx = Hx(40006),
+       Yx = Hx(40015);
+     const Sx = 1048576,
+       dx = 1024 * Sx,
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L192-L358` → after: `L180-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L180-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L180-L189) · [Before (L192-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L192-L358)

```diff
-     const kf = [
-       [1, "Mouse1"],
-       [4, "Mouse2"],
-       [2, "Mouse3"],
-       [8, "Mouse4"],
-       [16, "Mouse5"]
-     ];
-     class Kf {
-       constructor(ff) {
-         this.source = ff, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Uf.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
-           this.keyTable = null
-         })), ff.onPlayStateChanged((() => {
-           this.playStateChanged()
-         }))
-       }
-       onKey(ff) {
- ... (151 more removed lines; see GitHub link above)
+       if ("ios" === Hx) switch ((0, Bx.h)(xx)) {
+         case "ipad_m":
+           return {
+             footprintBytes: wx(Zx.d, Ex), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+             footprintBytes: Ax, basis: "ipad", namesLimit: !0
+           };
+         case "iphone_6gb":
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L360-L361` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L191-L195) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L360-L361)

```diff
-             bound: If,
-             actionBits: bf
+             footprintBytes: tx, basis: "iphone-6gb", namesLimit: !0
+           };
+         case "iphone":
+           return {
+             footprintBytes: Ax, basis: "iphone", namesLimit: !0
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L368-L374` → after: `L198-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L198-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L198-L209) · [Before (L368-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L368-L374)

```diff
-       setTyping(ff) {
-         ff && !this.typing ? (this.typing = !0, this.releaseAll()) : !ff && this.typing && this.playStateChanged(), this.typing = ff
-       }
-       emit(ff, tf, If, bf, ef, Lf) {
-         const nf = Uf.b[ff];
-         this.lastRecordMs = Math.max(this.lastRecordMs, Lf);
-         for (const Ef of this.keyListeners) Ef(nf, tf, If, bf, ef, Lf)
+       return "number" === typeof Kx && Number.isFinite(Kx) && Kx > 0 ? {
+         footprintBytes: Kx * dx * ax,
+         basis: `memory-${Kx}`,
+         namesLimit: !0
+       } : "android" === Hx ? {
+         footprintBytes: Ax,
+         basis: "android",
+         namesLimit: !0
+       } : {
+         footprintBytes: wx(Zx.k, Ex),
+         basis: "unreported",
+         namesLimit: !1
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L380` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L215) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L380)

```diff
-       return null !== (tf = ff.composedPath()[0]) && void 0 !== tf ? tf : ff.target
+       return Gx + (0, jx.f)(null !== (Ex = xx.jsFloor) && void 0 !== Ex ? Ex : null) - jx.e
```

#### 21. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L383-L386` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L218-L219) · [Before (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L383-L386)

```diff
-     function Bf(ff, tf) {
-       return ff.push(tf), () => {
-         const If = ff.indexOf(tf); - 1 !== If && ff.splice(If, 1)
-       }
+     function wx(xx) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx) + xx * ux
```

#### 22. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L393-L394` → after: `L223-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L223-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L223-L230) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L393-L394)

```diff
-       var ff;
-       return (null !== (ff = ef.d.get("customButtons")) && void 0 !== ff ? ff : []).filter(sf.e).map((ff => ff.keycode))
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ix(),
+         Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.siteUsed;
+       if ("android" !== xx.os || "mobileAndroid" === Ex) return !0;
+       const {
+         footprintBytes: Hx,
+         basis: Kx
+       } = Qx(xx, nx(xx));
+       return "android" === Kx || Hx > 2 * dx
```

#### 23. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L397-L436` → after: `L233-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L233-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L233-L262) · [Before (L397-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L397-L436)

```diff
-     function Vf() {
-       return null === Af && "0" !== String(Cf.l.getItem(Qf)) && (Af = new Kf({
-         isInPlay: () => "inGame" === bf.c.get("gameState") && !(0, Ef.l)() && !(0, Lf.b)() && ! function() {
-           var ff, tf;
-           return !0 === (null === (ff = (0, uf.e)()) || void 0 === ff || null === (tf = ff.client) || void 0 === tf ? void 0 : tf.isReplayMode()) || (0, Xf.e)()
-         }(),
-         isTyping: df.f,
-         getBindings: () => ({
-           ...of.v,
-           customButtons: Sf(),
-           pageKeys: (0, af.e)()
-         }),
-         ignoredActions: Yf,
-         onBindingsChanged: ff => {
-           nf.f.subscribe("customBindingsChanged", ff), ef.d.subscribe("customButtons", ff), ef.d.subscribeReset(ff), (0, af.h)(ff)
-         },
- ... (24 more removed lines; see GitHub link above)
+     function Fx(xx, Ex) {
+       const Hx = Math.min(xx, wx(Zx.d, Ex));
+       return Ex + Math.max(0, Hx - Ex) / 2
+     }
+ 
+     function Xx(xx, Ex, Hx) {
+       var rx, vx, Bx, fx, cx;
+       let Tx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const hx = nx(xx);
+       let {
+         footprintBytes: jx,
+         basis: Yx,
+         namesLimit: Sx
+       } = Qx(xx, hx);
+       Hx && (jx = Fx(jx, hx), Yx += "+killed", Sx = !0), null !== Ex && wx(Ex, hx) < jx && (jx = wx(Ex, hx), Yx += "+learned", Sx = !0), Yx += (0, Px.F)(null !== (rx = xx.x32) && void 0 !== rx ? rx : null) + (0, px.k)(null !== (vx = xx.lowRam) && void 0 !== vx ? vx : null) + (0,  … [truncated]
+       const dx = function(xx) {
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L438` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L264-L266) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L438)

```diff
-     let af = null;
+     let qx = null,
+       gx = null,
+       Vx = null;
```

#### 25. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L440-L441` → after: `L268-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L268-L280) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L440-L441)

```diff
-     function df(ff) {
-       af = ff
+     function Ix() {
+       var xx, Ex, Hx;
+       return qx ??= {
+         os: (0, rx.getOperatingSystem)(),
+         deviceMemory: navigator.deviceMemory,
+         ...(0, Bx.l)(),
+         oldIosLowMem: (0, hx.g)()
+       }, {
+         ...qx,
+         x32: null !== (xx = (0, Px.B)()) && void 0 !== xx ? xx : void 0,
+         lowRam: null !== (Ex = (0, px.h)()) && void 0 !== Ex ? Ex : void 0,
+         jsFloor: null !== (Hx = (0, ox.c)()) && void 0 !== Hx ? Hx : void 0
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L445-L449` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L284) · [Before (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L445-L449)

```diff
-       const ff = document.createElement("div"),
-         {
-           style: tf
-         } = ff;
-       return tf.position = "absolute", tf.left = "0", tf.right = "0", tf.pointerEvents = "none", ff
+       return Xx(Ix(), (0, fx.f)(), (0, cx.W)("wasm").length > 0, Jx())
```

#### 27. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L452-L454` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L287-L288) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L452-L454)

```diff
-     function Df(ff) {
-       const tf = sf();
-       return tf.style[ff] = "0", tf.style.height = 100 * bf.c + "%", tf.style.background = "#000000", tf.style.pointerEvents = "auto", zf(tf), tf
+     function yx() {
+       return Vx ??= (0, Yx.j)(Xx(Ix(), null, !1, Jx()).chunkCap), Vx
```

#### 28. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L457-L464` → after: `L296-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L296-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L296-L311) · [Before (L457-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L457-L464)

```diff
-     function zf(ff) {
-       ff.setAttribute(Lf, "");
-       const tf = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       ff.addEventListener("mousedown", Xf), ff.addEventListener("contextmenu", uf);
-       for (const If of tf) ff.addEventListener(If, uf);
-       return () => {
-         ff.removeAttribute(Lf), ff.removeEventListener("mousedown", Xf), ff.removeEventListener("contextmenu", uf);
-         for (const If of tf) ff.removeEventListener(If, uf)
+     function Mx() {
+       let xx = null;
+       try {
+         var Ex;
+         xx = JSON.parse(null !== (Ex = (0, Tx.o)((0, Tx.w)(), Ux)) && void 0 !== Ex ? Ex : "null")
+       } catch {
+         return kx
+       }
+       if ("object" !== typeof xx || null === xx) return kx;
+       const {
+         halvedAt: Hx,
+         reloadSpent: Kx
+       } = xx;
+       return {
+         halvedAt: "number" === typeof Hx && Number.isFinite(Hx) ? Hx : null,
+         reloadSpent: !0 === Kx
```

#### 29. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L468-L469` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L315-L316) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L468-L469)

```diff
-     function uf(ff) {
-       ff.preventDefault(), ff.stopPropagation()
+     function Jx() {
+       return null !== Mx().halvedAt
```

#### 30. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L473-L534` → after: `L320-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L320-L325) · [Before (L473-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L473-L534)

```diff
-       uf(ff);
-       const tf = document.activeElement;
-       tf instanceof HTMLElement && tf !== document.body && tf.blur()
-     }
-     class of {
-       constructor(ff) {
-         this.getContainer = ff, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(ff, tf) {
-         var If;
-         if (!this.elements && tf <= 0) return;
-         const {
-           fade: bf
-         } = this.getElements(), ef = null !== (If = af) && void 0 !== If ? If : this.getContainer();
-         bf.parentElement !== ef && ef.appendChild(bf);
-         const Lf = this.markHost(tf > 0 ? af : null, tf >= 1);
- ... (46 more removed lines; see GitHub link above)
+       const Ex = (0, Tx.w)(),
+         Hx = JSON.stringify(xx);
+       try {
+         null === Ex || void 0 === Ex || Ex.setItem(Ux, Hx)
+       } catch {
+         return !1
```

#### 31. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L556` → after: `L331-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L331-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L331-L340) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L556)

```diff
-       for (const ff of ef) ff()
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
+         Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Hx = Mx();
+       return null === Hx.halvedAt ? ex({
+         halvedAt: xx,
+         reloadSpent: Ex
+       }) ? (Vx = null, gx = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Hx.reloadSpent ? "spent" : ex({
+         ...Hx,
+         reloadSpent: !0
+       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
```

#### 32. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L559-L564` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L343-L344) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L559-L564)

```diff
-     function nf(ff) {
-       var tf;
-       return bf.set(ff, (null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : 0) + 1), Lf(), () => {
-         const tf = bf.get(ff) - 1;
-         0 === tf ? bf.delete(ff) : bf.set(ff, tf), Lf()
-       }
+     function Lx() {
+       return gx ??= lx(), gx
```

#### 33. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L568` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L348-L349) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L568)

```diff
-       return [...bf.keys()]
+       var xx;
+       return (null !== (xx = gx) && void 0 !== xx ? xx : lx()).basis
```

#### 34. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L571-L572` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L352-L353) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L571-L572)

```diff
-     function af(ff) {
-       ef.push(ff)
+     function Wx(xx, Ex) {
+       return xx.setChunkCap(Ex.chunkCap)
```

#### 35. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L575` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L356) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L575)

```diff
-   40924: (ff, tf, If) => {
+   40006: (xx, Ex, Hx) => {
```

#### 36. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L579-L583` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L361) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L579-L583)

```diff
-       g: () => Df,
-       i: () => df,
-       m: () => nf,
-       q: () => sf,
-       s: () => af
+       i: () => cx
```

#### 37. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L585-L591` → after: `L363-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L363-L368) · [Before (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L585-L591)

```diff
-     let bf = null,
-       ef = null,
-       Lf = null;
- 
-     function nf(ff) {
-       bf = ff
-     }
+     var Kx = Hx(39739);
+     const rx = 216 * Kx.e,
+       vx = 92 * Kx.b,
+       Bx = 64 * Kx.e,
+       ox = 136 * Kx.e,
+       fx = 16 * Kx.e;
```

#### 38. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L594-L602` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L371-L372) · [Before (L594-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L594-L602)

```diff
-       return bf
-     }
- 
-     function af(ff) {
-       ef = ff
-     }
- 
-     function df() {
-       return ef
+       var xx, Ex;
+       return null !== (xx = null === (Ex = performance.memory) || void 0 === Ex ? void 0 : Ex.YG) && void 0 !== xx ? xx : null
```

#### 39. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L606-L610` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L376) · [Before (L606-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L606-L610)

```diff
-       Lf = ff
-     }
- 
-     function Df() {
-       return Lf
+       return "floor" === xx ? ox : Bx
```

#### 40. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L612-L615` → after: `L378-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L378-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L378-L428) · [Before (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L612-L615)

```diff
- 
-     function zf() {
-       var ff, tf;
-       return !0 === (null === (ff = ef) || void 0 === ff || null === (tf = ff.currentViewer) || void 0 === tf ? void 0 : tf.inPlayback)
+     class px {
+       constructor(xx, Ex) {
+         this.budgetBytes = xx, this.reads = Ex, this.estimate = null, this.shedAt = null
+       }
+       read(xx) {
+         var Ex;
+         const Hx = this.reads.storedChunks(),
+           Kx = this.reads.gpuBytes(),
+           Bx = Math.max(null !== (Ex = this.reads.jsHeapBytes()) && void 0 !== Ex ? Ex : 0, this.reads.jsHeapFloorBytes),
+           ox = rx + xx + Bx + Kx + Hx * vx;
+         this.estimate = {
+           wasmBytes: xx,
+           jsHeapBytes: Bx,
+           gpuBytes: Kx,
+           storedChunks: Hx,
+           totalBytes: ox
+ ... (35 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L618` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L431) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L618)

```diff
-   8626: (ff, tf, If) => {
+   40015: (xx, Ex, Hx) => {
```

#### 42. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L621-L625` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L434-L437) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L621-L625)

```diff
-       g: () => Lf,
-       k: () => ef,
-       l: () => nf,
-       o: () => af,
-       p: () => Ef
+       i: () => ax,
+       j: () => dx,
+       m: () => tx,
+       u: () => hx
```

#### 43. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L627-L630` → after: `L439-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L439-L446) · [Before (L627-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L627-L630)

```diff
-     const bf = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       ef = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Lf = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       nf = 3;
+     var Kx = Hx(39739),
+       rx = Hx(40002);
+     const vx = 64 * Kx.b,
+       Bx = 40 * Kx.e,
+       ox = 36 * Kx.e,
+       fx = 20 * Kx.e,
+       cx = 2 * Kx.e,
+       Tx = 5 * Kx.e;
```

#### 44. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L633` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L449) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L633)

```diff
-       return void 0 === ff ? -1 : ef.indexOf(ff)
+       return "footprint" !== xx && "gcPressure" !== xx
```

#### 45. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L636-L637` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L452-L453) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L636-L637)

```diff
-     function af(ff, tf) {
-       return Ef(tf) > Ef(ff) ? tf : ff
+     function hx(xx) {
+       return px(xx) ? "wasm memory was refused" : "gcPressure" === xx ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 46. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L639-L654` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L455-L459) · [Before (L639-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L639-L654)

```diff
-   },
-   8642: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => bf,
-       f: () => Lf,
-       j: () => Ef,
-       m: () => df
-     });
-     const bf = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ff => `Key${ff}`)), ...Array.from({
-         length: 10
-       }, ((ff, tf) => `Digit${tf}`)), ...Array.from({
-         length: 12
-       }, ((ff, tf) => `F${tf+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((ff, tf) => `Numpad${tf}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       ef = new Map(bf.map(((ff, tf) => [ff, tf])));
+     const Px = 2 * Kx.e,
+       Zx = 4 * Kx.e,
+       jx = 35 * Kx.e + Px + Zx,
+       Yx = 6.5 * Kx.e,
+       Sx = 132.5 * Kx.b;
```

#### 47. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L657-L660` → after: `L462-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L462-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L462-L473) · [Before (L657-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L657-L660)

```diff
-       var tf;
-       return null !== (tf = ef.get(ff)) && void 0 !== tf ? tf : 0
-     }
-     const nf = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+       const Ex = Yx + (0, rx.l)(xx) + xx * Sx;
+       return Math.ceil((2 * jx + Ex) / vx) * vx
+     }
+     dx(rx.d), Kx.e, Kx.e, Kx.e;
+     const Gx = {
+         targetBytes: Bx,
+         leastBytes: fx
+       },
+       ux = {
+         targetBytes: ox,
+         leastBytes: fx
+       };
```

#### 48. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L663` → after: `L476-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L476-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L476-L691) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L663)

```diff
-       return /^Key[A-Z]$/.test(ff) ? "letter" : /^(Digit|Numpad)\d$/.test(ff) ? "digit" : nf.has(ff) ? "symbol" : null
+       return xx >= rx.d ? Gx : ux
+     }
+     const Rx = 2 * vx;
+ 
+     function tx(xx, Ex, Hx) {
+       return xx + Ex + Rx > Hx
+     }
+     const Ax = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? xx => {
+         requestIdleCallback(xx)
+       } : null
+     };
+     class bx {
+       constructor(xx, Ex, Hx) {
+         let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ax;
+ ... (200 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L668` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/157.js#L695-L696) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/157.js#L668)

```diff
-       return 1 << af.indexOf(ff)
+       const Ex = (xx, Ex) => `${xx}/${(0,Kx.g)(Ex)}`;
+       return `memory ${(0,Kx.g)(xx.memoryBytes)} live ${(0,Kx.g)(xx.liveBytes)} peak ${(0,Kx.g)(xx.peakLiveBytes)} unused ${(0,Kx.g)(xx.unusedBytes)} ceiling ${(0,Kx.g)(xx.ceilingBytes)} MiB; grows upFront ${Ex(xx.grows.upFront,xx.grownBytes.upFront)} ahead ${Ex(xx.grows.ahead,xx … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 159];
+ export const ids = [158];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   8660: (ff, tf, If) => {
+   40180: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L6-L1517` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L6) · [Before (L6-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L6-L1517)

```diff
-       d: () => ef
-     });
-     var bf = If(1474);
- 
-     function ef(ff) {
-       let {
-         href: tf,
-         children: If
-       } = ff;
-       return (0, bf.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: tf,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [If, " ", (0, bf.jsx)("span", {
-           "aria-hidden": "true",
- ... (1496 more removed lines; see GitHub link above)
+       c: () => ux
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1520` → after: `L26-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L26-L32) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1520)

```diff
-     function Kf() {
+     function ux(xx) {
+       var Ex;
+       let {
+         eventName: Hx,
+         inPlace: vx = !1,
+         children: ux
+       } = xx;
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1522-L1546` → after: `L34-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L34-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L34-L75) · [Before (L1522-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1522-L1546)

```diff
-         countries: ff,
-         subdivisions: tf
-       } = function(ff) {
-         const tf = [],
-           If = [];
-         for (const [bf, ef] of Object.entries(rf))
-           if ("bySubdivision" === ef.status) {
-             const tf = Object.entries(Tf).filter((tf => {
-               let [If, ef] = tf;
-               return If.startsWith(`${bf}-`) && ff(ef)
-             })).map((ff => {
-               let [, tf] = ff;
-               return tf.name
-             }));
-             tf.length > 0 && If.push({
-               country: ef.name,
- ... (9 more removed lines; see GitHub link above)
+         t: Rx
+       } = (0, Tx.J)(), tx = rx.i[Hx], [Ax, bx] = (0, ox.useState)((() => Date.now() >= tx.endsAt.getTime())), [Qx, nx] = (0, ox.useState)("overall"), wx = function(xx, Ex) {
+         const {
+           userContext: Hx,
+           isUserContextUpdating: Kx
+         } = (0, Yx.c)(), rx = `${xx}:${Ex}`, [vx, Bx] = (0, ox.useState)({
+           requestKey: rx,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, ox.useEffect)((() => {
+           if (Kx) return;
+           let vx, ox = !1;
+           const cx = async () => {
+             if ("visible" === document.visibilityState) try {
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1548-L1565` → after: `L77-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L77-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L77-L241) · [Before (L1548-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1548-L1565)

```diff
-       }((ff => {
-         let {
-           status: tf
-         } = ff;
-         return "off" === tf
-       }));
-       return (0, of.jsxs)("ul", {
-         children: [(0, of.jsxs)("li", {
-           children: ["Countries and territories: ", kf.format(ff), "."]
-         }), tf.map((ff => {
-           let {
-             country: tf,
-             names: If
-           } = ff;
-           return (0, of.jsxs)("li", {
-             children: ["In ", tf, ": ", kf.format(If), "."]
- ... (2 more removed lines; see GitHub link above)
+       }(Hx, Qx), Dx = function(xx) {
+         const Ex = (0, ox.useRef)(null),
+           Hx = (0, ox.useRef)(0),
+           Kx = (0, ox.useRef)(),
+           [rx, vx] = (0, ox.useState)({});
+         return (0, ox.useEffect)((() => {
+           const rx = null === xx || void 0 === xx ? void 0 : xx.entries;
+           if (!rx) return;
+           const Bx = new Map(rx.map((xx => [xx.player.name, xx.value]))),
+             ox = Ex.current;
+           if (Ex.current = Bx, null === ox) return;
+           const fx = {};
+           for (const [xx, Ex] of Bx) {
+             const Kx = ox.get(xx);
+             void 0 !== Kx && Ex > Kx && (fx[xx] = {
+               amount: Ex - Kx,
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1569-L1601` → after: `L245-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L245-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L245-L288) · [Before (L1569-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1569-L1601)

```diff
-     function lf() {
-       return (0, of.jsxs)(of.Fragment, {
-         children: [(0, of.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, of.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, of.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, of.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, of.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, of.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, of.jsx)("p", {
- ... (17 more removed lines; see GitHub link above)
+     function ax(xx) {
+       let {
+         event: Ex,
+         progress: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, Tx.J)(), rx = null !== Hx && Ex.prizeGoals.some(((xx, Ex) => Hx[Ex] >= xx.target));
+       let vx = 1 === Ex.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return rx && (vx = "gameEvents:prizeEarned"), (0, Sx.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Sx.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: Kx(vx)
+         }), (0, Sx.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1606-L1614` → after: `L330-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L330-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L330-L423) · [Before (L1606-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1606-L1614)

```diff
-     function Bf() {
-       return (0, of.jsxs)(of.Fragment, {
-         children: [(0, of.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, of.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, of.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
+     function Ix(xx) {
+       let {
+         gameNameWithVariation: Ex
+       } = xx;
+       const Hx = (0, Dx.w)(Ex),
+         [Kx, rx] = (0, Sx.useState)(null);
+       if ((0, Sx.useEffect)((() => {
+           if (!Hx) return;
+           let xx = !0;
+           return (0, Fx.k)(Hx).then((Ex => {
+             xx && rx(Ex)
+           })).catch((xx => {
+             console.error(`Failed to load the page copy for ${Hx.name}`, xx)
+           })), () => {
+             xx = !1
+           }
+ ... (78 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1618-L1697` → after: `L456-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L456-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L456-L477) · [Before (L1618-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1618-L1697)

```diff
-     function Qf() {
-       return (0, of.jsxs)(of.Fragment, {
-         children: [(0, of.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, of.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, of.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, of.jsxs)("ul", {
-           children: [(0, of.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, of.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, of.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, of.jsx)("li", {
- ... (64 more removed lines; see GitHub link above)
+     function PE(xx) {
+       let {
+         preview: Ex,
+         isBroken: Hx
+       } = xx;
+       const Kx = null === Ex ? null : (0, Bx.g)(Ex, "small"),
+         rx = (0, vx.g)(null !== Kx && void 0 !== Kx ? Kx : Bx.o);
+       return null === Ex ? (0, Vx.jsx)("div", {
+         className: jx()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: Hx
+         }),
+         children: (0, Vx.jsx)(yx.c, {
+           name: Hx ? "triangle-exclamation" : "star"
+         })
+       }) : (0, Vx.jsx)("div", {
+         className: jx()("FeaturedGamesPopupSlotThumbnail", fx.f),
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1703` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L483-L484) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1703)

```diff
-         section: tf
+         schematicId: Ex,
+         gameName: Hx
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1705-L1727` → after: `L486-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L486-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L486-L585) · [Before (L1705-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1705-L1727)

```diff
-       return (0, of.jsxs)(of.Fragment, {
-         children: [(0, of.jsxs)("h3", {
-           children: [tf, " The AI Helper in the Code Editor"]
-         }), (0, of.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, of.jsxs)("ul", {
-           children: [(0, of.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Uf.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, of.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, of.jsxs)("li", {
-             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
-               href: Uf.o,
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: Kx
+       } = (0, Rx.c)(), vx = (0, pE.b)(), [Bx, ox] = (0, Sx.useState)(null), [fx, cx] = (0, Sx.useState)(null), [Tx, px] = (0, Sx.useState)(!1), hx = (0, Sx.useCallback)((() => {
+         cx(null), kx.d.getFeaturedGames(Kx).then((xx => {
+           vx.current && ox(xx.slots)
+         })).catch((xx => {
+           console.error("Failed to get featured games", xx), vx.current && cx("Failed to load featured games")
+         }))
+       }), [Kx, vx]);
+       (0, Sx.useEffect)((() => {
+         hx()
+       }), [hx]);
+       const Zx = (xx, Ex) => {
+         Tx || (px(!0), kx.d.setFeaturedGame(Kx, xx, Ex).then((() => {
+           vx.current && hx()
+         })).catch((xx => {
+ ... (84 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1746` → after: `L598-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L598-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L598-L601) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1746)

```diff
-         section: tf
+         customLobbies: Ex,
+         favouriteLobbies: Hx,
+         toggleLikeLobby: Kx,
+         showReport: rx
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1748-L1802` → after: `L603-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L603-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L603-L1304) · [Before (L1748-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1748-L1802)

```diff
-       return (0, of.jsxs)(of.Fragment, {
-         children: [(0, of.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, of.jsxs)("table", {
-           children: [(0, of.jsxs)("tr", {
-             children: [(0, of.jsx)("td", {
-               children: (0, of.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, of.jsx)("td", {
-               children: (0, of.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, of.jsx)("td", {
-               children: (0, of.jsx)("p", {
-                 children: "What They Do"
- ... (39 more removed lines; see GitHub link above)
+       const [vx, Bx] = (0, Sx.useState)(dE);
+       return (0, Sx.useEffect)((() => {
+         if (vx >= Ex.length) return;
+         let xx = !0;
+         return (0, SE.d)().then((() => {
+           xx && Bx(vx + GE)
+         })), () => {
+           xx = !1
+         }
+       }), [vx, Ex.length]), (0, Vx.jsx)(Vx.Fragment, {
+         children: Ex.slice(0, vx).map((xx => (0, Vx.jsx)(YE.f, {
+           customLobby: xx,
+           favouriteLobbies: Hx,
+           toggleLikeLobby: Kx,
+           showReport: rx
+         }, xx.name)))
+ ... (686 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1804-L1819` → after: `L1306-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1306-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1306-L1313) · [Before (L1804-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1804-L1819)

```diff
-               })
-             }), (0, of.jsx)("td", {
-               children: (0, of.jsxs)("p", {
-                 children: ["AI Helper questions, game code and answers, as section ", tf, " describes"]
-               })
-             }), (0, of.jsx)("td", {
-               children: (0, of.jsx)("p", {
-                 children: "Runs the safety check, with your consent."
-               })
-             })]
-           }), (0, of.jsxs)("tr", {
-             children: [(0, of.jsx)("td", {
-               children: (0, of.jsx)("p", {
-                 children: (0, of.jsx)("a", {
-                   href: Uf.b,
-                   children: "DeepSeek"
+               }), zE.description && (0, Vx.jsx)("p", {
+                 className: "GameInformationDescription GameInformationDescriptionBelow",
+                 children: zE.description
+               }), IE && null === SH && !kE && (0, Vx.jsx)(Sx.Suspense, {
+                 fallback: null,
+                 children: (0, Vx.jsx)(IE, {
+                   gameNameWithVariation: dE.gameNameWithVariation,
+                   inEventPanel: !1
```

#### 15. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1821-L1828` → after: `L1315-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1315-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1315-L1381) · [Before (L1821-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1821-L1828)

```diff
-               })
-             }), (0, of.jsx)("td", {
-               children: (0, of.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", tf, " describes"]
-               })
-             }), (0, of.jsx)("td", {
-               children: (0, of.jsx)("p", {
-                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })]
+             }), QH && (0, Vx.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, Vx.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, Vx.jsxs)("div", {
+                   className: jx()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === zE.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === zE.showWorldsInsteadOfCustomLobbies && (0, Vx.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, Vx.jsx)(yx.c, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, Vx.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+ ... (51 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1836` → after: `L1491-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1491-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1491-L1507) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1836)

```diff
-     function Sf() {
+     function Gx(xx) {
+       Sx.NotificationProvider.showCustomPopup({
+         body: () => (0, Zx.jsx)(ux, {
+           ...xx
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function ux(xx) {
+       let {
+         schematicId: Ex,
+         canOverride: Hx,
+         onApprovalChanged: px
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1839-L1985` → after: `L1510-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1510-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1510-L1589) · [Before (L1839-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L1839-L1985)

```diff
-       } = (0, Lf.B)(), tf = !(0, Ef.shouldUseUkPrivacyPolicy)(), If = uf.e ? "2.7" : "2.5";
-       return (0, of.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, of.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ff("homePage:privacyPolicy")
-         }), (0, of.jsx)("p", {
-           children: (0, of.jsxs)("em", {
-             children: ["Last updated: ", zf.j.toLocaleDateString()]
-           })
-         }), (0, of.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, of.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, of.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
- ... (131 more removed lines; see GitHub link above)
+       } = (0, Yx.J)(), {
+         userContext: Px
+       } = (0, ox.c)(), Sx = (0, Bx.b)(), [Gx, ux] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(null), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useCallback)((() => {
+         Rx(null), vx.d.getGameApprovalInfo(Px, Ex).then((xx => {
+           Sx.current && ux(xx)
+         })).catch((xx => {
+           console.error("Failed to get game approval info", xx), Sx.current && Rx(hx("studio:approvalLoadFailed"))
+         }))
+       }), [Px, Ex, Sx, hx]);
+       (0, Kx.useEffect)((() => {
+         bx()
+       }), [bx]);
+       const Qx = xx => {
+         tx || (Ax(!0), vx.d.setGameApproval(Px, Ex, xx).then((() => {
+           null === px || void 0 === px || px(), Sx.current && bx()
+         })).catch((xx => {
+ ... (64 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2000-L2010` → after: `L1614-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1614-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1614-L1633) · [Before (L2000-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L2000-L2010)

```diff
-         adMobPrivacyOptionsRequired: ff
-       } = (0, sf.m)(["adMobPrivacyOptionsRequired"]);
-       if (!ff) return null;
-       return (0, of.jsx)(af.i, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await Df.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (ff) {
-               console.error("Failed to open AdMob privacy options:", ff)
+         t: xx,
+         selectedLanguage: Ex
+       } = (0, rx.J)();
+       return {
+         statusText: Ex => xx(vx[Ex]),
+         rowText: Hx => {
+           const vx = (xx, Hx) => (0, Kx.cb)((0, rx.r)(Ex.code, xx), 0, Hx),
+             Bx = (Ex, Hx) => null === Hx ? Ex : xx("studio:approvalWithMinDays", {
+               value: Ex,
+               days: Hx
+             });
+           switch (Hx.kind) {
+             case "ownerAccountAge": {
+               const Ex = Hx.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: xx("studio:approvalAccountAgeLabel"),
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2012-L2015` → after: `L1635-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1635-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1635-L1671) · [Before (L2012-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L2012-L2015)

```diff
-           })()
-         },
-         children: "Manage Privacy Choices"
-       })
+             case "sinceUnbannedOrUnmuted":
+               return {
+                 label: xx("studio:approvalSinceUnbannedLabel"), value: Bx(vx("studio:approvalSinceUnbannedLabel", Hx.sinceMs), Hx.minDays)
+               };
+             case "reportHold": {
+               const {
+                 detail: Ex
+               } = Hx;
+               if (null === Ex) return {
+                 label: xx("studio:approvalUnderInvestigation"),
+                 value: null
+               };
+               const Kx = Ex.weightedReporters.toFixed(1),
+                 rx = Ex.threshold.toFixed(1),
+                 Bx = xx("studio:approvalReportHoldLabel", {
+                   hours: Ex.windowHours
+ ... (21 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2019-L2034` → after: `L1686-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L1686-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/158.js#L1686-L1781) · [Before (L2019-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/158.js#L2019-L2034)

```diff
-       return (0, ef.useEffect)((() => {
-         const ff = window.location.hash.slice(1);
-         var tf;
-         "" !== ff && (null === (tf = document.getElementById(ff)) || void 0 === tf || tf.scrollIntoView())
-       }), []), (0, of.jsxs)(of.Fragment, {
-         children: [(0, nf.isDiscordClient)() && (0, of.jsx)(of.Fragment, {
-           children: (0, of.jsx)(af.i, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, df.r)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, of.jsx)(Vf, {}), (0, of.jsx)(Xf.c, {
-           className: "PrivacyPolicyLinks"
-         }), (0, of.jsx)(Sf, {})]
+       const [xx, Ex] = (0, Kx.useState)(!1);
+       return (0, Kx.useLayoutEffect)((() => {
+         let xx = !0;
+         return (0, rx.d)().then((() => {
+           xx && Ex(!0)
+         })), () => {
+           xx = !1
+         }
+       }), []), xx
+     }
+   },
+   11695: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       h: () => Sx
+     });
+ ... (80 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L9` → after: `L4-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/159.js#L4-L577) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/159.js#L4-L9)

```diff
-   8651: (ff, tf, If) => {
-     If.d(tf, {
-       WorldCodeAiChatGptNotice: () => uf,
-       WorldCodeAiDeepSeekNotice: () => zf,
-       WorldCodeAiMistralNotice: () => Df,
-       b: () => nf,
+   37297: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => fx,
+       h: () => hx,
+       i: () => Tx,
+       j: () => ox,
+       m: () => px,
+       q: () => Bx
+     });
+     var Kx = Hx(2185);
+     let rx = !1;
+     const vx = [];
+ 
+     function Bx(xx) {
+       if (xx !== rx) {
+         rx = xx;
+ ... (558 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L12-L63` → after: `L580-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L580-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/159.js#L580-L668) · [Before (L12-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/159.js#L12-L63)

```diff
-       m: () => af,
-       o: () => Ef
-     });
-     var bf = If(1379),
-       ef = If(8660),
-       Lf = If(1474);
-     const nf = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Ef = "https://openai.com/policies/terms-of-use/",
-       af = "https://openai.com/policies/privacy-policy/",
-       df = "https://openai.com/enterprise-privacy/",
-       sf = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function Df() {
-       const {
-         t: ff
-       } = (0, bf.B)();
- ... (36 more removed lines; see GitHub link above)
+       n: () => cx,
+       p: () => Bx,
+       t: () => Tx,
+       u: () => fx
+     });
+     let Kx = null,
+       rx = null,
+       vx = null;
+ 
+     function Bx(xx) {
+       Kx = xx
+     }
+ 
+     function ox() {
+       return Kx
+     }
+ ... (73 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [159, 160, 681];
+ export const ids = [160];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   8660: (ff, tf, If) => {
+   8928: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L6)

```diff
-       d: () => ef
+       e: () => fx,
+       f: () => cx
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L8` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L9-L13) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L8)

```diff
-     var bf = If(1474);
+     var Kx = Hx(4617),
+       rx = Hx(3801),
+       vx = Hx(3992),
+       Bx = Hx(4752),
+       ox = Hx(1482);
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L12-L13` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L17) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L12-L13)

```diff
-         href: tf,
-         children: If
+         item: Ex
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L15-L22` → after: `L19-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L19-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L19-L192) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L15-L22)

```diff
-       return (0, bf.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: tf,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [If, " ", (0, bf.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
+       if ("giftVoucher" === Ex.kind) {
+         const xx = (0, Kx.e)(Ex.pack);
+         return null === xx ? null : (0, ox.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: xx,
+           alt: "",
+           draggable: !1
+         })
+       }
+       if ("giftDiscount" === Ex.kind) return (0, ox.jsx)(vx.f, {
+         className: "MetaInventoryItemArtPicture"
+       });
+       const Hx = function(xx) {
+         switch (xx.kind) {
+           case "xpBoost":
+             return {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L26-L45` → after: `L196-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L196-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L196-L345) · [Before (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L26-L45)

```diff
-   },
-   8651: (ff, tf, If) => {
-     If.d(tf, {
-       WorldCodeAiChatGptNotice: () => uf,
-       WorldCodeAiDeepSeekNotice: () => zf,
-       WorldCodeAiMistralNotice: () => Df,
-       b: () => nf,
-       f: () => sf,
-       j: () => df,
-       m: () => af,
-       o: () => Ef
-     });
-     var bf = If(1379),
-       ef = If(8660),
-       Lf = If(1474);
-     const nf = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
- ... (4 more removed lines; see GitHub link above)
+     var nx = Hx(4714);
+ 
+     function wx(xx, Ex, Hx) {
+       if (null === xx.expiresAt) return Ex("metaInventory:noExpiry");
+       if (xx.expiresAt <= Hx) return Ex("metaInventory:expired");
+       const Kx = (0, nx.c)(Math.ceil((xx.expiresAt - Hx) / 6e4));
+       return "blockPass" === xx.source ? Ex("metaInventory:expiresWithSeason", {
+         time: Kx
+       }) : Ex("metaInventory:expiresIn", {
+         time: Kx
+       })
+     }
+     var Dx = Hx(8935),
+       Fx = Hx(8939);
+ 
+     function Xx(xx) {
+ ... (134 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L50-L57` → after: `L350-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L350-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L350-L494) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L50-L57)

```diff
-       } = (0, bf.B)();
-       return (0, Lf.jsxs)(Lf.Fragment, {
-         children: [ff("aiHelperSafetyCheck:notice"), " ", (0, Lf.jsx)(ef.d, {
-           href: df,
-           children: ff("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Lf.jsx)(ef.d, {
-           href: sf,
-           children: ff("aiHelperSafetyCheck:privacyPolicy")
+       } = (0, fx.J)(), Ex = (0, hx.useNavigatePreserveSearch)(), Hx = (0, rx.r)(), {
+         userContext: Sx,
+         isUserContextUpdating: dx
+       } = (0, jx.c)(), ux = (0, Ax.x)(Sx), ax = (0, Ax.m)(), [Rx, tx] = (0, Kx.useState)(!1);
+       (0, Kx.useEffect)((() => {
+         Bx.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), (0, Dx.c)()
+       }), [Hx.key]);
+       const nx = () => {
+         const xx = (0, hx.getPreviousLocation)();
+         null === xx || xx.startsWith("/play") ? Ex((0, vx.h)({
+           name: Sx.getPlayerName()
+         })) : Ex(-1)
+       };
+       (0, Zx.e)(nx);
+ ... (129 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L64-L71` → after: `L509-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L509-L514) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L64-L71)

```diff
-         t: ff
-       } = (0, bf.B)();
-       return (0, Lf.jsxs)(Lf.Fragment, {
-         children: [ff("superBotXd:deepSeekNotice"), " ", (0, Lf.jsx)(ef.d, {
-           href: nf,
-           children: ff("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+         openEverythingMenuName: xx
+       } = (0, rx.j)(["openEverythingMenuName"]), Ex = xx === Kx.l.SETTINGS;
+       return {
+         settingsOpen: Ex,
+         otherMenuOpen: null !== xx && !Ex
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L75-L87` → after: `L518-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L518-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/160.js#L518-L563) · [Before (L75-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/160.js#L75-L87)

```diff
-       const {
-         t: ff
-       } = (0, bf.B)();
-       return (0, Lf.jsxs)(Lf.Fragment, {
-         children: [ff("aiHelperChatGpt:notice"), " ", (0, Lf.jsx)(ef.d, {
-           href: Ef,
-           children: ff("aiHelperChatGpt:terms")
-         }), " ", (0, Lf.jsx)(ef.d, {
-           href: af,
-           children: ff("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
-     }
+       rx.d.set({
+         gameState: "landingPage",
+         openEverythingMenuName: null,
+         openInGameMenuName: null
+       })
+     }
+   },
+   8939: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       switch (xx.kind) {
+         case "giftVoucher":
+           return `voucher:${xx.pack}`;
+         case "xpBoost":
+           return `boost:${xx.multiplier}:${xx.minutes}`;
+         case "giftDiscount":
+           return `discount:${xx.superGems}`;
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L4-L115) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   8664: (ff, tf, If) => {
+   8928: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => fx,
+       f: () => cx
+     });
+     var Kx = Hx(4617),
+       rx = Hx(3801),
+       vx = Hx(3992),
+       Bx = Hx(4752),
+       ox = Hx(1482);
+ 
+     function fx(xx) {
+       let {
+         item: Ex
+       } = xx;
+       if ("giftVoucher" === Ex.kind) {
+ ... (96 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L8-L9` → after: `L119-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L119-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L119-L151) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L8-L9)

```diff
-     var bf = If(1379),
-       ef = If(1474);
+     var Kx = Hx(76),
+       rx = Hx(1857),
+       vx = Hx(468),
+       Bx = Hx(751),
+       ox = Hx(1957),
+       fx = Hx(1460),
+       cx = Hx(1873),
+       Tx = Hx(1834),
+       px = Hx(5064);
+     const hx = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var Px = Hx(1319),
+       Zx = Hx(1953),
+       jx = Hx(1326),
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L11` → after: `L153-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L153-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L153-L455) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L11)

```diff
-     function Lf() {
+     function gx(xx) {
+       let {
+         icon: Ex,
+         label: Hx,
+         value: Kx,
+         tone: rx
+       } = xx;
+       return (0, qx.jsxs)(Xx.b, {
+         level: 3,
+         className: `PlayerProfileStat PlayerProfileStat--${rx}`,
+         children: [(0, qx.jsx)(Fx.c, {
+           name: Ex,
+           className: "PlayerProfileStatIcon"
+         }), (0, qx.jsxs)("div", {
+           className: "PlayerProfileStatText",
+           children: [(0, qx.jsx)("div", {
+ ... (287 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L14` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L458-L461) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L14)

```diff
-       } = (0, bf.B)();
+       } = (0, Sx.J)(), vx = (0, zx.i)(Ex), Bx = (0, Kx.useMemo)((() => Wx.map((xx => ({
+         value: xx,
+         label: rx(ex[xx])
+       })))), [rx]);
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16-L60` → after: `L463-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L463-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L463-L520) · [Before (L16-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L16-L60)

```diff
-         className: "LegalText",
-         children: [(0, ef.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ff("homePage:termsOfService")
-         }), (0, ef.jsx)("p", {
-           children: (0, ef.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, ef.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, ef.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, ef.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, ef.jsx)("h3", {
-           children: "2. Definitions"
- ... (29 more removed lines; see GitHub link above)
+         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
+         children: [(0, qx.jsx)(Cx.e, {
+           children: rx("homePage:profilePrivacy")
+         }), (0, qx.jsx)("div", {
+           className: "PlayerProfilePrivacySections",
+           children: Ox.map((xx => {
+             var Ex;
+             return (0, qx.jsxs)("div", {
+               className: "PlayerProfilePrivacySection",
+               children: [(0, qx.jsx)("div", {
+                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
+                 children: rx(sx[xx])
+               }), (0, qx.jsx)(Nx.d, {
+                 options: Bx,
+                 value: null !== (Ex = null === vx || void 0 === vx ? void 0 : vx[xx]) && void 0 !== Ex ? Ex : null,
+                 onChange: Ex => {
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L62-L76` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L522-L526) · [Before (L62-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L62-L76)

```diff
-         }), (0, ef.jsx)("h3", {
-           children: "5. User Conduct and Community Guidelines"
-         }), (0, ef.jsx)("p", {
-           children: "We are committed to creating a fun, safe, and inclusive environment for everyone. By using Bloxd.io, you agree to follow our Community Conduct Guidelines and adhere to the following rules:"
-         }), (0, ef.jsx)("h4", {
-           children: "Expected Behavior"
-         }), (0, ef.jsx)("p", {
-           children: (0, ef.jsxs)("ul", {
-             children: [(0, ef.jsx)("li", {
-               children: "Show Respect: Treat others with kindness and consideration in all interactions."
-             }), (0, ef.jsx)("li", {
-               children: "Promote Positivity: Engage in activities that contribute to a positive community experience."
-             }), (0, ef.jsx)("li", {
-               children: "Play Fairly: Participate honestly and with integrity, respecting the rules and spirit of the game."
-             })]
+         },
+         children: [(0, qx.jsx)("span", {
+           className: "PlayerProfilePrivacyRowIcon",
+           children: (0, qx.jsx)(Fx.c, {
+             name: "lock"
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L78-L96` → after: `L528-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L528-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L528-L535) · [Before (L78-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L78-L96)

```diff
-         }), (0, ef.jsx)("h4", {
-           children: "Prohibited Behavior"
-         }), (0, ef.jsxs)("p", {
-           children: ["To maintain a safe and welcoming environment, the following actions are strictly prohibited:", (0, ef.jsxs)("ul", {
-             children: [(0, ef.jsx)("li", {
-               children: "Harassment and Threats: Any form of bullying, stalking, or harassment, including making threats or inciting violence."
-             }), (0, ef.jsx)("li", {
-               children: "Discrimination and Hate Speech: Discriminating against or mocking others based on age, race, ethnicity, gender, sexual orientation, religion, disability, or any other protected characteristic."
-             }), (0, ef.jsx)("li", {
-               children: "Inappropriate Content and Behavior: Sharing or promoting content that is sexually explicit, violent, or otherwise inappropriate."
-             }), (0, ef.jsx)("li", {
-               children: "Impersonation: Impersonating other players, staff, or developers with the intent to deceive or harm."
-             }), (0, ef.jsx)("li", {
-               children: "Account Security and Privacy: Sharing, selling, or trading accounts, or using someone else's account without permission."
-             }), (0, ef.jsx)("li", {
-               children: "Spam and Advertising: Spamming chat, boards, or other communication channels with repetitive or irrelevant messages."
- ... (3 more removed lines; see GitHub link above)
+         }), (0, qx.jsxs)("span", {
+           className: "PlayerProfilePrivacyRowText",
+           children: [(0, qx.jsx)("span", {
+             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
+             children: rx("homePage:profilePrivacy")
+           }), (0, qx.jsx)("span", {
+             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
+             children: rx("homePage:profilePrivacyRowSubtitle")
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L98-L111` → after: `L537-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L537-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L537-L589) · [Before (L98-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L98-L111)

```diff
-         }), (0, ef.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, ef.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, ef.jsxs)("ul", {
-             children: [(0, ef.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, ef.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, ef.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, ef.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, ef.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
+         }), (0, qx.jsx)(Fx.c, {
+           name: "caret-right",
+           className: "PlayerProfilePrivacyRowArrow"
+         })]
+       })
+     }
+     Hx(8916);
+     var HE = Hx(6127),
+       KE = Hx(8928),
+       rE = Hx(8939),
+       vE = Hx(6967),
+       BE = Hx(4902);
+     const oE = 6;
+ 
+     function fE() {
+       const {
+ ... (37 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L114-L122` → after: `L592-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L592-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L592-L897) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L114-L122)

```diff
-         }), (0, ef.jsx)("h3", {
-           children: "6. Software License and IP Restrictions"
-         }), (0, ef.jsxs)("ul", {
-           children: [(0, ef.jsx)("li", {
-             children: "License Grant: We grant you a limited, non-exclusive, non-transferable right to download and run the Bloxd game client solely to access and play our Services."
-           }), (0, ef.jsx)("li", {
-             children: "What You Can't Do: You may not copy, modify, distribute, or create derivative works of the game client, or attempt to reverse-engineer, decompile, disassemble, hack, bypass security, inject cheats, bots, scripts, or any unauthorized tools. Any such action a … [truncated]
-           }), (0, ef.jsx)("li", {
-             children: "Our Ownership: All intellectual property rights in the game client and Services stay with Bloxd LTD. You get no ownership or other rights here beyond this limited license."
+         })]
+       })
+     }
+ 
+     function cE(xx, Ex, Hx, rx) {
+       const [vx, Bx] = (0, Kx.useState)(null), [ox, fx] = (0, Kx.useState)(Ex);
+       ox !== Ex && (fx(Ex), Bx(null));
+       const cx = (0, Kx.useRef)({}),
+         px = (0, Kx.useRef)(0),
+         hx = (0, Kx.useRef)(null),
+         Px = (0, Kx.useRef)({}),
+         Zx = (0, Kx.useRef)(!0);
+       (0, Kx.useEffect)((() => (Zx.current = !0, () => {
+         Zx.current = !1
+       })), []);
+       const jx = (0, Kx.useCallback)(((xx, Ex, Hx) => {
+ ... (290 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L124-L202` → after: `L899-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L899-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L899-L942) · [Before (L124-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L124-L202)

```diff
-         }), (0, ef.jsx)("h3", {
-           children: "7. Virtual Goods and In-Game Purchases"
-         }), (0, ef.jsx)("p", {
-           children: (0, ef.jsxs)("ul", {
-             children: [(0, ef.jsxs)("li", {
-               children: ["Purchases and refunds: Virtual Goods can be purchased within the Services. All purchases are final unless required by law. Refund requests for purchases made on Bloxd.io must be submitted through", " ", (0, ef.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
-                 children: "Xsolla Support"
-               }), "; for purchases made in our iOS or Android app, contact the App Store or Google Play."]
-             }), (0, ef.jsxs)("li", {
-               children: ["Payment disputes: If you believe a payment was unauthorised or something went wrong with a purchase, contact", " ", (0, ef.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
- ... (63 more removed lines; see GitHub link above)
+         }), "loading" === KE.status && (0, qx.jsx)("div", {
+           className: "PlayerProfileCentredMessage",
+           children: (0, qx.jsx)(ax.d, {})
+         }), ("notFound" === KE.status || "failed" === KE.status) && (0, qx.jsxs)("div", {
+           className: "PlayerProfileCentredMessage PlayerProfileError",
+           children: [(0, qx.jsx)(Fx.c, {
+             name: "face-dizzy"
+           }), (0, qx.jsx)("div", {
+             className: "PlayerProfileErrorText",
+             children: "notFound" === KE.status ? Gx("socialBar:playerNotFound", {
+               playerName: null !== gx && void 0 !== gx ? gx : Xx
+             }) : Gx("playerProfile:loadFailed")
+           }), "failed" === KE.status && (0, qx.jsx)(Rx.f, {
+             onClick: () => {
+               xE((xx => xx + 1))
+             },
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L204-L218` → after: `L944-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L944-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L944-L993) · [Before (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L204-L218)

```diff
-           })
-         }), (0, ef.jsx)("h3", {
-           children: "13. Governing Law and Dispute Resolution"
-         }), (0, ef.jsx)("p", {
-           children: (0, ef.jsxs)("ul", {
-             children: [(0, ef.jsx)("li", {
-               children: "Governing Law: These Terms are governed by the laws of England and Wales."
-             }), (0, ef.jsx)("li", {
-               children: "Small-Claims Court Option: If you or we seek only money damages up to the small-claims track limit set by the Civil Procedure Rules (currently \xa310,000), you may choose to bring that claim in the County Court small-claims track in England and Wales. Thi … [truncated]
-             }), (0, ef.jsx)("li", {
-               children: "Dispute Resolution: Any other disputes arising from these Terms will be resolved through binding arbitration in London, United Kingdom. You waive any right to participate in a class action or jury trial."
-             }), (0, ef.jsx)("li", {
-               children: "Equitable Relief for Bloxd: Even though we agree to arbitrate all other non-small claim disputes, only Bloxd LTD (not you) may go to an English or Welsh court for urgent orders - like injunctions or specific-performance - to protect our IP, confidential d … [truncated]
-             }), (0, ef.jsx)("li", {
-               children: "Identity Verification: If the arbitrator issues any award against you (including for hacks, cheats, or other breaches), you agree that upon request you will promptly provide your full legal name, current address, relevant IP logs, and a copy of a governme … [truncated]
+           }), (0, qx.jsxs)("div", {
+             className: "PlayerProfileRight",
+             children: [(0, qx.jsx)(uE, {
+               profile: rE
+             }), PE && (0, qx.jsx)(fE, {}), void 0 !== rE.playDays && (0, qx.jsx)(Lx, {
+               playDays: rE.playDays,
+               hidden: !0 === rE.playDaysHidden,
+               extraPlayedDay: PE && void 0 !== rE.playDaysVisibility ? (0, TE.g)(rE.player.name) : null,
+               visibility: null !== (Ex = null === bE || void 0 === bE ? void 0 : bE.playDays) && void 0 !== Ex ? Ex : null,
+               onVisibilityChange: nE,
+               userContext: kx,
+               ownStreak: PE ? rE : null,
+               streakSaveWaitMs: PE && null !== (Hx = rE.streakSaveWaitMs) && void 0 !== Hx ? Hx : 0,
+               lastInGameDays: PE ? (0, TE.e)(rE.player.name) : null,
+               onStreakSaved: tE
+             }, rE.player.name), GE && (0, qx.jsx)(Kx.Suspense, {
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L220-L232` → after: `L995-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L995-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L995-L1123) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L220-L232)

```diff
-           })
-         }), (0, ef.jsx)("h3", {
-           children: "14. Severability"
-         }), (0, ef.jsx)("p", {
-           children: "If any part of these Terms is found to be unenforceable, the remaining provisions will continue to be in full force and effect."
-         }), (0, ef.jsx)("h3", {
-           children: "15. Contact Information"
-         }), (0, ef.jsxs)("p", {
-           children: ["If you have any questions about these Terms, please contact us at:", (0, ef.jsxs)("ul", {
-             children: [(0, ef.jsx)("li", {
-               children: "Email: privacy@bloxd.io"
-             }), (0, ef.jsx)("li", {
-               children: "Address: Bloxd LTD, 86-90 Paul Street, London, England, United Kingdom, EC2A 4NE"
+           })]
+         })]
+       })
+     }
+   },
+   37341: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Sx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(6526),
+       Bx = Hx(1391),
+       ox = Hx(1700),
+       fx = Hx(1772),
+       cx = Hx(1834),
+ ... (113 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L235-L238` → after: `L1171-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1171-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/161.js#L1171-L1177) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/161.js#L235-L238)

```diff
-         }), (0, ef.jsx)("h3", {
-           children: "16. Entire Agreement"
-         }), (0, ef.jsx)("p", {
-           children: "These Terms, together with our Privacy Policy and Community Conduct Guidelines, constitute the entire agreement between you and Bloxd LTD regarding your use of the Services. They supersede any prior agreements or communications."
+         }), (0, Px.jsx)(hx.b, {
+           as: "span",
+           level: 3,
+           className: "PlayerProfileSocialLinkEditButton",
+           children: (0, Px.jsx)(ox.c, {
+             name: "pen-to-square"
+           })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8673: (ff, tf, If) => {
+   37307: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/162.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/162.js#L6)

```diff
-       default: () => zf
+       MetaInventoryTutorial: () => bx
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L16` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/162.js#L8-L48) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/162.js#L8-L16)

```diff
-     var bf = If(1776),
-       ef = If(77),
-       Lf = If(109),
-       nf = If(1853),
-       Ef = If(433),
-       af = If(440),
-       df = If(2256);
-     const sf = new URL(Ef.k[af.d.PRODUCTION]).origin;
-     var Df = If(1474);
+     Hx(8916);
+     var Kx = Hx(76),
+       rx = Hx(89),
+       vx = Hx(1857),
+       Bx = Hx(25),
+       ox = Hx(11386),
+       fx = Hx(1391),
+       cx = Hx(1772),
+       Tx = Hx(1670),
+       px = Hx(37310),
+       hx = Hx(1326),
+       Px = Hx(6127),
+       Zx = Hx(8935),
+       jx = Hx(6967),
+       Yx = Hx(4902),
+       Sx = Hx(1482);
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L19-L25` → after: `L51-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L51-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/162.js#L51-L92) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/162.js#L19-L25)

```diff
-       const ff = (0, nf.x)();
-       return (0, ef.useEffect)((() => {
-         const tf = Lf.currentUrl.getSearchParam("code");
-         Lf.currentUrl.removeSearchParam("code"), null === tf && (console.error("No authorization code found in the URL"), window.close());
-         const If = {
-           type: `oauth_authentication_${ff.providerName}`,
-           code: tf
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), {
+         userContext: Hx
+       } = (0, hx.c)(), bx = (0, Yx.x)(Hx), {
+         pathname: Qx
+       } = (0, vx.r)(), {
+         gameState: nx
+       } = (0, Bx.j)(["gameState"]), {
+         settingsOpen: wx,
+         otherMenuOpen: Dx
+       } = (0, Zx.g)(), [Fx, Xx] = (0, Kx.useState)(null), [qx, gx] = (0, Kx.useState)(!1), Vx = (0, Kx.useRef)(null), [Ix, lx] = (0, Kx.useState)(tx), yx = null !== (xx = null === bx || void 0 === bx ? void 0 : bx.items[bx.items.length - 1]) && void 0 !== xx ? xx : null, Ux = !Ix … [truncated]
+       (0, Kx.useEffect)((() => {
+         if (Xx(null), gx(!1), !Ux) return;
+         let xx = 0;
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L27-L29` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/162.js#L94-L97) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/162.js#L27-L29)

```diff
-         for (const ff of (ef = window.location.origin) === sf ? [ef, `https://${df.c}`] : [ef]) {
-           var bf;
-           null === (bf = window.opener) || void 0 === bf || bf.postMessage(If, ff)
+         Ex();
+         const Hx = setInterval(Ex, 500);
+         return () => {
+           clearInterval(Hx)
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L32-L43` → after: `L479-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L479-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/162.js#L479-L676) · [Before (L32-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/162.js#L32-L43)

```diff
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, Df.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, Df.jsx)(bf.d, {
-           showFace: !0,
-           loading: !0
-         })
-       })
-     }
-   }
+         return null !== (Hx = Bx(xx.root, Ex.root)) && void 0 !== Hx ? Hx : xx.order > Ex.order
+       },
+       fx = (xx, Ex) => Ex.some((Ex => !Ex.contains(xx) && !xx.contains(Ex) && !0 === Bx(Ex, xx)));
+     let cx = null,
+       Tx = null,
+       px = -1;
+     const hx = () => {
+         var xx;
+         const Ex = null === (xx = document.timeline) || void 0 === xx ? void 0 : xx.currentTime,
+           Hx = "number" === typeof Ex ? Ex : null;
+         if (null !== Hx && Hx === Tx && px === (0, rx.e)()) return cx;
+         let vx = null;
+         const Bx = [],
+           hx = [...document.querySelectorAll("[data-pad-covers]")].filter(Kx.r);
+         for (const cx of (0, rx.g)()) {
+           const xx = cx.getRoot(),
+ ... (182 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163];
+ export const ids = [163, 164];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L4-L6)

```diff
-   8680: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => yf
+   8950: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L32` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L8) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L8-L32)

```diff
-     var bf = If(77),
-       ef = If(1853),
-       Lf = If(1293),
-       nf = If.n(Lf),
-       Ef = If(440),
-       af = If(8693),
-       df = If(1686),
-       sf = If(1845),
-       Df = If(6313),
-       zf = If(1768),
-       uf = If(5414),
-       Xf = If(6316),
-       of = If(2061),
-       Cf = If(6308),
-       wf = If(1299),
-       Uf = If(22),
- ... (9 more removed lines; see GitHub link above)
+     var Kx = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L36-L39` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L12-L13) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L36-L39)

```diff
-         pack: tf,
-         view: If,
-         favourite: bf,
-         notice: ef
+         href: Ex,
+         children: Hx
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L42-L45` → after: `L76-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L76-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L76-L109) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L42-L45)

```diff
-         width: Lf,
-         height: Ef
-       } = af.C.thumb, {
-         live: Df
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: ox,
+           children: xx("aiHelperChatGpt:terms")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: fx,
+           children: xx("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
+     }
+   },
+   8941: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => qx
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L47-L79` → after: `L111-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L111-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L111-L149) · [Before (L47-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L47-L79)

```diff
-       return (0, Qf.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, Qf.jsxs)("div", {
-           className: "ShaderPackCardTile",
-           children: [(0, Qf.jsxs)(sf.LinkPreserveSearch, {
-             to: (0, lf._)(tf.packId),
-             className: "ShaderPackCardLink",
-             children: [Df && (0, Qf.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, af.F)(rf.clientSideServerUrls.s3Url, Df, If, "thumb"),
-               width: Lf,
-               height: Ef,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), Df && (0, Qf.jsx)(Bf.d, {
- ... (17 more removed lines; see GitHub link above)
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, jx.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, jx.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, jx.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, jx.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L81-L91` → after: `L151-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L151-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L151-L205) · [Before (L81-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L81-L91)

```diff
-           }), Df && (0, Qf.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, Qf.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, Qf.jsx)(df.b, {
-                 name: "download"
-               }), (0, Kf.D)(Df.downloads)]
-             }), bf && (0, Qf.jsx)(zf.F, {
-               onClick: bf.onToggle,
-               isLiked: !0 === bf.isFavourite,
-               isLoading: null === bf.isFavourite
+           }), (0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Analytical Cookies"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Help us understand how players use the site by collecting anonymized data (e.g., pages visited)."
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Tracking the number of visitors or identifying popular game features."
+               })
+             })]
+           }), (0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L94` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L208-L222) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L94)

```diff
-         })
+         }), (0, jx.jsx)("h3", {
+           children: "4.3 Managing Cookies"
+         }), (0, jx.jsx)("p", {
+           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
+         }), (0, jx.jsxs)("ul", {
+           children: [(0, jx.jsx)("li", {
+             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
+           }), (0, jx.jsx)("li", {
+             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
+           }), (0, jx.jsx)("li", {
+             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
+           }), (0, jx.jsx)("li", {
+             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+           })]
+         })]
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L101-L106` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L228) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L101-L106)

```diff
-         results: tf,
-         loading: If,
-         failed: bf,
-         onRetry: ef,
-         view: Lf,
-         previewView: Ef
+         allowsPersonalizedAds: Ex
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L108-L122` → after: `L230-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L230-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L230-L309) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L108-L122)

```diff
-       const {
-         t: af
-       } = (0, Of.B)(), df = (0, Af.h)(), sf = Date.now(), Df = null === tf ? 0 : "owned" === tf.kind ? tf.packs.length : tf.page.results.length;
-       return (0, Qf.jsxs)("div", {
-         className: nf()("ShaderPackBrowseResults", {
-           Loading: If && null !== tf
-         }),
-         children: [If && null === tf && (0, Qf.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, Qf.jsx)(kf.d, {})
-         }), bf && (0, Qf.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [af("shaderPackListing:loadFailed"), (0, Qf.jsx)(zf.i, {
-             onClick: ef,
-             children: af("general:tryAgain")
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, jx.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, jx.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, jx.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, jx.jsx)("td", {
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L124-L152` → after: `L311-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L311-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L311-L583) · [Before (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L124-L152)

```diff
-         }), "listing" === (null === tf || void 0 === tf ? void 0 : tf.kind) && Df > 0 && (0, Qf.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: tf.page.results.map((ff => (0, Qf.jsx)(Yf, {
-             pack: {
-               packId: ff.packId,
-               name: ff.name,
-               live: ff
-             },
-             view: Ef,
-             favourite: {
-               isFavourite: df.isFavourite(ff.packId),
-               onToggle: () => {
-                 df.toggle(ff.packId)
-               }
-             }
-           }, ff.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), (0, jx.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, jx.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, jx.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", Kx, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, jx.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, jx.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, jx.jsxs)("ul", {
+           children: [(0, jx.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, jx.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, jx.jsx)("li", {
+ ... (257 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L158-L175` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L590-L591) · [Before (L158-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L158-L175)

```diff
-       return "mine" === ff.section ? "shaderPackListing:noOwnPacks" : (0, lf.B)(ff) ? "general:noResults" : "favourites" === ff.section ? "shaderPackListing:noFavourites" : "general:noResults"
-     }
-     var jf = If(8713);
-     const Rf = 24,
-       Pf = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
- 
-     function yf() {
-       var ff, tf, If, Lf;
-       const {
-         t: kf
-       } = (0, Of.B)(), Kf = (0, sf.useNavigatePreserveSearch)(), Bf = (0, ef.p)(), {
-         userContext: Yf,
-         isUserContextUpdating: Vf
- ... (2 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: Ex
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L177-L283` → after: `L593-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L593-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L593-L683) · [Before (L177-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L177-L283)

```diff
-       (0, bf.useEffect)((() => {
-         Wf(null !== gf && void 0 !== gf ? gf : ""), qf.current && (qf.current.value = null !== gf && void 0 !== gf ? gf : "")
-       }), [gf]);
-       const [pf, Ff] = (0, bf.useState)(null), [Hf, ft] = (0, bf.useState)(!1), [tt, It] = (0, bf.useState)(!1), [bt, et] = (0, bf.useState)(0), Lt = (0, bf.useRef)(0), nt = JSON.stringify(xf), Et = (0, lf.q)();
- 
-       function dt() {
-         null !== Et ? (Kf(Et), Uf.c.set({
-           openEverythingMenuName: Ef.r.SETTINGS,
-           openSettingsCategory: "yD"
-         })) : Kf("/")
-       }
- 
-       function ct(ff) {
-         Zf((tf => {
-           (0, lf.mb)(tf, {
-             ...xf,
- ... (91 more removed lines; see GitHub link above)
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, jx.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, jx.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "What They Collect"
+ ... (75 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L285-L289` → after: `L685-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L685-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L685-L695) · [Before (L285-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L285-L289)

```diff
-               }), Object.keys(Pf).map((ff => (0, Qf.jsx)(zf.db, {
-                 active: xf.section === ff,
-                 onClick: () => {
-                   ct({
-                     section: ff
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "What They Do"
+                 })
+               })]
+             }), (0, jx.jsxs)("tr", {
+               children: [(0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: (0, jx.jsx)("a", {
+                     href: "https://www.anthropic.com/legal/commercial-terms",
+                     children: "Anthropic"
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L303-L313` → after: `L698-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L698-L705) · [Before (L303-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L303-L313)

```diff
-               }), (0, Qf.jsx)(of.d, {
-                 className: "ShaderPackBrowseSearchInput",
-                 placeholderText: kf("shaderPackListing:searchPlaceholder"),
-                 maxLength: af.Q,
-                 defaultValue: Mf,
-                 domRef: qf,
-                 onValueChange: Wf,
-                 onEnter: st
-               }), (0, Qf.jsx)(zf.i, {
-                 onClick: st,
-                 children: kf("general:search")
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L315-L324` → after: `L707-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L707-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L707-L722) · [Before (L315-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L315-L324)

```diff
-             }), !Xt && (0, Qf.jsxs)(zf.db, {
-               className: nf()("ShaderPackBrowseFilterToggle", {
-                 Open: hf
-               }),
-               pressed: hf,
-               onClick: () => {
-                 vf(!hf)
-               },
-               children: [kf("shaderPackListing:filter"), " ", (0, Qf.jsx)(df.b, {
-                 name: hf ? "angle-up" : "angle-down"
+             }), (0, jx.jsxs)("tr", {
+               children: [(0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: (0, jx.jsx)("a", {
+                     href: dx.k,
+                     children: "OpenAI"
+                   })
+                 })
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 17. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L326-L361` → after: `L724-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L724-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L724-L748) · [Before (L326-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L326-L361)

```diff
-             }), (0, Qf.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), Tf.featureFlags.settings.canUseShaderPacks && (0, Qf.jsxs)(zf.q, {
-               onClick: () => {
-                 Kf(lf.cb)
-               },
-               children: [(0, Qf.jsx)(df.b, {
-                 name: "upload"
-               }), " ", kf("shaderPackListing:publish")]
-             })]
-           }), !Xt && hf && (0, Qf.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [lf.D.map((ff => {
-               const tf = (0, lf.j)(xf, ff),
-                 If = kf(lf.R[ff]);
-               return (0, Qf.jsx)(zf.db, {
- ... (20 more removed lines; see GitHub link above)
+             })]
+           })]
+         }), (0, jx.jsx)("h4", {
+           children: "Website Security and Performance"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L363-L377` → after: `L750-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L750-L765) · [Before (L363-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L363-L377)

```diff
-               }, ff)
-             })), ot && (0, Qf.jsx)(zf.db, {
-               className: nf()("ShaderPackBrowseFeature", {
-                 Without: "without" === xf.banned
-               }),
-               active: "with" === xf.banned,
-               pressed: null !== xf.banned,
-               onClick: () => {
-                 const ff = "without" === xf.banned && !Nf.current && (0, lf.u)(xf);
-                 ct({
-                   banned: (0, lf.G)(xf.banned),
-                   ...ff && {
-                     withFeatures: [],
-                     withoutFeatures: []
-                   }
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Provides\xa0website security, performance optimization, and protection against malicious attacks."
+               })
+             })]
+           }), (0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: (0, jx.jsx)("a", {
+                   href: "https://policies.google.com/privacy",
+                   children: "Google reCAPTCHA"
```

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L379-L391` → after: `L767-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L767-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L767-L1068) · [Before (L379-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L379-L391)

```diff
-               },
-               children: (0, Qf.jsxs)("span", {
-                 className: "ShaderPackBrowseFeatureLabel",
-                 children: [(0, Qf.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureReserve",
-                   children: [(0, Qf.jsx)(df.b, {
-                     name: "check"
-                   }), " BANNED"]
-                 }), (0, Qf.jsxs)("span", {
-                   children: [null !== xf.banned && (0, Qf.jsx)(df.b, {
-                     name: "with" === xf.banned ? "check" : "xmark"
-                   }), " BANNED"]
-                 })]
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Protection against malicious attacks."
+               })
+             })]
+           })]
+         }), (0, jx.jsx)("h4", {
+           children: "Advertising Management"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+ ... (286 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L429-L432` → after: `L1075-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L1075-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L1075-L1517) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L429-L432)

```diff
-   },
-   8699: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Ef
+     const ux = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (427 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L434-L437` → after: `L1519-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L1519-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L1519-L1699) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L434-L437)

```diff
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1379),
-       nf = If(1474);
+ 
+     function Ax() {
+       const {
+         countries: xx,
+         subdivisions: Ex
+       } = function(xx) {
+         const Ex = [],
+           Hx = [];
+         for (const [Kx, rx] of Object.entries(ux))
+           if ("bySubdivision" === rx.status) {
+             const Ex = Object.entries(ax).filter((Ex => {
+               let [Hx, rx] = Ex;
+               return Hx.startsWith(`${Kx}-`) && xx(rx)
+             })).map((xx => {
+               let [, Ex] = xx;
+               return Ex.name
+ ... (165 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L441-L442` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L1703) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L441-L442)

```diff
-         item: tf,
-         className: If
+         section: Ex
```

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L444-L452` → after: `L1705-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L1705-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L1705-L1741) · [Before (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L444-L452)

```diff
-       const {
-         t: bf
-       } = (0, Lf.B)();
-       return null === tf.renderId || tf.previewsOutdated ? (0, nf.jsx)("div", {
-         className: ef()("ShaderPackPreviewsNotice", If),
-         children: (0, nf.jsx)("span", {
-           children: bf(null === tf.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsxs)("h3", {
+           children: [Ex, " The AI Helper in the Code Editor"]
+         }), (0, jx.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, jx.jsxs)("ul", {
+           children: [(0, jx.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: dx.k,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, jx.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, jx.jsxs)("li", {
+             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
+               href: dx.o,
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L468-L470` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L1746) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L468-L470)

```diff
-         selected: tf,
-         onSelect: If,
-         imageUrl: bf
+         section: Ex
```

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L474-L484` → after: `L1839-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L1839-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L1839-L2026) · [Before (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L474-L484)

```diff
-       } = (0, nf.B)();
-       return (0, af.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Lf.L.map((ff => {
-           const Lf = bf(ff);
-           return (0, af.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ff === tf,
-             className: ef()("ShaderPackViewOption", {
-               Selected: ff === tf
-             }),
+       } = (0, vx.J)(), Ex = !(0, ox.shouldUseUkPrivacyPolicy)(), Hx = Px.b ? "2.7" : "2.5";
+       return (0, jx.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, jx.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: xx("homePage:privacyPolicy")
+         }), (0, jx.jsx)("p", {
+           children: (0, jx.jsxs)("em", {
+             children: ["Last updated: ", hx.h.toLocaleDateString()]
+           })
+         }), (0, jx.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, jx.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, jx.jsx)("p", {
+           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
+ ... (172 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L486` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L2028) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L486)

```diff
-               If(ff)
+               (0, cx.s)()
```

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L488-L498` → after: `L2030-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/163.js#L2030-L2034) · [Before (L488-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/163.js#L488-L498)

```diff
-             children: [null !== Lf && (0, af.jsx)("img", {
-               src: Lf,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, af.jsx)("span", {
-               className: "SmallTextBold",
-               children: df(Ef.hb[ff])
-             })]
-           }, ff)
-         }))
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, jx.jsx)(Xx, {}), (0, jx.jsx)(Zx.c, {
+           className: "PrivacyPolicyLinks"
+         }), (0, jx.jsx)(Fx, {})]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8705: (ff, tf, If) => {
+   8948: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L9` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/164.js#L6-L13) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/164.js#L6-L9)

```diff
-       e: () => zf,
-       f: () => uf,
-       g: () => Df,
-       h: () => Xf
+       WorldCodeAiChatGptNotice: () => Px,
+       WorldCodeAiDeepSeekNotice: () => hx,
+       WorldCodeAiMistralNotice: () => px,
+       d: () => Bx,
+       h: () => Tx,
+       k: () => cx,
+       m: () => fx,
+       o: () => ox
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L11-L18` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/164.js#L15-L22) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/164.js#L11-L18)

```diff
-     var bf = If(77),
-       ef = If(8693),
-       Lf = If(1827),
-       nf = If(8689),
-       Ef = If(8710),
-       af = If(1299);
-     const df = "shaderPackListingView",
-       sf = "shaderPackListingFilterOpen";
+     var Kx = Hx(1391),
+       rx = Hx(8950),
+       vx = Hx(1482);
+     const Bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       ox = "https://openai.com/policies/terms-of-use/",
+       fx = "https://openai.com/policies/privacy-policy/",
+       cx = "https://openai.com/enterprise-privacy/",
+       Tx = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L21-L33` → after: `L25-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/164.js#L25-L36) · [Before (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/164.js#L21-L33)

```diff
-       var ff;
-       const [tf, If] = (0, Ef.d)(df, ef.L[0]);
-       return [null !== (ff = ef.L.find((ff => ff === tf))) && void 0 !== ff ? ff : ef.L[0], If]
-     }
- 
-     function zf() {
-       (0, bf.useEffect)((() => () => {
-         window.location.pathname.startsWith(nf.U) || (0, nf.n)()
-       }), [])
-     }
- 
-     function uf() {
-       return (0, Ef.d)(sf, !1)
+       const {
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: cx,
+           children: xx("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: Tx,
+           children: xx("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L38-L113` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/164.js#L41-L48) · [Before (L38-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/164.js#L38-L113)

```diff
-         userContext: ff,
-         isUserContextUpdating: tf
-       } = (0, af.c)(), [If, ef] = (0, bf.useState)(null), nf = (0, bf.useRef)(new Set);
- 
-       function Ef(ff, tf) {
-         ef((If => {
-           const bf = new Set(If);
-           return tf ? bf.add(ff) : bf.delete(ff), bf
-         }))
-       }
-       return (0, bf.useEffect)((() => {
-         if (tf) return;
-         let If = !1;
-         return Lf.d.getFavouriteShaderPacks(ff).then((ff => {
-           If || ef(new Set(ff))
-         })).catch((ff => {
- ... (60 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("superBotXd:deepSeekNotice"), " ", (0, vx.jsx)(rx.d, {
+           href: Bx,
+           children: xx("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L239-L378` → after: `L53-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L53-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/164.js#L53-L63) · [Before (L239-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/164.js#L239-L378)

```diff
-         pending: nf
-       } = ff;
-       if (null === ff.brokenError || nf && !nf.error || Lf.push({
-           tone: "warning",
-           text: ef("shaderPackListing:ownerBroken"),
-           detail: ff.brokenError
-         }), null !== nf && void 0 !== nf && nf.error) Lf.push({
-         tone: "warning",
-         text: ef(tf ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, bf.q)(nf.error) ? null : nf.error
-       });
-       else if (nf) {
-         const ff = null === nf.renderNotBefore ? 0 : nf.renderNotBefore - If,
-           bf = String(Math.ceil(ff / 6e4)),
-           Ef = ef(tf ? ff > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ff > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: bf
- ... (124 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: ox,
+           children: xx("aiHelperChatGpt:terms")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: fx,
+           children: xx("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165];
+ export const ids = [164, 165, 686];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L4-L6)

```diff
-   42426: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       ShaderPackCategory: () => et
+   8950: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L8-L61` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L8) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L8-L61)

```diff
-     var bf = If(77),
-       ef = If(1768),
-       Lf = If(1379),
-       nf = If(99),
-       Ef = If(8747),
-       af = If(998),
-       df = If(5175),
-       sf = If(8794),
-       Df = If(8783),
-       zf = If(5194),
-       uf = If(8792),
-       Xf = If(5201),
-       of = If(8689),
-       Cf = If(8814),
-       wf = If(4573),
-       Uf = If(7177),
- ... (38 more removed lines; see GitHub link above)
+     var Kx = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L65-L71` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L12-L13) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L65-L71)

```diff
-         value: tf,
-         onChange: If,
-         busy: bf,
-         presetsDisabled: ef,
-         onlyNone: Lf,
-         ownPackName: nf,
-         t: Ef
+         href: Ex,
+         children: Hx
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L73-L96` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L15-L23) · [Before (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L73-L96)

```diff
-       const af = rf.map((ff => {
-         const tf = lf[ff];
-         return {
-           value: ff,
-           label: (0, Kf.jsxs)(Kf.Fragment, {
-             children: [(0, Kf.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: Ef(tf.title)
-             }), (0, Kf.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === ff && null !== nf ? (0, Uf.j)(Ef, "shaderPack:customSubtitlePack", {
-                 name: nf
-               }) : Ef(tf.subtitle)
-             })]
-           }),
-           disabled: bf || Lf && "none" !== ff || (0, uf.isShaderPackPreset)(ff) && ef
- ... (8 more removed lines; see GitHub link above)
+       return (0, Kx.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Ex,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Hx, " ", (0, Kx.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L99-L106` → after: `L26-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L26-L45) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L99-L106)

```diff
-     var Qf = If(8736),
-       Yf = If(1853),
-       Af = If(1845),
-       Sf = If(22),
-       Vf = If(2412),
-       jf = If(1975),
-       Rf = If(109),
-       Pf = If(37541);
+   },
+   8948: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       WorldCodeAiChatGptNotice: () => Px,
+       WorldCodeAiDeepSeekNotice: () => hx,
+       WorldCodeAiMistralNotice: () => px,
+       d: () => Bx,
+       h: () => Tx,
+       k: () => cx,
+       m: () => fx,
+       o: () => ox
+     });
+     var Kx = Hx(1391),
+       rx = Hx(8950),
+       vx = Hx(1482);
+     const Bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L110-L112` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L49-L59) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L110-L112)

```diff
-         gameState: ff
-       } = (0, Sf.m)(["gameState"]);
-       return "landingPage" === ff || "studio" === ff ? "inPlace" : nf.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: cx,
+           children: xx("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: Tx,
+           children: xx("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L212-L222` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L65) · [Before (L212-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L212-L222)

```diff
-       } = ff;
-       const df = function(ff, tf, If, bf, ef) {
-           const Lf = (0, sf.storedPackOutcome)(ff, ef);
-           return "none" === Lf.kind ? "noCompiler" === Lf.reason ? tf ? "checking" : "noCompiler" : "presetOff" === Lf.reason ? (0, sf.shaderPackNeedsCheck)(ff, ef) ? Of(tf, If) : "failedRecheck" : "otherApiVersion" === Lf.reason ? "wrongApiVersion" : "failed" : (0, Jf.f)() ? "ha … [truncated]
-         }(bf, ef, Lf, nf, Ef),
-         zf = "failed" === df || "failedRecheck" === df,
-         uf = zf || "wrongApiVersion" === df || "noCompiler" === df,
-         Xf = "ready" === df || "readyAfterReload" === df,
-         of = Xf ? bf.validation.offInStrict : [],
-         Cf = zf ? (0, Df.d)(bf.validation) : null,
-         wf = null !== (tf = null === Cf || void 0 === Cf ? void 0 : Cf.warnings) && void 0 !== tf ? tf : Xf && null !== (If = bf.validation.warnings) && void 0 !== If ? If : [];
+       } = (0, Kx.J)();
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L224-L534` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L67-L69) · [Before (L224-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L224-L534)

```diff
-         children: [(0, Kf.jsxs)("div", {
-           className: Gf()("ShaderPackStatus", {
-             Ready: "ready" === df,
-             Failed: uf
-           }),
-           children: ["ready" === df && (0, Kf.jsx)(xf.b, {
-             name: "circle-check"
-           }), uf && (0, Kf.jsx)(xf.b, {
-             name: "triangle-exclamation"
-           }), "harnessBuild" === df ? (0, Jf.d)() : af(gf(df, bf, !0 === (null === Cf || void 0 === Cf ? void 0 : Cf.forWarnings)), {
-             packVersion: String(bf.manifest.apiVersion),
-             version: String(Zf.c)
-           })]
-         }), Cf && (0, Kf.jsx)(Mf.e, {
-           diagnostics: Cf.errors,
-           more: bf.validation.moreErrors,
- ... (295 more removed lines; see GitHub link above)
+         children: [xx("superBotXd:deepSeekNotice"), " ", (0, vx.jsx)(rx.d, {
+           href: Bx,
+           children: xx("superBotXd:deepSeekPrivacyPolicy")
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L539-L543` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L74-L75) · [Before (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L539-L543)

```diff
-     function af(ff) {
-       let {
-         className: tf,
-         label: If,
-         diagnostics: ef,
+     function Px() {
+       const {
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L545-L554` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/165.js#L77-L84) · [Before (L545-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/165.js#L545-L554)

```diff
-       } = ff;
-       return 0 === ef.length ? null : (0, Lf.jsxs)(Lf.Fragment, {
-         children: [(0, Lf.jsxs)("div", {
-           className: tf,
-           children: [(0, Lf.jsx)(bf.b, {
-             name: "triangle-exclamation"
-           }), " ", nf(If)]
-         }), (0, Lf.jsx)(Ef, {
-           diagnostics: ef,
-           t: nf
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: ox,
+           children: xx("aiHelperChatGpt:terms")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: fx,
+           children: xx("aiHelperChatGpt:privacyPolicy")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/166.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   37142: (ff, tf, If) => {
-     If.d(tf, {
-       startHarnessShaderPack: () => Df
+   8955: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L16` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/166.js#L8-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/166.js#L8-L16)

```diff
-     var bf = If(8693),
-       ef = If(5184),
-       Lf = If(8776),
-       nf = If(8747),
-       Ef = If(5179),
-       af = If(5163),
-       df = If(5205),
-       sf = If(8783);
-     async function Df(ff, tf) {
+     var Kx = Hx(1391),
+       rx = Hx(1482);
+ 
+     function vx() {
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L176` → after: `L13-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L13-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/166.js#L13-L240) · [Before (L18-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/166.js#L18-L176)

```diff
-         stored: If,
-         info: Df
-       } = await async function(ff, tf) {
-         const If = await async function(ff) {
-           const tf = await fetch(ff);
-           if (!tf.ok) throw new Error(`Couldn't fetch the shader pack at ${ff}: HTTP ${tf.status}`);
-           const If = await tf.json();
-           if (!(0, bf.m)(If)) throw new Error(`The shader pack at ${ff} isn't a shader pack listing source`);
-           return If
-         }(ff);
-         if (!(0, Ef.g)(If.apiVersion)) throw new Error(`The pack is for shader pack API version ${If.apiVersion}; this build runs version ${Ef.c}`);
-         const af = {
-             manifest: {
-               apiVersion: If.apiVersion,
-               name: If.name,
-               author: If.author,
- ... (143 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, Kx.J)();
+       return (0, rx.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, rx.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: xx("homePage:termsOfService")
+         }), (0, rx.jsx)("p", {
+           children: (0, rx.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, rx.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, rx.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, rx.jsx)("p", {
+ ... (212 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 303];
+ export const ids = [167];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/167.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/167.js#L4-L7)

```diff
-   41808: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => zf,
-       installListedShaderPack: () => Df
+   8960: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => hx
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L9-L45` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/167.js#L8-L29) · [Before (L9-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/167.js#L9-L45)

```diff
-     var bf = If(8693),
-       ef = If(5184),
-       Lf = If(1387),
-       nf = If(8747),
-       Ef = If(5179),
-       af = If(5175),
-       df = If(8794),
-       sf = If(8783);
-     async function Df(ff) {
-       const tf = await (0, nf.loadPageShaderPackCompiler)();
-       if (null === tf) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const If = await zf(ff, tf);
-       return "failed" === If.kind ? If : await (0, df.saveShaderPack)(If.stored, tf) ? ((0, af.e)(), If) : {
- ... (21 more removed lines; see GitHub link above)
+     var Kx = Hx(1781),
+       rx = Hx(76),
+       vx = Hx(127),
+       Bx = Hx(1857),
+       ox = Hx(450),
+       fx = Hx(452),
+       cx = Hx(2275);
+     const Tx = new URL(ox.q[fx.c.PRODUCTION]).origin;
+     var px = Hx(1482);
+ 
+     function hx() {
+       const xx = (0, Bx.w)();
+       return (0, rx.useEffect)((() => {
+         const Ex = vx.currentUrl.getSearchParam("code");
+         vx.currentUrl.removeSearchParam("code"), null === Ex && (console.error("No authorization code found in the URL"), window.close());
+         const Hx = {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L47-L81` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/167.js#L31-L39) · [Before (L47-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/167.js#L47-L81)

```diff
-       }(ff);
-       if (null === If) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: nf,
-         keepCircleShadows: af
-       } = If;
-       if (!(0, Ef.g)(nf)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const Df = (0, ef.v)(If.files);
-       if ("string" === typeof Df) return console.error(`A listed shader pack breaks the pack rules: ${Df}`), {
-         kind: "failed",
- ... (19 more removed lines; see GitHub link above)
+         var rx;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, px.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, px.jsx)(Kx.d, {
+           showFace: !0,
+           loading: !0
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L83-L270` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/167.js#L41) · [Before (L83-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/167.js#L83-L270)

```diff
-       }
-     }
-   },
-   53214: (ff, tf, If) => {
-     If.d(tf, {
-       followListingUpdates: () => Xf
-     });
-     var bf = If(125),
-       ef = If(22),
-       Lf = If(1827),
-       nf = If(1303),
-       Ef = If(8747),
-       af = If(5179),
-       df = If(5175),
-       sf = If(41808),
-       Df = If(8794),
- ... (172 more removed lines; see GitHub link above)
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L309` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L4-L309)

```diff
-   8814: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Xf,
-       i: () => rf,
-       k: () => of,
-       m: () => Jf
-     });
-     var bf = If(77),
-       ef = If(8821),
-       Lf = If(6115),
-       nf = If(1651),
-       Ef = If(4573),
-       af = If(1293),
-       df = If.n(af),
-       sf = If(1641),
-       Df = If(2142),
- ... (290 more removed lines; see GitHub link above)
+   8963: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L313-L316` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L8-L11) · [Before (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L313-L316)

```diff
-     var bf = If(77),
-       ef = If(1853),
-       Lf = If(8693),
-       nf = If(429),
+     var Kx = Hx(76),
+       rx = Hx(1857),
+       vx = Hx(1311),
+       Bx = Hx.n(vx),
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L318-L319` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L13-L14) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L318-L319)

```diff
-       af = If(1879),
-       df = If(1776),
+       fx = Hx(8978),
+       cx = Hx(1700),
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L321-L340` → after: `L16-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L16-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L16-L33) · [Before (L321-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L321-L340)

```diff
-       Df = If(1768),
-       zf = If(1651),
-       uf = If(1954),
-       Xf = If(4472),
-       of = If(5019),
-       Cf = If(6308),
-       wf = If(1299),
-       Uf = If(1827),
-       Jf = If(99),
-       rf = If(1379);
-     const Tf = If.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
-     var Of = If(1293),
-       kf = If.n(Of),
-       Kf = If(1686),
-       lf = If(1641),
-       Bf = If(8689),
- ... (4 more removed lines; see GitHub link above)
+       px = Hx(6455),
+       hx = Hx(1772),
+       Px = Hx(5038),
+       Zx = Hx(6458),
+       jx = Hx(2105),
+       Yx = Hx(6449),
+       Sx = Hx(1326),
+       dx = Hx(25),
+       Gx = Hx(1834),
+       ux = Hx(1404),
+       ax = Hx(113),
+       Rx = Hx(1391),
+       tx = Hx(1781),
+       Ax = Hx(444),
+       bx = Hx(8972),
+       Qx = Hx(8986),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L344-L346` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L37-L40) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L344-L346)

```diff
-         details: tf,
-         owner: If,
-         onChanged: ef
+         pack: Ex,
+         view: Hx,
+         favourite: Kx,
+         notice: rx
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L525-L526` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L45-L46) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L525-L526)

```diff
-       } = Lf.C.large, of = (0, Lf.F)(zf, tf, nf, "large"), {
-         renderVersion: Cf
+       } = fx.w.thumb, {
+         live: px
```

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L528-L547` → after: `L48-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L48-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L48-L61) · [Before (L528-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L528-L547)

```diff
-       return (0, Qf.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, Qf.jsx)(hf.b, {
-           selected: nf,
-           onSelect: ff => {
-             Ef(ff), df(!1)
-           },
-           imageUrl: ff => (0, Lf.F)(zf, tf, ff, "thumb")
-         }), (0, Qf.jsxs)("div", {
-           className: "ShaderPackPreviewStage",
-           children: [!af && (0, Qf.jsxs)("button", {
-             type: "button",
-             className: "ShaderPackPreviewMain",
-             title: null === Cf ? void 0 : If("shaderPackListing:fullSize"),
-             disabled: null === Cf,
-             onClick: () => {
- ... (4 more removed lines; see GitHub link above)
+       return (0, wx.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, wx.jsxs)(nx.b, {
+           level: 3,
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: [(0, wx.jsxs)(Tx.LinkPreserveSearch, {
+             to: (0, bx.ib)(Ex.packId),
+             className: "ShaderPackCardLink",
+             children: [px && (0, wx.jsx)("img", {
+               className: "ShaderPackCardImage",
+               src: (0, fx.z)(ux.clientSideServerUrls.s3Url, px, Hx, "thumb"),
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L550` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L64-L65) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L550)

```diff
-               alt: If(Bf.hb[nf]),
+               loading: "lazy",
+               alt: "",
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L552` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L67) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L552)

```diff
-             }), (0, Qf.jsx)(mf.d, {
+             }), px && (0, wx.jsx)(Qx.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L580-L587` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L99) · [Before (L580-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L580-L587)

```diff
-         }), sf && (0, Qf.jsx)(Nf, {
-           fullUrl: (0, Lf.F)(zf, tf, nf, "full"),
-           largeUrl: of,
-           alt: If(Bf.hb[nf]),
-           onClose: () => {
-             Df(!1)
-           }
-         })]
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L593-L630` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L106-L111) · [Before (L593-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L593-L630)

```diff
-         fullUrl: tf,
-         largeUrl: If,
-         alt: ef,
-         onClose: Lf
-       } = ff;
-       const nf = (0, bf.useRef)(null);
-       return (0, jf.r)("popup", nf, Lf), (0, bf.useEffect)((() => {
-         function ff(ff) {
-           "Escape" === ff.key && (ff.stopPropagation(), Lf())
-         }
-         return window.addEventListener("keydown", ff, !0), () => {
-           window.removeEventListener("keydown", ff, !0)
-         }
-       }), [Lf]), (0, Sf.createPortal)((0, Qf.jsxs)("div", {
-         ref: nf,
-         className: "ShaderPackFullSize",
- ... (22 more removed lines; see GitHub link above)
+         results: Ex,
+         loading: Hx,
+         failed: Kx,
+         onRetry: rx,
+         view: vx,
+         previewView: ox
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L634-L706` → after: `L115-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L115-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L115-L157) · [Before (L634-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L634-L706)

```diff
-       } = (0, rf.B)(), [Ef, af] = (0, bf.useState)(50), df = (0, bf.useRef)(!1), sf = (0, bf.useRef)(null), {
-         width: Df,
-         height: zf
-       } = Lf.C.large;
- 
-       function uf(ff) {
-         af((tf => (0, Vf.d)(tf + ff, 0, 100)))
-       }
- 
-       function Xf(ff) {
-         const tf = ff.currentTarget.getBoundingClientRect();
-         af((0, Vf.d)((ff.clientX - tf.left) / tf.width * 100, 0, 100))
-       }
-       return (0, Rf.c)(sf, {
-         adjust: ff => {
-           uf(ff * Gf)
- ... (57 more removed lines; see GitHub link above)
+       } = (0, Rx.J)(), cx = (0, Fx.k)(), Tx = Date.now(), px = null === Ex ? 0 : "owned" === Ex.kind ? Ex.packs.length : Ex.page.results.length;
+       return (0, wx.jsxs)("div", {
+         className: Bx()("ShaderPackBrowseResults", {
+           Loading: Hx && null !== Ex
+         }),
+         children: [Hx && null === Ex && (0, wx.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, wx.jsx)(tx.d, {})
+         }), Kx && (0, wx.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [fx("shaderPackListing:loadFailed"), (0, wx.jsx)(hx.f, {
+             onClick: rx,
+             children: fx("general:tryAgain")
+           })]
+         }), "listing" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind) && px > 0 && (0, wx.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L712-L820` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L163) · [Before (L712-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L712-L820)

```diff
-       let {
-         side: tf,
-         onClick: If,
-         children: bf
-       } = ff;
-       return (0, Qf.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${tf}`,
-         onClick: If,
-         children: (0, Qf.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: bf
-         })
-       })
-     }
-     var Mf = If(8814),
- ... (93 more removed lines; see GitHub link above)
+       return "mine" === xx.section ? "shaderPackListing:noOwnPacks" : (0, bx.z)(xx) ? "general:noResults" : "favourites" === xx.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L824` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L173) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L824)

```diff
-       var ff;
+       var xx, Ex, Hx, vx;
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L827-L829` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L176) · [Before (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L827-L829)

```diff
-       } = (0, rf.B)(), If = (0, sf.useNavigatePreserveSearch)(), {
-         packId: Lf
-       } = (0, ef.x)(), {
+       } = (0, Rx.J)(), Ax = (0, Tx.useNavigatePreserveSearch)(), Qx = (0, rx.r)(), {
```

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L832` → after: `L179-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L179-L185) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L832)

```diff
-       } = (0, wf.c)(), [zf, Xf] = (0, bf.useState)(null), [of, Jf] = (0, bf.useState)(null), [Tf, Of] = (0, bf.useState)(0), kf = (0, bf.useRef)(0);
+       } = (0, Sx.c)(), [qx, lx] = (0, Fx.i)(), [yx, Ux] = (0, Fx.h)(), kx = (0, Kx.useRef)(!1), [Mx, Jx] = (0, px.s)(), ex = (0, bx.N)(Mx), [mx, Lx] = (0, Kx.useState)(null !== (xx = ex.searchQuery) && void 0 !== xx ? xx : ""), Ox = (0, Kx.useRef)(null), {
+         searchQuery: Wx
+       } = ex;
+       (0, Kx.useEffect)((() => {
+         Lx(null !== Wx && void 0 !== Wx ? Wx : ""), Ox.current && (Ox.current.value = null !== Wx && void 0 !== Wx ? Wx : "")
+       }), [Wx]);
+       const [ix, zx] = (0, Kx.useState)(null), [Nx, Cx] = (0, Kx.useState)(!1), [sx, xE] = (0, Kx.useState)(!1), [EE, HE] = (0, Kx.useState)(0), KE = (0, Kx.useRef)(0), rE = JSON.stringify(ex), vE = (0, bx.r)();
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L835-L836` → after: `L188-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L188-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L188-L212) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L835-L836)

```diff
-         var ff;
-         null !== (ff = (0, sf.getPreviousLocation)()) && void 0 !== ff && ff.startsWith(Bf.U) ? If(-1) : If(Bf.U)
+         null !== vE ? (Ax(vE), dx.d.set({
+           openEverythingMenuName: ox.l.SETTINGS,
+           openSettingsCategory: "qh"
+         })) : Ax("/")
+       }
+ 
+       function oE(xx) {
+         Jx((Ex => {
+           (0, bx.wb)(Ex, {
+             ...ex,
+             pageNumber: 1,
+             ...xx
+           })
+         }))
+       }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L838-L840` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L214-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L214-L238) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L838-L840)

```diff
-         if (Ef || void 0 === Lf) return;
-         const ff = ++kf.current;
-         Jf(null), Uf.d.getShaderPack(nf, Lf).then((tf => {
+         if (Dx) return;
+         const xx = ++KE.current,
+           Ex = JSON.parse(rE);
+         Cx(!0), xE(!1), async function(xx) {
+           if ("mine" === xx.section) return {
+             kind: "owned",
+             packs: await Gx.d.getOwnedShaderPacks(nx)
+           };
+           const Ex = "favourites" === xx.section,
+             Hx = Ex && (0, bx.t)(xx),
+             Kx = await Gx.d.getShaderPacks(nx, {
+               sort: Ex ? bx.g : xx.sort,
+               features: Hx ? [] : xx.withFeatures,
+               withoutFeatures: Hx ? [] : xx.withoutFeatures,
+               searchQuery: xx.searchQuery,
+               pageNumber: xx.pageNumber,
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L843-L845` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L241-L243) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L843-L845)

```diff
-           kf.current === ff && (console.error("Failed to get the shader pack", tf), Xf(null), Jf({
-             error: tf
-           }))
+           KE.current === xx && (console.error("Failed to get shader packs", Ex), zx(null), xE(!0))
+         })).finally((() => {
+           KE.current === xx && Cx(!1)
```

#### 20. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L848-L930` → after: `L246-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L246-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L246-L256) · [Before (L848-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L848-L930)

```diff
-       const lf = () => {
-           Of((ff => ff + 1))
-         },
-         Yf = (null === zf || void 0 === zf ? void 0 : zf.packId) === Lf ? zf : null,
-         Sf = (0, yf.h)(),
-         Vf = Ff(null !== (ff = null === Yf || void 0 === Yf ? void 0 : Yf.live) && void 0 !== ff ? ff : null),
-         jf = null !== Yf && void 0 !== Yf && Yf.live ? (0, Qf.jsx)(tt, {
-           item: Yf.live,
-           favourites: Sf,
-           packUse: Vf
-         }) : null;
-       return (0, Qf.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== Yf && (0, Qf.jsx)(uf.b, {
-           meta: (0, af.ab)(Yf.name)
-         }), (0, Qf.jsx)(Df.e, {
- ... (67 more removed lines; see GitHub link above)
+       const [cE, TE] = (0, Kx.useState)(null), pE = null !== (Hx = null === (vx = ("listing" === (null === ix || void 0 === ix ? void 0 : ix.kind) ? ix.page.results : (null !== (Ex = null === ix || void 0 === ix ? void 0 : ix.packs) && void 0 !== Ex ? Ex : []).flatMap((xx => xx.l … [truncated]
+       (0, Kx.useEffect)((() => {
+         null !== pE && TE(pE)
+       }), [pE]);
+       const hE = "mine" === ex.section,
+         PE = (0, bx.x)(nx),
+         ZE = xx => {
+           "explore" !== ex.section && (xx.stopPropagation(), xx.preventDefault(), oE({
+             section: "explore"
+           }))
+         };
```

#### 21. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L932-L935` → after: `L258-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L258-L261) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L932-L935)

```diff
-         className: "ShaderPackFacts",
-         children: [tf.description && (0, Qf.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: tf.description
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, wx.jsx)(hx.c, {
+           onClick: BE,
+           children: tx(null === vE ? "homePage:backToGames" : "shaderPackListing:backToSettings")
```

#### 22. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L937-L952` → after: `L263-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L263-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L263-L288) · [Before (L937-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L937-L952)

```diff
-           className: "ShaderPackFeatureList",
-           children: [(null !== If || null !== df) && (0, Qf.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== If ? (0, Qf.jsxs)(Qf.Fragment, {
-               children: [(0, Qf.jsx)(Xf.e, {
-                 playerSocialPreview: If,
-                 showLocation: !1,
-                 linkToProfile: !0
-               }), null !== df && (0, Qf.jsx)("a", {
-                 className: "ShaderPackBloxdhubLogo",
-                 href: df,
-                 target: "_blank",
-                 rel: "noopener noreferrer",
-                 children: (0, Qf.jsx)("img", {
-                   src: Tf,
-                   alt: Lf.c
+           className: "ShaderPackBrowseHeader",
+           children: [(0, wx.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, wx.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: tx("shaderPackListing:title")
+             }), (0, wx.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, wx.jsx)("div", {
+                 className: Bx()("ShaderPackBrowseSort", {
+                   Active: "explore" === ex.section
+                 }),
+                 onMouseDownCapture: ZE,
+                 onTouchEndCapture: ZE,
+                 children: (0, wx.jsx)(Px.d, {
+                   options: fx.A.map((xx => ({
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L955-L962` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L320-L329) · [Before (L955-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L955-L962)

```diff
-             }) : (0, Qf.jsxs)("a", {
-               className: "ShaderPackBloxdhubName",
-               href: df,
-               target: "_blank",
-               rel: "noopener noreferrer",
-               children: [Lf.c, (0, Qf.jsx)("img", {
-                 src: Tf,
-                 alt: ""
+             }), !hE && (0, wx.jsxs)(hx.ab, {
+               className: Bx()("ShaderPackBrowseFilterToggle", {
+                 Open: yx
+               }),
+               pressed: yx,
+               onClick: () => {
+                 Ux(!yx)
+               },
+               children: [tx("shaderPackListing:filter"), " ", (0, wx.jsx)(cx.c, {
+                 name: yx ? "angle-up" : "angle-down"
```

#### 24. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L964-L992` → after: `L331-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L331-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L331-L339) · [Before (L964-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L964-L992)

```diff
-             })
-           }), Bf.D.filter((ff => tf.features.includes(ff))).map((ff => (0, Qf.jsx)(sf.LinkPreserveSearch, {
-             className: "ShaderPackFeature",
-             to: (0, Bf.Q)(ff),
-             children: Ef(Bf.R[ff])
-           }, ff)))]
-         }), ef, (0, Qf.jsxs)("dl", {
-           className: "ShaderPackFactList",
-           children: [(0, Qf.jsxs)("div", {
-             children: [(0, Qf.jsx)("dt", {
-               children: Ef("shaderPackListing:downloads")
-             }), (0, Qf.jsx)("dd", {
-               children: (0, nf.D)(tf.downloads)
-             })]
-           }), (0, Qf.jsx)(bt, {
-             label: Ef("shaderPackListing:updated"),
- ... (13 more removed lines; see GitHub link above)
+             }), (0, wx.jsx)("div", {
+               className: "ShaderPackBrowseSpace"
+             }), ax.featureFlags.settings.canUseShaderPacks && (0, wx.jsxs)(hx.m, {
+               onClick: () => {
+                 Ax(bx.mb)
+               },
+               children: [(0, wx.jsx)(cx.c, {
+                 name: "upload"
+               }), " ", tx("shaderPackListing:publish")]
```

#### 25. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L994-L999` → after: `L341-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L341-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L341-L396) · [Before (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L994-L999)

```diff
-           }), (0, Qf.jsxs)("div", {
-             children: [(0, Qf.jsx)("dt", {
-               children: Ef("shaderPackListing:size")
-             }), (0, Qf.jsx)("dd", {
-               children: Ef("shaderPackListing:sizeValue", {
-                 kilobytes: String((0, Bf.S)(tf.sourceBytes))
+           }), !hE && yx && (0, wx.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [bx.G.map((xx => {
+               const Ex = (0, bx.k)(ex, xx),
+                 Hx = tx(bx.Y[xx]);
+               return (0, wx.jsx)(hx.ab, {
+                 className: Bx()("ShaderPackBrowseFeature", {
+                   Without: "without" === Ex
+                 }),
+                 active: "with" === Ex,
+                 pressed: null !== Ex,
+                 onClick: () => {
+                   kx.current = !0, oE((0, bx.ub)(ex, xx))
+                 },
+                 children: (0, wx.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (40 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1042` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L435) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1042)

```diff
-   8699: (ff, tf, If) => {
+   8986: (xx, Ex, Hx) => {
```

#### 27. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1044` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L437) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1044)

```diff
-       d: () => Ef
+       e: () => ox
```

#### 28. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1046` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L439) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1046)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 29. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1048-L1049` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L441-L442) · [Before (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1048-L1049)

```diff
-       Lf = If(1379),
-       nf = If(1474);
+       vx = Hx(1391),
+       Bx = Hx(1482);
```

#### 30. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1058` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L451) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1058)

```diff
-       } = (0, Lf.B)();
+       } = (0, vx.J)();
```

#### 31. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1067` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L460) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1067)

```diff
-   8713: (ff, tf, If) => {
+   9e3: (xx, Ex, Hx) => {
```

#### 32. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1069` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L462) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1069)

```diff
-       b: () => df
+       e: () => cx
```

#### 33. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1071` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L464) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1071)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 34. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1073-L1076` → after: `L466-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L466-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L466-L469) · [Before (L1073-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1073-L1076)

```diff
-       Lf = If(8693),
-       nf = If(1379),
-       Ef = If(8689),
-       af = If(1474);
+       vx = Hx(8978),
+       Bx = Hx(1391),
+       ox = Hx(8972),
+       fx = Hx(1482);
```

#### 35. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1086` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L479) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1086)

```diff
-       } = (0, nf.B)();
+       } = (0, Bx.J)();
```

#### 36. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1089` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L482) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1089)

```diff
-         children: Lf.L.map((ff => {
+         children: vx.K.map((xx => {
```

#### 37. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1107` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/168.js#L500) · [Before (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/168.js#L1107)

```diff
-               children: df(Ef.hb[ff])
+               children: cx(ox.tb[xx])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169, 170, 176];
+ export const ids = [169];
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/169.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/169.js#L4-L11)

```diff
-   8792: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       SHADER_PACK_PRESETS: () => Ef,
-       isShaderPackPreset: () => af,
-       loadShaderPackPreset: () => df,
-       toStoredPreset: () => sf,
-       turnOffFailedPreset: () => zf,
-       withCurrentPreset: () => Df
+   8991: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => hx,
+       h: () => Px,
+       i: () => px,
+       k: () => Zx
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L13-L22` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/169.js#L11-L36) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/169.js#L13-L22)

```diff
-     var bf = If(8742),
-       ef = If(8794),
-       Lf = If(5194),
-       nf = If(1204);
-     const Ef = ["low", "high", "ultra"];
- 
-     function af(ff) {
-       return Ef.includes(ff)
-     }
-     async function df(ff) {
+     var Kx = Hx(76),
+       rx = Hx(8978),
+       vx = Hx(1834),
+       Bx = Hx(8972),
+       ox = Hx(8996),
+       fx = Hx(1326);
+     const cx = "shaderPackListingView",
+       Tx = "shaderPackListingFilterOpen";
+ 
+     function px() {
+       var xx;
+       const [Ex, Hx] = (0, ox.c)(cx, rx.K[0]);
+       return [null !== (xx = rx.K.find((xx => xx === Ex))) && void 0 !== xx ? xx : rx.K[0], Hx]
+     }
+ 
+     function hx() {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L24-L26` → after: `L38-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L38-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/169.js#L38-L270) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/169.js#L24-L26)

```diff
-         PRESET_SOURCES: tf
-       } = await If.e(244).then((() => If(37129)));
-       return (0, bf.e)(tf[ff])
+         userContext: xx,
+         isUserContextUpdating: Ex
+       } = (0, fx.c)(), [Hx, rx] = (0, Kx.useState)(null), Bx = (0, Kx.useRef)(new Set);
+ 
+       function ox(xx, Ex) {
+         rx((Hx => {
+           const Kx = new Set(Hx);
+           return Ex ? Kx.add(xx) : Kx.delete(xx), Kx
+         }))
+       }
+       return (0, Kx.useEffect)((() => {
+         if (Ex) return;
+         let Hx = !1;
+         return vx.d.getFavouriteShaderPacks(xx).then((xx => {
+           Hx || rx(new Set(xx))
+         })).catch((xx => {
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L31-L35` → after: `L349-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L349-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/169.js#L349-L365) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/169.js#L31-L35)

```diff
-         ...(0, ef.toStoredShaderPack)(ff, tf),
-         preset: If
-       }
-     }
-     async function Df(ff, tf) {
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
+     }
+     const jx = "Bloxdhub",
+       Yx = "https://bloxdhub.com/shaders";
+ 
+     function Sx(xx) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+     }
+     const dx = "Screenshot generation failed.",
+       Gx = "Its screenshots couldn't be generated:";
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L37-L487` → after: `L367-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/169.js#L367-L379) · [Before (L37-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/169.js#L37-L487)

```diff
-       if (!af(ff.preset)) return ff;
-       let bf;
-       try {
-         bf = sf(await df(ff.preset), null, ff.preset)
-       } catch (Df) {
-         return console.error(`Failed to load shader pack preset ${ff.preset}`, Df), ff
-       }
-       const Lf = null === (If = ff.validation) || void 0 === If ? void 0 : If.failedInGame,
-         Ef = void 0 !== Lf && (!0 === Lf || Lf.clientBuild !== (0, nf.f)());
-       return uf(ff, bf) && !Ef ? ff : await (0, ef.replaceShaderPack)(ff, bf, tf) ? bf : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ff)
-     }
-     async function zf(ff) {
-       var tf;
-       const If = await (0, Lf.e)(!0);
-       af(ff.preset) && (null === If || void 0 === If ? void 0 : If.preset) === ff.preset && !0 === (null === (tf = If.validation) || void 0 === tf ? void 0 : tf.ok) && uf(If, ff) && await (0, ef.replaceShaderPack)(If, {
-         ...If,
- ... (435 more removed lines; see GitHub link above)
+       return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
+     }
+ 
+     function ax(xx, Ex) {
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L2)

```diff
- export const ids = [170, 176];
+ export const ids = [170];
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   8792: (ff, tf, If) => {
+   42621: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => Ef,
-       isShaderPackPreset: () => af,
-       loadShaderPackPreset: () => df,
-       toStoredPreset: () => sf,
-       turnOffFailedPreset: () => zf,
-       withCurrentPreset: () => Df
+       ShaderPackCategory: () => HE
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L13-L17` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L8-L25) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L13-L17)

```diff
-     var bf = If(8742),
-       ef = If(8794),
-       Lf = If(5194),
-       nf = If(1204);
-     const Ef = ["low", "high", "ultra"];
+     var Kx = Hx(76),
+       rx = Hx(1772),
+       vx = Hx(1391),
+       Bx = Hx(113),
+       ox = Hx(9037),
+       fx = Hx(982),
+       cx = Hx(5307),
+       Tx = Hx(9076),
+       px = Hx(9060),
+       hx = Hx(5330),
+       Px = Hx(9069),
+       Zx = Hx(5337),
+       jx = Hx(8972),
+       Yx = Hx(9104),
+       Sx = Hx(4667),
+       dx = Hx(7398),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L20` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L28) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L20)

```diff
-       return Ef.includes(ff)
+       return null === xx ? "none" : (0, Px.isShaderPackPreset)(xx.preset) ? xx.preset : "custom"
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L22` → after: `L30-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L30-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L30-L108) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L22)

```diff
-     async function df(ff) {
+ 
+     function Rx(xx, Ex) {
+       return xx ? "checking" : !1 === Ex ? "noWebGpu" : "unchecked"
+     }
+ 
+     function tx(xx, Ex) {
+       const Hx = (0, Tx.storedPackOutcome)(xx, Ex);
+       return "none" !== Hx.kind || "noCompiler" === Hx.reason || "presetOff" === Hx.reason && null !== xx && null !== Ex && (0, Tx.shaderPackNeedsCheck)(xx, Ex)
+     }
+     var Ax = Hx(1482);
+     const bx = {
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
+       },
+       low: {
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L24-L26` → after: `L110-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L110-L112) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L24-L26)

```diff
-         PRESET_SOURCES: tf
-       } = await If.e(244).then((() => If(37129)));
-       return (0, bf.e)(tf[ff])
+         gameState: xx
+       } = (0, Fx.j)(["gameState"]);
+       return "landingPage" === xx || "studio" === xx ? "inPlace" : Bx.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L29-L32` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L115-L122) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L29-L32)

```diff
-     function sf(ff, tf, If) {
-       return {
-         ...(0, ef.toStoredShaderPack)(ff, tf),
-         preset: If
+     function lx() {
+       const {
+         pathname: xx,
+         search: Ex
+       } = (0, wx.r)();
+       return function() {
+         let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${xx}${Ex}`;
+         (0, jx.R)(Hx), (0, qx.i)()
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L35-L42` → after: `L125-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L125-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/170.js#L125-L139) · [Before (L35-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/170.js#L35-L42)

```diff
-     async function Df(ff, tf) {
-       var If;
-       if (!af(ff.preset)) return ff;
-       let bf;
-       try {
-         bf = sf(await df(ff.preset), null, ff.preset)
-       } catch (Df) {
-         return console.error(`Failed to load shader pack preset ${ff.preset}`, Df), ff
+ 
+     function yx(xx) {
+       const Ex = lx(),
+         Hx = (0, Dx.useNavigatePreserveSearch)(),
+         rx = (0, Kx.useRef)(!1);
+       return Kx => {
+         if ("newTab" !== xx) return "inPlace" === xx ? (Ex(), void Hx(Kx)) : void(rx.current || (rx.current = !0, async function() {
+           const xx = "shaderPackListing:leaveGameToBrowse";
+           return Xx.gameBridge.latest("connectedGame").replay ? (0, Vx.c)(xx) : (0, Vx.f)(xx)
+         }().then((xx => {
+           xx && (Ex("/"), Hx(Kx))
+         })).finally((() => {
+           rx.current = !1
+         }))));
+         window.open(gx.currentUrl.mergeSearchParamsInto(Kx), "_blank", "noopener")
```
