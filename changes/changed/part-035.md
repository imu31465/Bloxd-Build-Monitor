# Changed — Bundle Modifications Report (Part 035 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `35 / 117` (**375** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (779 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 684. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24713` → after: `L14911-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14911-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14911-L14913) · [Before (L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24713)

```diff
-       e: () => Lf
+       e: () => rx,
+       f: () => Bx,
+       i: () => vx
```

#### 685. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24715-L24720` → after: `L14915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14915) · [Before (L24715-L24720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24715-L24720)

```diff
-     var bf = If(1494);
- 
-     function ef() {
-       var ff, tf;
-       return null !== (ff = null === (tf = screen.orientation) || void 0 === tf ? void 0 : tf.type) && void 0 !== ff ? ff : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
+     var Kx = Hx(76);
```

#### 686. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24723-L24728` → after: `L14918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14918) · [Before (L24723-L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24723-L24728)

```diff
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && ef() !== this.heldOrientation && (this.holding = !1), this.holding
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
```

#### 687. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24730-L24733` → after: `L14920-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14920-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14920-L14922) · [Before (L24730-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24730-L24733)

```diff
-       hold() {
-         this.heldOrientation = ef(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, bf.mw)(new Error("Game view size held for 60 s"))
-         }), 6e4)
+       getInFlight(xx) {
+         var Ex;
+         return null !== (Ex = this.inFlight.get(xx)) && void 0 !== Ex ? Ex : 0
```

#### 688. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24735-L24742` → after: `L14924-L14925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14924-L14925) · [Before (L24735-L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24735-L24742)

```diff
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const ff of this.resizers) ff()
-           }
-         }), 1e3)
+       setInFlight(xx, Ex) {
+         this.getInFlight(xx) !== Ex && (this.inFlight.set(xx, Ex), this.notify())
```

#### 689. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24744-L24749` → after: `L14927-L14929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14927-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14927-L14929) · [Before (L24744-L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24744-L24749)

```diff
-       heldSizer(ff) {
-         let tf = !1;
-         return () => {
-           if (tf && this.isHeld()) return null;
-           const If = ff();
-           return tf ||= null !== If, If
+       subscribe(xx) {
+         return this.listeners.add(xx), () => {
+           this.listeners.delete(xx)
```

#### 690. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24752-L24754` → after: `L14932-L14944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14932-L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14932-L14944) · [Before (L24752-L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24752-L24754)

```diff
-       onRelease(ff) {
-         return this.resizers.add(ff), () => {
-           this.resizers.delete(ff)
+       getLanding(xx) {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = this.landings.get(xx)) || void 0 === Hx ? void 0 : Hx.at(-1)) && void 0 !== Ex ? Ex : null
+       }
+       hasLanding(xx, Ex) {
+         var Hx, Kx;
+         return null !== (Hx = null === (Kx = this.landings.get(xx)) || void 0 === Kx ? void 0 : Kx.includes(Ex)) && void 0 !== Hx && Hx
+       }
+       addLanding(xx, Ex) {
+         var Hx;
+         const Kx = null !== (Hx = this.landings.get(xx)) && void 0 !== Hx ? Hx : [];
+         return this.landings.set(xx, [...Kx, Ex]), this.notify(), () => {
+           this.landings.set(xx, this.landings.get(xx).filter((xx => xx !== Ex))), this.notify()
```

#### 691. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24759` → after: `L14997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14997) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24759)

```diff
-   40070: (ff, tf, If) => {
+   37645: (xx, Ex, Hx) => {
```

#### 692. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24761-L24762` → after: `L14999-L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14999-L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L14999-L15000) · [Before (L24761-L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24761-L24762)

```diff
-       d: () => ef,
-       g: () => Lf
+       b: () => Bx,
+       e: () => vx
```

#### 693. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24764-L24788` → after: `L15002-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15002-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15002-L15011) · [Before (L24764-L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24764-L24788)

```diff
-     var bf = If(77);
-     class ef {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(ff) {
-         if (ff !== this.value) {
-           this.value = ff;
-           for (const ff of this.listeners) ff()
-         }
-       }
-       claim(ff) {
-         return this.set(ff), () => {
-           this.value === ff && this.set(null)
-         }
-       }
- ... (9 more removed lines; see GitHub link above)
+     var Kx = Hx(11706);
+     let rx = {
+       open: async () => {
+         throw new Error(Kx.e.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
```

#### 694. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24791-L24794` → after: `L15014-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15014-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15014-L15018) · [Before (L24791-L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24791-L24794)

```diff
-       const [tf, If] = (0, bf.useState)((() => ff.get()));
-       return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
-         If(ff.get())
-       })))), [ff]), tf
+       rx = xx
+     }
+ 
+     function Bx() {
+       return rx
```

#### 695. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24797` → after: `L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15021) · [Before (L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24797)

```diff
-   39649: (ff, tf, If) => {
+   11706: (xx, Ex, Hx) => {
```

#### 696. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24799-L24802` → after: `L15023-L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15023-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15023-L15026) · [Before (L24799-L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24799-L24802)

```diff
-       d: () => Of,
-       f: () => Qf,
-       j: () => Yf,
-       n: () => Af
+       e: () => Bx,
+       g: () => cx,
+       h: () => Tx,
+       l: () => fx
```

#### 697. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24804-L24839` → after: `L15028-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15028-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15028-L15138) · [Before (L24804-L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24804-L24839)

```diff
-     var bf = If(39651),
-       ef = If(9109),
-       Lf = If(9205),
-       nf = If(39657),
-       Ef = If(39665),
-       af = If(39668),
-       df = If(9558),
-       sf = If(9701),
-       Df = If(39671),
-       zf = If(9934),
-       uf = If(8953),
-       Xf = If(10216),
-       of = If(39675),
-       Cf = If(39677),
-       wf = If(10241),
-       Uf = If(39685),
- ... (20 more removed lines; see GitHub link above)
+     var Kx = Hx(30);
+     const rx = 1500,
+       vx = 1e3,
+       Bx = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (95 more added lines; see GitHub link above)
```

#### 698. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24841` → after: `L15140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15140) · [Before (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24841)

```diff
-       Of = Object.fromEntries(Object.values(Tf).map((ff => [kf(ff), ff])));
+       ox = new Set(Object.values(Bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));
```

#### 699. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24844-L24859` → after: `L15143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15143) · [Before (L24844-L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24844-L24859)

```diff
-       return `team-${ff.iconName}`
-     }
-     const Kf = new Map;
-     for (const [Sf, Vf] of Object.entries(Tf)) {
-       const ff = kf(Vf),
-         tf = rf.z[Sf];
-       tf && Kf.set(tf.toLowerCase(), {
-         icon: ff,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
```

#### 700. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24865-L24868` → after: `L15147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15147) · [Before (L24865-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24865-L24868)

```diff
-       if (ff !== lf) {
-         lf = ff;
-         for (const ff of Bf) ff()
-       }
+       Kx.l.ap("hideBottomMessage", xx.text)
```

#### 701. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24873` → after: `L15152-L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15152-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15152-L15157) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24873)

```diff
-       return "string" === typeof ff && lf && null !== (tf = Kf.get(ff.toLowerCase())) && void 0 !== tf ? tf : null
+       const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
+       Kx.l.ap("showBottomMessage", {
+         message: xx.text,
+         timeoutLength: Hx,
+         type: xx.type
+       })
```

#### 702. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24876-L24879` → after: `L15167-L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15167-L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15167-L15172) · [Before (L24876-L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24876-L24879)

```diff
-     function Af(ff) {
-       return Bf.add(ff), () => {
-         Bf.delete(ff)
-       }
+     function rx(xx, Ex) {
+       return xx && !Ex
+     }
+ 
+     function vx() {
+       return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
```

#### 703. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24882` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15175) · [Before (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24882)

```diff
-   40728: (ff, tf, If) => {
+   37534: (xx, Ex, Hx) => {
```

#### 704. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24885-L24888` → after: `L15179-L15180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15179-L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15179-L15180) · [Before (L24885-L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24885-L24888)

```diff
-       F: () => Rf,
-       G: () => hf,
-       d: () => af,
-       g: () => Yf,
+       c: () => vx,
+       f: () => rx,
```

#### 705. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24893` → after: `L15186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15186) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24893)

```diff
-       r: () => Vf,
+       s: () => jx,
```

#### 706. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24897` → after: `L15189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15189) · [Before (L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24897)

```diff
-       y: () => yf
+       z: () => fx
```

#### 707. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24899-L24930` → after: `L15191-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15191-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15191-L15193) · [Before (L24899-L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24899-L24930)

```diff
-     var bf = If(36);
-     const ef = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       Lf = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       nf = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       Ef = Lf.filter((ff => "docsButton" !== ff)),
-       af = nf.filter((ff => "aiHelperButton" !== ff)),
-       df = "codeEditorTutorials",
-       sf = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       Df = {
-         welcome: "welcomeComplete",
- ... (16 more removed lines; see GitHub link above)
+     var Kx = Hx(468);
+     const rx = "bedwarsHud:",
+       vx = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
```

#### 708. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24932-L24942` → after: `L15195-L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15195-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15195-L15198) · [Before (L24932-L24942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24932-L24942)

```diff
-     function rf() {
-       if (!zf) {
-         const ff = bf.l.getItem(df);
-         zf = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ff && null !== ff ? ff : {}
-         }
+     function Bx(xx) {
+       if ("" !== xx) return {
+         "--team": (0, Kx.U)(xx),
+         "--teamText": (0, Kx.V)(xx)
```

#### 709. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24948-L24952` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15203) · [Before (L24948-L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24948-L24952)

```diff
-       const tf = rf();
-       tf[ff] || (zf = {
-         ...tf,
-         [ff]: !0
-       }, bf.l.setItem(df, zf))
+       return `${(0,Kx.R)(xx)} Bed`
```

#### 710. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24956` → after: `L15207-L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15207-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15207-L15208) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24956)

```diff
-       return "docsOverview" === ff ? Lf : "aiHelperOverview" === ff ? nf : uf ? ef[uf] : []
+       const Ex = /^_?(\w+) Bed$/.exec(xx);
+       return Ex ? (0, Kx.J)(Ex[1]) : null
```

#### 711. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24959-L24960` → after: `L15211-L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15211-L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15211-L15212) · [Before (L24959-L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24959-L24960)

```diff
-     function kf(ff) {
-       return ("worldCodeButton" !== ff || !rf().worldCodeIntroShown) && !wf.has(ff)
+     function cx(xx, Ex) {
+       return xx(`${rx}team_${Ex}`)
```

#### 712. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24963-L24965` → after: `L15215-L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15215-L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15215-L15222) · [Before (L24963-L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24963-L24965)

```diff
-     function Kf(ff) {
-       var tf;
-       return (null === (tf = Cf) || void 0 === tf ? void 0 : tf.name) === ff ? Cf.stepsDone : Xf
+     function Tx(xx, Ex) {
+       return [...xx.filter((xx => {
+         let [Hx] = xx;
+         return Hx === Ex
+       })), ...xx.filter((xx => {
+         let [Hx] = xx;
+         return Hx !== Ex
+       }))]
```

#### 713. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24969-L24974` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15226) · [Before (L24969-L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24969-L24974)

```diff
-       if (! function(ff) {
-           return Cf ? Cf.name === ff : "welcome" === ff
-         }(ff) || !kf(tf) || Kf(ff).has(tf)) return !1;
-       if (Cf) return !0;
-       const If = sf[tf];
-       return If ? !rf()[If] || of.has(tf) : !rf()[Df[ff]]
+       return xx(`${rx}phase_${Ex}`)
```

#### 714. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24978-L24979` → after: `L15230-L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15230-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15230-L15248) · [Before (L24978-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24978-L24979)

```diff
-       var tf;
-       return null !== (tf = Of(ff).find((tf => lf(ff, tf)))) && void 0 !== tf ? tf : null
+       switch (xx) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+           return null
+       }
+     }
+     const Px = new Set(["armour", "damage", "generator"]);
+ 
+     function Zx(xx, Ex, Hx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 715. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24983-L24984` → after: `L15252-L15259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15252-L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15252-L15259) · [Before (L24983-L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24983-L24984)

```diff
-       var tf;
-       Tf(Df[ff]), (null === (tf = Cf) || void 0 === tf ? void 0 : tf.name) === ff && (Cf = null)
+       return xx.chest ? null : vx.map((Ex => {
+         let Hx = 0;
+         for (const rx of xx.player) {
+           var Kx;
+           if ((null === rx || void 0 === rx ? void 0 : rx.name) === Ex) Hx += null !== (Kx = rx.amount) && void 0 !== Kx ? Kx : 1
+         }
+         return Hx
+       })).join(",")
```

#### 716. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24988-L24992` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15263) · [Before (L24988-L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24988-L24992)

```diff
-       const tf = (Cf ? [Cf.name] : ["welcome", "docsOverview"]).find((tf => Bf(tf) === ff));
-       if (!tf) return;
-       Kf(tf).add(ff);
-       const If = sf[ff];
-       If && (Tf(If), Cf || of.add(ff)), null === Bf(tf) && Qf(tf), Jf()
+       return xx.split(",").map(Number)
```

#### 717. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L24996-L25000` → after: `L15267-L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15267-L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15267-L15274) · [Before (L24996-L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L24996-L25000)

```diff
-       const If = Of(ff),
-         bf = Kf(ff);
-       for (let ef = If.indexOf(tf) - 1; ef >= 0; ef--)
-         if (bf.has(If[ef]) && kf(If[ef])) return If[ef];
-       return null
+       const Hx = null === Ex ? void 0 : Yx(Ex);
+       return Object.fromEntries(vx.map(((Ex, Kx) => {
+         var rx;
+         const vx = xx[Ex],
+           Bx = null !== (rx = null === vx || void 0 === vx ? void 0 : vx.amount) && void 0 !== rx ? rx : 0,
+           ox = null === vx || void 0 === vx ? void 0 : vx.inventoryAmount;
+         return [Ex, Hx && void 0 !== ox ? Math.max(0, Bx + Hx[Kx] - ox) : Bx]
+       })))
```

#### 718. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25004` → after: `L15278-L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15278-L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15278-L15282) · [Before (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25004)

```diff
-       return null !== Af(ff, tf)
+       const Hx = Yx(Ex);
+       return vx.every(((Ex, Kx) => {
+         var rx;
+         return (null === (rx = xx[Ex]) || void 0 === rx ? void 0 : rx.inventoryAmount) === Hx[Kx]
+       }))
```

#### 719. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25006` → after: `L15284-L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15284-L15285) · [Before (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25006)

```diff
- 
+   },
+   37370: (xx, Ex, Hx) => {
```

#### 720. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25008-L25009` → after: `L15287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15287) · [Before (L25008-L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25008-L25009)

```diff
-       const If = Af(ff, tf);
-       If && (Kf(ff).delete(If), Jf())
+       return xx && !Ex
```

#### 721. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25013-L25016` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15313) · [Before (L25013-L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25013-L25016)

```diff
-       Qf(ff), "welcome" === ff && Of("welcome").forEach((ff => {
-         const tf = sf[ff];
-         tf && Tf(tf)
-       })), Jf()
+       return fx[xx]
```

#### 722. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25020-L25023` → after: `L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15317) · [Before (L25020-L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25020-L25023)

```diff
-       Cf = {
-         name: ff,
-         stepsDone: new Set
-       }, Jf()
+       return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
```

#### 723. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25026-L25027` → after: `L15320-L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15320-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15320-L15326) · [Before (L25026-L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25026-L25027)

```diff
-     function Pf() {
-       (Cf || 0 !== Xf.size || 0 !== of.size) && (Cf = null, Xf.clear(), of.clear(), Jf())
+     function px(xx, Ex, Hx) {
+       return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
+         retries: 3
+       }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
+         outcome: "failed",
+         failure: Tx(xx)
+       })))
```

#### 724. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25030-L25032` → after: `L15329-L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15329-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15329-L15330) · [Before (L25030-L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25030-L25032)

```diff
-     function yf(ff, tf) {
-       const If = tf ? ff : uf === ff ? null : uf;
-       If !== uf && (uf = If, Jf())
+     function hx(xx) {
+       return "outcome" in xx && "failed" === xx.outcome
```

#### 725. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25035-L25036` → after: `L15333-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15333-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15333-L15355) · [Before (L25035-L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25035-L25036)

```diff
-     function mf(ff, tf) {
-       wf.has(ff) === tf && (tf ? wf.delete(ff) : wf.add(ff), Jf())
+     function Px(xx) {
+       return console.error("Error when trying to get with new name from DB", xx), {
+         outcome: "refused",
+         message: xx
+       }
+     }
+     async function Zx(xx) {
+       const Ex = await px(xx, "/index/name/random", {});
+       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
+         outcome: "changed",
+         name: Ex.name
+       })
+     }
+     async function jx(xx, Ex) {
+       const Hx = await px(xx, "/index/name/update", {
+         name: Ex
+ ... (7 more added lines; see GitHub link above)
```

#### 726. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25039-L25041` → after: `L15358-L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15358-L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15358-L15374) · [Before (L25039-L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25039-L25041)

```diff
-     function hf(ff) {
-       return Uf.add(ff), () => {
-         Uf.delete(ff)
+     function Yx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Kx = 1 === Ex ? 1 : 10 ** (Ex - 1),
+         vx = String(Kx + Math.floor(Hx() * (10 ** Ex - Kx)));
+       return `${xx.slice(0,rx.g-Ex)}${vx}`
+     }
+     const Sx = [1, 2, 3, 4];
+     async function dx(xx, Ex) {
+       const Hx = await jx(xx, Ex);
+       if ("taken" !== Hx.outcome) return Hx;
+       for (const Kx of Sx) {
+         const Hx = Yx(Ex, Kx),
+           rx = await jx(xx, Hx);
+         if ("taken" !== rx.outcome) return rx
+       }
+       return {
+ ... (1 more added lines; see GitHub link above)
```

#### 727. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25045` → after: `L15378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15378) · [Before (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25045)

```diff
-   39580: (ff, tf, If) => {
+   37397: (xx, Ex, Hx) => {
```

#### 728. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25047-L25055` → after: `L15380-L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15380-L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15380-L15382) · [Before (L25047-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25047-L25055)

```diff
-       c: () => Uf,
-       f: () => Df,
-       j: () => of,
-       m: () => uf,
-       q: () => zf,
-       r: () => Jf,
-       t: () => Cf,
-       w: () => wf,
-       x: () => Xf
+       e: () => ox,
+       g: () => vx,
+       k: () => Bx
```

#### 729. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25057-L25064` → after: `L15384-L15385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15384-L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15384-L15385) · [Before (L25057-L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25057-L25064)

```diff
-     const bf = 30,
-       ef = 4;
-     let Lf = 0,
-       nf = [],
-       Ef = !1,
-       af = !1,
-       df = Number.NEGATIVE_INFINITY,
-       sf = [];
+     var Kx = Hx(37376);
+     let rx = null;
```

#### 730. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25066-L25070` → after: `L15387-L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15387-L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15387-L15389) · [Before (L25066-L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25066-L25070)

```diff
-     function Df() {
-       0 === Lf && (Ef = !1, af = !1), Lf++;
-       let ff = !1;
-       return () => {
-         ff || (ff = !0, Lf--)
+     function vx(xx) {
+       rx = null === xx ? null : {
+         ...xx
```

#### 731. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25074-L25082` → after: `L15393-L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15393-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15393-L15396) · [Before (L25074-L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25074-L25082)

```diff
-     function zf() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bf;
-       Lf + nf.length === 0 && (Ef = !1);
-       const tf = {
-         fps: ff
-       };
-       return nf.push(tf), () => {
-         const ff = nf.indexOf(tf);
-         ff >= 0 && nf.splice(ff, 1)
+     function Bx(xx) {
+       return null === rx ? xx : {
+         horizontal: Math.min(xx.horizontal, rx.horizontal),
+         vertical: Math.min(xx.vertical, rx.vertical)
```

#### 732. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25087` → after: `L15401-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15401-L15402) · [Before (L25087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25087)

```diff
-       ff && (af = !0)
+       const [Ex, Hx] = (0, Kx.d)(xx);
+       return null === rx ? [Ex, Hx] : [Math.max(xx[0], Math.min(Ex, rx.horizontal)), Math.max(xx[1], Math.min(Hx, rx.vertical))]
```

#### 733. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25091-L25095` → after: `L15416-L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15416-L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15416-L15417) · [Before (L25091-L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25091-L25095)

```diff
-       return af
-     }
- 
-     function of(ff) {
-       Ef = ff
+       var xx;
+       return null === (xx = Kx.d.get("showDistantNametags")) || void 0 === xx || xx
```

#### 734. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25099` → after: `L15421-L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15421-L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15421-L15431) · [Before (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25099)

```diff
-       return Lf > 0
+       var xx;
+       return null !== (xx = function() {
+         const xx = new URLSearchParams(window.location.search).get(vx),
+           Ex = null === xx || "" === xx ? NaN : Number(xx);
+         return Number.isFinite(Ex) && Ex >= 0 ? Math.min(Ex, Bx) : null
+       }()) && void 0 !== xx ? xx : ox() ? 0 : rx
+     }
+   },
+   7411: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return Bx(xx, Ex)
```

#### 735. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25102-L25103` → after: `L15434-L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15434-L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15434-L15435) · [Before (L25102-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25102-L25103)

```diff
-     function wf(ff) {
-       return !(Lf + nf.length > 0 && (Ef || ff - df < 1e3 / Math.min(Lf > 0 ? bf : 1 / 0, ...nf.map((ff => ff.fps))) - ef)) && (df = ff, !0)
+     function rx(xx, Ex) {
+       return Bx(vx(xx), vx(Ex))
```

#### 736. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25107-L25108` → after: `L15439-L15448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15439-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15439-L15448) · [Before (L25107-L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25107-L25108)

```diff
-       return sf.push(ff), () => {
-         sf = sf.filter((tf => tf !== ff))
+       var Ex, Hx, Kx, rx, vx;
+       return {
+         textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
+         modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
+         skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
+         customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
```

#### 737. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25112-L25120` → after: `L15452-L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15452-L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15452-L15458) · [Before (L25112-L25120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25112-L25120)

```diff
-     function Jf() {
-       if (0 === sf.length) return;
-       const ff = sf;
-       sf = [];
-       for (const If of ff) try {
-         If()
-       } catch (tf) {
-         console.warn("[bloxd-previews] an after-draw callback threw", tf)
-       }
+     function Bx(xx, Ex) {
+       if (xx === Ex) return !0;
+       if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
+       const Hx = xx,
+         Kx = Ex,
+         rx = Object.keys(Hx);
+       return rx.length === Object.keys(Kx).length && rx.every((xx => Object.prototype.hasOwnProperty.call(Kx, xx) && Bx(Hx[xx], Kx[xx])))
```

#### 738. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25123-L25126` → after: `L15465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15465) · [Before (L25123-L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25123-L25126)

```diff
-   39957: (ff, tf, If) => {
-     function bf(ff) {
-       return "fetch" === ff || "timeout" === ff || "integrity" === ff ? "download" : "browser"
-     }
+   7407: (xx, Ex, Hx) => {
```

#### 739. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25128-L25135` → after: `L15467-L15468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15467-L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15467-L15468) · [Before (L25128-L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25128-L25135)

```diff
-       b: () => ef,
-       d: () => af,
-       h: () => sf,
-       j: () => Ef,
-       l: () => nf,
-       n: () => df,
-       r: () => bf,
-       s: () => Lf
+       c: () => Bx,
+       g: () => ox
```

#### 740. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25137-L25165` → after: `L15470-L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15470-L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15470-L15472) · [Before (L25137-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25137-L25165)

```diff
-     const ef = "https://discord.gg/playbloxd";
- 
-     function Lf(ff, tf) {
-       return "download" === ff ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ff || "noContext" === ff || "graphicsLost" === ff ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ff}Title`,
-         help: `wasmUnsupported:${ff}Help${tf?"App":""}`,
-         helpValues: {},
- ... (13 more removed lines; see GitHub link above)
+     var Kx = Hx(2801),
+       rx = Hx(7411);
+     let vx = null;
```

#### 741. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25167-L25170` → after: `L15474-L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15474-L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15474-L15476) · [Before (L25167-L25170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25167-L25170)

```diff
-     function nf(ff, tf) {
-       return {
-         ...Lf(ff, tf),
-         help: tf ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ff}StillHelp`
+     function Bx(xx) {
+       vx = {
+         pack: xx.metaData.id === Kx.b ? null : xx
```

#### 742. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25175-L25183` → after: `L15481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15481) · [Before (L25175-L25183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25175-L25183)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ff}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
```

#### 743. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25185-L25197` → after: `L15483-L15497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15483-L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15483-L15497) · [Before (L25185-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25185-L25197)

```diff
- 
-     function af(ff, tf) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: tf ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ff.code
-         },
-         discordLink: tf,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+   },
+   37402: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => cx,
+       f: () => px,
+       g: () => Tx
+     });
+     var Kx = Hx(911),
+       rx = Hx(113),
+       vx = Hx(784),
+       Bx = Hx(1015);
+     const ox = new Set(["mali_bifrost"]);
+ 
+     function fx() {
+       return !1
```

#### 744. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25201-L25208` → after: `L15501-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15501-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15501-L15506) · [Before (L25201-L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25201-L25208)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+       if (Bx.f) return;
+       const xx = (0, rx.pageOperatingSystem)();
+       if ("android" !== xx && "windows" !== xx) return;
+       if ("windows" === xx) {
+         if ((0, Bx.d)("webgl_default")) return;
+         return xx => "qualcomm" === (0, rx.normaliseGpuVendor)((0, vx.c)(xx).vendor)
```

#### 745. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25212-L25222` → after: `L15512-L15528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15512-L15528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15512-L15528) · [Before (L25212-L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25212-L25222)

```diff
-     function sf(ff, tf, If) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: If ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ff.reason
-         },
-         discordLink: null === ff.name,
-         confirm: tf ? "general:reconnect" : ff.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+     function Tx(xx, Ex) {
+       if ("override" === xx) return () => !0;
+       const Hx = Ex();
+       return "setting" === xx && Hx === fx ? void 0 : Hx
+     }
+     async function px() {
+       try {
+         const xx = cx(),
+           Ex = navigator.gpu;
+         if (void 0 === xx || xx === fx || void 0 === Ex) return !1;
+         const Hx = await (0, vx.n)(Ex, {
+           seed: !1,
+           compatibility: xx
+         });
+         return "string" !== typeof Hx && Hx.compatibility && !(0, vx.f)(Hx.adapter)
+       } catch (xx) {
+ ... (1 more added lines; see GitHub link above)
```

#### 746. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25226` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15532) · [Before (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25226)

```diff
-   39695: (ff, tf, If) => {
+   37539: (xx, Ex, Hx) => {
```

#### 747. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25228-L25241` → after: `L15534-L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15534-L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15534-L15535) · [Before (L25228-L25241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25228-L25241)

```diff
-       A: () => of,
-       C: () => Cf,
-       D: () => wf,
-       G: () => Jf,
-       e: () => ef,
-       h: () => uf,
-       j: () => nf,
-       k: () => Xf,
-       m: () => Uf,
-       q: () => zf,
-       r: () => rf,
-       t: () => Lf,
-       v: () => sf,
-       y: () => Df
+       c: () => rx,
+       d: () => Bx
```

#### 748. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25245-L25248` → after: `L15538-L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15538-L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15538-L15653) · [Before (L25245-L25248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25245-L25248)

```diff
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+       threshold: 10n ** 165n,
+ ... (100 more added lines; see GitHub link above)
```

#### 749. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25250-L25253` → after: `L15655-L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15655-L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15655-L15656) · [Before (L25250-L25253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25250-L25253)

```diff
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
+       threshold: 10n ** 63n,
+       suffix: "Vg"
```

#### 750. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25255-L25258` → after: `L15658-L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15658-L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15658-L15716) · [Before (L25255-L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25255-L25258)

```diff
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
+       threshold: 10n ** 60n,
+       suffix: "NoD"
+     }, {
+       threshold: 10n ** 57n,
+       suffix: "OcD"
+     }, {
+       threshold: 10n ** 54n,
+       suffix: "SpD"
+     }, {
+       threshold: 10n ** 51n,
+       suffix: "SD"
+     }, {
+       threshold: 10n ** 48n,
+       suffix: "QiD"
+     }, {
+       threshold: 10n ** 45n,
+ ... (43 more added lines; see GitHub link above)
```

#### 751. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25262-L25279` → after: `L15720-L15739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15720-L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15720-L15739) · [Before (L25262-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25262-L25279)

```diff
-       return (0, bf.k)(ff.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
-     }
- 
-     function nf(ff, tf) {
-       const {
-         numLines: If,
-         charsPerLine: bf
-       } = ef[tf];
-       return Tf(ff, If, bf, !1)
-     }
-     const Ef = 7 / 8,
-       af = .25,
-       df = 8;
- 
-     function sf(ff, tf) {
-       return {
- ... (2 more removed lines; see GitHub link above)
+       let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof xx) {
+         if (!Number.isFinite(xx)) return "0";
+         if (Math.abs(xx) < 100) {
+           const Ex = xx < 0 ? "-" : "",
+             Hx = Math.abs(xx);
+           return Hx >= 10 ? `${Ex}${Hx.toFixed(1).replace(/\.0$/,"")}` : `${Ex}${Hx.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         Ex = BigInt(Math.floor(xx))
+       } else Ex = xx;
+       const rx = Ex < 0n ? -Ex : Ex,
+         vx = Ex < 0n ? "-" : "",
+         Bx = rx.toString();
+       if (Bx.length <= Hx) return `${vx}${Bx}`;
+       const ox = 3 * Math.floor((Bx.length - 1) / 3);
+       if (ox < 3) return `${vx}${Bx}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 752. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25282-L25288` → after: `L15748-L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15748-L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15748-L15752) · [Before (L25282-L25288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25282-L25288)

```diff
- 
-     function Df(ff, tf, If) {
-       const bf = sf(ff, tf),
-         {
-           numLines: Lf,
-           charsPerLine: nf
-         } = ef[If];
+     const vx = Kx.map((xx => {
+       let {
+         threshold: Ex,
+         suffix: Hx
+       } = xx;
```

#### 753. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25290-L25291` → after: `L15754-L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15754-L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15754-L15755) · [Before (L25290-L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25290-L25291)

```diff
-         numLines: Math.max(1, Math.floor(Lf / Ef * bf.height)),
-         charsPerLine: Math.max(1, Math.floor(nf * bf.width))
+         threshold: Number(Ex),
+         suffix: Hx
```

#### 754. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25293-L25302` → after: `L15757-L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15757-L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15757-L15762) · [Before (L25293-L25302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25293-L25302)

```diff
-     }
- 
-     function zf(ff, tf, If, bf) {
-       const {
-         numLines: ef,
-         charsPerLine: Lf
-       } = Df(If, bf, tf);
-       return Tf(ff, ef, Lf, !1)
-     }
-     const uf = 32e3;
+     })).filter((xx => {
+       let {
+         threshold: Ex
+       } = xx;
+       return Number.isFinite(Ex)
+     }));
```

#### 755. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25305-L25346` → after: `L15765-L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15765-L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15765-L15769) · [Before (L25305-L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25305-L25346)

```diff
-       return ff.slice(0, uf)
-     }
-     const of = 512e3, Cf = 64, wf = of;
- 
-     function Uf(ff, tf) {
-       const If = Math.max(0, wf - tf),
-         bf = Math.min(of, If);
-       return ff.slice(0, bf)
-     }
-     const Jf = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       bs: {
- ... (26 more removed lines; see GitHub link above)
+       const Ex = Math.abs(xx),
+         Hx = xx < 0 ? "-" : "";
+       for (const {
+           threshold: Kx,
+           suffix: rx
```

#### 756. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25348` → after: `L15771-L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15771-L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15771-L15777) · [Before (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25348)

```diff
-       return Lf.join("\n")
+         of vx)
+         if (Ex >= Kx) {
+           const xx = Ex / Kx;
+           if (xx >= 1e3) return `${Hx}${Ex.toExponential(2).replace("e+","e")}`;
+           let vx;
+           return vx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Hx}${vx}${rx}`
+         } return `${Hx}${Ex}`
```

#### 757. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25351-L25354` → after: `L15780-L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15780-L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15780-L15784) · [Before (L25351-L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25351-L25354)

```diff
-   40730: (ff, tf, If) => {
-     function bf(ff, tf) {
-       return null === ff || null === tf ? ff === tf : ff[0] === tf[0] && ff[1] === tf[1] && ff[2] === tf[2]
-     }
+   37376: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
+     });
+     var Kx = Hx(873);
```

#### 758. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25357` → after: `L15787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15787) · [Before (L25357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25357)

```diff
-       return [ff[0] + .5, ff[1] + .5, ff[2] + .5]
+       return [Math.max(Kx.f.maxChunkHorizAddDistance, xx[0]), Math.max(Kx.f.maxChunkVertAddDistance, xx[1])]
```

#### 759. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25364` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15790) · [Before (L25364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25364)

```diff
-   40662: (ff, tf, If) => {
+   37483: (xx, Ex, Hx) => {
```

#### 760. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25367` → after: `L15793-L15795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15793-L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15793-L15795) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25367)

```diff
-       d: () => Ef
+       f: () => Bx,
+       g: () => cx,
+       h: () => fx
```

#### 761. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25369-L25377` → after: `L15797-L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15797-L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15797-L15798) · [Before (L25369-L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25369-L25377)

```diff
-     const bf = {
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
-       },
+     var Kx = Hx(468);
+     const rx = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
```

#### 762. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25379-L25380` → after: `L15800-L15801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15800-L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15800-L15801) · [Before (L25379-L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25379-L25380)

```diff
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         Damage: {
+           translationKey: "enchantments:damageDescription"
```

#### 763. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25382-L25391` → after: `L15803-L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15803-L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15803-L15804) · [Before (L25382-L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25382-L25391)

```diff
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
-       },
-       Lf = {
-         files: {
-           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
-           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
-           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
-           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
```

#### 764. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25393-L25404` → after: `L15806-L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15806-L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15806-L15807) · [Before (L25393-L25404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25393-L25404)

```diff
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be c … [truncated]
-       },
-       nf = {
-         files: {
-           "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = " … [truncated]
-           "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDime … [truncated]
-           "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spec … [truncated]
-           "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: m … [truncated]
-           "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./ … [truncated]
-           "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A w … [truncated]
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
```

#### 765. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25406-L25419` → after: `L15809-L15846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15809-L15846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15809-L15846) · [Before (L25406-L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25406-L25419)

```diff
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj … [truncated]
-         types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends Session … [truncated]
-       },
-       Ef = {
-         debug: {
-           name: "debug",
-           specifier: "@plugins/debug",
-           sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
-           typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
-           files: bf.files,
-           dependencies: bf.dependencies,
-           bundledSource: bf.bundledSource,
-           types: bf.types
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+           translationKey: "enchantments:healthDescription"
+         },
+         "Health Regen": {
+           translationKey: "enchantments:healthRegenDescription"
+         },
+         "Stomp Damage": {
+           translationKey: "enchantments:stompDamageDescription"
+         },
+         "Knockback Resist": {
+           translationKey: "enchantments:knockbackResistDescription"
+         },
+         "Arrow Speed": {
+ ... (22 more added lines; see GitHub link above)
```

#### 766. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25421-L25429` → after: `L15848-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15848-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15848-L15849) · [Before (L25421-L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25421-L25429)

```diff
-         dialogue: {
-           name: "dialogue",
-           specifier: "@plugins/dialogue",
-           sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
-           typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
-           files: ef.files,
-           dependencies: ef.dependencies,
-           bundledSource: ef.bundledSource,
-           types: ef.types
+         "Digging Aura": {
+           translationKey: "enchantments:diggingAuraDescription"
```

#### 767. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25431-L25439` → after: `L15851-L15852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15851-L15852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15851-L15852) · [Before (L25431-L25439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25431-L25439)

```diff
-         helpers: {
-           name: "helpers",
-           specifier: "@plugins/helpers",
-           sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
-           typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
-           files: Lf.files,
-           dependencies: Lf.dependencies,
-           bundledSource: Lf.bundledSource,
-           types: Lf.types
+         "Lumber Aura": {
+           translationKey: "enchantments:lumberAuraDescription"
```

#### 768. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25441-L25449` → after: `L15854-L15870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15854-L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15854-L15870) · [Before (L25441-L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25441-L25449)

```diff
-         sessionBasedGame: {
-           name: "sessionBasedGame",
-           specifier: "@plugins/sessionBasedGame",
-           sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
-           typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
-           files: nf.files,
-           dependencies: nf.dependencies,
-           bundledSource: nf.bundledSource,
-           types: nf.types
+         "Farming Aura": {
+           translationKey: "enchantments:farmingAuraDescription"
+         },
+         "Horizontal Knockback": {
+           translationKey: "enchantments:horizontalKnockbackDescription"
+         },
+         "Vertical Knockback": {
+           translationKey: "enchantments:verticalKnockbackDescription"
+         },
+         "Firecracker Cooldown": {
+           translationKey: "enchantments:firecrackerCooldownDescription"
+         },
+         "Firecracker Boost": {
+           translationKey: "enchantments:firecrackerBoostDescription"
+         },
+         "Gliding Speed": {
+ ... (1 more added lines; see GitHub link above)
```

#### 769. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25454-L25466` → after: `L15875-L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15875-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15875-L15878) · [Before (L25454-L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25454-L25466)

```diff
-       const tf = [],
-         If = new Set,
-         bf = ff => {
-           if (If.has(ff)) return;
-           const ef = Ef[ff];
-           if (ef) {
-             If.add(ff);
-             for (const ff of ef.dependencies) bf(ff);
-             tf.push(ff)
-           }
-         };
-       for (const ef of ff) bf(ef);
-       return tf
+       var Ex;
+       return null !== (Ex = vx[xx]) && void 0 !== Ex ? Ex : {
+         translationKey: ""
+       }
```

#### 770. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25468-L25482` → after: `L15880-L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15880-L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15880-L15931) · [Before (L25468-L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25468-L25482)

```diff
-   },
-   40671: (ff, tf, If) => {
-     If.d(tf, {
-       D: () => zf,
-       c: () => af,
-       g: () => Ef,
-       k: () => nf,
-       l: () => Lf,
-       p: () => df,
-       t: () => sf,
-       v: () => Xf,
-       z: () => uf
-     });
-     var bf = If(755);
-     const ef = ["quickjs", "ses"];
+     const ox = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+         min: 5,
+ ... (36 more added lines; see GitHub link above)
```

#### 771. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25489-L25510` → after: `L15938-L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15938-L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15938-L15939) · [Before (L25489-L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25489-L25510)

```diff
-       return ff === bf.f || ff === bf.i
-     }
- 
-     function Ef(ff, tf) {
-       return ff === bf.f && tf === bf.i || ff === bf.i && tf === bf.f
-     }
- 
-     function af(ff) {
-       const tf = bf.i in ff,
-         If = bf.f in ff;
-       return tf && If ? null : tf ? bf.i : If ? bf.f : null
-     }
- 
-     function df(ff, tf, If) {
-       const bf = `${tf}/`;
-       return ff.filter((ff => ff.startsWith(bf))).map((ff => [ff, `${If}/${ff.slice(bf.length)}`]))
- ... (6 more removed lines; see GitHub link above)
+       var Ex;
+       return !0 === (null === xx || void 0 === xx || null === (Ex = xx.customAttributes) || void 0 === Ex ? void 0 : Ex.cannotEnchant)
```

#### 772. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25515` → after: `L15943-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15943-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15943-L15969) · [Before (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25515)

```diff
-       return `${Df}${ff}`
+       const Ex = Math.sin(xx / 80),
+         Hx = xx => {
+           if (xx <= 0) return 0;
+           if (xx > 1) return 1;
+           let Ex = 0;
+           const Hx = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let Kx = 0; Kx < Hx.length; Kx++) {
+             Ex += (Kx % 2 === 0 ? 1 : -1) * Hx[Kx] * Math.pow(xx, 2 + Kx) / (2 + Kx)
+           }
+           return 72 * Ex
+         },
+         Kx = .3 - .78 * Ex,
+         rx = .5 - .78 * Ex,
+         vx = .6 - .7 * Ex,
+         Bx = .8 - .6 * Ex;
+       let ox = Hx(Kx),
+ ... (11 more added lines; see GitHub link above)
```

#### 773. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25519-L25527` → after: `L15973-L15980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15973-L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15973-L15980) · [Before (L25519-L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25519-L25527)

```diff
-       return `/node_modules/@plugins/${ff}/${tf}`
-     }
- 
-     function Xf(ff) {
-       if (!ff.startsWith(Df)) return null;
-       const tf = ff.slice(Df.length);
-       return function(ff) {
-         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ff)
-       }(tf) ? tf : null
+       const {
+         min: Hx,
+         max: rx
+       } = ox[xx][Ex], vx = Kx.e.sampleUniformIntDistribution(Hx, rx, "includeMax");
+       return {
+         ...Tx(vx),
+         level: vx
+       }
```

#### 774. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25530` → after: `L15983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15983) · [Before (L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25530)

```diff
-   40674: (ff, tf, If) => {
+   37593: (xx, Ex, Hx) => {
```

#### 775. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25532-L25533` → after: `L15985-L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R15985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L15985-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L15985-L16005) · [Before (L25532-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25532-L25533)

```diff
-       c: () => Ef,
-       d: () => ef,
+       c: () => Kx
+     });
+     const Kx = 10
+   },
+   37462: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx,
+       f: () => rx,
+       i: () => ox,
+       l: () => vx,
+       m: () => Bx
+     });
+     const Kx = 4194304,
+       rx = 16777216,
+       vx = 25,
+       Bx = 4096,
+ ... (5 more added lines; see GitHub link above)
```

#### 776. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25536` → after: `L16008-L16012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16008-L16012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L16008-L16012) · [Before (L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25536)

```diff
-       l: () => Lf
+       l: () => ox,
+       p: () => Bx,
+       q: () => Tx,
+       u: () => cx,
+       y: () => px
```

#### 777. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25538-L25545` → after: `L16014-L16021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16014-L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L16014-L16021) · [Before (L25538-L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25538-L25545)

```diff
-     var bf = If(3950);
-     const ef = 5,
-       Lf = "[SCHEMATIC]",
-       nf = 1024e4;
- 
-     function Ef(ff) {
-       return ff.endsWith(".bloxdschem") && (0, bf.r)(ff.slice(0, -11) + ".ts") && ff.length <= 64
-     }
+     var Kx = Hx(37462);
+     const rx = "/v1/part",
+       vx = "/v1/finish",
+       Bx = "/v1/release",
+       ox = "/v1/relay",
+       fx = Kx.e,
+       cx = 6e4,
+       Tx = 15e3;
```

#### 778. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25548` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L16024) · [Before (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25548)

```diff
-       return Object.fromEntries(Object.keys(ff).map((ff => [ff, Lf])))
+       return Math.ceil(xx / 16384 * 1e3)
```

#### 779. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L25551-L25571` → after: `L16027-L16028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16027-L16028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L16027-L16028) · [Before (L25551-L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L25551-L25571)

```diff
-   12654: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   20794: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   22736: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   22740: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   22742: ff => {
-     ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
-   },
-   22746: ff => {
- ... (5 more removed lines; see GitHub link above)
+   37426: () => {},
+   37583: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139];
+ export const ids = [87, 139];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   37081: (ff, tf, If) => {
+   40944: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L6)

```diff
-       e: () => af
+       c: () => hx,
+       e: () => jx,
+       i: () => Zx,
+       m: () => px,
+       q: () => Px
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L12` → after: `L12-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L12-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L12-L70) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L8-L12)

```diff
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(77),
-       nf = If(6326),
-       Ef = If(1474);
+     var Kx = Hx(76),
+       rx = Hx(89),
+       vx = Hx(3806),
+       Bx = Hx(40556),
+       ox = Hx(11517),
+       fx = Hx(2437),
+       cx = Hx(11540),
+       Tx = (Hx(40539), Hx(1482));
+     const px = Object.entries(vx.g),
+       hx = 3e4;
+ 
+     function Px() {
+       const xx = px.flatMap(((xx, Ex) => {
+           let [Hx] = xx;
+           return (0, cx.l)((0, cx.c)(Hx)) ? [] : [Ex]
+         })),
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L16-L17` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L74) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L16-L17)

```diff
-         locked: tf,
-         children: If
+         index: Ex
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L19-L29` → after: `L76-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L76-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L76-L95) · [Before (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L19-L29)

```diff
-       const bf = (0, Lf.useRef)(null),
-         af = (0, nf.i)(bf, "y");
-       return (0, Ef.jsx)("div", {
-         ref: bf,
-         className: ef()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: af.before,
-           CreateCustomLobbyBodyMoreBelow: af.after
-         }),
-         "data-pad-ignore": tf || void 0,
-         children: If
-       })
+       const Hx = px[Ex];
+       if (void 0 === Hx) return null;
+       const [, Kx] = Hx;
+       return (0, rx.createPortal)((0, Tx.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, Tx.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, Tx.jsx)(Kx, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, Tx.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, Tx.jsx)("div", {
+               className: "IndividualText",
+               children: "Bloxd: gg"
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L32-L34` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L98-L106) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L32-L34)

```diff
-   40200: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       showFirstWorldSetupV2Popup: () => of
+   40687: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       g: () => dx,
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L36-L48` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L108-L116) · [Before (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L36-L48)

```diff
-     If(7095), If(37063);
-     var bf = If(6368),
-       ef = If(77),
-       Lf = If(2802),
-       nf = If(1379),
-       Ef = If(1641),
-       af = If(37081),
-       df = If(7100),
-       sf = If(1768),
-       Df = If(2728),
-       zf = If(37074),
-       uf = If(6365),
-       Xf = If(1474);
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L50-L64` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L118-L121) · [Before (L50-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L50-L64)

```diff
-     function of(ff) {
-       const tf = {
-         requested: !1,
-         closed: !1
-       };
-       Ef.NotificationProvider.showCustomPopup({
-         body: If => (0, Xf.jsx)(Cf, {
-           flow: tf,
-           close: If,
-           ...ff
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           tf.closed = !0, tf.requested || (0, uf.k)("none")
-         }
+     function hx() {
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L70-L75` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L128) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L70-L75)

```diff
-         flow: tf,
-         close: If,
-         onCreating: Ef,
-         onCreated: of,
-         onFailedClosed: Cf,
-         join: wf
+         show: Hx
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L77-L95` → after: `L130-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L130-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L130-L157) · [Before (L77-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L77-L95)

```diff
-       const {
-         t: Uf
-       } = (0, nf.B)(), [Jf, rf] = (0, ef.useState)(bf.v), [Tf, Of] = (0, ef.useState)(!1), [kf, Kf] = (0, ef.useState)(""), lf = (0, Df.b)();
-       (0, ef.useEffect)((() => {
-         (0, uf.s)()
-       }), []);
-       const Bf = ff => ({
-         isEnabled: () => Jf.plugins[ff],
-         XT: tf => {
-           (0, uf.o)({
-             plugin: ff,
-             enabled: tf
-           }), rf({
-             ...Jf,
-             plugins: {
-               ...Jf.plugins,
- ... (3 more removed lines; see GitHub link above)
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         showing: Hx,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fx || void 0 === fx ? void 0 : fx.content
+       })
+     }
+     const Zx = new Map;
+ 
+     function jx(xx) {
+       let Ex = Zx.get(xx);
+       return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L97-L166` → after: `L159-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L159-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L159-L185) · [Before (L97-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L97-L166)

```diff
-       });
-       return (0, Xf.jsxs)("div", {
-         className: "CreateCustomLobby",
-         children: [(0, Xf.jsx)("div", {
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, Xf.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: Uf("homePage:myWorld")
-           })
-         }), (0, Xf.jsx)(af.e, {
-           locked: Tf,
-           children: (0, Xf.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, Xf.jsx)(zf.c, {
-               value: Jf.defaultGamemode,
-               onChange: ff => {
- ... (54 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function Sx(xx) {
+       return (0, fx.i)(jx(xx))
+     }
+ 
+     function dx(xx) {
+       let {
+         children: Ex,
+         placement: Hx = "bottom"
+       } = xx;
+       const Kx = Sx(Hx);
+       return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
+     }
+     const Gx = new fx.e;
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L170` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L189) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L170)

```diff
-   7100: (ff, tf, If) => {
+   40902: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L172` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L191-L192) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L172)

```diff
-       c: () => df
+       d: () => px,
+       h: () => Tx
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L174` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L194-L195) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L174)

```diff
-     var bf = If(1293),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L176-L179` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L197-L200) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L176-L179)

```diff
-       Lf = If(6368),
-       nf = If(1379),
-       Ef = If(1474);
-     const af = [...Lf.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       Bx = Hx(1772),
+       ox = Hx(1482);
+     const fx = 200,
+       cx = 160;
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L181-L206` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L202-L203) · [Before (L181-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L181-L206)

```diff
-     function df(ff) {
-       const {
-         disabled: tf,
-         hideWrapper: If
-       } = ff, {
-         t: bf
-       } = (0, nf.B)(), df = ff.advancedMode ? af.map((tf => [tf, ff.callbacks[tf]])) : Lf.h.map((tf => [tf, ff.callbacks[tf]])), Df = (0, Ef.jsx)("div", {
-         className: ef()("PluginsGrid", {
-           SectionBody: !If
-         }),
-         children: df.map((ff => {
-           let [If, bf] = ff;
-           return (0, Ef.jsx)(sf, {
-             plugin: If,
-             callbacks: bf,
-             disabled: tf
- ... (10 more removed lines; see GitHub link above)
+     function Tx() {
+       return window.matchMedia("(max-width: 900px)").matches
```

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L211-L216` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L208-L213) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L211-L216)

```diff
-         plugin: tf,
-         callbacks: {
-           isEnabled: If,
-           XT: bf
-         },
-         disabled: Lf
+         side: Ex,
+         defaultSize: Hx,
+         covers: rx,
+         onClose: Tx,
+         className: px,
+         children: hx
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L218-L220` → after: `L215-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L215-L224) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L218-L220)

```diff
-       const {
-         t: af
-       } = (0, nf.B)(), df = If();
+       const Px = (0, Kx.useRef)(null),
+         [Zx, jx] = (0, Kx.useState)(null),
+         [Yx, Sx] = (0, Kx.useState)(Hx);
+       Yx !== Hx && (Sx(Hx), jx(null));
+       const dx = (0, Kx.useRef)(null),
+         Gx = "top" === Ex || "bottom" === Ex,
+         ux = xx => Gx ? xx.clientY : xx.clientX,
+         ax = () => {
+           dx.current = null
+         };
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L222-L224` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L226-L230) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L222-L224)

```diff
-         className: ef()("PluginCard", {
-           PluginCardEnabled: df,
-           PluginCardDisabledForm: Lf
+         ref: Px,
+         className: vx()("ResizableSidePanel", Ex && `ResizableSidePanel-${Ex}`, px, {
+           Covers: "always" === rx,
+           CoversWhenNarrow: "narrow" === rx,
+           Dragged: null !== Zx
```

#### 21. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L226-L229` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L232-L233) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L226-L229)

```diff
-         "data-pad-focusable": !0,
-         "aria-disabled": Lf || void 0,
-         onClick: () => {
-           Lf || bf(!df)
+         style: {
+           [Gx ? "height" : "width"]: null !== Zx && void 0 !== Zx ? Zx : Hx
```

#### 22. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L231-L248` → after: `L235-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L235-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L235-L273) · [Before (L231-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L231-L248)

```diff
-         children: [(0, Ef.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Ef.jsx)("img", {
-             src: `/textures/games/classic/customGames/${tf}.png`,
-             alt: tf
-           })
-         }), (0, Ef.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, Ef.jsx)("div", {
-             className: "PluginCardTitle",
-             children: af(Df[tf])
-           }), (0, Ef.jsx)("div", {
-             className: "PluginCardDescription",
-             children: af(zf[tf])
-           })]
-         }), (0, Ef.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+         children: [hx, Ex && (0, ox.jsx)("div", {
+           className: "ResizableSidePanelHandle",
+           role: "separator",
+           "aria-orientation": Gx ? "horizontal" : "vertical",
+           onPointerDown: xx => {
+             if (0 !== xx.button) return;
+             xx.preventDefault();
+             const Ex = Px.current,
+               Hx = Array.from(Ex.parentElement.children).reduce(((xx, Hx) => {
+                 const Kx = getComputedStyle(Hx);
+                 if (Hx === Ex || "0" === Kx.flexGrow) return xx;
+                 const rx = Gx ? Kx.minHeight : Kx.minWidth,
+                   vx = parseFloat(rx);
+                 "auto" === rx || rx.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${rx} isn't a length, so it may be squeezed`);
+                 const Bx = Math.max(cx, vx || 0);
+                 return xx + Math.max(0, (xx => Gx ? xx.clientHeight : xx.clientWidth)(Hx) - Bx)
+ ... (23 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L253-L268` → after: `L358-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L358-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L358-L412) · [Before (L253-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L253-L268)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       zf = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+       key: "worldCode",
+       label: "World Code",
+       codeBlock: !1
+     };
+ 
+     function rx(xx, Ex, Hx) {
+       return {
+         key: xx,
+         label: `Code block at ${Ex.join(", ")}`,
+         codeBlock: !0,
+         pos: Ex,
+         canChangePos: Hx
+       }
+     }
+   },
+   40917: (xx, Ex, Hx) => {
+ ... (39 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L271` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L514) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L271)

```diff
-   37074: (ff, tf, If) => {
+   40897: (xx, Ex, Hx) => {
```

#### 25. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L276-L282` → after: `L519-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L519-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L519-L534) · [Before (L276-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L276-L282)

```diff
-     If(77);
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(6368),
-       nf = If(440),
-       Ef = If(1379),
-       af = If(1474);
+     var Kx = Hx(1662),
+       rx = Hx(40871),
+       vx = Hx(40892),
+       Bx = Hx(40846);
+ 
+     function ox(xx, Ex, Hx) {
+       xx ? Hx(!0) : Kx.NotificationProvider.showPromptPopup({
+         title: Ex,
+         confirmText: "general:yes",
+         destructive: !0,
+         cancelText: "general:no",
+         middleScreenPopupContainerClassName: Bx.c
+       }).getResult().then((xx => {
+         !0 === xx && Hx(!1)
+       }))
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L285-L318` → after: `L537-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L537-L539) · [Before (L285-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L285-L318)

```diff
-       let {
-         value: tf,
-         onChange: If,
-         showAll: bf,
-         disabled: df = !1
-       } = ff;
-       const {
-         t: sf
-       } = (0, Ef.B)();
-       return (0, af.jsxs)("div", {
-         className: ef()("BloxdForm GamemodeForm", {
-           BasicOptions: !bf
-         }),
-         children: [(0, af.jsx)("div", {
-           className: "SectionTitle",
-           children: sf("classic:defaultGamemode")
- ... (18 more removed lines; see GitHub link above)
+       ox(xx, "aiHelperSafetyCheck:offWarning", (xx => {
+         rx.h.set(xx)
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L322-L357` → after: `L543-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L543-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L543-L608) · [Before (L322-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L322-L357)

```diff
-       let {
-         mapTypes: tf,
-         value: If,
-         onChange: bf,
-         showAll: df,
-         disabled: sf = !1,
-         children: Df
-       } = ff;
-       const {
-         t: zf
-       } = (0, Ef.B)();
-       return (0, af.jsxs)("div", {
-         className: ef()("BloxdForm MapTypeForm", {
-           BasicOptions: !df
-         }),
-         children: [(0, af.jsx)("div", {
- ... (20 more removed lines; see GitHub link above)
+       ox(xx, "codeEditorAiKeySafetyCheck:offWarning", vx.e.set)
+     }
+   },
+   40869: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       A: () => Qx,
+       D: () => hx,
+       F: () => qx,
+       H: () => Ax,
+       K: () => bx,
+       M: () => Xx,
+       b: () => Zx,
+       e: () => fx,
+       i: () => jx,
+       k: () => nx,
+       n: () => ox,
+ ... (50 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L360-L361` → after: `L25174-L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L25174-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/139.js#L25174-L25176) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/139.js#L360-L361)

```diff
-   7095: () => {},
-   37063: () => {}
+   22814: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   37081: (ff, tf, If) => {
+   37189: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L8)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L10-L12)

```diff
-       Lf = If(77),
-       nf = If(6326),
-       Ef = If(1474);
+       vx = Hx(76),
+       Bx = Hx(6476),
+       ox = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L20)

```diff
-         af = (0, nf.i)(bf, "y");
+         fx = (0, Bx.h)(Kx, "y");
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L32)

```diff
-   40204: (ff, tf, If) => {
+   40376: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L34)

```diff
-       showFirstWorldSetupPopup: () => Cf
+       showFirstWorldSetupV2Popup: () => Yx
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L36-L49` → after: `L36-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L36-L49) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L36-L49)

```diff
-     If(7095), If(37063);
-     var bf = If(6368),
-       ef = If(77),
-       Lf = If(2802),
-       nf = If(1379),
-       Ef = If(1641),
-       af = If(37081),
-       df = If(1686),
-       sf = If(7100),
-       Df = If(1768),
-       zf = If(2728),
-       uf = If(37074),
-       Xf = If(6365),
-       of = If(1474);
+     Hx(7314), Hx(37169);
+     var Kx = Hx(6524),
+       rx = Hx(76),
+       vx = Hx(2837),
+       Bx = Hx(1391),
+       ox = Hx(1662),
+       fx = Hx(37189),
+       cx = Hx(7323),
+       Tx = Hx(1772),
+       px = Hx(1505),
+       hx = Hx(2764),
+       Px = Hx(37183),
+       Zx = Hx(6521),
+       jx = Hx(1482);
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L54-L55` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L54) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L54-L55)

```diff
-         closed: !1,
-         requestClose: () => {}
+         closed: !1
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L58` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L57) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L58)

```diff
-         body: If => (0, of.jsx)(wf, {
+         body: Hx => (0, jx.jsx)(Sx, {
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L72` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L64) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L72)

```diff
-           tf.closed = !0, tf.requested || (0, Xf.k)("none")
+           Ex.closed = !0, Ex.requested || (0, Zx.l)("none")
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L88` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L80) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L88)

```diff
-       } = (0, nf.B)(), [rf, Tf] = (0, ef.useState)(bf.v), [Of, kf] = (0, ef.useState)(!1), [Kf, lf] = (0, ef.useState)(!1), [Bf, Qf] = (0, ef.useState)(""), Yf = (0, ef.useRef)(performance.now()), Af = (0, zf.b)();
+       } = (0, Bx.J)(), [ux, ax] = (0, rx.useState)(Kx.A), [Rx, tx] = (0, rx.useState)(!1), [Ax, bx] = (0, rx.useState)(""), Qx = (0, hx.b)();
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L90` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L82) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L90)

```diff
-         (0, Xf.s)()
+         (0, Zx.q)()
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L92-L121` → after: `L84-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L84-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L84-L96) · [Before (L92-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L92-L121)

```diff
-       const Sf = () => (performance.now() - Yf.current) / 1e3,
-         Vf = ff => ({
-           isEnabled: () => rf.plugins[ff],
-           XT: tf => {
-             (0, Xf.o)({
-               plugin: ff,
-               enabled: tf
-             }), Tf({
-               ...rf,
-               plugins: {
-                 ...rf.plugins,
-                 [ff]: tf
-               }
-             })
-           }
-         }),
- ... (14 more removed lines; see GitHub link above)
+       const nx = xx => ({
+         isEnabled: () => ux.plugins[xx],
+         JQ: Ex => {
+           (0, Zx.m)({
+             plugin: xx,
+             enabled: Ex
+           }), ax({
+             ...ux,
+             plugins: {
+               ...ux.plugins,
+               [xx]: Ex
+             }
+           })
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L123-L161` → after: `L98-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L98-L103) · [Before (L123-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L123-L161)

```diff
-       }));
-       const Rf = (0, Xf.c)(rf, Jf);
-       return (0, of.jsxs)("div", {
-         className: "CreateCustomLobby FirstWorldSetup",
-         children: [(0, of.jsx)("div", {
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, of.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: Jf("homePage:myWorld")
-           })
-         }), (0, of.jsxs)("div", {
-           className: "FirstWorldSetupLead",
-           children: [(0, of.jsx)("div", {
-             className: "FirstWorldSetupSummary",
-             children: Rf
-           }), (0, of.jsx)(Df.q, {
- ... (23 more removed lines; see GitHub link above)
+       });
+       return (0, jx.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, jx.jsx)(px.e, {
+           children: Gx("homePage:myWorld")
+         }), (0, jx.jsx)(fx.e, {
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L163` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L105) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L163)

```diff
-           children: (0, of.jsxs)("div", {
+           children: (0, jx.jsxs)("div", {
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L165` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L107) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L165)

```diff
-             children: [(0, of.jsx)(uf.c, {
+             children: [(0, jx.jsx)(Px.d, {
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L168` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L110) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L168)

```diff
-                 (0, bf.y)(ff) && ff !== rf.defaultGamemode && ((0, Xf.o)({
+                 (0, Kx.B)(xx) && xx !== ux.defaultGamemode && ((0, Zx.m)({
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L177-L178` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L119-L120) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L177-L178)

```diff
-             }), (0, of.jsx)(uf.e, {
-               mapTypes: bf.f,
+             }), (0, jx.jsx)(Px.g, {
+               mapTypes: Kx.j,
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L181` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L123) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L181)

```diff
-                 (0, bf.z)(ff) && ff !== rf.mapType && ((0, Xf.o)({
+                 (0, Kx.C)(xx) && xx !== ux.mapType && ((0, Zx.m)({
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L190` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L132) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L190)

```diff
-             }), (0, of.jsx)(sf.c, {
+             }), (0, jx.jsx)(cx.b, {
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L204` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L167) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L204)

```diff
-   7100: (ff, tf, If) => {
+   7323: (xx, Ex, Hx) => {
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L206` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L169) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L206)

```diff
-       c: () => df
+       b: () => Tx
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L208` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L171) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L208)

```diff
-     var bf = If(1293),
+     var Kx = Hx(1311),
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L210-L213` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L173-L177) · [Before (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L210-L213)

```diff
-       Lf = If(6368),
-       nf = If(1379),
-       Ef = If(1474);
-     const af = [...Lf.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       vx = Hx(6524),
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1482);
+     const cx = [...vx.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L221-L234` → after: `L185-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L185-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L185-L196) · [Before (L221-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L221-L234)

```diff
-       } = (0, nf.B)(), df = ff.advancedMode ? af.map((tf => [tf, ff.callbacks[tf]])) : Lf.h.map((tf => [tf, ff.callbacks[tf]])), Df = (0, Ef.jsx)("div", {
-         className: ef()("PluginsGrid", {
-           SectionBody: !If
-         }),
-         children: df.map((ff => {
-           let [If, bf] = ff;
-           return (0, Ef.jsx)(sf, {
-             plugin: If,
-             callbacks: bf,
-             disabled: tf
-           }, If)
-         }))
-       });
-       return If ? Df : (0, Ef.jsxs)("div", {
+       } = (0, Bx.J)(), rx = (xx.advancedMode ? cx.map((Ex => [Ex, xx.callbacks[Ex]])) : vx.l.map((Ex => [Ex, xx.callbacks[Ex]]))).map((xx => {
+         let [Hx, Kx] = xx;
+         return (0, fx.jsx)(px, {
+           plugin: Hx,
+           callbacks: Kx,
+           disabled: Ex
+         }, Hx)
+       }));
+       return Hx ? (0, fx.jsx)("div", {
+         className: "PluginsGrid",
+         children: rx
+       }) : (0, fx.jsxs)("div", {
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L239` → after: `L201-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L201-L205) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L239)

```diff
-         }), Df]
+         }), (0, fx.jsx)(ox.b, {
+           level: 2,
+           className: "PluginsGrid SectionBody",
+           children: rx
+         })]
```

#### 27. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L248` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L214) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L248)

```diff
-           XT: bf
+           JQ: Kx
```

#### 28. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L254-L255` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L220-L222) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L254-L255)

```diff
-       } = (0, nf.B)(), df = If();
-       return (0, Ef.jsxs)("div", {
+       } = (0, Bx.J)(), Tx = Hx();
+       return (0, fx.jsxs)(ox.b, {
+         level: 2,
```

#### 29. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L268` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L235) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L268)

```diff
-             src: `/textures/games/classic/customGames/${tf}.png`,
+             src: `/textures/games/classic/customGames/${Ex}.png`,
```

#### 30. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L305` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L272) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L305)

```diff
-   37074: (ff, tf, If) => {
+   37183: (xx, Ex, Hx) => {
```

#### 31. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L307-L308` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L274-L275) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L307-L308)

```diff
-       c: () => df,
-       e: () => sf
+       d: () => Tx,
+       g: () => px
```

#### 32. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L310-L311` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L277-L278) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L310-L311)

```diff
-     If(77);
-     var bf = If(1293),
+     var Kx = Hx(1475),
+       rx = (Hx(76), Hx(1311)),
```

#### 33. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L313-L316` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L280-L283) · [Before (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L313-L316)

```diff
-       Lf = If(6368),
-       nf = If(440),
-       Ef = If(1379),
-       af = If(1474);
+       Bx = Hx(6524),
+       ox = Hx(452),
+       fx = Hx(1391),
+       cx = Hx(1482);
```

#### 34. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L327` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L294) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L327)

```diff
-       } = (0, Ef.B)();
+       } = (0, fx.J)();
```

#### 35. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L335` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L302-L303) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L335)

```diff
-         }), (0, af.jsx)("div", {
+         }), (0, cx.jsx)(Kx.b, {
+           level: 2,
```

#### 36. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L337` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L305) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L337)

```diff
-           children: Lf.B.map((ff => bf || (0, Lf.y)(ff) ? (0, af.jsx)("button", {
+           children: Bx.H.map((xx => rx || (0, Bx.B)(xx) ? (0, cx.jsx)("button", {
```

#### 37. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L347-L349` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L315-L317) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L347-L349)

```diff
-               "--background-image": `url(${nf.v[ff]})`
-             },
-             children: nf.t[ff]
+               "--background-image": `url(${ox.q[xx]})`
+             },
+             children: ox.p[xx]
```

#### 38. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L366` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L334) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L366)

```diff
-       } = (0, Ef.B)();
+       } = (0, fx.J)();
```

#### 39. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L374` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L342-L343) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L374)

```diff
-         }), (0, af.jsx)("div", {
+         }), (0, cx.jsx)(Kx.b, {
+           level: 2,
```

#### 40. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L376` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L345) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L376)

```diff
-           children: tf.map((ff => df || (0, Lf.z)(ff) ? (0, af.jsx)("button", {
+           children: Ex.map((xx => Tx || (0, Bx.C)(xx) ? (0, cx.jsx)("button", {
```

#### 41. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L386-L388` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L355-L357) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L386-L388)

```diff
-               "--background-image": `url(${nf.o[ff]})`
-             },
-             children: nf.n[ff]
+               "--background-image": `url(${ox.h[xx]})`
+             },
+             children: ox.g[xx]
```

#### 42. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L394-L395` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/140.js#L363-L364) · [Before (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/140.js#L394-L395)

```diff
-   7095: () => {},
-   37063: () => {}
+   7314: () => {},
+   37169: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L4-L19)

```diff
-   7159: (ff, tf) => {
-     tf.d = function(ff, tf) {
-       if (ff && tf) {
-         var If = Array.isArray(tf) ? tf : tf.split(","),
-           bf = ff.name || "",
-           ef = (ff.type || "").toLowerCase(),
-           Lf = ef.replace(/\/.*$/, "");
-         return If.some((function(ff) {
-           var tf = ff.trim().toLowerCase();
-           return "." === tf.charAt(0) ? bf.toLowerCase().endsWith(tf) : tf.endsWith("/*") ? Lf === tf.replace(/\/.*$/, "") : ef === tf
-         }))
-       }
-       return !0
-     }
-   },
-   7134: (ff, tf, If) => {
+   37189: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L6) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L21)

```diff
-       b: () => ot
+       e: () => fx
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L23-L43` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L8-L12) · [Before (L23-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L23-L43)

```diff
-     var bf = If(77),
-       ef = If(7143),
-       Lf = If.n(ef);
- 
-     function nf(ff, tf, If, bf) {
-       return new(If || (If = Promise))((function(ef, Lf) {
-         function nf(ff) {
-           try {
-             af(bf.next(ff))
-           } catch (tf) {
-             Lf(tf)
-           }
-         }
- 
-         function Ef(ff) {
-           try {
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(76),
+       Bx = Hx(6476),
+       ox = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L45-L52` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L14-L29) · [Before (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L45-L52)

```diff
-         function af(ff) {
-           var tf;
-           ff.done ? ef(ff.value) : (tf = ff.value, tf instanceof If ? tf : new If((function(ff) {
-             ff(tf)
-           }))).then(nf, Ef)
-         }
-         af((bf = bf.apply(ff, tf || [])).next())
-       }))
+     function fx(xx) {
+       let {
+         locked: Ex,
+         children: Hx
+       } = xx;
+       const Kx = (0, vx.useRef)(null),
+         fx = (0, Bx.h)(Kx, "y");
+       return (0, ox.jsx)("div", {
+         ref: Kx,
+         className: rx()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: fx.before,
+           CreateCustomLobbyBodyMoreBelow: fx.after
+         }),
+         "data-pad-ignore": Ex || void 0,
+         children: Hx
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L55-L63` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L52-L56) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L55-L63)

```diff
-     function Ef(ff, tf) {
-       var If, bf, ef, Lf, nf = {
-         label: 0,
-         sent: function() {
-           if (1 & ef[0]) throw ef[1];
-           return ef[1]
-         },
-         trys: [],
-         ops: []
+     function Sx(xx) {
+       const Ex = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L65-L255` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L58-L73) · [Before (L65-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L65-L255)

```diff
-       return Lf = {
-         next: Ef(0),
-         throw: Ef(1),
-         return: Ef(2)
-       }, "function" === typeof Symbol && (Lf[Symbol.iterator] = function() {
-         return this
-       }), Lf;
- 
-       function Ef(Ef) {
-         return function(af) {
-           return function(Ef) {
-             if (If) throw new TypeError("Generator is already executing.");
-             for (; Lf && (Lf = 0, Ef[0] && (nf = 0)), nf;) try {
-               if (If = 1, bf && (ef = 2 & Ef[0] ? bf.return : Ef[0] ? bf.throw || ((ef = bf.return) && ef.call(bf), 0) : bf.next) && !(ef = ef.call(bf, Ef[1])).done) return ef;
-               switch (bf = 0, ef && (Ef = [2 & Ef[0], ef.value]), Ef[0]) {
-                 case 0:
- ... (175 more removed lines; see GitHub link above)
+       ox.NotificationProvider.showCustomPopup({
+         body: Hx => (0, Yx.jsx)(dx, {
+           flow: Ex,
+           close: Hx,
+           ...xx
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           Ex.requestClose("x")
+         },
+         dismiss: () => {
+           Ex.requestClose("back")
+         },
+         onClose: () => {
+           Ex.closed = !0, Ex.requested || (0, jx.l)("none")
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L257-L273` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L75) · [Before (L257-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L257-L273)

```diff
-         return ff
-       }(ff);
-       if ("string" !== typeof If.path) {
-         var bf = ff.webkitRelativePath;
-         Object.defineProperty(If, "path", {
-           value: "string" === typeof tf ? tf : "string" === typeof bf && bf.length > 0 ? bf : ff.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return If
-     }
-     var zf = [".DS_Store", "Thumbs.db"];
- 
-     function uf(ff) {
- ... (1 more removed lines; see GitHub link above)
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L277-L313` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L79-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L79-L106) · [Before (L277-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L277-L313)

```diff
-       return Uf(ff.target.files).map((function(ff) {
-         return Df(ff)
-       }))
-     }
- 
-     function of(ff) {
-       return nf(this, void 0, void 0, (function() {
-         return Ef(this, (function(tf) {
-           switch (tf.label) {
-             case 0:
-               return [4, Promise.all(ff.map((function(ff) {
-                 return ff.getFile()
-               })))];
-             case 1:
-               return [2, tf.sent().map((function(ff) {
-                 return Df(ff)
- ... (21 more removed lines; see GitHub link above)
+       let {
+         flow: Ex,
+         close: Hx,
+         onCreating: ox,
+         onCreated: Sx,
+         onFailedClosed: dx,
+         join: Gx
+       } = xx;
+       const {
+         t: ux
+       } = (0, Bx.J)(), [ax, Rx] = (0, rx.useState)(Kx.A), [tx, Ax] = (0, rx.useState)(!1), [bx, Qx] = (0, rx.useState)(!1), [nx, wx] = (0, rx.useState)(""), Dx = (0, rx.useRef)(performance.now()), Fx = (0, Px.b)();
+       (0, rx.useEffect)((() => {
+         (0, jx.q)()
+       }), []);
+       const Xx = () => (performance.now() - Dx.current) / 1e3,
+         qx = xx => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L315-L391` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L108-L116) · [Before (L315-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L315-L391)

```diff
-         }))
-       }))
-     }
- 
-     function wf(ff) {
-       return ff.filter((function(ff) {
-         return -1 === zf.indexOf(ff.name)
-       }))
-     }
- 
-     function Uf(ff) {
-       if (null === ff) return [];
-       for (var tf = [], If = 0; If < ff.length; If++) {
-         var bf = ff[If];
-         tf.push(bf)
-       }
- ... (61 more removed lines; see GitHub link above)
+         }),
+         gx = xx => {
+           (0, jx.i)(xx, Xx()), Ex.requested = !0, Qx(!0), ox(!0), wx(""), (0, jx.o)(ax), vx.c.createPersonalWorld(ax).then((xx => {
+             ox(!1);
+             const Kx = Sx(xx);
+             !Ex.closed && Fx.current ? (Hx(), Gx(xx)) : Kx || (0, jx.l)("Ap")
+           }), (xx => {
+             if (console.error("Failed to create personal world:", xx), ox(!1), Ex.requested = !1, Ex.closed || !Fx.current) return (0, jx.l)("none"), void dx(xx);
+             wx(xx.message), Qx(!1)
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L393-L409` → after: `L118-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L118-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L118-L198) · [Before (L393-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L393-L409)

```diff
-         }()
-       }))
-     }
- 
-     function Kf(ff) {
-       return nf(this, void 0, void 0, (function() {
-         return Ef(this, (function(tf) {
-           return [2, new Promise((function(tf, If) {
-             ff.file((function(If) {
-               var bf = Df(If, ff.fullPath);
-               tf(bf)
-             }), (function(ff) {
-               If(ff)
-             }))
-           }))]
-         }))
- ... (1 more removed lines; see GitHub link above)
+         };
+       (0, rx.useLayoutEffect)((() => {
+         Ex.requestClose = xx => {
+           if (Ex.requested || nx) return (0, jx.i)(xx, Xx()), void Hx();
+           gx(xx)
+         }
+       }));
+       const Vx = (0, jx.g)(ax, ux);
+       return (0, Yx.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, Yx.jsx)(hx.e, {
+           children: ux("homePage:myWorld")
+         }), (0, Yx.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, Yx.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+ ... (65 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L411` → after: `L200-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L200-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L200-L211) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L411)

```diff
-     var lf = If(7159);
+   },
+   7323: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Tx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(6524),
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1482);
+     const cx = [...vx.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L414-L431` → after: `L214-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L214-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L214-L240) · [Before (L414-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L414-L431)

```diff
-       return function(ff) {
-         if (Array.isArray(ff)) return jf(ff)
-       }(ff) || function(ff) {
-         if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
-       }(ff) || Vf(ff) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Qf(ff, tf) {
-       var If = Object.keys(ff);
-       if (Object.getOwnPropertySymbols) {
-         var bf = Object.getOwnPropertySymbols(ff);
-         tf && (bf = bf.filter((function(tf) {
-           return Object.getOwnPropertyDescriptor(ff, tf).enumerable
-         }))), If.push.apply(If, bf)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: Ex,
+         hideWrapper: Hx
+       } = xx, {
+         t: Kx
+       } = (0, Bx.J)(), rx = (xx.advancedMode ? cx.map((Ex => [Ex, xx.callbacks[Ex]])) : vx.l.map((Ex => [Ex, xx.callbacks[Ex]]))).map((xx => {
+         let [Hx, Kx] = xx;
+         return (0, fx.jsx)(px, {
+           plugin: Hx,
+           callbacks: Kx,
+           disabled: Ex
+         }, Hx)
+       }));
+       return Hx ? (0, fx.jsx)("div", {
+         className: "PluginsGrid",
+         children: rx
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L435-L492` → after: `L244-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L244-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L244-L285) · [Before (L435-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L435-L492)

```diff
-       for (var tf = 1; tf < arguments.length; tf++) {
-         var If = null != arguments[tf] ? arguments[tf] : {};
-         tf % 2 ? Qf(Object(If), !0).forEach((function(tf) {
-           Af(ff, tf, If[tf])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Qf(Object(If)).forEach((function(tf) {
-           Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
-         }))
-       }
-       return ff
-     }
- 
-     function Af(ff, tf, If) {
-       return tf in ff ? Object.defineProperty(ff, tf, {
-         value: If,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: Ex,
+         callbacks: {
+           isEnabled: Hx,
+           JQ: Kx
+         },
+         disabled: vx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Bx.J)(), Tx = Hx();
+       return (0, fx.jsxs)(ox.b, {
+         level: 2,
+         className: rx()("PluginCard", {
+           PluginCardEnabled: Tx,
+           PluginCardDisabledForm: vx
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L494-L516` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L287-L294) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L494-L516)

```diff
-     var Rf = "file-invalid-type",
-       Pf = "file-too-large",
-       yf = "file-too-small",
-       mf = "too-many-files",
-       hf = function(ff) {
-         ff = Array.isArray(ff) && 1 === ff.length ? ff[0] : ff;
-         var tf = Array.isArray(ff) ? "one of ".concat(ff.join(", ")) : ff;
-         return {
-           code: Rf,
-           message: "File type must be ".concat(tf)
-         }
-       },
-       vf = function(ff) {
-         return {
-           code: Pf,
-           message: "File is larger than ".concat(ff, " ").concat(1 === ff ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const hx = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L519-L563` → after: `L297-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L297-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L297-L303) · [Before (L519-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L519-L563)

```diff
-         code: mf,
-         message: "Too many files"
-       };
- 
-     function Zf(ff, tf) {
-       var If = "application/x-moz-file" === ff.type || (0, lf.d)(ff, tf);
-       return [If, If ? null : hf(tf)]
-     }
- 
-     function xf(ff, tf, If) {
-       if (Mf(ff.size))
-         if (Mf(tf) && Mf(If)) {
-           if (ff.size > If) return [!1, vf(If)];
-           if (ff.size < tf) return [!1, Nf(tf)]
-         } else {
-           if (Mf(tf) && ff.size < tf) return [!1, Nf(tf)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L565-L577` → after: `L305-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L305-L317) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L565-L577)

```diff
-     }
- 
-     function Ff(ff) {
-       return "audio/*" === ff || "video/*" === ff || "image/*" === ff || "text/*" === ff || /\w+\/[-+.\w]+/g.test(ff)
-     }
- 
-     function Hf(ff) {
-       return /^.*\.[\w]+$/.test(ff)
-     }
-     var ft = ["children"],
-       tt = ["open"],
-       It = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       bt = ["refKey", "onChange", "onClick"];
+   },
+   37183: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Tx,
+       g: () => px
+     });
+     var Kx = Hx(1475),
+       rx = (Hx(76), Hx(1311)),
+       vx = Hx.n(rx),
+       Bx = Hx(6524),
+       ox = Hx(452),
+       fx = Hx(1391),
+       cx = Hx(1482);
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L580-L637` → after: `L320-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L320-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L320-L354) · [Before (L580-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L580-L637)

```diff
-       return function(ff) {
-         if (Array.isArray(ff)) return Et(ff)
-       }(ff) || function(ff) {
-         if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
-       }(ff) || nt(ff) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Lt(ff, tf) {
-       return function(ff) {
-         if (Array.isArray(ff)) return ff
-       }(ff) || function(ff, tf) {
-         var If = null == ff ? null : "undefined" !== typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
-         if (null == If) return;
-         var bf, ef, Lf = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: Ex,
+         onChange: Hx,
+         showAll: rx,
+         disabled: Tx = !1
+       } = xx;
+       const {
+         t: px
+       } = (0, fx.J)();
+       return (0, cx.jsxs)("div", {
+         className: vx()("BloxdForm GamemodeForm", {
+           BasicOptions: !rx
+         }),
+         children: [(0, cx.jsx)("div", {
+           className: "SectionTitle",
+           children: px("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L641-L653` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L358-L359) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L641-L653)

```diff
-       for (var tf = 1; tf < arguments.length; tf++) {
-         var If = null != arguments[tf] ? arguments[tf] : {};
-         tf % 2 ? dt(Object(If), !0).forEach((function(tf) {
-           st(ff, tf, If[tf])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : dt(Object(If)).forEach((function(tf) {
-           Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
-         }))
-       }
-       return ff
-     }
- 
-     function st(ff, tf, If) {
-       return tf in ff ? Object.defineProperty(ff, tf, {
+       let {
+         mapTypes: Ex,
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L655-L1075` → after: `L361-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L361-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L361-L393) · [Before (L655-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ff[tf] = If, ff
-     }
- 
-     function Dt(ff, tf) {
-       if (null == ff) return {};
-       var If, bf, ef = function(ff, tf) {
-         if (null == ff) return {};
-         var If, bf, ef = {},
-           Lf = Object.keys(ff);
-         for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || (ef[If] = ff[If]);
-         return ef
-       }(ff, tf);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: rx,
+         showAll: Tx,
+         disabled: px = !1,
+         children: hx
+       } = xx;
+       const {
+         t: Px
+       } = (0, fx.J)();
+       return (0, cx.jsxs)("div", {
+         className: vx()("BloxdForm MapTypeForm", {
+           BasicOptions: !Tx
+         }),
+         children: [(0, cx.jsx)("div", {
+           className: "SectionTitle",
+           children: Px("customLobby:mapType")
+         }), (0, cx.jsx)(Kx.b, {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1078-L1116` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/141.js#L396-L398) · [Before (L1078-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/141.js#L1078-L1116)

```diff
- 
-     function Ct(ff, tf) {
-       switch (tf.type) {
-         case "focus":
-           return ct(ct({}, ff), {}, {
-             bK: !0
-           });
-         case "blur":
-           return ct(ct({}, ff), {}, {
-             bK: !1
-           });
-         case "openDialog":
-           return ct(ct({}, Xt), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   7314: () => {},
+   37169: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L2)

```diff
- export const ids = [142, 150];
+ export const ids = [142];
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L4-L5)

```diff
-   7148: (ff, tf, If) => {
-     var bf = If(7154);
+   7375: (xx, Ex) => {
+     Ex.d = function(xx, Ex) {
+       if (xx && Ex) {
+         var Hx = Array.isArray(Ex) ? Ex : Ex.split(","),
+           Kx = xx.name || "",
+           rx = (xx.type || "").toLowerCase(),
+           vx = rx.replace(/\/.*$/, "");
+         return Hx.some((function(xx) {
+           var Ex = xx.trim().toLowerCase();
+           return "." === Ex.charAt(0) ? Kx.toLowerCase().endsWith(Ex) : Ex.endsWith("/*") ? vx === Ex.replace(/\/.*$/, "") : rx === Ex
+         }))
+       }
+       return !0
+     }
+   },
+   7351: (xx, Ex, Hx) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L7` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L27-L35) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L7)

```diff
-     function ef() {}
+     function Bx(xx, Ex, Hx, Kx) {
+       return new(Hx || (Hx = Promise))((function(rx, vx) {
+         function Bx(xx) {
+           try {
+             fx(Kx.next(xx))
+           } catch (Ex) {
+             vx(Ex)
+           }
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L14` → after: `L37-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L37-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L37-L126) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L9-L14)

```diff
-     function Lf() {}
-     Lf.resetWarningCache = ef, ff.exports = function() {
-       function ff(ff, tf, If, ef, Lf, nf) {
-         if (nf !== bf) {
-           var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Ef.name = "Invariant Violation", Ef
+         function ox(xx) {
+           try {
+             fx(Kx.throw(xx))
+           } catch (Ex) {
+             vx(Ex)
+           }
+         }
+ 
+         function fx(xx) {
+           var Ex;
+           xx.done ? rx(xx.value) : (Ex = xx.value, Ex instanceof Hx ? Ex : new Hx((function(xx) {
+             xx(Ex)
+           }))).then(Bx, ox)
+         }
+         fx((Kx = Kx.apply(xx, Ex || [])).next())
+       }))
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L18` → after: `L132-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L132-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L132-L256) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L18)

```diff
-       function tf() {
+     function fx(xx, Ex) {
+       var Hx = "function" === typeof Symbol && xx[Symbol.iterator];
+       if (!Hx) return xx;
+       var Kx, rx, vx = Hx.call(xx),
+         Bx = [];
+       try {
+         for (;
+           (void 0 === Ex || Ex-- > 0) && !(Kx = vx.next()).done;) Bx.push(Kx.value)
+       } catch (ox) {
+         rx = {
+           error: ox
+         }
+       } finally {
+         try {
+           Kx && !Kx.done && (Hx = vx.return) && Hx.call(vx)
+         } finally {
+ ... (109 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L21-L45` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L268) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L21-L45)

```diff
-       ff.isRequired = ff;
-       var If = {
-         array: ff,
-         bigint: ff,
-         bool: ff,
-         func: ff,
-         number: ff,
-         object: ff,
-         string: ff,
-         symbol: ff,
-         any: ff,
-         arrayOf: tf,
-         element: ff,
-         elementType: ff,
-         instanceOf: tf,
-         node: ff,
- ... (9 more removed lines; see GitHub link above)
+       return Hx
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L47-L64` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L270) · [Before (L47-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L47-L64)

```diff
-   },
-   7143: (ff, tf, If) => {
-     ff.exports = If(7148)()
-   },
-   7154: ff => {
-     ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   7181: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => sf,
-       f: () => df
-     });
-     var bf = If(77),
-       ef = If(1768),
-       Lf = If(1379),
-       nf = If(99),
- ... (2 more removed lines; see GitHub link above)
+     var hx = [".DS_Store", "Thumbs.db"];
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L66-L67` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L272-L279) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L66-L67)

```diff
-     function df() {
-       return !(0, nf.isMobile)()
+     function Px(xx) {
+       return "object" === typeof xx && null !== xx
+     }
+ 
+     function Zx(xx) {
+       return dx(xx.target.files).map((function(xx) {
+         return px(xx)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L71-L89` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L283-L293) · [Before (L71-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L71-L89)

```diff
-       let {
-         disabled: tf,
-         openFolderPicker: If,
-         onFiles: nf
-       } = ff;
-       const {
-         t: sf
-       } = (0, Lf.B)(), Df = (0, bf.useRef)(null);
-       return (0, af.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, af.jsx)("input", {
-           ref: Df,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (3 more removed lines; see GitHub link above)
+       return Bx(this, void 0, void 0, (function() {
+         return ox(this, (function(Ex) {
+           switch (Ex.label) {
+             case 0:
+               return [4, Promise.all(xx.map((function(xx) {
+                 return xx.getFile()
+               })))];
+             case 1:
+               return [2, Ex.sent().map((function(xx) {
+                 return px(xx)
+               }))]
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L91-L102` → after: `L295-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L295-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L295-L316) · [Before (L91-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L91-L102)

```diff
-         }), df() && (0, af.jsx)(ef.i, {
-           disabled: tf,
-           onClick: If,
-           children: sf("general:chooseFolder")
-         }), (0, af.jsx)(ef.i, {
-           disabled: tf,
-           onClick: () => {
-             (0, Ef.e)(Df.current)
-           },
-           children: sf("general:chooseZip")
-         })]
-       })
+         }))
+       }))
+     }
+ 
+     function Yx(xx, Ex) {
+       return Bx(this, void 0, void 0, (function() {
+         var Hx;
+         return ox(this, (function(Kx) {
+           switch (Kx.label) {
+             case 0:
+               return xx.items ? (Hx = dx(xx.items).filter((function(xx) {
+                 return "file" === xx.kind
+               })), "drop" !== Ex ? [2, Hx] : [4, Promise.all(Hx.map(Gx))]) : [3, 2];
+             case 1:
+               return [2, Sx(ux(Kx.sent()))];
+             case 2:
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L123-L153` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L320-L322) · [Before (L123-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L123-L153)

```diff
-       let {
-         diagnostics: tf,
-         more: If = 0,
-         t: bf
-       } = ff;
-       return (0, Lf.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [tf.map(((ff, tf) => {
-           const If = (0, ef.i)(ff),
-             Ef = function(ff, tf) {
-               const If = (0, ef.e)(null !== ff && void 0 !== ff ? ff : []);
-               if (0 === If.length) return null;
-               return If.map((ff => ff.map((ff => tf(nf[ff]))).join(", "))).join("; ")
-             }(ff.variants, bf);
-           return (0, Lf.jsxs)("li", {
-             children: [If && (0, Lf.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       return xx.filter((function(xx) {
+         return -1 === hx.indexOf(xx.name)
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L157-L173` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L326-L331) · [Before (L157-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L157-L173)

```diff
-       let {
-         className: tf,
-         label: If,
-         diagnostics: ef,
-         t: nf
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
-         })]
- ... (1 more removed lines; see GitHub link above)
+       if (null === xx) return [];
+       for (var Ex = [], Hx = 0; Hx < xx.length; Hx++) {
+         var Kx = xx[Hx];
+         Ex.push(Kx)
+       }
+       return Ex
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L175-L240` → after: `L333-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L333-L337) · [Before (L175-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L175-L240)

```diff
-   },
-   8736: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => of,
-       c: () => Cf
-     });
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(7134),
-       Ef = If(1776),
-       af = If(1686),
-       df = If(1379),
-       sf = If(8742),
-       Df = If(5474),
-       zf = If(7177),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function Gx(xx) {
+       if ("function" !== typeof xx.webkitGetAsEntry) return ax(xx);
+       var Ex = xx.webkitGetAsEntry();
+       return Ex && Ex.isDirectory ? tx(Ex) : ax(xx)
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L244-L260` → after: `L341-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L341-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L341-L472) · [Before (L244-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L244-L260)

```diff
-       const {
-         t: tf
-       } = (0, df.B)(), [If, ef] = (0, bf.useState)(!1), [Lf, nf] = (0, bf.useState)(null), Ef = (0, bf.useRef)(!1);
-       return {
-         loading: If,
-         error: Lf,
-         setError: nf,
-         onFiles: async function(If) {
-           if (!Ef.current) {
-             Ef.current = !0, ef(!0), nf(null);
-             try {
-               await ff(await (0, sf.c)(If))
-             } catch (bf) {
-               bf instanceof Df.b ? nf((0, zf.j)(tf, bf.translationKey, bf.params)) : (console.error("Failed to load the shader pack", bf), nf(tf("shaderPack:unexpectedError")))
-             } finally {
-               Ef.current = !1, ef(!1)
- ... (1 more removed lines; see GitHub link above)
+       return xx.reduce((function(xx, Ex) {
+         return cx(cx([], fx(xx), !1), fx(Array.isArray(Ex) ? ux(Ex) : [Ex]), !1)
+       }), [])
+     }
+ 
+     function ax(xx) {
+       var Ex = xx.getAsFile();
+       if (!Ex) return Promise.reject("".concat(xx, " is not a File"));
+       var Hx = px(Ex);
+       return Promise.resolve(Hx)
+     }
+ 
+     function Rx(xx) {
+       return Bx(this, void 0, void 0, (function() {
+         return ox(this, (function(Ex) {
+           return [2, xx.isDirectory ? tx(xx) : Ax(xx)]
+ ... (116 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L276-L279` → after: `L490-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L490-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L490-L536) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L276-L279)

```diff
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const bf = {};
-       for (const ef in If) bf[ef] = `\0${ef}\0`;
-       return ff(tf, bf).replace(/\0(\w+)\0/g, ((ff, tf) => If[tf]))
+       (null == Ex || Ex > xx.length) && (Ex = xx.length);
+       for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
+       return Kx
+     }
+     var gx = "file-invalid-type",
+       Vx = "file-too-large",
+       Ix = "file-too-small",
+       lx = "too-many-files",
+       yx = function(xx) {
+         xx = Array.isArray(xx) && 1 === xx.length ? xx[0] : xx;
+         var Ex = Array.isArray(xx) ? "one of ".concat(xx.join(", ")) : xx;
+         return {
+           code: gx,
+           message: "File type must be ".concat(Ex)
+         }
+       },
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L283` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L540) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L283)

```diff
-       return null === ff.file ? null : ff.line > 0 ? `${ff.file}:${ff.line}` : ff.file
+       return void 0 !== xx && null !== xx
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L287-L290` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L544) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L287-L290)

```diff
-       const tf = new Map(ff.map((ff => [af(ff).join("."), ff])));
-       if (0 === tf.size) return [];
-       const If = sf([...tf.values()]);
-       return 0 === If[0].length ? [] : If
+       return "function" === typeof xx.isPropagationStopped ? xx.isPropagationStopped() : "undefined" !== typeof xx.cancelBubble && xx.cancelBubble
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L294` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L548-L550) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L294)

```diff
-       return ef.map((tf => tf(ff)))
+       return xx.dataTransfer ? Array.prototype.some.call(xx.dataTransfer.types, (function(xx) {
+         return "Files" === xx || "application/x-moz-file" === xx
+       })) : !!xx.target && !!xx.target.files
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L299-L309` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L554) · [Before (L299-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L299-L309)

```diff
-       const tf = ef.map((tf => new Set(ff.map(tf)))),
-         If = tf.reduce(((ff, tf) => ff * tf.size), 1),
-         bf = tf.every(((ff, tf) => 1 === ff.size || ff.size === df[tf]));
-       if (If === ff.length && bf) return [ef.filter(((ff, If) => 1 === tf[If].size)).map((tf => tf(ff[0])))];
-       let Lf = null;
-       for (let nf = 0; nf < ef.length; nf++) {
-         if (1 === tf[nf].size) continue;
-         const If = Df(ff, ef[nf]).flatMap(sf);
-         (null === Lf || If.length < Lf.length) && (Lf = If)
-       }
-       return Lf
+       xx.preventDefault()
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L312-L317` → after: `L557-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L557-L563) · [Before (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L312-L317)

```diff
-     function Df(ff, tf) {
-       const If = new Map;
-       for (const ef of ff) {
-         var bf;
-         const ff = tf(ef);
-         If.set(ff, [...null !== (bf = If.get(ff)) && void 0 !== bf ? bf : [], ef])
+     function ix() {
+       for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+       return function(xx) {
+         for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
+         return Ex.some((function(Ex) {
+           return !Lx(xx) && Ex && Ex.apply(void 0, [xx].concat(Kx)), Lx(xx)
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L345-L392` → after: `L568-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L568-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L568-L606) · [Before (L345-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L345-L392)

```diff
-       var tf, If, Df;
-       let {
-         existing: of,
-         onPublished: rf
-       } = ff;
-       const {
-         t: kf
-       } = (0, Xf.B)(), {
-         userContext: Kf,
-         isUserContextUpdating: lf
-       } = (0, sf.c)(), [Bf, Qf] = (0, bf.useState)(null), [Yf, Af] = (0, bf.useState)(0), [Sf, Vf] = (0, bf.useState)(null !== (tf = null === of || void 0 === of ? void 0 : of.name) && void 0 !== tf ? tf : ""), jf = (0, bf.useRef)(Sf), Rf = (0, bf.useRef)(""), Pf = ff => {
-         jf.current = ff, Vf(ff)
-       }, [yf, mf] = (0, bf.useState)(null !== (If = null === of || void 0 === of ? void 0 : of.description) && void 0 !== If ? If : ""), hf = (0, bf.useRef)(yf), vf = (0, bf.useRef)(""), Nf = ff => {
-         hf.current = ff, mf(ff)
-       }, [Gf, Zf] = (0, bf.useState)(!1), {
-         loading: xf,
- ... (32 more removed lines; see GitHub link above)
+       return "audio/*" === xx || "video/*" === xx || "image/*" === xx || "text/*" === xx || /\w+\/[-+.\w]+/g.test(xx)
+     }
+ 
+     function Nx(xx) {
+       return /^.*\.[\w]+$/.test(xx)
+     }
+     var Cx = ["children"],
+       sx = ["open"],
+       xE = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       EE = ["refKey", "onChange", "onClick"];
+ 
+     function HE(xx) {
+       return function(xx) {
+         if (Array.isArray(xx)) return vE(xx)
+       }(xx) || function(xx) {
+         if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
+ ... (23 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L394-L481` → after: `L608-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L608-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L608-L637) · [Before (L394-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L394-L481)

```diff
-         }), Bf && (0, Jf.jsxs)("div", {
-           className: "ShaderPackPublishSummary",
-           children: [(0, Jf.jsx)("div", {
-             className: "ShaderPackPublishPackName",
-             children: Bf.pack.manifest.name
-           }), (0, Jf.jsxs)("div", {
-             className: "ShaderPackPublishPackSize",
-             children: [kf("shaderPackListing:sizeValue", {
-               kilobytes: String((0, Uf.S)(Bf.sourceBytes))
-             }), " \xb7", " ", kf("shaderPackListing:filesValue", {
-               files: String(Bf.pack.files.length)
-             })]
-           }), (0, Jf.jsx)(Tf, {
-             picked: Bf
-           })]
-         }), !of && (0, Jf.jsxs)(Jf.Fragment, {
- ... (72 more removed lines; see GitHub link above)
+         }
+         return vx
+       }(xx, Ex) || rE(xx, Ex) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function rE(xx, Ex) {
+       if (xx) {
+         if ("string" === typeof xx) return vE(xx, Ex);
+         var Hx = Object.prototype.toString.call(xx).slice(8, -1);
+         return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? vE(xx, Ex) : void 0
+       }
+     }
+ 
+     function vE(xx, Ex) {
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L485-L520` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L641-L647) · [Before (L485-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L485-L520)

```diff
-       var tf;
-       let {
-         picked: If
-       } = ff;
-       const {
-         t: bf
-       } = (0, Xf.B)(), {
-         validation: ef
-       } = If;
-       if (null === ef) return (0, Jf.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: bf("shaderPackListing:publishUnchecked")
-       });
-       if (!ef.ok) {
-         const {
-           forWarnings: ff,
- ... (20 more removed lines; see GitHub link above)
+       for (var Ex = 1; Ex < arguments.length; Ex++) {
+         var Hx = null != arguments[Ex] ? arguments[Ex] : {};
+         Ex % 2 ? BE(Object(Hx), !0).forEach((function(Ex) {
+           fE(xx, Ex, Hx[Ex])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : BE(Object(Hx)).forEach((function(Ex) {
+           Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
+         }))
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L522-L539` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L649) · [Before (L522-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L522-L539)

```diff
-       return (0, Jf.jsxs)(Jf.Fragment, {
-         children: [(0, Jf.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, Jf.jsx)(Ef.b, {
-             name: "circle-check"
-           }), " ", bf("shaderPackListing:publishReady")]
-         }), (0, Jf.jsx)(Df.i, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:offInStrict",
-           diagnostics: ef.offInStrict,
-           t: bf
-         }), (0, Jf.jsx)(Df.i, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:notEveryBrowser",
-           diagnostics: null !== (tf = ef.warnings) && void 0 !== tf ? tf : [],
-           t: bf
- ... (2 more removed lines; see GitHub link above)
+       return xx
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L542-L555` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L652-L658) · [Before (L542-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L542-L555)

```diff
-     function Of() {
-       const {
-         t: ff
-       } = (0, Xf.B)(), [tf, If] = (0, of.c)(ff, "shaderPackListing:bloxdhubHelp", "site");
-       return (0, Jf.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [tf, (0, Jf.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: ef.j,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: ef.c
-         }), If]
-       })
+     function fE(xx, Ex, Hx) {
+       return Ex in xx ? Object.defineProperty(xx, Ex, {
+         value: Hx,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : xx[Ex] = Hx, xx
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L557-L568` → after: `L660-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L660-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L660-L751) · [Before (L557-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L557-L568)

```diff
-   },
-   8718: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => sf
-     });
-     var bf = If(1845),
-       ef = If(1768),
-       Lf = If(1379),
-       nf = If(8722),
-       Ef = If(8705),
-       af = If(8689),
-       df = If(1474);
+ 
+     function cE(xx, Ex) {
+       if (null == xx) return {};
+       var Hx, Kx, rx = function(xx, Ex) {
+         if (null == xx) return {};
+         var Hx, Kx, rx = {},
+           vx = Object.keys(xx);
+         for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || (rx[Hx] = xx[Hx]);
+         return rx
+       }(xx, Ex);
+       if (Object.getOwnPropertySymbols) {
+         var vx = Object.getOwnPropertySymbols(xx);
+         for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
+       }
+       return rx
+     }
+ ... (76 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L571-L591` → after: `L754-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L754-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L754-L936) · [Before (L571-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L571-L591)

```diff
-       const {
-         t: ff
-       } = (0, Lf.B)(), tf = (0, bf.useNavigatePreserveSearch)();
-       return (0, Ef.e)(), (0, df.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, df.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, df.jsx)(ef.e, {
-             onClick: () => {
-               tf(af.U)
-             },
-             children: ff("shaderPackListing:backToPacks")
-           })
-         }), (0, df.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: ff("shaderPackListing:publishTitle")
- ... (5 more removed lines; see GitHub link above)
+       var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         Ex = oE(oE({}, pE), xx),
+         Hx = Ex.accept,
+         rx = Ex.disabled,
+         vx = Ex.getFilesFromEvent,
+         Bx = Ex.maxSize,
+         ox = Ex.minSize,
+         fx = Ex.multiple,
+         cx = Ex.maxFiles,
+         Tx = Ex.onDragEnter,
+         px = Ex.onDragLeave,
+         hx = Ex.onDragOver,
+         Px = Ex.onDrop,
+         Zx = Ex.onDropAccepted,
+         jx = Ex.onDropRejected,
+         Yx = Ex.onFileDialogCancel,
+ ... (167 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L594` → after: `L1044-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L1044-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/142.js#L1044-L1075) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/142.js#L594)

```diff
-         })]
+         }), [Ix, RE, tE, AE, bE, YE, SE, dE, uE, Rx, tx, rx]),
+         XE = (0, Kx.useCallback)((function(xx) {
+           xx.stopPropagation()
+         }), []),
+         qE = (0, Kx.useMemo)((function() {
+           return function() {
+             var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               Ex = xx.refKey,
+               Hx = void 0 === Ex ? "ref" : Ex,
+               Kx = xx.onChange,
+               rx = xx.onClick,
+               vx = cE(xx, EE);
+             return oE(oE({}, fE({
+               accept: Xx,
+               multiple: fx,
+               type: "file",
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (1241 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1)

```diff
- /*! For license information please see b4ruis.143.e0013476.chunk.js.LICENSE.txt */
+ /*! For license information please see bvbs3a.143.0e27c177.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L5)

```diff
-   8346: function(ff, tf, If) {
+   8561: function(xx, Ex, Hx) {
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L24)

```diff
-         of = 9007199254740991,
+         jx = 9007199254740991,
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L63)

```diff
-         for (tf = 0, If = (bf = Lf.d.length) < (ef = ff.d.length) ? bf : ef; tf < If; ++tf)
+         for (Ex = 0, Hx = (Kx = vx.d.length) < (rx = xx.d.length) ? Kx : rx; Ex < Hx; ++Ex)
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L133)

```diff
-         return ff && tf > If ? tf : If
+         return xx && Ex > Hx ? Ex : Hx
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L141)

```diff
-         for (ff = kf(df), Ef = !1, 0 == (ef = Math.sqrt(+df)) || ef == 1 / 0 ? (((tf = rf(df.d)).length + ff) % 2 == 0 && (tf += "0"), ef = Math.sqrt(tf), ff = Df((ff + 1) / 2) - (ff < 0 || ff % 2), bf = new sf(tf = ef == 1 / 0 ? "1e" + ff : (tf = ef.toExponential()).slice(0, tf. … [truncated]
+         for (xx = tx(cx), ox = !1, 0 == (rx = Math.sqrt(+cx)) || rx == 1 / 0 ? (((Ex = ux(cx.d)).length + xx) % 2 == 0 && (Ex += "0"), rx = Math.sqrt(Ex), xx = px((xx + 1) / 2) - (xx < 0 || xx % 2), Kx = new Tx(Ex = rx == 1 / 0 ? "1e" + xx : (Ex = rx.toExponential()).slice(0, Ex. … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L155)

```diff
-           of = (ff = new zf(ff)).d;
+           jx = (xx = new hx(xx)).d;
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L157)

```diff
-         for (ff.s *= Df.s, If = Df.e + ff.e, (df = uf.length) < (sf = of.length) && (Lf = uf, uf = of, of = Lf, nf = df, df = sf, sf = nf), Lf = [], bf = nf = df + sf; bf--;) Lf.push(0);
+         for (xx.s *= px.s, Hx = px.e + xx.e, (cx = Px.length) < (Tx = jx.length) && (vx = Px, Px = jx, jx = vx, Bx = cx, cx = Tx, Tx = Bx), vx = [], Kx = Bx = cx + Tx; Kx--;) vx.push(0);
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L159)

```diff
-           for (tf = 0, ef = df + bf; ef > bf;) af = Lf[ef] + of [bf] * uf[ef - bf - 1] + tf, Lf[ef--] = af % Xf | 0, tf = af / Xf | 0;
+           for (Ex = 0, rx = cx + Kx; rx > Kx;) fx = vx[rx] + jx[Kx] * Px[rx - Kx - 1] + Ex, vx[rx--] = fx % Zx | 0, Ex = fx / Zx | 0;
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L163)

```diff
-         return tf ? ++If : Lf.shift(), ff.d = Lf, ff.e = If, Ef ? Yf(ff, zf.precision) : ff
+         return Ex ? ++Hx : vx.shift(), xx.d = vx, xx.e = Hx, ox ? wx(xx, hx.precision) : xx
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L167)

```diff
-         return If = new bf(If), void 0 === ff ? If : (Jf(ff, 0, Lf), void 0 === tf ? tf = bf.rounding : Jf(tf, 0, 8), Yf(If, ff + kf(If) + 1, tf))
+         return Hx = new Kx(Hx), void 0 === xx ? Hx : (Gx(xx, 0, vx), void 0 === Ex ? Ex = Kx.rounding : Gx(Ex, 0, 8), wx(Hx, xx + tx(Hx) + 1, Ex))
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L175)

```diff
-         return void 0 === ff ? Sf(ef) : (Jf(ff, 0, Lf), void 0 === tf ? tf = nf.rounding : Jf(tf, 0, 8), If = Sf((bf = Yf(new nf(ef), ff + kf(ef) + 1, tf)).abs(), !1, ff + kf(bf) + 1), ef.isneg() && !ef.isZero() ? "-" + If : If)
+         return void 0 === xx ? Fx(rx) : (Gx(xx, 0, vx), void 0 === Ex ? Ex = Bx.rounding : Gx(Ex, 0, 8), Hx = Fx((Kx = wx(new Bx(rx), xx + tx(rx) + 1, Ex)).abs(), !1, xx + tx(Kx) + 1), rx.isneg() && !rx.isZero() ? "-" + Hx : Hx)
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L194)

```diff
-           if ((If = uf < 0 ? -uf : uf) <= of) {
+           if ((Hx = Px < 0 ? -Px : Px) <= jx) {
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L237)

```diff
-           var Ef, df, sf, Df, zf, uf, of, Cf, wf, Uf, Jf, rf, Tf, Of, Kf, lf, Bf, Qf, Af = bf.constructor,
+           var ox, cx, Tx, px, hx, Px, jx, Yx, Sx, dx, Gx, ux, ax, Rx, Ax, bx, Qx, nx, Dx = Kx.constructor,
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L243)

```diff
-           for (df = bf.e - ef.e, Bf = jf.length, Kf = Vf.length, Cf = (of = new Af(Sf)).d = [], sf = 0; jf[sf] == (Vf[sf] || 0);) ++sf;
+           for (cx = Kx.e - rx.e, Qx = qx.length, Ax = Xx.length, Yx = (jx = new Dx(Fx)).d = [], Tx = 0; qx[Tx] == (Xx[Tx] || 0);) ++Tx;
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L252)

```diff
-               Df = 0, (Ef = tf(jf, wf, Bf, Uf)) < 0 ? (Jf = wf[0], Bf != Uf && (Jf = Jf * Xf + (wf[1] || 0)), (Df = Jf / lf | 0) > 1 ? (Df >= Xf && (Df = Xf - 1), 1 == (Ef = tf(zf = ff(jf, Df), wf, uf = zf.length, Uf = wf.length)) && (Df--, If(zf, Bf < uf ? Qf : jf, uf))) : (0 == … [truncated]
+               px = 0, (ox = Ex(qx, Sx, Qx, dx)) < 0 ? (Gx = Sx[0], Qx != dx && (Gx = Gx * Zx + (Sx[1] || 0)), (px = Gx / bx | 0) > 1 ? (px >= Zx && (px = Zx - 1), 1 == (ox = Ex(hx = xx(qx, px), Sx, Px = hx.length, dx = Sx.length)) && (px--, Hx(hx, Qx < Px ? nx : qx, Px))) : (0 == … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L255)

```diff
-           return Cf[0] || Cf.shift(), of.e = df, Yf(of, nf ? Lf + kf(of) + 1 : Lf)
+           return Yx[0] || Yx.shift(), jx.e = cx, wx(jx, Bx ? vx + tx(jx) + 1 : vx)
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L293-L295` → after: `L293-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L293-L295) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L293-L295)

```diff
-           of = ff,
-           Cf = of.d,
-           wf = of.constructor,
+           jx = xx,
+           Yx = jx.d,
+           Sx = jx.constructor,
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L297-L302` → after: `L297-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L297-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L297-L302) · [Before (L297-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L297-L302)

```diff
-         if (of.s < 1) throw Error(af + (of.s ? "NaN" : "-Infinity"));
-         if (of.eq(ef)) return new wf(0);
-         if (null == tf ? (Ef = !1, zf = Uf) : zf = tf, of.eq(10)) return null == tf && (Ef = !0), Kf(wf, zf);
-         if (zf += 10, wf.precision = zf, bf = (If = rf(Cf)).charAt(0), nf = kf(of), !(Math.abs(nf) < 15e14)) return Df = Kf(wf, zf + 2, Uf).times(nf + ""), of = Bf(new wf(bf + "." + If.slice(1)), zf - 10).plus(Df), wf.precision = Uf, null == tf ? (Ef = !0, Yf(of, Uf)) : of;
-         for (; bf < 7 && 1 != bf || 1 == bf && If.charAt(1) > 3;) bf = (If = rf((of = of.times(ff)).d)).charAt(0), Xf++;
-         for (nf = kf(of), bf > 1 ? (of = new wf("0." + If), nf++) : of = new wf(bf + "." + If.slice(1)), sf = df = of = Tf(of.minus(ef), of.plus(ef), zf), uf = Yf(of.times(of), zf), Lf = 3;;) {
+         if (jx.s < 1) throw Error(fx + (jx.s ? "NaN" : "-Infinity"));
+         if (jx.eq(rx)) return new Sx(0);
+         if (null == Ex ? (ox = !1, hx = dx) : hx = Ex, jx.eq(10)) return null == Ex && (ox = !0), Ax(Sx, hx);
+         if (hx += 10, Sx.precision = hx, Kx = (Hx = ux(Yx)).charAt(0), Bx = tx(jx), !(Math.abs(Bx) < 15e14)) return px = Ax(Sx, hx + 2, dx).times(Bx + ""), jx = Qx(new Sx(Kx + "." + Hx.slice(1)), hx - 10).plus(px), Sx.precision = dx, null == Ex ? (ox = !0, wx(jx, dx)) : jx;
+         for (; Kx < 7 && 1 != Kx || 1 == Kx && Hx.charAt(1) > 3;) Kx = (Hx = ux((jx = jx.times(xx)).d)).charAt(0), Zx++;
+         for (Bx = tx(jx), Kx > 1 ? (jx = new Sx("0." + Hx), Bx++) : jx = new Sx(Kx + "." + Hx.slice(1)), Tx = cx = jx = ax(jx.minus(rx), jx.plus(rx), hx), Px = wx(jx.times(jx), hx), vx = 3;;) {
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L324)

```diff
-         var bf, ef, Lf, nf, af, df, uf, of, wf = ff.d;
+         var Kx, rx, vx, Bx, fx, cx, Px, jx, Sx = xx.d;
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L326)

```diff
-         if ((bf = tf - nf) < 0) bf += 7, ef = tf, uf = wf[of = 0];
+         if ((Kx = Ex - Bx) < 0) Kx += 7, rx = Ex, Px = Sx[jx = 0];
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L328-L329` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L328-L329) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L328-L329)

```diff
-           if ((of = Math.ceil((bf + 1) / 7)) >= (Lf = wf.length)) return ff;
-           for (uf = Lf = wf[of], nf = 1; Lf >= 10; Lf /= 10) nf++;
+           if ((jx = Math.ceil((Kx + 1) / 7)) >= (vx = Sx.length)) return xx;
+           for (Px = vx = Sx[jx], Bx = 1; vx >= 10; vx /= 10) Bx++;
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L332-L333) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L332-L333)

```diff
-         if (void 0 !== If && (af = uf / (Lf = zf(10, nf - ef - 1)) % 10 | 0, df = tf < 0 || void 0 !== wf[of + 1] || uf % Lf, df = If < 4 ? (af || df) && (0 == If || If == (ff.s < 0 ? 3 : 2)) : af > 5 || 5 == af && (4 == If || df || 6 == If && (bf > 0 ? ef > 0 ? uf / zf(10, nf -  … [truncated]
-         if (0 == bf ? (wf.length = of, Lf = 1, of --) : (wf.length = of + 1, Lf = zf(10, 7 - bf), wf[of] = ef > 0 ? (uf / zf(10, nf - ef) % zf(10, ef) | 0) * Lf : 0), df)
+         if (void 0 !== Hx && (fx = Px / (vx = hx(10, Bx - rx - 1)) % 10 | 0, cx = Ex < 0 || void 0 !== Sx[jx + 1] || Px % vx, cx = Hx < 4 ? (fx || cx) && (0 == Hx || Hx == (xx.s < 0 ? 3 : 2)) : fx > 5 || 5 == fx && (4 == Hx || cx || 6 == Hx && (Kx > 0 ? rx > 0 ? Px / hx(10, Bx -  … [truncated]
+         if (0 == Kx ? (Sx.length = jx, vx = 1, jx--) : (Sx.length = jx + 1, vx = hx(10, 7 - Kx), Sx[jx] = rx > 0 ? (Px / hx(10, Bx - rx) % hx(10, rx) | 0) * vx : 0), cx)
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L335)

```diff
-             if (0 == of) {
+             if (0 == jx) {
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L339-L340` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L339-L340) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L339-L340)

```diff
-             if (wf[of] += Lf, wf[of] != Xf) break;
-             wf[of --] = 0, Lf = 1
+             if (Sx[jx] += vx, Sx[jx] != Zx) break;
+             Sx[jx--] = 0, vx = 1
```

#### 26. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L349-L350` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L349-L350) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L349-L350)

```diff
-           of = uf.precision;
-         if (!ff.s || !tf.s) return tf.s ? tf.s = -tf.s : tf = new uf(ff), Ef ? Yf(tf, of) : tf;
+           jx = Px.precision;
+         if (!xx.s || !Ex.s) return Ex.s ? Ex.s = -Ex.s : Ex = new Px(xx), ox ? wx(Ex, jx) : Ex;
```

#### 27. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L352)

```diff
-           for ((Df = nf < 0) ? (If = df, nf = -nf, af = zf.length) : (If = zf, bf = sf, af = df.length), nf > (ef = Math.max(Math.ceil(of / 7), af) + 2) && (nf = ef, If.length = 1), If.reverse(), ef = nf; ef--;) If.push(0);
+           for ((px = Bx < 0) ? (Hx = cx, Bx = -Bx, fx = hx.length) : (Hx = hx, Kx = Tx, fx = cx.length), Bx > (rx = Math.max(Math.ceil(jx / 7), fx) + 2) && (Bx = rx, Hx.length = 1), Hx.reverse(), rx = Bx; rx--;) Hx.push(0);
```

#### 28. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L371)

```diff
-         return df[0] ? (tf.d = df, tf.e = bf, Ef ? Yf(tf, of) : tf) : new uf(0)
+         return cx[0] ? (Ex.d = cx, Ex.e = Kx, ox ? wx(Ex, jx) : Ex) : new Px(0)
```

#### 29. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L378)

```diff
-         return tf ? (If && (bf = If - nf) > 0 ? Lf = Lf.charAt(0) + "." + Lf.slice(1) + lf(bf) : nf > 1 && (Lf = Lf.charAt(0) + "." + Lf.slice(1)), Lf = Lf + (ef < 0 ? "e" : "e+") + ef) : ef < 0 ? (Lf = "0." + lf(-ef - 1) + Lf, If && (bf = If - nf) > 0 && (Lf += lf(bf))) : ef >=  … [truncated]
+         return Ex ? (Hx && (Kx = Hx - Bx) > 0 ? vx = vx.charAt(0) + "." + vx.slice(1) + bx(Kx) : Bx > 1 && (vx = vx.charAt(0) + "." + vx.slice(1)), vx = vx + (rx < 0 ? "e" : "e+") + rx) : rx < 0 ? (vx = "0." + bx(-rx - 1) + vx, Hx && (Kx = Hx - Bx) > 0 && (vx += bx(Kx))) : rx >=  … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L426-L427` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L426-L427) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L426-L427)

```diff
-   7933: (ff, tf, If) => {
-     var bf = If(7407)(If(7256), "DataView");
+   8133: (xx, Ex, Hx) => {
+     var Kx = Hx(7625)(Hx(7466), "DataView");
```

#### 31. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L430-L435` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L430-L435) · [Before (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L430-L435)

```diff
-   7385: (ff, tf, If) => {
-     var bf = If(7390),
-       ef = If(7453),
-       Lf = If(7460),
-       nf = If(7468),
-       Ef = If(7477);
+   7613: (xx, Ex, Hx) => {
+     var Kx = Hx(7616),
+       rx = Hx(7657),
+       vx = Hx(7660),
+       Bx = Hx(7666),
+       ox = Hx(7671);
```

#### 32. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L447-L452` → after: `L447-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L447-L452) · [Before (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L447-L452)

```diff
-   7480: (ff, tf, If) => {
-     var bf = If(7489),
-       ef = If(7491),
-       Lf = If(7500),
-       nf = If(7505),
-       Ef = If(7507);
+   7678: (xx, Ex, Hx) => {
+     var Kx = Hx(7680),
+       rx = Hx(7687),
+       vx = Hx(7705),
+       Bx = Hx(7709),
+       ox = Hx(7714);
```

#### 33. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L464-L465) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L464-L465)

```diff
-   7509: (ff, tf, If) => {
-     var bf = If(7407)(If(7256), "Map");
+   7719: (xx, Ex, Hx) => {
+     var Kx = Hx(7625)(Hx(7466), "Map");
```

#### 34. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L468-L473` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L468-L473) · [Before (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L468-L473)

```diff
-   7377: (ff, tf, If) => {
-     var bf = If(7381),
-       ef = If(7515),
-       Lf = If(7524),
-       nf = If(7527),
-       Ef = If(7533);
+   7601: (xx, Ex, Hx) => {
+     var Kx = Hx(7610),
+       rx = Hx(7727),
+       vx = Hx(7749),
+       Bx = Hx(7752),
+       ox = Hx(7757);
```

#### 35. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L485-L486` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L485-L486) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L485-L486)

```diff
-   7936: (ff, tf, If) => {
-     var bf = If(7407)(If(7256), "Promise");
+   8141: (xx, Ex, Hx) => {
+     var Kx = Hx(7625)(Hx(7466), "Promise");
```

#### 36. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L489-L490) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L489-L490)

```diff
-   7942: (ff, tf, If) => {
-     var bf = If(7407)(If(7256), "Set");
+   8146: (xx, Ex, Hx) => {
+     var Kx = Hx(7625)(Hx(7466), "Set");
```

#### 37. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L493-L496` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L493-L496) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L493-L496)

```diff
-   7762: (ff, tf, If) => {
-     var bf = If(7377),
-       ef = If(7764),
-       Lf = If(7769);
+   7985: (xx, Ex, Hx) => {
+     var Kx = Hx(7601),
+       rx = Hx(7989),
+       vx = Hx(7997);
```

#### 38. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L505-L511` → after: `L505-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L505-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L505-L511) · [Before (L505-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L505-L511)

```diff
-   7715: (ff, tf, If) => {
-     var bf = If(7480),
-       ef = If(7721),
-       Lf = If(7725),
-       nf = If(7731),
-       Ef = If(7737),
-       af = If(7741);
+   7922: (xx, Ex, Hx) => {
+     var Kx = Hx(7678),
+       rx = Hx(7926),
+       vx = Hx(7934),
+       Bx = Hx(7942),
+       ox = Hx(7951),
+       fx = Hx(7958);
```

#### 39. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L519-L520` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L519-L520) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L519-L520)

```diff
-   7294: (ff, tf, If) => {
-     var bf = If(7256).Symbol;
+   7501: (xx, Ex, Hx) => {
+     var Kx = Hx(7466).Symbol;
```

#### 40. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L523-L524` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L523-L524) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L523-L524)

```diff
-   7795: (ff, tf, If) => {
-     var bf = If(7256).Uint8Array;
+   8012: (xx, Ex, Hx) => {
+     var Kx = Hx(7466).Uint8Array;
```

#### 41. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L527-L528` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L527-L528) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L527-L528)

```diff
-   7945: (ff, tf, If) => {
-     var bf = If(7407)(If(7256), "WeakMap");
+   8155: (xx, Ex, Hx) => {
+     var Kx = Hx(7625)(Hx(7466), "WeakMap");
```

#### 42. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L531)

```diff
-   8081: ff => {
+   8290: xx => {
```

#### 43. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L546)

```diff
-   8394: ff => {
+   8618: xx => {
```

#### 44. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L553)

```diff
-   7833: ff => {
+   8048: xx => {
```

#### 45. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L562-L563` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L562-L563) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L562-L563)

```diff
-   8147: (ff, tf, If) => {
-     var bf = If(8149);
+   8367: (xx, Ex, Hx) => {
+     var Kx = Hx(8370);
```

#### 46. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L568)

```diff
-   8170: ff => {
+   8398: xx => {
```

#### 47. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L575-L580` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L575-L576) · [Before (L575-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L575-L580)

```diff
-   7855: (ff, tf, If) => {
-     var bf = If(7861),
-       ef = If(7683),
-       Lf = If(7329),
-       nf = If(7870),
-       Ef = If(7657),
+   8064: (xx, Ex, Hx) => {
+     var Kx = Hx(8067),
```

#### 48. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L590-L591` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L590-L591) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L590-L591)

```diff
-         of = Xf.length;
-       for (var Cf in ff) !tf && !df.call(ff, Cf) || uf && ("length" == Cf || Df && ("offset" == Cf || "parent" == Cf) || zf && ("buffer" == Cf || "byteLength" == Cf || "byteOffset" == Cf) || Ef(Cf, of)) || Xf.push(Cf);
+         jx = Zx.length;
+       for (var Yx in xx) !Ex && !cx.call(xx, Yx) || Px && ("length" == Yx || px && ("offset" == Yx || "parent" == Yx) || hx && ("buffer" == Yx || "byteLength" == Yx || "byteOffset" == Yx) || ox(Yx, jx)) || Zx.push(Yx);
```

#### 49. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L595)

```diff
-   7552: ff => {
+   7767: xx => {
```

#### 50. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L601)

```diff
-   7671: ff => {
+   7873: xx => {
```

#### 51. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L607)

```diff
-   7775: ff => {
+   7999: xx => {
```

#### 52. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L614)

```diff
-   8228: ff => {
+   8450: xx => {
```

#### 53. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L619-L620)

```diff
-   7494: (ff, tf, If) => {
-     var bf = If(7497);
+   7689: (xx, Ex, Hx) => {
+     var Kx = Hx(7698);
```

#### 54. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L627-L628` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L627-L628) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L627-L628)

```diff
-   8383: (ff, tf, If) => {
-     var bf = If(8102);
+   8603: (xx, Ex, Hx) => {
+     var Kx = Hx(8312);
```

#### 55. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L638-L640` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L638-L640) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L638-L640)

```diff
-   8030: (ff, tf, If) => {
-     var bf = If(8035),
-       ef = If(8052)(bf);
+   8236: (xx, Ex, Hx) => {
+     var Kx = Hx(8241),
+       rx = Hx(8259)(Kx);
```

#### 56. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L643-L644` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L643-L644) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L643-L644)

```diff
-   8399: (ff, tf, If) => {
-     var bf = If(8030);
+   8621: (xx, Ex, Hx) => {
+     var Kx = Hx(8236);
```

#### 57. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L652-L653)

```diff
-   8303: (ff, tf, If) => {
-     var bf = If(7281);
+   8524: (xx, Ex, Hx) => {
+     var Kx = Hx(7493);
```

#### 58. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L664)

```diff
-   8157: ff => {
+   8379: xx => {
```

#### 59. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L671-L673` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L671-L673) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L671-L673)

```diff
-   7667: (ff, tf, If) => {
-     var bf = If(7671),
-       ef = If(7674);
+   7869: (xx, Ex, Hx) => {
+     var Kx = Hx(7873),
+       rx = Hx(7875);
```

#### 60. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L684-L685` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L684-L685) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L684-L685)

```diff
-   8044: (ff, tf, If) => {
-     var bf = If(8049)();
+   8250: (xx, Ex, Hx) => {
+     var Kx = Hx(8254)();
```

#### 61. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L688-L690` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L688-L690) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L688-L690)

```diff
-   8035: (ff, tf, If) => {
-     var bf = If(8044),
-       ef = If(7847);
+   8241: (xx, Ex, Hx) => {
+     var Kx = Hx(8250),
+       rx = Hx(8059);
```

#### 62. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L695-L697` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L695-L697) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L695-L697)

```diff
-   7344: (ff, tf, If) => {
-     var bf = If(7348),
-       ef = If(7555);
+   7555: (xx, Ex, Hx) => {
+     var Kx = Hx(7564),
+       rx = Hx(7772);
```

#### 63. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L700)

```diff
-       return If && If == Lf ? ff : void 0
+       return Hx && Hx == vx ? xx : void 0
```

#### 64. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L703-L705` → after: `L703-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L703-L705) · [Before (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L703-L705)

```diff
-   7818: (ff, tf, If) => {
-     var bf = If(7671),
-       ef = If(7329);
+   8035: (xx, Ex, Hx) => {
+     var Kx = Hx(7873),
+       rx = Hx(7534);
```

#### 65. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L708)

```diff
-       return ef(ff) ? Lf : bf(Lf, If(ff))
+       return rx(xx) ? vx : Kx(vx, Hx(xx))
```

#### 66. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L711-L714` → after: `L711-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L711-L714) · [Before (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L711-L714)

```diff
-   7286: (ff, tf, If) => {
-     var bf = If(7294),
-       ef = If(7298),
-       Lf = If(7306),
+   7495: (xx, Ex, Hx) => {
+     var Kx = Hx(7501),
+       rx = Hx(7510),
+       vx = Hx(7513),
```

#### 67. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L720)

```diff
-   8312: ff => {
+   8533: xx => {
```

#### 68. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L725)

```diff
-   7990: ff => {
+   8190: xx => {
```

#### 69. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L730-L733` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L730-L733) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L730-L733)

```diff
-   8149: (ff, tf, If) => {
-     var bf = If(8157),
-       ef = If(8162),
-       Lf = If(8168);
+   8370: (xx, Ex, Hx) => {
+     var Kx = Hx(8379),
+       rx = Hx(8384),
+       vx = Hx(8389);
```

#### 70. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L738-L740` → after: `L738-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L738-L740) · [Before (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L738-L740)

```diff
-   7692: (ff, tf, If) => {
-     var bf = If(7286),
-       ef = If(7308);
+   7892: (xx, Ex, Hx) => {
+     var Kx = Hx(7495),
+       rx = Hx(7516);
```

#### 71. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L745-L747` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L745-L747) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L745-L747)

```diff
-   7746: (ff, tf, If) => {
-     var bf = If(7755),
-       ef = If(7308);
+   7967: (xx, Ex, Hx) => {
+     var Kx = Hx(7971),
+       rx = Hx(7516);
```

#### 72. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L749` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L749) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L749)

```diff
-       return tf === If || (null == tf || null == If || !ef(tf) && !ef(If) ? tf !== tf && If !== If : bf(tf, If, Lf, nf, ff, Ef))
+       return Ex === Hx || (null == Ex || null == Hx || !rx(Ex) && !rx(Hx) ? Ex !== Ex && Hx !== Hx : Kx(Ex, Hx, vx, Bx, xx, ox))
```

#### 73. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L752-L760` → after: `L752-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L752-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L752-L760) · [Before (L752-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L752-L760)

```diff
-   7755: (ff, tf, If) => {
-     var bf = If(7715),
-       ef = If(7760),
-       Lf = If(7788),
-       nf = If(7811),
-       Ef = If(7924),
-       af = If(7329),
-       df = If(7870),
-       sf = If(7883),
+   7971: (xx, Ex, Hx) => {
+     var Kx = Hx(7922),
+       rx = Hx(7976),
+       vx = Hx(8007),
+       Bx = Hx(8020),
+       ox = Hx(8126),
+       fx = Hx(7534),
+       cx = Hx(8071),
+       Tx = Hx(8085),
```

#### 74. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L765)

```diff
-     ff.exports = function(ff, tf, If, of, Cf, wf) {
+     xx.exports = function(xx, Ex, Hx, jx, Yx, Sx) {
```

#### 75. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L768-L771` → after: `L768-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L768-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L768-L771) · [Before (L768-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L768-L771)

```diff
-         rf = Uf ? zf : Ef(ff),
-         Tf = Jf ? zf : Ef(tf),
-         Of = (rf = rf == Df ? uf : rf) == uf,
-         kf = (Tf = Tf == Df ? uf : Tf) == uf,
+         ux = dx ? hx : ox(xx),
+         ax = Gx ? hx : ox(Ex),
+         Rx = (ux = ux == px ? Px : ux) == Px,
+         tx = (ax = ax == px ? Px : ax) == Px,
```

#### 76. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L777)

```diff
-       if (Kf && !Of) return wf || (wf = new bf), Uf || sf(ff) ? ef(ff, tf, If, of, Cf, wf) : Lf(ff, tf, rf, If, of, Cf, wf);
+       if (Ax && !Rx) return Sx || (Sx = new Kx), dx || Tx(xx) ? rx(xx, Ex, Hx, jx, Yx, Sx) : vx(xx, Ex, ux, Hx, jx, Yx, Sx);
```

#### 77. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L784) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L784)

```diff
-           return wf || (wf = new bf), Cf(Qf, Yf, If, of, wf)
+           return Sx || (Sx = new Kx), Yx(nx, wx, Hx, jx, Sx)
```

#### 78. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L787)

```diff
-       return !!Kf && (wf || (wf = new bf), nf(ff, tf, If, of, Cf, wf))
+       return !!Ax && (Sx || (Sx = new Kx), Bx(xx, Ex, Hx, jx, Yx, Sx))
```

#### 79. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L790-L792` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L790-L792) · [Before (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L790-L792)

```diff
-   7711: (ff, tf, If) => {
-     var bf = If(7715),
-       ef = If(7746);
+   7913: (xx, Ex, Hx) => {
+     var Kx = Hx(7922),
+       rx = Hx(7967);
```

#### 80. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L817)

```diff
-   8162: ff => {
+   8384: xx => {
```

#### 81. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L822-L826` → after: `L822-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L822-L826) · [Before (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L822-L826)

```diff
-   7413: (ff, tf, If) => {
-     var bf = If(7419),
-       ef = If(7427),
-       Lf = If(7239),
-       nf = If(7436),
+   7627: (xx, Ex, Hx) => {
+     var Kx = Hx(7632),
+       rx = Hx(7639),
+       vx = Hx(7455),
+       Bx = Hx(7647),
```

#### 82. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L834)

```diff
-       return !(!Lf(ff) || ef(ff)) && (bf(ff) ? zf : Ef).test(nf(ff))
+       return !(!vx(xx) || rx(xx)) && (Kx(xx) ? hx : ox).test(Bx(xx))
```

#### 83. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L837-L840` → after: `L837-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L837-L840) · [Before (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L837-L840)

```diff
-   7891: (ff, tf, If) => {
-     var bf = If(7286),
-       ef = If(7653),
-       Lf = If(7308),
+   8091: (xx, Ex, Hx) => {
+     var Kx = Hx(7495),
+       rx = Hx(7852),
+       vx = Hx(7516),
```

#### 84. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L846-L851` → after: `L846-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L846-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L846-L851) · [Before (L846-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L846-L851)

```diff
-   7702: (ff, tf, If) => {
-     var bf = If(7706),
-       ef = If(7974),
-       Lf = If(8001),
-       nf = If(7329),
-       Ef = If(8007);
+   7907: (xx, Ex, Hx) => {
+     var Kx = Hx(7910),
+       rx = Hx(8178),
+       vx = Hx(8201),
+       Bx = Hx(7534),
+       ox = Hx(8210);
```

#### 85. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L853)

```diff
-       return "function" == typeof ff ? ff : null == ff ? Lf : "object" == typeof ff ? nf(ff) ? ef(ff[0], ff[1]) : bf(ff) : Ef(ff)
+       return "function" == typeof xx ? xx : null == xx ? vx : "object" == typeof xx ? Bx(xx) ? rx(xx[0], xx[1]) : Kx(xx) : ox(xx)
```

#### 86. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L856-L858` → after: `L856-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L856-L858) · [Before (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L856-L858)

```diff
-   7907: (ff, tf, If) => {
-     var bf = If(7913),
-       ef = If(7915),
+   8104: (xx, Ex, Hx) => {
+     var Kx = Hx(8111),
+       rx = Hx(8115),
```

#### 87. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L867)

```diff
-   8323: ff => {
+   8538: xx => {
```

#### 88. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L872-L874` → after: `L872-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L872-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L872-L874) · [Before (L872-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L872-L874)

```diff
-   8022: (ff, tf, If) => {
-     var bf = If(8030),
-       ef = If(7650);
+   8231: (xx, Ex, Hx) => {
+     var Kx = Hx(8236),
+       rx = Hx(7844);
```

#### 89. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L883-L886` → after: `L883-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L883-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L883-L886) · [Before (L883-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L883-L886)

```diff
-   7706: (ff, tf, If) => {
-     var bf = If(7711),
-       ef = If(7953),
-       Lf = If(7968);
+   7910: (xx, Ex, Hx) => {
+     var Kx = Hx(7913),
+       rx = Hx(8161),
+       vx = Hx(8176);
```

#### 90. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L894-L901` → after: `L894-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L894-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L894-L901) · [Before (L894-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L894-L901)

```diff
-   7974: (ff, tf, If) => {
-     var bf = If(7746),
-       ef = If(7341),
-       Lf = If(7982),
-       nf = If(7354),
-       Ef = If(7961),
-       af = If(7968),
-       df = If(7555);
+   8178: (xx, Ex, Hx) => {
+     var Kx = Hx(7967),
+       rx = Hx(7552),
+       vx = Hx(8187),
+       Bx = Hx(7570),
+       ox = Hx(8169),
+       fx = Hx(8176),
+       cx = Hx(7772);
```

#### 91. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L909-L918` → after: `L909-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L909-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L909-L918) · [Before (L909-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L909-L918)

```diff
-   7694: (ff, tf, If) => {
-     var bf = If(7552),
-       ef = If(7344),
-       Lf = If(7702),
-       nf = If(8022),
-       Ef = If(8054),
-       af = If(7895),
-       df = If(8060),
-       sf = If(8001),
-       Df = If(7329);
+   7901: (xx, Ex, Hx) => {
+     var Kx = Hx(7767),
+       rx = Hx(7555),
+       vx = Hx(7907),
+       Bx = Hx(8231),
+       ox = Hx(8267),
+       fx = Hx(8094),
+       cx = Hx(8271),
+       Tx = Hx(8201),
+       px = Hx(7534);
```

#### 92. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L941) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L941)

```diff
-   8009: ff => {
+   8217: xx => {
```

#### 93. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L948-L949` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L948-L949) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L948-L949)

```diff
-   8014: (ff, tf, If) => {
-     var bf = If(7344);
+   8226: (xx, Ex, Hx) => {
+     var Kx = Hx(7555);
```

#### 94. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L956)

```diff
-   7632: ff => {
+   7833: xx => {
```

#### 95. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L960)

```diff
-       for (var nf = -1, Ef = If(tf((bf - ff) / (ef || 1)), 0), af = Array(Ef); Ef--;) af[Lf ? Ef : ++nf] = ff, ff += ef;
+       for (var Bx = -1, ox = Hx(Ex((Kx - xx) / (rx || 1)), 0), fx = Array(ox); ox--;) fx[vx ? ox : ++Bx] = xx, xx += rx;
```

#### 96. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L964-L967` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L964-L967) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L964-L967)

```diff
-   8072: (ff, tf, If) => {
-     var bf = If(8001),
-       ef = If(8078),
-       Lf = If(8084);
+   8283: (xx, Ex, Hx) => {
+     var Kx = Hx(8201),
+       rx = Hx(8285),
+       vx = Hx(8292);
```

#### 97. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L972-L975` → after: `L972-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L972-L975) · [Before (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L972-L975)

```diff
-   8093: (ff, tf, If) => {
-     var bf = If(8100),
-       ef = If(8102),
-       Lf = If(8001),
+   8295: (xx, Ex, Hx) => {
+     var Kx = Hx(8304),
+       rx = Hx(8312),
+       vx = Hx(8201),
```

#### 98. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L986) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L986)

```diff
-   8215: ff => {
+   8436: xx => {
```

#### 99. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L990` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L990) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L990)

```diff
-       tf < 0 && (tf = -tf > ef ? 0 : ef + tf), (If = If > ef ? ef : If) < 0 && (If += ef), ef = tf > If ? 0 : If - tf >>> 0, tf >>>= 0;
+       Ex < 0 && (Ex = -Ex > rx ? 0 : rx + Ex), (Hx = Hx > rx ? rx : Hx) < 0 && (Hx += rx), rx = Ex > Hx ? 0 : Hx - Ex >>> 0, Ex >>>= 0;
```

#### 100. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L995-L996` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L995-L996) · [Before (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L995-L996)

```diff
-   8464: (ff, tf, If) => {
-     var bf = If(8030);
+   8689: (xx, Ex, Hx) => {
+     var Kx = Hx(8236);
```

#### 101. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1004) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1004)

```diff
-   8054: ff => {
+   8267: xx => {
```

#### 102. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1011)

```diff
-   7861: ff => {
+   8067: xx => {
```

#### 103. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1017-L1021` → after: `L1017-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1017-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1017-L1021) · [Before (L1017-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1017-L1021)

```diff
-   7548: (ff, tf, If) => {
-     var bf = If(7294),
-       ef = If(7552),
-       Lf = If(7329),
-       nf = If(7281),
+   7764: (xx, Ex, Hx) => {
+     var Kx = Hx(7501),
+       rx = Hx(7767),
+       vx = Hx(7534),
+       Bx = Hx(7493),
```

#### 104. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1032-L1033` → after: `L1032-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1032-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1032-L1033) · [Before (L1032-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1032-L1033)

```diff
-   7271: (ff, tf, If) => {
-     var bf = If(7275),
+   7484: (xx, Ex, Hx) => {
+     var Kx = Hx(7491),
```

#### 105. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1039` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1039) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1039)

```diff
-   7895: ff => {
+   8094: xx => {
```

#### 106. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1046-L1052` → after: `L1046-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1046-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1046-L1052) · [Before (L1046-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1046-L1052)

```diff
-   8145: (ff, tf, If) => {
-     var bf = If(7762),
-       ef = If(8147),
-       Lf = If(8170),
-       nf = If(7783),
-       Ef = If(8174),
-       af = If(7809);
+   8363: (xx, Ex, Hx) => {
+     var Kx = Hx(7985),
+       rx = Hx(8367),
+       vx = Hx(8398),
+       Bx = Hx(8001),
+       ox = Hx(8404),
+       fx = Hx(8017);
```

#### 107. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1062-L1063` → after: `L1062-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1062-L1063) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1062-L1063)

```diff
-         var of = tf ? null : Ef(ff);
-         if (of) return af(of);
+         var jx = Ex ? null : ox(xx);
+         if (jx) return fx(jx);
```

#### 108. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1066)

```diff
-       ff: for (; ++df < Df;) {
+       xx: for (; ++cx < px;) {
```

#### 109. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1069)

```diff
-         if (Cf = If || 0 !== Cf ? Cf : 0, zf && wf === wf) {
+         if (Yx = Hx || 0 !== Yx ? Yx : 0, hx && Sx === Sx) {
```

#### 110. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1078) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1078)

```diff
-   7783: ff => {
+   8001: xx => {
```

#### 111. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1083-L1087` → after: `L1083-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1083-L1087) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1083-L1087)

```diff
-   7348: (ff, tf, If) => {
-     var bf = If(7329),
-       ef = If(7354),
-       Lf = If(7359),
-       nf = If(7542);
+   7564: (xx, Ex, Hx) => {
+     var Kx = Hx(7534),
+       rx = Hx(7570),
+       vx = Hx(7577),
+       Bx = Hx(7759);
```

#### 112. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1089)

```diff
-       return bf(ff) ? ff : ef(ff, tf) ? [ff] : Lf(nf(ff))
+       return Kx(xx) ? xx : rx(xx, Ex) ? [xx] : vx(Bx(xx))
```

#### 113. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1092-L1093` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1092-L1093) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1092-L1093)

```diff
-   8209: (ff, tf, If) => {
-     var bf = If(8215);
+   8429: (xx, Ex, Hx) => {
+     var Kx = Hx(8436);
```

#### 114. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1096) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1096)

```diff
-       return If = void 0 === If ? ef : If, !tf && If >= ef ? ff : bf(ff, tf, If)
+       return Hx = void 0 === Hx ? rx : Hx, !Ex && Hx >= rx ? xx : Kx(xx, Ex, Hx)
```

#### 115. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1099-L1100` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1099-L1100) · [Before (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1099-L1100)

```diff
-   8067: (ff, tf, If) => {
-     var bf = If(7281);
+   8280: (xx, Ex, Hx) => {
+     var Kx = Hx(7493);
```

#### 116. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1117-L1118` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1117-L1118) · [Before (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1117-L1118)

```diff
-   8060: (ff, tf, If) => {
-     var bf = If(8067);
+   8271: (xx, Ex, Hx) => {
+     var Kx = Hx(8280);
```

#### 117. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1122` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1122) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1122)

```diff
-         if (df) return ef >= af ? df : df * ("desc" == If[ef] ? -1 : 1)
+         if (cx) return rx >= fx ? cx : cx * ("desc" == Hx[rx] ? -1 : 1)
```

#### 118. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1127-L1128` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1127-L1128) · [Before (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1127-L1128)

```diff
-   7432: (ff, tf, If) => {
-     var bf = If(7256)["__core-js_shared__"];
+   7645: (xx, Ex, Hx) => {
+     var Kx = Hx(7466)["__core-js_shared__"];
```

#### 119. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1131-L1132` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1131-L1132) · [Before (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1131-L1132)

```diff
-   8052: (ff, tf, If) => {
-     var bf = If(7650);
+   8259: (xx, Ex, Hx) => {
+     var Kx = Hx(7844);
```

#### 120. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1137` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1137) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1137)

```diff
-         for (var Lf = If.length, nf = tf ? Lf : -1, Ef = Object(If);
+         for (var vx = Hx.length, Bx = Ex ? vx : -1, ox = Object(Hx);
```

#### 121. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1143` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1143) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1143)

```diff
-   8049: ff => {
+   8254: xx => {
```

#### 122. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1147)

```diff
-           var af = nf[ff ? Ef : ++ef];
+           var fx = Bx[xx ? ox : ++rx];
```

#### 123. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1154-L1158` → after: `L1154-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1154-L1158) · [Before (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1154-L1158)

```diff
-   8206: (ff, tf, If) => {
-     var bf = If(8209),
-       ef = If(8219),
-       Lf = If(8223),
-       nf = If(7542);
+   8426: (xx, Ex, Hx) => {
+     var Kx = Hx(8429),
+       rx = Hx(8444),
+       vx = Hx(8446),
+       Bx = Hx(7759);
```

#### 124. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1169-L1172` → after: `L1169-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1169-L1172) · [Before (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1169-L1172)

```diff
-   8477: (ff, tf, If) => {
-     var bf = If(7702),
-       ef = If(7650),
-       Lf = If(7847);
+   8704: (xx, Ex, Hx) => {
+     var Kx = Hx(7907),
+       rx = Hx(7844),
+       vx = Hx(8059);
```

#### 125. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1187-L1190` → after: `L1187-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1187-L1190) · [Before (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1187-L1190)

```diff
-   7624: (ff, tf, If) => {
-     var bf = If(7632),
-       ef = If(7641),
-       Lf = If(7660);
+   7831: (xx, Ex, Hx) => {
+     var Kx = Hx(7833),
+       rx = Hx(7842),
+       vx = Hx(7861);
```

#### 126. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1197-L1200` → after: `L1197-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1197-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1197-L1200) · [Before (L1197-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1197-L1200)

```diff
-   8174: (ff, tf, If) => {
-     var bf = If(7942),
-       ef = If(8182),
-       Lf = If(7809),
+   8404: (xx, Ex, Hx) => {
+     var Kx = Hx(8146),
+       rx = Hx(8406),
+       vx = Hx(8017),
```

#### 127. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1206-L1207` → after: `L1206-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1206-L1207) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1206-L1207)

```diff
-   8102: (ff, tf, If) => {
-     var bf = If(7407),
+   8312: (xx, Ex, Hx) => {
+     var Kx = Hx(7625),
```

#### 128. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1216-L1219` → after: `L1216-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1216-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1216-L1219) · [Before (L1216-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1216-L1219)

```diff
-   7760: (ff, tf, If) => {
-     var bf = If(7762),
-       ef = If(7775),
-       Lf = If(7783);
+   7976: (xx, Ex, Hx) => {
+     var Kx = Hx(7985),
+       rx = Hx(7999),
+       vx = Hx(8001);
```

#### 129. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1229-L1230` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1229-L1230) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1229-L1230)

```diff
-         of = !0,
-         Cf = 2 & If ? new bf : void 0;
+         jx = !0,
+         Yx = 2 & Hx ? new Kx : void 0;
```

#### 130. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1237` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1237) · [Before (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1237)

```diff
-           of = !1;
+           jx = !1;
```

#### 131. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1244)

```diff
-             of = !1;
+             jx = !1;
```

#### 132. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1248)

```diff
-           of = !1;
+           jx = !1;
```

#### 133. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1252)

```diff
-       return af.delete(ff), af.delete(tf), of
+       return fx.delete(xx), fx.delete(Ex), jx
```

#### 134. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1255-L1261` → after: `L1255-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1255-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1255-L1261) · [Before (L1255-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1255-L1261)

```diff
-   7788: (ff, tf, If) => {
-     var bf = If(7294),
-       ef = If(7795),
-       Lf = If(7497),
-       nf = If(7760),
-       Ef = If(7803),
-       af = If(7809),
+   8007: (xx, Ex, Hx) => {
+     var Kx = Hx(7501),
+       rx = Hx(8012),
+       vx = Hx(7698),
+       Bx = Hx(7976),
+       ox = Hx(8014),
+       fx = Hx(8017),
```

#### 135. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1285-L1286` → after: `L1285-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1285-L1286) · [Before (L1285-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1285-L1286)

```diff
-           var of = zf.get(ff);
-           if (of) return of == tf;
+           var jx = hx.get(xx);
+           if (jx) return jx == Ex;
```

#### 136. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1296-L1297` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1296-L1297) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1296-L1297)

```diff
-   7811: (ff, tf, If) => {
-     var bf = If(7816),
+   8020: (xx, Ex, Hx) => {
+     var Kx = Hx(8028),
```

#### 137. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1306)

```diff
-         if (!(af ? zf in tf : ef.call(tf, zf))) return !1
+         if (!(fx ? hx in Ex : rx.call(Ex, hx))) return !1
```

#### 138. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1311) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1311)

```diff
-       var of = !0;
+       var jx = !0;
```

#### 139. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1318` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1318) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1318)

```diff
-           of = !1;
+           jx = !1;
```

#### 140. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1323)

```diff
-       if (of && !Cf) {
+       if (jx && !Yx) {
```

#### 141. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1326) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1326)

```diff
-         rf == Tf || !("constructor" in ff) || !("constructor" in tf) || "function" == typeof rf && rf instanceof rf && "function" == typeof Tf && Tf instanceof Tf || (of = !1)
+         ux == ax || !("constructor" in xx) || !("constructor" in Ex) || "function" == typeof ux && ux instanceof ux && "function" == typeof ax && ax instanceof ax || (jx = !1)
```

#### 142. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1328` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1328) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1328)

```diff
-       return Ef.delete(ff), Ef.delete(tf), of
+       return ox.delete(xx), ox.delete(Ex), jx
```

#### 143. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1331` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1331) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1331)

```diff
-   7262: (ff, tf, If) => {
+   7474: (xx, Ex, Hx) => {
```

#### 144. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1335-L1338` → after: `L1335-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1335-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1335-L1338) · [Before (L1335-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1335-L1338)

```diff
-   7816: (ff, tf, If) => {
-     var bf = If(7818),
-       ef = If(7824),
-       Lf = If(7847);
+   8028: (xx, Ex, Hx) => {
+     var Kx = Hx(8035),
+       rx = Hx(8043),
+       vx = Hx(8059);
```

#### 145. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1343-L1344` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1343-L1344) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1343-L1344)

```diff
-   7518: (ff, tf, If) => {
-     var bf = If(7522);
+   7734: (xx, Ex, Hx) => {
+     var Kx = Hx(7741);
```

#### 146. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1350-L1352` → after: `L1350-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1350-L1352) · [Before (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1350-L1352)

```diff
-   7953: (ff, tf, If) => {
-     var bf = If(7961),
-       ef = If(7847);
+   8161: (xx, Ex, Hx) => {
+     var Kx = Hx(8169),
+       rx = Hx(8059);
```

#### 147. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1362-L1364` → after: `L1362-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1362-L1364) · [Before (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1362-L1364)

```diff
-   7407: (ff, tf, If) => {
-     var bf = If(7413),
-       ef = If(7444);
+   7625: (xx, Ex, Hx) => {
+     var Kx = Hx(7627),
+       rx = Hx(7649);
```

#### 148. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1367)

```diff
-       return bf(If) ? If : void 0
+       return Kx(Hx) ? Hx : void 0
```

#### 149. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1370-L1371` → after: `L1370-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1370-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1370-L1371) · [Before (L1370-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1370-L1371)

```diff
-   8439: (ff, tf, If) => {
-     var bf = If(7921)(Object.getPrototypeOf, Object);
+   8659: (xx, Ex, Hx) => {
+     var Kx = Hx(8124)(Object.getPrototypeOf, Object);
```

#### 150. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1374-L1375` → after: `L1374-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1374-L1375) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1374-L1375)

```diff
-   7298: (ff, tf, If) => {
-     var bf = If(7294),
+   7510: (xx, Ex, Hx) => {
+     var Kx = Hx(7501),
```

#### 151. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1388` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1388) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1388)

```diff
-       return bf && (tf ? ff[Ef] = If : delete ff[Ef]), ef
+       return Kx && (Ex ? xx[ox] = Hx : delete xx[ox]), rx
```

#### 152. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1391-L1393` → after: `L1391-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1391-L1393) · [Before (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1391-L1393)

```diff
-   7824: (ff, tf, If) => {
-     var bf = If(7833),
-       ef = If(7841),
+   8043: (xx, Ex, Hx) => {
+     var Kx = Hx(8048),
+       rx = Hx(8051),
```

#### 153. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1403-L1410` → after: `L1403-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1403-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1403-L1410) · [Before (L1403-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1403-L1410)

```diff
-   7924: (ff, tf, If) => {
-     var bf = If(7933),
-       ef = If(7509),
-       Lf = If(7936),
-       nf = If(7942),
-       Ef = If(7945),
-       af = If(7286),
-       df = If(7436),
+   8126: (xx, Ex, Hx) => {
+     var Kx = Hx(8133),
+       rx = Hx(7719),
+       vx = Hx(8141),
+       Bx = Hx(8146),
+       ox = Hx(8155),
+       fx = Hx(7495),
+       cx = Hx(7647),
```

#### 154. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1416` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1416) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1416)

```diff
-       of = df(bf),
+       jx = cx(Kx),
```

#### 155. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1427) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1427)

```diff
-         case of:
+         case jx:
```

#### 156. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1429` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1429) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1429)

```diff
-         case Cf:
+         case Yx:
```

#### 157. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1431` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1431) · [Before (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1431)

```diff
-         case wf:
+         case Sx:
```

#### 158. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1433` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1433) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1433)

```diff
-         case Uf:
+         case dx:
```

#### 159. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1435` → after: `L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1435) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1435)

```diff
-         case Jf:
+         case Gx:
```

#### 160. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1441` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1441) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1441)

```diff
-   7444: ff => {
+   7649: xx => {
```

#### 161. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1446-L1452` → after: `L1446-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1446-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/143.js#L1446-L1452) · [Before (L1446-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/143.js#L1446-L1452)

```diff
-   7997: (ff, tf, If) => {
-     var bf = If(7348),
-       ef = If(7683),
-       Lf = If(7329),
-       nf = If(7657),
-       Ef = If(7653),
-       af = If(7555);
+   8196: (xx, Ex, Hx) => {
+     var Kx = Hx(7564),
+       rx = Hx(7883),
+       vx = Hx(7534),
+       Bx = Hx(7855),
+       ox = Hx(7852),
+       fx = Hx(7772);
```
