# Changed — Bundle Modifications Report (Part 020 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `20 / 85` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L402-L470` → after: `L243-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L243-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L243-L298) · [Before (L402-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L402-L470)

```diff
-     var dm = Um(1533),
-       xm = Um(456),
-       Am = Um(92),
-       Dm = Um(8576),
-       Bm = Um(44727),
-       Pm = Um(44747),
-       Lm = Um(42722),
-       Fm = Um(45153),
-       hm = Um(45144),
-       bm = Um(45128),
-       am = Um(44758),
-       km = Um(44779);
- 
-     function Rm(mm) {
-       let {
-         deadEId: Hm,
- ... (53 more removed lines; see GitHub link above)
+     var am = Qm(41929);
+     const Xm = 216 * am.h,
+       Om = 92 * am.d,
+       nm = 64 * am.h,
+       gm = 136 * am.h,
+       Ym = 16 * am.h;
+ 
+     function cm() {
+       var mm, xm;
+       return null !== (mm = null === (xm = performance.memory) || void 0 === xm ? void 0 : xm.iD) && void 0 !== mm ? mm : null
+     }
+ 
+     function Km(mm) {
+       return "floor" === mm ? gm : nm
+     }
+     class ym {
+ ... (40 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L472-L477` → after: `L300-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L300-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/307.js#L300-L306) · [Before (L472-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/307.js#L472-L477)

```diff
-           id: null,
-           shownName: mm,
-           lifeformType: null === mm && null !== lm && void 0 !== lm ? lm : null,
-           colour: Rm || null,
-           local: !1,
-           realName: null
+           ...null === mm ? {} : {
+             footprintMiB: Number((0, am.l)(mm.totalBytes)),
+             footprintJsMiB: Number((0, am.l)(mm.jsHeapBytes)),
+             gpuMiB: Number((0, am.l)(mm.gpuBytes)),
+             storedChunks: mm.storedChunks
+           },
+           footprintBudgetMiB: null === xm ? -1 : Number((0, am.l)(xm))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L8` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L4-L39) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L4-L8)

```diff
-   42403: (mm, Hm, Um) => {
-     function dm(mm, Hm, Um) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, Hm).getContext("2d", Um);
-       const dm = document.createElement("canvas");
-       return dm.width = mm, dm.height = Hm, dm.getContext("2d", Um)
+   41929: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       h: () => Xm,
+       l: () => Om
+     });
+     const am = 1024,
+       Xm = 1024 * am;
+ 
+     function Om(mm) {
+       return (mm / Xm).toFixed(1)
+     }
+   },
+   42277: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L12` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L43-L44) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L12)

```diff
-       return mm.getContext("2d", Hm)
+       if (nm(mm)) throw mm;
+       console.error(xm, mm)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L28-L32` → after: `L47-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L47-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L47-L56) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L28-L32)

```diff
-     function Bm(mm, Hm, Um) {
-       const Bm = mm + dm,
-         Pm = Hm + Am,
-         Lm = Um + dm;
-       return Bm < 0 || Bm >= xm || Lm < 0 || Lm >= xm || Pm < 0 || Pm >= Dm ? -1 : (Bm * xm + Lm) * Dm + Pm
+     function Ym(mm, xm, Qm, Xm, Om) {
+       if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
+     }
+ 
+     function cm(mm, xm, Qm, am, Xm) {
+       return 0 === Qm ? null : (Ym(xm, Qm, am * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, Xm), new mm(xm, Qm, am))
+     }
+ 
+     function Km(mm, xm, Qm, am, Xm) {
+       return 0 === xm ? null : (Ym(mm, xm, Qm, am, Xm), new DataView(mm, xm, Qm))
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L35` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L59) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L35)

```diff
-   42682: (mm, Hm, Um) => {
+   42310: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L37` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L61) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L37)

```diff
-       d: () => dm,
+       b: () => am,
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L39-L41` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L63-L66) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L39-L41)

```diff
-       j: () => xm,
-       n: () => Am,
-       p: () => Fm,
+       g: () => Vm,
+       h: () => Dm,
+       l: () => em,
+       m: () => Fm,
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L43-L44` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L68-L69) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L43-L44)

```diff
-       s: () => Pm,
-       v: () => Bm
+       t: () => ym,
+       x: () => bm
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L46-L178` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L71-L75) · [Before (L46-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L46-L178)

```diff
-     Um(6413);
-     Um(42685);
- 
-     function dm(mm) {}
- 
-     function xm(mm) {}
- 
-     function Am(mm) {}
- 
-     function Dm(mm) {}
- 
-     function Bm(mm) {}
- 
-     function Pm(mm, Hm, Um) {}
- 
-     function Lm(mm) {}
- ... (117 more removed lines; see GitHub link above)
+     class am extends Error {
+       constructor(mm) {
+         super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
+           cause: mm
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L181-L238` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L78-L82) · [Before (L181-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L181-L238)

```diff
-     const Bm = new Am.b(0);
- 
-     function Pm(mm) {
-       if (0 === mm) return Bm;
-       const Hm = new Am.b(dm.jc);
-       for (let Um = 0; Um < dm.jc; Um++) Hm[Um] = mm >>> 8 * Um & 255;
-       return Hm
-     }
-     class Lm {
-       constructor(mm, Hm) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Dm(Hm, {
-           ptr: () => mm.wa(),
-           capacity: () => mm.h_(),
-           reserve: Hm => mm.R0(Hm)
-         }), this.net = new Dm(Hm, {
-           ptr: () => mm.v_(),
- ... (42 more removed lines; see GitHub link above)
+     let Xm = null,
+       Om = null,
+       nm = null;
+     const gm = [];
+     let Ym = null;
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L970-L972` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L86-L88) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L970-L972)

```diff
-         return mm()
-       } finally {
-         xm = null
+         mm(xm)
+       } catch (Qm) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Qm)
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L977-L980` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L93) · [Before (L977-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L977-L980)

```diff
-       const mm = xm;
-       if (null === mm) return (0, dm.e)();
-       const Hm = (0, dm.e)(!mm.scanned);
-       return mm.scanned = !0, Hm
+       return Ym
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1004` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L97) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L1004)

```diff
-       return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
+       null === Ym ? gm.push(mm) : cm(mm, Ym)
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1007-L1020` → after: `L100-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L100-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L100-L114) · [Before (L1007-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L1007-L1020)

```diff
-     function Dm(mm, Hm) {
-       if (void 0 === mm.builtIn) return function(mm, Hm) {
-         const Um = mm.filter((mm => (0, dm.t)([mm], Hm))),
-           xm = mm => Um.some((Hm => Hm[mm]));
-         return {
-           sceneDepth: xm("sceneDepth"),
-           sunShadow: xm("sunShadow"),
-           airShadow: xm("airShadow")
-         }
-       }(mm.variants, Hm);
-       return {
-         sceneDepth: (0, xm.i)(Hm) && xm.d[mm.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+     function em(mm) {
+       return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(3 … [truncated]
+         xm.loadAudio(mm), Ym = xm;
+         for (const mm of gm.splice(0)) cm(mm, xm);
+         return xm
+       })).catch((mm => {
+         throw Xm = null, mm
+       })), Xm
+     }
+     async function Fm(mm, xm) {
+       try {
+         const Qm = await em(mm);
+         await Qm.loadClientGame(xm)
+       } catch (Qm) {
+         throw new am(Qm)
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1025-L1062` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L119-L121) · [Before (L1025-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L1025-L1062)

```diff
-       return Hm && function(mm) {
-         return Pm.test(mm)
-       }(mm) ? `${mm}_spot` : mm
-     }
-     const Pm = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
- 
-     function Lm(mm) {
-       if (void 0 === mm.builtIn) return "compiled";
-       const Hm = mm.plantless ? "builtin_plantless" : "builtin",
-         Um = (0, xm.g)(mm.builtIn);
-       return 0 === Um ? Hm : `${Hm}_levers${Um}`
-     }
-   },
-   42338: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Bm,
- ... (22 more removed lines; see GitHub link above)
+       Om = {
+         running: mm,
+         shell: xm
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1067-L1078` → after: `L125-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L125-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/308.js#L125-L141) · [Before (L1067-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/308.js#L1067-L1078)

```diff
-     function Lm(mm) {
-       let Hm = "[object Object]";
-       try {
-         Hm = String(mm)
-       } catch {}
-       if ("[object Object]" !== Hm) return Hm;
-       try {
-         var Um, dm;
-         return null !== (Um = null === (dm = JSON.stringify(mm)) || void 0 === dm ? void 0 : dm.slice(0, Pm)) && void 0 !== Um ? Um : Hm
-       } catch {
-         return Hm
-       }
+     function Vm() {
+       return nm
+     }
+     async function Dm(mm) {
+       const xm = Om;
+       if ((null === xm || void 0 === xm ? void 0 : xm.running) !== mm) throw new Error("the core's session has ended");
+       const Qm = await em(xm.shell.audio).catch((mm => {
+         throw new am(mm)
+       }));
+       if (null !== nm) return nm;
+       if (Om !== xm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (nm = Qm.startGameHost(mm, xm.shell), null === nm) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return nm
+     }
+ 
+     function um() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L16` → after: `L4-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/309.js#L4-L670) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/309.js#L4-L16)

```diff
-   42346: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       ITEM_FILES_WITHOUT_SPRITE: () => Bm,
-       ITEM_SPRITES: () => Am,
-       ITEM_SPRITES_WITHOUT_FILE: () => Dm,
-       ITEM_SPRITE_RUNS: () => xm,
-       MAX_SPRITE_ITEM_ID: () => dm
-     });
-     const dm = 14758,
-       xm = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Am = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Dm = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Bm = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   44782: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om,
+       e: () => nm
+     });
+     var am = Qm(2705);
+     let Xm = !1;
+ 
+     function Om() {
+       Xm = !0
+     }
+ 
+     function nm() {
+       Xm && (Xm = !1, (0, am.e)())
+     }
+   },
+ ... (651 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L4-L21) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   42384: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       rasterNametag: () => Dm
+   42e3: (mm, xm, Qm) => {
+     function am(mm, xm, Qm) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
+       const am = document.createElement("canvas");
+       return am.width = mm, am.height = xm, am.getContext("2d", Qm)
+     }
+ 
+     function Xm(mm, xm) {
+       return mm.getContext("2d", xm)
+     }
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => am
+     })
+   },
+   42281: (mm, xm, Qm) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L34` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L23-L32) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L8-L34)

```diff
-     var dm = Um(42386),
-       xm = Um(42394),
-       Am = Um(42476);
-     async function Dm(mm) {
-       var Hm;
-       await Am.l.load();
-       const Um = {
-           name: mm.name,
-           info: null,
-           colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           EB: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
- ... (11 more removed lines; see GitHub link above)
+     const am = 1 << 20,
+       Xm = 1 << 21,
+       Om = 1024,
+       nm = 2048;
+ 
+     function gm(mm, xm, Qm) {
+       const gm = mm + am,
+         Ym = xm + Om,
+         cm = Qm + am;
+       return gm < 0 || gm >= Xm || cm < 0 || cm >= Xm || Ym < 0 || Ym >= nm ? -1 : (gm * Xm + cm) * nm + Ym
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L37-L43` → after: `L35-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L35-L44) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L37-L43)

```diff
-   42350: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       holdPreviewsLow: () => Am.h,
-       openLiveFigure: () => Xm,
-       pageRenderBackend: () => pm.T,
-       rasterNametag: () => sm.rasterNametag,
-       yoursOnly: () => Mm
+   42279: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       g: () => nm,
+       h: () => Xm,
+       i: () => Om,
+       k: () => Km,
+       n: () => cm,
+       q: () => Ym,
+       r: () => gm
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L45-L55` → after: `L46-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L46-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L46-L242) · [Before (L45-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L45-L55)

```diff
-     var dm = Um(3784),
-       xm = Um(40125),
-       Am = Um(42356),
-       Dm = Um(42364),
-       Bm = Um(6256),
-       Pm = Um(7091);
-     var Lm = Um(42369),
-       Fm = Um(42375);
-     const hm = 16,
-       bm = 40;
-     let am = null;
+     Qm(6485);
+     Qm(42281);
+ 
+     function am(mm) {}
+ 
+     function Xm(mm) {}
+ 
+     function Om(mm) {}
+ 
+     function nm(mm) {}
+ 
+     function gm(mm) {}
+ 
+     function Ym(mm, xm, Qm) {}
+ 
+     function cm(mm) {}
+ ... (181 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L58-L143` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L245-L246) · [Before (L58-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L58-L143)

```diff
-       let {
-         canvas: Um,
-         x: dm,
-         width: xm
-       } = mm;
-       if (0 === xm || 0 === Um.height) return null;
-       if (am ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === am) return null;
-       const Am = am.canvas;
-       Am.height = Math.min(Um.height, Hm), Am.width = Math.max(1, Math.round(xm * Am.height / Um.height));
-       const Dm = am;
-       return Dm.imageSmoothingQuality = "high", Dm.drawImage(Um, dm, 0, xm, Um.height, 0, 0, Am.width, Am.height), {
-         cols: Am.width,
-         rows: Am.height,
-         pixels: Dm.getImageData(0, 0, Am.width, Am.height).data
- ... (70 more removed lines; see GitHub link above)
+       mm.forEachWorkerOut(((Qm, Xm, Om) => {
+         if ((0, am.re)(Qm)) try {
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L145-L177` → after: `L248-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L248-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L248-L597) · [Before (L145-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L145-L177)

```diff
-           mm.setCosmetic(Dm, null !== (dm = Hm.cosmetics[Dm]) && void 0 !== dm ? dm : (0, lm.b)(Dm))
-         }
-         const xm = Promise.all(Rm.q.map((Hm => mm.untilDrawn(Hm)))).then((() => {
-             var Hm;
-             return null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm)
-           })).then((() => !0)),
-           Am = new Promise((mm => {
-             setTimeout((() => {
-               Um((() => {
-                 mm(!1)
-               }))
-             }), Nm)
-           }));
-         return Promise.race([xm, Am])
-       }(am, Hm, Am.e))).then((async mm => {
-         if (!sm && am.isReady() && (tm = mm, await Zm() && mm)) return (0, Lm.g)(am.dev.canvas(), (() => !sm && am.isReady()), Pm, Im, jm(!1))
- ... (17 more removed lines; see GitHub link above)
+           null === (nm = xm.worldgen) || void 0 === nm || nm.take(Qm, Om)
+         } catch (Ym) {
+           mm.crash(Tm, Ym)
+         } else try {
+           var gm;
+           null === (gm = xm.mesh) || void 0 === gm || gm.take(Qm, Xm, Om)
+         } catch (Ym) {
+           mm.crash(wm, Ym)
+         }
+       }))
+     }
+     const Em = 1048576;
+ 
+     function Bm(mm, xm) {
+       let Qm = !1;
+       const am = () => {
+ ... (334 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L179-L205` → after: `L599-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L599-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L599-L633) · [Before (L179-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L179-L205)

```diff
-           null === (mm = Xm) || void 0 === mm || mm();
-           const Hm = mm => {
-             Xm = (0, Am.e)((() => {
-               Xm = null;
-               const Um = am.dev.canvas(),
-                 dm = !sm && am.isReady() && Um.isConnected ? function(mm) {
-                   const Hm = km({
-                     canvas: mm,
-                     x: 0,
-                     width: mm.width
-                   }, bm);
-                   if (null === Hm || !(0, Fm.d)(Hm.pixels)) return null;
-                   const Um = new Uint8Array(Hm.cols * Hm.rows);
-                   for (let dm = 0; dm < Um.length; dm++) Um[dm] = 0 !== Hm.pixels[4 * dm + 3] ? 1 : 0;
-                   return {
-                     cols: Hm.cols,
- ... (11 more removed lines; see GitHub link above)
+           null === (Xm = am.mR) || void 0 === Xm || Xm.call(am, mm, xm, Qm)
+         }))
+       }
+       noteFirstView() {
+         this.firstViewShown = !0
+       }
+       get joinWarming() {
+         return this.joinAwaited && !this.firstViewShown
+       }
+       firstViewTerrainCodes() {
+         return this.callCore(Lm, null, (mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.gR) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
+         }))
+       }
+       takeJoinWarmCounts() {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L207` → after: `L635-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L635-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L635-L661) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L207)

```diff
-           sm = !0, null === (mm = Xm) || void 0 === mm || mm(), am.close()
+           null === (nm = Om.P_) || void 0 === nm || nm.call(Om, mm, xm, Qm, am, Xm)
+         }))
+       }
+       takeSunShadowWarnings() {
+         return this.callCore(zm, [], (mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.h_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : []
+         }))
+       }
+       sunShadowsHeld() {
+         return this.callCore(zm, null, (mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.r_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
+         }))
+       }
+       shaderPackSpotFrames() {
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L212` → after: `L903-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L903-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L903-L1003) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L212)

```diff
-   42364: (mm, Hm, Um) => {
+   42283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Km,
+       c: () => ym
+     });
+     var am = Qm(1588),
+       Xm = Qm(6548),
+       Om = Qm(42288);
+     const nm = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
+     let gm = null,
+       Ym = null,
+       cm = !1;
+ 
+     function Km(mm, xm) {
+       mm !== Om.e.Joined ? (gm ??= xm, cm ||= null !== Ym) : Ym = xm
+     }
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L216` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L1006-L1008) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L216)

```diff
-       i: () => Dm
+       f: () => nm,
+       i: () => gm,
+       m: () => Om
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L218-L220` → after: `L1010-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1010-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L1010-L1011) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L218-L220)

```diff
-     const dm = 4e5,
-       xm = 16e5,
-       Am = 2;
+     var am = Qm(6538),
+       Xm = Qm(6531);
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L222-L225` → after: `L1013-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1013-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/310.js#L1013-L1088) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/310.js#L222-L225)

```diff
-     function Dm(mm, Hm, Um) {
-       let [xm, Dm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, Hm], Bm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm, Pm = Math.min(Number.isFinite(Um) && Um > 0 ? Um : 1, Am);
-       const Lm = Math.max(0, xm, mm) * Math.max(0, Dm, Hm) * Pm * Pm;
-       return Lm > Bm && (Pm *= Math.sqrt(Bm / Lm)), [Math.max(1, Math.floor(Math.max(0, mm) * Pm)), Math.max(1, Math.floor(Math.max(0, Hm) * Pm))]
+     function Om(mm) {
+       return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
+     }
+ 
+     function nm(mm, xm) {
+       if (void 0 === mm.builtIn) return function(mm, xm) {
+         const Qm = mm.filter((mm => (0, am.p)([mm], xm))),
+           Xm = mm => Qm.some((xm => xm[mm]));
+         return {
+           sceneDepth: Xm("sceneDepth"),
+           sunShadow: Xm("sunShadow"),
+           airShadow: Xm("airShadow")
+         }
+       }(mm.variants, xm);
+       return {
+         sceneDepth: (0, Xm.j)(xm) && Xm.d[mm.builtIn].sceneDepth,
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L1064` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/311.js#L4-L16) · [Before (L4-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/311.js#L4-L1064)

```diff
-   45100: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm
-     });
-     var dm = Um(1607),
-       xm = Um(1207);
-     const Am = "canvas gave no texture",
-       Dm = 8,
-       Bm = 5,
-       Pm = "canvasTextureLines",
-       Lm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
- 
-     function Fm(mm) {
-       try {
-         var Hm;
-         const Um = Number(null !== (Hm = sessionStorage.getItem(Pm)) && void 0 !== Hm ? Hm : 0);
- ... (1045 more removed lines; see GitHub link above)
+   41952: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ITEM_FILES_WITHOUT_SPRITE: () => gm,
+       ITEM_SPRITES: () => Om,
+       ITEM_SPRITES_WITHOUT_FILE: () => nm,
+       ITEM_SPRITE_RUNS: () => Xm,
+       MAX_SPRITE_ITEM_ID: () => am
+     });
+     const am = 14758,
+       Xm = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Om = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       nm = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       gm = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L4-L10)

```diff
-   45031: (mm, Hm, Um) => {
-     function dm(mm) {
-       return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
-     }
-     Um.d(Hm, {
-       e: () => xm,
-       f: () => dm
+   41988: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rasterNametag: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L12-L14` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L8-L33) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L12-L14)

```diff
-     class xm {
-       constructor() {
-         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
+     var am = Qm(41993),
+       Xm = Qm(41997),
+       Om = Qm(42078);
+     async function nm(mm) {
+       var xm;
+       await Om.l.load();
+       const Qm = {
+           name: mm.name,
+           info: null,
+           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
+           ranks: mm.ranks,
+           effects: [],
+           health: null,
+           Ig: null,
+           hideNameSeed: null,
+           player: !mm.isYou && void 0 === mm.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L16-L17` → after: `L35-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L35-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L35-L73) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L16-L17)

```diff
-       changed(mm) {
-         this.changes++, document.hidden ? this.hiddenSinceMs = mm : this.hiddenSinceMs >= 0 && (this.hiddenMs += mm - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+     }
+   },
+   41954: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       holdPreviewsLow: () => Om.g,
+       openLiveFigure: () => Tm,
+       pageRenderBackend: () => Jm.F,
+       rasterNametag: () => tm.rasterNametag,
+       yoursOnly: () => Am
+     });
+     var am = Qm(3804),
+       Xm = Qm(39832),
+       Om = Qm(41957),
+       nm = Qm(41964),
+       gm = Qm(6352),
+       Ym = Qm(7114);
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L19-L22` → after: `L75-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L75-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L75-L207) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L19-L22)

```diff
-       totals(mm) {
-         return {
-           changes: this.changes,
-           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? mm - this.hiddenSinceMs : 0)
+     }
+     var Vm = Qm(729),
+       Dm = Qm(5470);
+     const um = 30,
+       Pm = 1e4;
+     var tm = Qm(41988),
+       Jm = Qm(42129);
+     const Am = !1,
+       Zm = (km = {
+         joinedAt: Om.E,
+         playable: Om.G
+       }, {
+         minGapMs: () => {
+           const mm = km.joinedAt();
+           return null !== mm && om() - mm >= 1500 && !km.playable() ? 1e3 : 250
+         },
+ ... (117 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L27-L30` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L212) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L27-L30)

```diff
-   45036: (mm, Hm, Um) => {
-     function dm(mm) {
-       return "string" === typeof mm ? mm : mm.key
-     }
+   41964: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L33` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L215-L216) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L33)

```diff
-       e: () => dm
+       g: () => Xm,
+       i: () => nm
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L35-L287` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L218-L220) · [Before (L35-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L35-L287)

```diff
-     class xm {
-       constructor(mm, Hm) {
-         this.layout = Hm, this.layers = new Map;
-         const Um = mm.split("\n"),
-           dm = Hm.imagesPerAtlas.reduce(((mm, Hm) => mm + Hm), 0);
-         Um.length === dm && Hm.blockAtlasUrls.length === Hm.imagesPerAtlas.length ? Um.forEach(((mm, Hm) => {
-           this.layers.set(mm, Hm)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${Um.length} texture names for the built atlas's ${dm} layers`)
-       }
-       cell(mm, Hm) {
-         const Um = this.layers.get(mm);
-         if (void 0 === Um) return null;
-         const {
-           blockAtlasUrls: dm,
-           imagesPerAtlas: xm,
-           blockAtlasWidth: Am
- ... (237 more removed lines; see GitHub link above)
+     const am = 4e5,
+       Xm = 16e5,
+       Om = 2;
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L290-L649` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/312.js#L223-L225) · [Before (L290-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/312.js#L290-L649)

```diff
-       let dm = mm.get(Hm);
-       return void 0 === dm && (dm = Um(), dm.catch((() => {
-         mm.get(Hm) === dm && mm.delete(Hm)
-       })), mm.set(Hm, dm)), dm
-     }
-     async function Sm(mm, Hm, Um) {
-       try {
-         const dm = await createImageBitmap(Hm);
-         Tm(mm, Um(dm), [dm])
-       } catch (dm) {
-         nm(`could not take an image (${String(dm)})`)
-       }
-     }
- 
-     function rm(mm, Hm) {
-       const Um = (0, Lm.e)(Hm);
- ... (344 more removed lines; see GitHub link above)
+       let [Xm, nm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, xm], gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am, Ym = Math.min(Number.isFinite(Qm) && Qm > 0 ? Qm : 1, Om);
+       const cm = Math.max(0, Xm, mm) * Math.max(0, nm, xm) * Ym * Ym;
+       return cm > gm && (Ym *= Math.sqrt(gm / cm)), [Math.max(1, Math.floor(Math.max(0, mm) * Ym)), Math.max(1, Math.floor(Math.max(0, xm) * Ym))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   42384: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       rasterNametag: () => Dm
+   44721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => ym
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L11` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L8-L26) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/313.js#L8-L11)

```diff
-     var dm = Um(42386),
-       xm = Um(42394),
-       Am = Um(42476);
-     async function Dm(mm) {
+     var am = Qm(1595),
+       Xm = Qm(1210);
+     const Om = "canvas gave no texture",
+       nm = 8,
+       gm = 5,
+       Ym = "canvasTextureLines",
+       cm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
+     function Km(mm) {
+       try {
+         var xm;
+         const Qm = Number(null !== (xm = sessionStorage.getItem(Ym)) && void 0 !== xm ? xm : 0);
+         return Qm < ("preview" === mm ? gm : nm) && (sessionStorage.setItem(Ym, String(Qm + 1)), !0)
+       } catch {
+         return !1
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L13-L31` → after: `L28-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L28-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L28-L68) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/313.js#L13-L31)

```diff
-       await Am.l.load();
-       const Um = {
-           name: mm.name,
-           info: null,
-           colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           EB: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
-         },
-         Dm = document.createElement("canvas");
-       Dm.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (3 more removed lines; see GitHub link above)
+       let Qm = null === mm || void 0 === mm || null === (xm = mm.Yq) || void 0 === xm ? void 0 : xm.call(mm);
+       for (; void 0 !== Qm;) {
+         var nm, gm;
+         const [, xm, Ym, ym, em, Fm] = null !== (nm = cm.exec(Qm)) && void 0 !== nm ? nm : [];
+         void 0 !== xm && Km(xm) && (0, am.logClientLineFromEveryPage)(Om, {
+           ...(0, Xm.b)(),
+           canvas: xm,
+           what: Ym,
+           why: ym,
+           frames: em,
+           ms: Fm
+         }), Qm = null === mm || void 0 === mm || null === (gm = mm.Yq) || void 0 === gm ? void 0 : gm.call(mm)
+       }
+     }
+   },
+   44709: (mm, xm, Qm) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L34-L46` → after: `L71-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L71-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/313.js#L71-L197) · [Before (L34-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/313.js#L34-L46)

```diff
-       }
-     }
-   },
-   42403: (mm, Hm, Um) => {
-     function dm(mm, Hm, Um) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, Hm).getContext("2d", Um);
-       const dm = document.createElement("canvas");
-       return dm.width = mm, dm.height = Hm, dm.getContext("2d", Um)
-     }
- 
-     function xm(mm, Hm) {
-       return mm.getContext("2d", Hm)
-     }
+       } = mm, Xm = 32 - Math.clz32(Math.max(Qm, am)), nm = Array.from({
+         length: Xm
+       }, ((mm, xm) => [Math.max(Qm >> xm, 1), Math.max(am >> xm, 1)])), gm = new Uint8Array(nm.reduce(((mm, xm) => {
+         let [Qm, am] = xm;
+         return mm + Qm * am * 4
+       }), 0));
+       let Ym = mm.pixels,
+         cm = nm[0],
+         Km = 0;
+       for (const [ym, em] of nm.entries()) {
+         const mm = gm.subarray(Km, Km + em[0] * em[1] * 4);
+         0 !== ym || xm ? Om(Ym, cm, mm, em, xm) : mm.set(Ym), Ym = mm, cm = em, Km += mm.length
+       }
+       return {
+         width: Qm,
+         height: am,
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L4-L7) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   45255: (mm, Hm, Um) => {
+   44652: (mm, xm, Qm) => {
+     function am(mm) {
+       return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L9-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L6)

```diff
-       d: () => Bm
+       e: () => Xm,
+       g: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L26` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L12-L23) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L8-L26)

```diff
-     var dm = Um(42880),
-       xm = Um(2723),
-       Am = Um(5212);
-     const Dm = 1e3;
- 
-     function Bm(mm) {
-       let Hm;
-       const Um = () => {
-           clearTimeout(Hm);
-           const mm = (0, Am.L)(),
-             Um = (0, dm.j)(mm);
-           null !== Um && (Hm = setTimeout(Bm, Math.min(Um - mm + Dm, xm.b)))
-         },
-         Bm = () => {
-           mm(), Um()
-         },
- ... (3 more removed lines; see GitHub link above)
+     class Xm {
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
+       }
+       changed(mm) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = mm : this.hiddenSinceMs >= 0 && (this.hiddenMs += mm - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+       }
+       totals(mm) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? mm - this.hiddenSinceMs : 0)
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L30` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L27) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L30)

```diff
-   45247: (mm, Hm, Um) => {
+   44661: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L32-L34` → after: `L29-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L29-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L29-L35) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L32-L34)

```diff
-       d: () => Am,
-       h: () => Dm,
-       j: () => xm
+       b: () => bm,
+       e: () => Fm,
+       i: () => Km,
+       l: () => ym,
+       m: () => Ym,
+       q: () => cm,
+       s: () => gm
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L36` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L37-L50) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L36)

```diff
-     var dm = Um(42411);
+     var am = Qm(2338),
+       Xm = Qm(23);
+     const Om = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+       rasterMs: 0,
+       encodeMs: 0,
+       modelMs: 0,
+       maxMs: 0,
+       workerDraws: 0,
+       workerAskedMs: -1,
+       workerStartedMs: -1
+     };
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L38-L42` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L52-L63) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L38-L42)

```diff
-     function xm(mm) {
-       const Hm = new Map;
-       for (const dm of mm) {
-         var Um;
-         if (dm) Hm.set(dm.currency, (null !== (Um = Hm.get(dm.currency)) && void 0 !== Um ? Um : 0) + dm.amount)
+     function nm() {
+       return (0, am.o)("frame")
+     }
+ 
+     function gm(mm, xm) {
+       if (!nm()) return xm();
+       const Qm = performance.now();
+       try {
+         return xm()
+       } finally {
+         const xm = performance.now() - Qm;
+         Om[mm] += xm, Om.maxMs = Math.max(Om.maxMs, xm)
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L54-L74` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L68) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L54-L74)

```diff
-       let Hm = 0;
-       for (const Um of mm.achClaims) Hm += Um.achXp;
-       return {
-         keys: mm.achClaims.map((mm => {
-           let {
-             achKey: Hm
-           } = mm;
-           return Hm
-         })),
-         xp: Hm,
-         rewards: xm(mm.achClaims.map((mm => {
-           let {
-             achReward: Hm
-           } = mm;
-           return Hm && {
-             currency: Hm.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       nm() && (mm ? Om.modelPageDraws++ : Om.pageDraws++)
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L77-L78` → after: `L71-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L71-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L71-L88) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L77-L78)

```diff
-     function Dm(mm, Hm) {
-       const Um = [mm.newLevel, Hm.newLevel].filter((mm => null !== mm));
+     function cm() {
+       nm() && Om.workerDraws++
+     }
+ 
+     function Km() {
+       nm() && Om.workerAskedMs < 0 && (Om.workerAskedMs = performance.now())
+     }
+ 
+     function ym() {
+       nm() && Om.workerStartedMs < 0 && (Om.workerStartedMs = performance.now())
+     }
+     let em = null;
+ 
+     function Fm() {
+       return em
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L80-L83` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L90) · [Before (L80-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L80-L83)

```diff
-         keys: [...mm.keys, ...Hm.keys],
-         xp: mm.xp + Hm.xp,
-         rewards: xm([...mm.rewards, ...Hm.rewards]),
-         newLevel: 0 === Um.length ? null : Math.max(...Um)
+         ...Om
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L87` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L100) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L87)

```diff
-   45204: (mm, Hm, Um) => {
+   44642: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L89` → after: `L102-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L102-L109) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L89)

```diff
-       d: () => lm
+       e: () => jm,
+       i: () => qm,
+       l: () => Nm,
+       n: () => hm,
+       q: () => Wm,
+       u: () => sm,
+       w: () => Gm,
+       A: () => Um
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L91-L300` → after: `L111-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L111-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L111-L150) · [Before (L91-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L91-L300)

```diff
-     var dm = Um(5127),
-       xm = Um(5132),
-       Am = Um(42873),
-       Dm = Um(42894),
-       Bm = Um(45209),
-       Pm = Um(40201),
-       Lm = Um(42880),
-       Fm = Um(42411),
-       hm = Um(45223),
-       bm = Um(5124);
-     class am {
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.b)(Hm, "all");
-         this.record = mm, this.Hb = Hm, this.isScopeUnlockable = Um, this.releaseNow = dm
-       }
- ... (194 more removed lines; see GitHub link above)
+     var am = Qm(798),
+       Xm = Qm(89);
+     const Om = new(Qm(41985).b)(new URL(Qm.p + Qm.u(2), Qm.b), {
+       name: "blockIconWorker",
+       type: "module"
+     });
+     var nm = Qm(44644),
+       gm = Qm(1123),
+       Ym = Qm(3139),
+       cm = Qm(44659),
+       Km = Qm(44661);
+     const ym = 1e4,
+       em = 3e4,
+       Fm = 2e3,
+       bm = 1e4;
+     let Vm = null,
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L306-L323` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L154-L158) · [Before (L306-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L306-L323)

```diff
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.i,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.L)();
-       const dm = {
-           ...(0, Dm.j)(),
-           unlocks: {
-             ...mm.unlocks
-           },
-           claims: {
-             ...mm.claims
-           },
-           counters: {
-             ...mm.counters
-           }
-         },
-         xm = (0, Bm.b)(Hm, mm.releasedScopes),
-         Pm = new am(dm, Hm, void 0, xm),
- ... (2 more removed lines; see GitHub link above)
+       let xm = dm.get(mm);
+       if (void 0 === xm) {
+         xm = (0, gm.m)(sm(mm), bm, "the block atlas sheet timed out"), dm.set(mm, xm);
+         const Qm = () => {
+           dm.delete(mm)
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L325-L389` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L160) · [Before (L325-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L325-L389)

```diff
-       for (const [Am, Dm] of Object.entries(Pm.getShownDerivedCounters())) Am !== Rm && (Lm[Am] = Dm);
-       const Fm = Pm.getClaimableKeys(Um);
-       return {
-         hasRecord: mm.hasRecord,
-         releasedScopes: mm.releasedScopes,
-         shown: xm.shown,
-         scopes: [...mm.scopes],
-         rewardScopes: [...mm.rewardScopes],
-         unlocks: mm.unlocks,
-         claims: mm.claims,
-         counters: Lm,
-         xp: Pm.getXp(),
-         level: Pm.getLevel(),
-         unclaimed: Fm,
-         claimable: Fm.filter((Um => Hm.isClaimableIn(Um, mm.rewardScopes))),
-         showcase: xm.shown.getKnownKeys(mm.showcase),
- ... (49 more removed lines; see GitHub link above)
+         xm.then(Qm, Qm)
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L392-L502` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L164-L169) · [Before (L392-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L392-L502)

```diff
-     class Nm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.i;
-         this.sender = mm, this.Hb = Hm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Im, this.backfills = new Im, this.claimed = new Im, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(sm())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(mm) {
-         return this.listeners.add(mm), this.stopWatchingClaimXp ??= (0, bm.d)((() => {
-           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
-         })), () => {
-           var Hm;
-           (this.listeners.delete(mm), 0 === this.listeners.size) && (null === (Hm = this.stopWatchingClaimXp) || void 0 === Hm || Hm.call(this), this.stopWatchingClaimXp = null)
-         }
-       }
- ... (95 more removed lines; see GitHub link above)
+ 
+     function fm(mm) {
+       var xm, Qm;
+       tm || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${mm}`), tm = !0, null === (xm = Vm) || void 0 === xm || xm.terminate(), Vm = null, Dm = null, Sm.clear(), rm.clear(), Tm.clear();
+       for (const {
+           answer: am
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L504-L619` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L171-L172) · [Before (L504-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L504-L619)

```diff
-       }
-       applySnapshot(mm) {
-         var Hm;
-         const Um = mm.achCreatorSet;
-         for (const dm of this.announced) Object.hasOwn(mm.achUnlocks, dm) || this.announced.delete(dm);
-         this.snapshot = this.buildSnapshot({
-           hasRecord: !0,
-           releasedScopes: null !== (Hm = mm.achReleasedScopes) && void 0 !== Hm ? Hm : [],
-           scopes: mm.achScopes,
-           rewardScopes: mm.achRewardScopes,
-           unlocks: pm(mm.achUnlocks),
-           claims: pm(mm.achClaims),
-           counters: pm(mm.achCounters),
-           companions: pm(mm.achCompanions),
-           showcase: mm.achShowcase,
-           creatorGames: mm.achCreatorGames.map((mm => {
- ... (100 more removed lines; see GitHub link above)
+         of km.values()) am(null);
+       km.clear(), null === (Qm = om) || void 0 === Qm || Qm()
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L623-L635` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L176) · [Before (L623-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L623-L635)

```diff
-       return {
-         hasRecord: !1,
-         releasedScopes: Fm.c.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, dm.f)(),
-         claims: (0, dm.f)(),
-         counters: (0, dm.f)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, dm.f)()
-       }
+       return null !== Dm
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L638-L651` → after: `L179-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L179-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L179-L184) · [Before (L638-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L638-L651)

```diff
-     function pm(mm) {
-       const Hm = (0, dm.f)();
-       for (const Um in mm) Hm[Um] = mm[Um];
-       return Hm
-     }
-     const Mm = new Nm(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, lm.d.subscribe("connectedGameChanged", (() => {
-           (0, Rm.b)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(mm) {
-         if (null === (0, Rm.b)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Rm.b)().websocketUrl), this.queued.push(mm);
+     function Um() {
+       return (0, Km.i)(), um ??= async function() {
+         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
+         if ("page" === am.e.ios_icon_worker_v1 && (0, Xm.isWebKit)()) return;
+         const mm = performance.now();
+         Am = mm;
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L653` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L186-L188) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L653)

```diff
-           this.flush()
+           Vm = await async function() {
+             return await Om.ready(), Om.start()
+           }()
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L655` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L190) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L655)

```diff
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Hm), !1
+           return void fm(`did not start (${String(cm)})`)
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L657-L674` → after: `L192-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L192-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L192-L205) · [Before (L657-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L657-L674)

```diff
-         return !0
-       }
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
-       }
-       flush() {
-         const mm = Date.now();
-         for (; this.sentAtMs.length > 0 && mm - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
-         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
-           const Hm = this.queued.shift();
-           km.gameBridge.send("achievementRequest", Hm), this.sentAtMs.push(mm)
-         }
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
- ... (2 more removed lines; see GitHub link above)
+         let xm = () => {};
+         const Qm = new Promise((mm => {
+           xm = mm
+         }));
+         Vm.onmessage = Qm => {
+           let {
+             data: am
+           } = Qm;
+           if ("started" === am.type) Dm = Vm, Zm = performance.now() - mm, (0, Km.l)(), xm();
+           else if ("failed" === am.type) fm(`failed a draw (${am.message})`);
+           else {
+             var Xm;
+             const mm = km.get(am.id);
+             mm && (mm.icon && ((0, nm.h)(am.id), (0, Km.q)()), mm.answer(am), km.delete(am.id)), null === (Xm = om) || void 0 === Xm || Xm()
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L676-L689` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L207-L215) · [Before (L676-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L676-L689)

```diff
-         }), this.sentAtMs[0] + 1e4 - mm))
-       }
-     })
-   },
-   45215: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Fm,
-       d: () => Pm,
-       h: () => Lm
-     });
-     var dm = Um(42875),
-       xm = Um(5138),
-       Am = Um(5127),
-       Dm = Um(5132);
+         }, Vm.onerror = mm => {
+           mm.preventDefault(), fm(`stopped (${mm.message||"its script did not load or run"})`), xm()
+         };
+         const Ym = `did not start in ${em/1e3} s`;
+         await (0, gm.m)(Qm, em, Ym).catch((() => {
+           fm(Ym)
+         }))
+       }(), um
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L691-L692` → after: `L217-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L217-L230) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L691-L692)

```diff
-     function Bm(mm) {
-       return (0, xm.g)() || dm.i.includes(mm)
+     function Nm() {
+       return tm ? {
+         worker: "stopped",
+         workerStartMs: Zm
+       } : null !== Dm ? {
+         worker: "started",
+         workerStartMs: Zm
+       } : null !== Am ? {
+         worker: "starting",
+         workerStartMs: performance.now() - Am
+       } : {
+         worker: "none",
+         workerStartMs: Zm
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L695-L697` → after: `L233-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L233-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L233-L243) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L695-L697)

```diff
-     function Pm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, xm.g)() || (0, dm.f)(mm, Hm, Um)
+     function wm() {
+       if (null !== om || 0 === km.size) return;
+       const mm = new Promise((mm => {
+           om = mm
+         })),
+         xm = `did not answer in ${ym/1e3} s`;
+       (0, gm.m)(mm, ym, xm).then((() => {
+         om = null, wm()
+       }), (() => {
+         om = null, fm(xm)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L701` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L247-L248) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L701)

```diff
-       return Hm === Dm.cb || (0, Am.j)(Hm) || ("all" === mm || mm.includes(Hm)) && Bm(Hm)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       mm.postMessage(xm, Qm)
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L734-L735` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L251-L255) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L734-L735)

```diff
-     function Lm(mm) {
-       return mm < Dm ? Pm[mm + 1] - Pm[mm] : Am
+     function Em(mm, xm, Qm) {
+       let am = mm.get(xm);
+       return void 0 === am && (am = Qm(), am.catch((() => {
+         mm.get(xm) === am && mm.delete(xm)
+       })), mm.set(xm, am)), am
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L737-L739` → after: `L257-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L257-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L257-L263) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L737-L739)

```diff
- 
-     function Fm(mm) {
-       return mm <= Dm ? Pm[Math.max(mm, 1)] : Pm[Dm] + (mm - Dm) * Am
+     async function Bm(mm, xm, Qm) {
+       try {
+         const am = await createImageBitmap(xm);
+         Im(mm, Qm(am), [am])
+       } catch (am) {
+         fm(`could not take an image (${String(am)})`)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L742-L750` → after: `L266-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L266-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L266-L309) · [Before (L742-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L742-L750)

```diff
-     function hm(mm) {
-       let Hm;
-       if (mm >= Pm[Dm]) Hm = Dm + Math.floor((mm - Pm[Dm]) / Am);
-       else
-         for (Hm = 1; Pm[Hm + 1] <= mm;) Hm++;
-       return {
-         level: Hm,
-         xpIntoLevel: mm - Fm(Hm),
-         xpForNextLevel: Lm(Hm)
+     function pm(mm, xm) {
+       const Qm = (0, cm.e)(xm);
+       return Em(Sm, Qm, (async () => {
+         if ("string" !== typeof xm) try {
+           return void await
+           function(mm, xm) {
+             let {
+               sheetUrl: Qm,
+               key: am,
+               top: Xm,
+               size: Om
+             } = xm, nm = rm.get(Qm);
+             if (void 0 === nm) {
+               const xm = [];
+               nm = {
+                 cells: xm,
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L753-L772` → after: `L312-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L312-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L312-L319) · [Before (L753-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L753-L772)

```diff
-     const bm = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       am = {
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
- ... (4 more removed lines; see GitHub link above)
+     async function Mm(mm, xm) {
+       Um();
+       const Qm = Dm;
+       if (null === Qm) return null;
+       if (await mm(Qm), Dm !== Qm) return null;
+       const am = await im(Qm, xm);
+       return "drawn" === (null === am || void 0 === am ? void 0 : am.type) ? am.url : null
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L774-L775` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L321-L337) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L774-L775)

```diff
-     function km(mm) {
-       return am[function(mm) {
+     function im(mm, xm, Qm) {
+       const am = ++Jm;
+       return new Promise((Xm => {
+         const Om = xm(am);
+         km.set(am, {
+           icon: "draw" === Om.type || "drawModel" === Om.type,
+           answer: Xm
+         }), Im(mm, Om, Qm), wm()
+       }))
+     }
+     async function Wm(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Xm = Um();
+       if (tm) return "no_worker";
+       if (Pm > 0) return "late";
+       let Om = !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L777-L781` → after: `L339-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L339-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L339-L368) · [Before (L777-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L777-L781)

```diff
-         return (null !== (Hm = bm.findLast((Hm => {
-           let [, Um] = Hm;
-           return mm >= Um
-         }))) && void 0 !== Hm ? Hm : bm[0])[0]
-       }(mm)]
+         if (null === Dm && await Xm, null === Dm || Om) return "no_worker";
+         const Ym = mm.slice();
+         if ((0, nm.i)(), null !== am) {
+           const mm = [...km.values()].filter((mm => {
+             let {
+               icon: xm
+             } = mm;
+             return xm
+           })).length;
+           am.markSent(Jm, mm, km.size - mm)
+         }
+         const cm = await im(Dm, (mm => ({
+           type: "levels",
+           id: mm,
+           png: Ym,
+           flipY: xm,
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L804-L819` → after: `L371-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L371-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L371-L389) · [Before (L804-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L804-L819)

```diff
-     function bm() {
-       return {
-         unlocks: (0, dm.f)(),
-         claims: (0, dm.f)(),
-         counters: (0, dm.f)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, dm.f)(),
-         companions: (0, dm.f)(),
-         announcedOutOfGame: [],
-         allowanceFullAt: (0, dm.f)(),
-         schema: hm,
-         unknownFields: (0, dm.f)()
-       }
+     function jm(mm, xm, Qm) {
+       return Mm((xm => Promise.all([mm.top, mm.left, mm.right].map((mm => pm(xm, mm))))), (am => {
+         const {
+           top: Xm,
+           left: Om,
+           right: nm,
+           itemType: gm
+         } = mm;
+         return {
+           type: "draw",
+           id: am,
+           top: (0, cm.e)(Xm),
+           left: (0, cm.e)(Om),
+           right: (0, cm.e)(nm),
+           itemType: gm,
+           size: xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L822-L828` → after: `L392-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L392-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L392-L412) · [Before (L822-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L822-L828)

```diff
-     function am(mm) {
-       const Hm = new Set(mm.filter((mm => {
-           var Hm;
-           return "string" === typeof mm && (null === (Hm = (0, xm.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope) === Am.cb
-         }))),
-         Um = Dm.f.filter((mm => Hm.has(mm)));
-       return [...new Set([...Um, ...Hm])].slice(0, Fm)
+     function qm(mm, xm, Qm, am) {
+       return Mm((Qm => function(mm, xm, Qm) {
+         return Em(Tm, xm, (async () => {
+           const {
+             texture: am,
+             ...Xm
+           } = await Qm();
+           await Bm(mm, await sm(am), (mm => ({
+             type: "model",
+             name: xm,
+             bitmap: mm,
+             geometry: Xm
+           })))
+         }))
+       }(Qm, mm, xm)), (xm => ({
+         type: "drawModel",
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L831` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L415) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L831)

```diff
-   45209: (mm, Hm, Um) => {
+   44644: (mm, xm, Qm) => {
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L833` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L417-L419) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L833)

```diff
-       b: () => Rm
+       d: () => Fm,
+       h: () => Km,
+       i: () => ym
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L835-L839` → after: `L421-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L421-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L421-L425) · [Before (L835-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L835-L839)

```diff
-     var dm = Um(135),
-       xm = Um(45215),
-       Am = Um(5127),
-       Dm = Um(42873),
-       Bm = Um(5132);
+     var am = Qm(1680),
+       Xm = Qm(44652);
+     const Om = -1,
+       nm = new Set;
+     let gm = null;
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L842` → after: `L428-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L428-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L428-L436) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L842)

```diff
-       return (0, Bm._)(mm, Number.POSITIVE_INFINITY)
+       let {
+         startTime: xm,
+         duration: Qm
+       } = mm;
+       for (const am of nm) am.addLongTask(xm, xm + Qm)
+     }
+ 
+     function cm() {
+       for (const mm of nm) mm.noteVisibility()
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L846` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L440) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L846)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm(mm)).reduce(((Hm, Um) => Hm + (0, Bm.Z)(mm.achievements[Um])), 0)
+       for (const xm of nm) xm.addIconAnswered(mm)
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L849-L853` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L443-L444) · [Before (L849-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L849-L853)

```diff
-     function Fm(mm, Hm, Um) {
-       return Pm(mm).filter((dm => {
-         const xm = mm.achievements[dm].progress;
-         return (null === xm || void 0 === xm ? void 0 : xm.counter) === Hm && xm.target > Um
-       }))
+     function ym() {
+       for (const mm of nm) mm.addPictureSent()
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L856-L863` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L447-L449) · [Before (L856-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L856-L863)

```diff
-     function hm(mm) {
-       const Hm = Hm => (0, xm.d)(mm.scope, Hm),
-         Um = Hm => (0, xm.d)(mm.scope, Hm, "counter");
-       return Object.keys(mm.achievements).every(Hm) && Object.keys(mm.counters).every(Um) ? mm : {
-         ...mm,
-         achievements: (0, dm.i)(mm.achievements, Hm),
-         counters: (0, dm.i)(mm.counters, Um)
-       }
+     function em() {
+       var mm;
+       nm.clear(), document.removeEventListener("visibilitychange", cm), null === (mm = gm) || void 0 === mm || mm.disconnect(), gm = null
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L866-L876` → after: `L452-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L452-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L452-L498) · [Before (L866-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L866-L876)

```diff
-       constructor(mm, Hm) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = mm => (0, Am.j)(mm) || null !== this.shown.getAchievementSet(mm), this.isKeyShown = mm => {
-           var Hm;
-           const Um = null === (Hm = (0, Am.m)(mm)) || void 0 === Hm ? void 0 : Hm.scope;
-           return void 0 !== Um && ((0, Am.j)(Um) || null !== this.shown.getDefinition(mm))
-         }, this.isCounterShown = mm => {
-           const Hm = (0, Am.m)(mm);
-           if (!Hm) return !1;
-           if ((0, Am.j)(Hm.scope)) return !0;
-           const Um = this.shown.getAchievementSet(Hm.scope);
-           return null !== Um && Object.hasOwn(Um.counters, Hm.name)
+       constructor() {
+         this.hidden = new Xm.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === nm.size && (document.addEventListener("visibilitychange", cm), gm = (0, am.f)("longtask", Ym)), nm.add(this)
+       }
+       markSent(mm, xm, Qm) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: mm,
+           iconsAhead: xm,
+           iconsAheadLeft: xm,
+           iconsAheadMs: Om,
+           iconsDrawn: 0,
+           otherPictures: Qm
+         }
+       }
+       markUnsent() {
+         this.sent = null
+ ... (31 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L878-L911` → after: `L500-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L500-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L500-L528) · [Before (L878-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L878-L911)

```diff
-         const Um = mm.sets.filter((Um => Um !== mm.globalSet && (0, xm.h)(Hm, Um.scope))).map(hm),
-           dm = function(mm, Hm) {
-             const Um = Hm.reduce(((mm, Hm) => mm + Pm(Hm).length), 0),
-               dm = Hm.filter((mm => Pm(mm).length > 0)).length,
-               xm = [...Fm(mm, "achievements_unlocked", Um), ...Fm(mm, "games_mastered", dm)],
-               Am = Pm(mm).flatMap((Hm => {
-                 const Um = mm.achievements[Hm].progress;
-                 return "achievement_xp" === (null === Um || void 0 === Um ? void 0 : Um.counter) ? [{
-                   id: Hm,
-                   target: Um.target
-                 }] : []
-               })).sort(((mm, Hm) => mm.target - Hm.target)),
-               Dm = Pm(mm).filter((mm => !xm.includes(mm) && !Am.some((Hm => Hm.id === mm))));
-             let hm = Lm(mm, Dm) + Hm.reduce(((mm, Hm) => mm + Lm(Hm)), 0),
-               bm = 0;
-             for (; bm < Am.length && Am[bm].target <= hm;) hm += (0, Bm.Z)(mm.achievements[Am[bm].id]), bm++;
- ... (18 more removed lines; see GitHub link above)
+         for (const [Om, gm] of Object.entries(nm)) cm[Om] = String(Math.round(gm));
+         return cm
+       }
+       sentNumbers(mm) {
+         if (null === this.sent) return {
+           sentAfterMs: Om,
+           iconsAhead: Om,
+           iconsAheadMs: Om,
+           iconsDrawn: Om,
+           otherPictures: Om
+         };
+         const {
+           atMs: xm,
+           iconsAhead: Qm,
+           iconsAheadLeft: am,
+           iconsAheadMs: Xm,
+ ... (13 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L925` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L532) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L925)

```diff
-   45223: (mm, Hm, Um) => {
+   41985: (mm, xm, Qm) => {
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L929-L948` → after: `L536-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L536-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/314.js#L536-L611) · [Before (L929-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/314.js#L929-L948)

```diff
-     var dm = Um(5127),
-       xm = Um(5132);
- 
-     function Am(mm, Hm) {
-       var Um, Am;
-       const Dm = (0, dm.m)(Hm),
-         Bm = Dm && mm.getAchievementSet(Dm.scope),
-         Pm = null === (Um = mm.getDefinition(Hm)) || void 0 === Um || null === (Am = Um.progress) || void 0 === Am ? void 0 : Am.counter;
-       return Bm && void 0 !== Pm ? (0, xm.X)(Bm, Pm).map((mm => (0, dm.h)(Bm.scope, mm))) : []
-     }
- 
-     function Dm(mm, Hm, Um) {
-       const dm = mm.indexOf(Hm);
-       return dm >= 0 && dm < mm.indexOf(Um) ? Um : Hm
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     const am = {
+       wait: function(mm) {
+         return new Promise((xm => {
+           setTimeout(xm, mm)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class Xm {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
+         this.url = mm, this.options = xm, this.timing = Qm, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
+       }
+       ready() {
+         if (null === this.fetched) {
+ ... (60 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/315.js#L4-L41) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   42488: (mm, Hm, Um) => {
-     function dm() {
-       return Um(42496)
+   41988: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       rasterNametag: () => nm
+     });
+     var am = Qm(41993),
+       Xm = Qm(41997),
+       Om = Qm(42078);
+     async function nm(mm) {
+       var xm;
+       await Om.l.load();
+       const Qm = {
+           name: mm.name,
+           info: null,
+           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
+           ranks: mm.ranks,
+           effects: [],
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L9-L14` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/315.js#L44-L45) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/315.js#L9-L14)

```diff
-     function xm() {
-       return Um(42504)
-     }
- 
-     function Am(mm) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
+     function Xm(mm, xm) {
+       return mm.getContext("2d", xm)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L18-L19` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/315.js#L49) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/315.js#L18-L19)

```diff
-       h: () => dm,
-       l: () => xm
+       h: () => am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   42680: (mm, Hm, Um) => {
+   44848: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L6-L11)

```diff
-       b: () => dm,
-       d: () => Fm,
-       g: () => Dm,
-       j: () => xm,
-       l: () => Bm,
-       m: () => Lm
+       d: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L13-L15` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L8-L26) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L13-L15)

```diff
-     class dm extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
+     var am = Qm(42447),
+       Xm = Qm(2720),
+       Om = Qm(5355);
+     const nm = 1e3;
+ 
+     function gm(mm) {
+       let xm;
+       const Qm = () => {
+           clearTimeout(xm);
+           const mm = (0, Om.v)(),
+             Qm = (0, am.h)(mm);
+           null !== Qm && (xm = setTimeout(gm, Math.min(Qm - mm + nm, Xm.c)))
+         },
+         gm = () => {
+           mm(), Qm()
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L20` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L39-L50) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L20)

```diff
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
+       const xm = new Map;
+       for (const am of mm) {
+         var Qm;
+         if (am) xm.set(am.currency, (null !== (Qm = xm.get(am.currency)) && void 0 !== Qm ? Qm : 0) + am.amount)
+       }
+       return [...xm].map((mm => {
+         let [xm, Qm] = mm;
+         return {
+           currency: xm,
+           amount: Qm
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L25-L26` → after: `L54-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L54-L74) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L25-L26)

```diff
-       var Hm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
+       let xm = 0;
+       for (const Qm of mm.achClaims) xm += Qm.achXp;
+       return {
+         keys: mm.achClaims.map((mm => {
+           let {
+             achKey: xm
+           } = mm;
+           return xm
+         })),
+         xp: xm,
+         rewards: Xm(mm.achClaims.map((mm => {
+           let {
+             achReward: xm
+           } = mm;
+           return xm && {
+             currency: xm.achCurrency,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L30-L43` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L78-L84) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L30-L43)

```diff
-       if (Dm(mm)) throw mm;
-       console.error(Hm, mm)
-     }
- 
-     function Pm(mm, Hm, Um, xm, Am) {
-       if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
-     }
- 
-     function Lm(mm, Hm, Um, dm, xm) {
-       return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
-     }
- 
-     function Fm(mm, Hm, Um, dm, xm) {
-       return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
+       const Qm = [mm.newLevel, xm.newLevel].filter((mm => null !== mm));
+       return {
+         keys: [...mm.keys, ...xm.keys],
+         xp: mm.xp + xm.xp,
+         rewards: Xm([...mm.rewards, ...xm.rewards]),
+         newLevel: 0 === Qm.length ? null : Math.max(...Qm)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L46` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L87) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L46)

```diff
-   42528: (mm, Hm, Um) => {
+   44807: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L48-L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L89) · [Before (L48-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L48-L89)

```diff
-       e: () => MU,
-       h: () => aH,
-       k: () => cU,
-       n: () => jH,
-       p: () => rH,
-       s: () => SH,
-       w: () => aU,
-       x: () => vH,
-       z: () => cH,
-       C: () => sU,
-       D: () => LU,
-       G: () => FU,
-       I: () => IU,
-       M: () => RU,
-       Q: () => qU,
-       U: () => EH,
- ... (26 more removed lines; see GitHub link above)
+       c: () => Dm
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L91-L354` → after: `L91-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L91-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L91-L133) · [Before (L91-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L91-L354)

```diff
-     var dm = Um(831),
-       xm = Um(483),
-       Am = Um(934),
-       Dm = Um(936),
-       Bm = Um(14),
-       Pm = Um(2342),
-       Lm = Um(1612),
-       Fm = Um(7607),
-       hm = Um(996),
-       bm = Um(992),
-       am = Um(6409),
-       km = Um(92),
-       Rm = Um(825),
-       lm = Um(843),
-       Im = Um(986),
-       Nm = Um(25),
- ... (248 more removed lines; see GitHub link above)
+     var am = Qm(5261),
+       Xm = Qm(5268),
+       Om = Qm(42432),
+       nm = Qm(42465),
+       gm = Qm(44811),
+       Ym = Qm(39912),
+       cm = Qm(42447),
+       Km = Qm(42005),
+       ym = Qm(44826),
+       em = Qm(5256);
+     class Fm {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.e)(xm, "all");
+         this.record = mm, this.Xy = xm, this.isScopeUnlockable = Qm, this.releaseNow = am
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L356` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L135) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L356)

```diff
-         null === (Dm = dm) || void 0 === Dm || Dm.destroy()
+         return mm === Xm._ && Xm.x.includes(xm) ? this.getDerivedCounters()[xm] : null !== (Qm = this.record.counters[(0, am.h)(mm, xm)]) && void 0 !== Qm ? Qm : 0
```

#### 11. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L358-L365` → after: `L137-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L137-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L137-L149) · [Before (L358-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L358-L365)

```diff
-     }
-     const UH = "oldIntelDrawCheck";
- 
-     function dH() {
-       try {
-         return new URLSearchParams(window.location.search).has(UH)
-       } catch {
-         return !1
+       getDerivedCounters() {
+         const {
+           shown: mm
+         } = this.release;
+         let xm = 0;
+         for (const am in this.record.unlocks) !am.startsWith(`${Xm._}/`) && mm.getDefinition(am) && xm++;
+         const Qm = mm.sets.filter((xm => xm !== mm.globalSet && this.isSetMastered(xm))).length;
+         return {
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: xm,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: Qm
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L367-L396` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L151-L158) · [Before (L367-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L367-L396)

```diff
-     }
-     async function xH(mm, Hm) {
-       const Um = navigator.gpu,
-         dm = void 0 === Um ? "error" : await HH(Um, Hm);
-       return mm && (0, jm.E)(dm, Hm), (0, jm.g)(dm), console.info(`Old Intel draw check: ${dm}.`), dm
-     }
-     var AH = Um(42572);
-     const DH = "bloxd-webgpuOffAfterLoss",
-       BH = "context:webgl",
-       PH = "probe:threw";
- 
-     function LH(mm) {
-       return mm.includes("Web page caused context loss and was blocked")
-     }
- 
-     function FH(mm) {
- ... (14 more removed lines; see GitHub link above)
+       getShownDerivedCounters() {
+         const mm = this.getDerivedCounters(),
+           xm = {};
+         for (const Qm of Xm.x) {
+           const Om = (0, am.h)(Xm._, Qm);
+           this.release.isCounterShown(Om) && (xm[Om] = mm[Qm])
+         }
+         return xm
```

#### 13. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L398-L418` → after: `L160-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L160-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L160-L168) · [Before (L398-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L398-L418)

```diff
-       return Hm
-     }
- 
-     function bH(mm) {
-       let Hm;
-       try {
-         Hm = mm.getContext("webgl", {
-           powerPreference: Zm.d
-         })
-       } catch {
-         Hm = null
-       }
-       if (null === Hm) return null;
-       let Um = null;
-       try {
-         const mm = Hm.getParameter(Hm.MAX_TEXTURE_SIZE);
- ... (5 more removed lines; see GitHub link above)
+       getAchievementXp() {
+         let mm = 0;
+         for (const xm in this.record.claims) {
+           const Qm = this.Xy.getDefinition(xm);
+           Qm && this.isUnlocked(xm) && (mm += (0, Xm.X)(Qm))
+         }
+         return mm
+       }
+       getPlayXp() {
```

#### 14. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L420-L474` → after: `L170-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L170-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L170-L193) · [Before (L420-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L420-L474)

```diff
-         null === (dm = Hm.getExtension("WEBGL_lose_context")) || void 0 === dm || dm.loseContext()
-       } catch {}
-       return Um
-     }
-     const aH = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
-       kH = "mali_valhall",
-       RH = "mali_bifrost",
-       lH = "adreno_6",
-       IH = new Map([
-         ["intel_gen11", "gen11_low_webgl2"],
-         ["intel_xe_lp", "n100_webgl2"]
-       ]);
-     const NH = new Set(["nvidia_pre_turing"]),
-       sH = new Set(["intel_gen7_8"]),
-       pH = new Set(["intel_gen11"]);
- 
- ... (39 more removed lines; see GitHub link above)
+         return Math.floor(null !== (mm = this.record.counters[am.d]) && void 0 !== mm ? mm : 0) * Ym.c
+       }
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
+       }
+       getLevel() {
+         return (0, Km.n)(this.getXp())
+       }
+       isSetMastered(mm) {
+         const xm = (0, Xm.Y)(mm);
+         return (0, Xm.Y)(mm, Number.POSITIVE_INFINITY).length > 0 && xm.length > 0 && xm.every((xm => this.isUnlocked((0, am.h)(mm.scope, xm))))
+       }
+       applyIncrement(mm, xm, Qm, am) {
+         const Xm = this.addToSum(mm, xm, Qm);
+         return Xm ? this.unlockReachedTargets(Xm, xm, am) : []
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L476-L528` → after: `L195-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L195-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L195-L238) · [Before (L476-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L476-L528)

```diff
-         let Um = !1,
-           xm = null;
-         const Bm = function(mm, Hm, Um) {
-           const dm = Hm.architecture.toLowerCase(),
-             xm = mm => "" === dm || mm.includes(dm);
-           if ("windows" !== mm || "amd" !== (0, km.normaliseGpuVendor)(Hm.vendor) || ![...Mm.d.values()].some(xm)) return !1;
-           const Dm = Um(),
-             Bm = null === Dm ? void 0 : (0, Am.l)(Dm.renderer),
-             Pm = void 0 === Bm ? void 0 : Mm.d.get(Bm);
-           return void 0 !== Pm && xm(Pm)
-         }(null !== (Hm = (0, km.pageOperatingSystem)()) && void 0 !== Hm ? Hm : "other", mm, (() => {
-           var mm;
-           return Um = !0, xm = null !== (mm = (0, Zm.o)()) && void 0 !== mm ? mm : (0, Zm.C)(), xm
-         }));
-         if ((0, Mm.s)(Bm, Um ? function(mm, Hm, Um) {
-             const dm = null === Um ? "unknown" : (0, Mm.h)(Um.renderer);
- ... (37 more removed lines; see GitHub link above)
+         return this.raiseCounter(null !== (Xm = this.getStoredCounterSet(mm, xm, "sum")) && void 0 !== Xm ? Xm : this.getStoredCounterSet(mm, xm, "max"), mm, xm, Qm, am)
+       }
+       raiseCounter(mm, xm, Qm, Xm, Om) {
+         var nm;
+         if (!mm || !(Number.isSafeInteger(Xm) && Xm >= 0)) return console.warn(`Ignored achievement counter ${xm}/${Qm} raised to ${Xm}`), [];
+         const gm = (0, am.h)(xm, Qm);
+         return Xm <= (null !== (nm = this.record.counters[gm]) && void 0 !== nm ? nm : 0) ? [] : (this.record.counters[gm] = Xm, this.unlockReachedTargets(mm, Qm, Om))
+       }
+       unlock(mm, xm, Qm) {
+         return this.unlockWithoutMeta(mm, xm, Qm) ? [(0, am.h)(mm, xm), ...this.evaluateDerivedUnlocks(Qm)] : []
+       }
+       unlockWithoutMeta(mm, xm, Qm) {
+         const Om = (0, am.h)(mm, xm),
+           nm = this.Xy.getDefinition(Om);
+         return !nm || nm.progress || (0, Xm.cb)(nm, 1e3 * Qm) ? (console.warn(`Ignored direct unlock of achievement ${Om}`), !1) : !(this.isUnlocked(Om) || !this.isScopeUnlockable(mm)) && (this.record.unlocks[Om] = Qm, !0)
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L530-L551` → after: `L240-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L240-L252) · [Before (L530-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L530-L551)

```diff
-           try {
-             var xm;
-             null === (xm = Hm.getExtension("WEBGL_lose_context")) || void 0 === xm || xm.loseContext()
-           } catch {}
-           return dm
-         }(document.createElement("canvas")),
-         webgl1First: () => JH((() => qH((0, km.getOperatingSystem)(), Zm.C))),
-         offAfterLoss: mm => JH((() => mm ? (0, sm.K)() : Bm.d.isWebGpuOffAfterLoss())),
-         fewWasmMemories: tm.c,
-         firefox148: Xm.e,
-         winOldChromium: () => qm.m,
-         oldIntelDriver: mm => JH((() => (0, pm.c)(mm))),
-         intelGen9: mm => JH((() => (0, pm.o)(mm))),
-         storeIntelGen9Verdict: mm => {
-           Nm.f.setItem(pm.F, mm)
-         },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }
+       claimWithoutMeta(mm, xm) {
+         const Qm = (0, am.m)(mm);
+         return !!(Qm && this.isClaimable(mm, 1e3 * xm) && this.isScopeUnlockable(Qm.scope)) && (this.record.claims[mm] = xm, !0)
+       }
+       getClaimSteps(mm) {
+         const xm = mm.map((mm => this.Xy.getDefinition(mm))),
+           Qm = xm.map((mm => mm ? (0, Xm.X)(mm) : 0));
+         let am = this.getXp();
+         for (const Xm of Qm) am -= Xm;
+         let Om = (0, Km.n)(am).level;
+         return mm.map(((mm, Xm) => {
```

#### 17. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L553-L604` → after: `L254-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L254-L263) · [Before (L553-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L553-L604)

```diff
-           const Um = (0, Dm.i)(mm.vendor, mm.architecture);
-           return MH(null !== (Hm = (0, km.pageOperatingSystem)()) && void 0 !== Hm ? Hm : "other", Um) || "vega_webgl2" === tH(mm)
-         },
-         storeWebGlDefaultFamilyVerdict: mm => {
-           Nm.f.setItem(pm.O, mm);
-           const Hm = JH((() => {
-             const Hm = (0, km.pageOperatingSystem)();
-             if ("chrome_os" !== Hm && "windows" !== Hm) return !1;
-             const Um = Nm.f.getItem(pm.C);
-             if ("windows" === Hm && !Qm.c.has(Um)) return !1;
-             const dm = (0, Zm.k)();
-             return (0, Qm.e)({
-               gpuClass: (0, Am.j)(),
-               webGpuSettingOn: !0 === Nm.f.getItem(xm.Uc),
-               classVerdict: Um,
-               classVerdictOnWebGl: (0, qm.c)(Um),
- ... (36 more removed lines; see GitHub link above)
+           am += Qm[Xm];
+           const gm = (0, Km.n)(am).level,
+             Ym = xm[Xm],
+             ym = {
+               key: mm,
+               xp: Ym ? (0, cm.f)(Ym, 1e3 * (null !== (nm = this.record.claims[mm]) && void 0 !== nm ? nm : 0)) : 0,
+               newLevel: gm > Om ? gm : null
+             };
+           return Om = gm, ym
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L606-L640` → after: `L265-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L265-L268) · [Before (L606-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L606-L640)

```diff
-     }
- 
-     function ZH() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = oH(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Hm ? void 0 : Hm.asked) && void 0 !== mm ? mm : null
-     }
-     let CH = null;
- 
-     function nH() {
-       return CH
-     }
- 
-     function oH() {
-       let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, Pm.q)("render") && "webgl1" === (0, Pm.n)("renderer")) return {
-         asked: "webgl1",
- ... (19 more removed lines; see GitHub link above)
+       setShowcase(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const Qm = mm.length <= nm.g && new Set(mm).size === mm.length && mm.every((mm => this.isUnlocked(mm) && null !== this.Xy.getDefinition(mm) && this.release.isKeyShown(mm)));
+         return Qm && (this.record.showcase = [...mm], this.record.showcaseChosenAt = Math.max(xm, this.record.showcaseChosenAt + 1)), Qm
```

#### 19. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L642-L649` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L270-L272) · [Before (L642-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L642-L649)

```diff
-       return null
-     }
- 
-     function zH(mm) {
-       try {
-         return mm()
-       } catch {
-         return null
+       unlockStoredTargets(mm, xm) {
+         const Qm = this.Xy.getAchievementSet(mm);
+         return Qm ? Object.keys(Qm.counters).flatMap((mm => "derived" === (0, Xm.B)(Qm, mm) ? [] : this.unlockReachedTargets(Qm, mm, xm))) : []
```

#### 20. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L651-L657` → after: `L274-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L274-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L274-L299) · [Before (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L651-L657)

```diff
-     }
- 
-     function JH(mm) {
-       try {
-         return mm()
-       } catch {
-         return !1
+       getStoredCounterSet(mm, xm, Qm) {
+         const am = this.Xy.getAchievementSet(mm);
+         return am && Object.hasOwn(am.counters, xm) && (0, Xm.B)(am, xm) === Qm ? am : null
+       }
+       addToSum(mm, xm, Qm) {
+         var Xm;
+         const Om = this.getStoredCounterSet(mm, xm, "sum");
+         if (!Om || ! function(mm) {
+             return Number.isSafeInteger(mm) && mm > 0
+           }(Qm)) return console.warn(`Ignored achievement increment of ${mm}/${xm} by ${Qm}`), null;
+         const nm = (0, am.h)(mm, xm);
+         return this.record.counters[nm] = (null !== (Xm = this.record.counters[nm]) && void 0 !== Xm ? Xm : 0) + Qm, Om
+       }
+       unlockReachedTargets(mm, xm, Qm) {
+         const Xm = this.unlockTargetsAt(mm, xm, this.record.counters[(0, am.h)(mm.scope, xm)], Qm);
+         return Xm.length > 0 ? [...Xm, ...this.evaluateDerivedUnlocks(Qm)] : []
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L662-L733` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L306-L311) · [Before (L662-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L662-L733)

```diff
-       return "lite" === mm ? "webgpu" : "webgl2" === mm || "babylon" === mm ? "webgl" : null
-     }
- 
-     function TH(mm) {
-       return "none" === mm || "compatibility_mode" === mm
-     }
-     async function eH() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jH();
-       const Hm = await async function(mm) {
-         var Hm, Um, dm, xm, Am, Bm, Pm, Lm, Fm, hm;
-         const bm = gH(mm),
-           {
-             source: am
-           } = bm,
-           km = !bm.asked,
-           Rm = "gpu" in bm && bm.heldBack;
- ... (56 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.v)();
+       const am = {
+           ...(0, nm.j)(),
+           unlocks: {
+             ...mm.unlocks
```

#### 22. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L735-L737` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L313-L314) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L735-L737)

```diff
-           Tm = {
-             backend: "webgpu",
-             ...um
+           claims: {
+             ...mm.claims
```

#### 23. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L739-L745` → after: `L316-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L316-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L316-L345) · [Before (L739-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L739-L745)

```diff
-           em = !om || "check" !== tm && "passed" !== tm ? null : null === (Pm = null === (Lm = mm.drawsIndirect) || void 0 === Lm ? void 0 : Lm.call(mm, Tm, !0)) || void 0 === Pm || Pm,
-           Sm = "passed" === tm && !0 === em && !0 === (null === (Fm = mm.oldIntelPassDirect) || void 0 === Fm ? void 0 : Fm.call(mm)),
-           rm = om && ("check" === tm || Sm);
-         if (om && (rm || !0 === (null === (hm = mm.drawCheckAsked) || void 0 === hm ? void 0 : hm.call(mm)))) {
-           var gm, ym, Em, Vm;
-           const Hm = null === (gm = rm ? em : null === (ym = mm.drawsIndirect) || void 0 === ym ? void 0 : ym.call(mm, Tm, !1)) || void 0 === gm || gm;
-           if ("pass" !== (null !== (Em = await (null === (Vm = mm.oldIntelDrawCheck) || void 0 === Vm ? void 0 : Vm.call(mm, rm, Hm))) && void 0 !== Em ? Em : "error")) return Im("old_intel_selftest", Mm)
+           counters: {
+             ...mm.counters
+           }
+         },
+         Xm = (0, gm.e)(xm, mm.releasedScopes),
+         Ym = new Fm(am, xm, void 0, Xm),
+         cm = {
+           ...mm.counters
+         };
+       for (const [Om, nm] of Object.entries(Ym.getShownDerivedCounters())) Om !== Vm && (cm[Om] = nm);
+       const Km = Ym.getClaimableKeys(Qm);
+       return {
+         hasRecord: mm.hasRecord,
+         releasedScopes: mm.releasedScopes,
+         shown: Xm.shown,
+         scopes: [...mm.scopes],
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L771-L827` → after: `L349-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L349-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L349-L380) · [Before (L771-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L771-L827)

```diff
- 
-     function SH(mm, Hm, Um) {
-       let {
-         intelGen9: dm,
-         webGlArm: xm,
-         webGlDefaultFamily: Am
-       } = Hm;
-       return "default" !== mm ? null : dm && Um.intelGen9OnWebGl() ? "intel_gen9" : null !== xm && Um.gpuClassOnWebGl(xm) ? "gpu_class_webgl" : Am ? "gpu_wasm_arm" : null
-     }
- 
-     function rH(mm, Hm) {
-       let {
-         source: Um
-       } = Hm;
-       return "pack" === Um || "claim" === Um ? void 0 : (0, rm.j)(Um, mm.defaultCompatibility)
-     }
- ... (41 more removed lines; see GitHub link above)
+   },
+   44834: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       AchievementClientState: () => Pm,
+       achievementClientState: () => Am
+     });
+     var am = Qm(123),
+       Xm = Qm(23),
+       Om = Qm(42432),
+       nm = Qm(42916),
+       gm = Qm(42465),
+       Ym = Qm(5261),
+       cm = Qm(44826),
+       Km = Qm(44819),
+       ym = Qm(44843),
+       em = Qm(44848),
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L829-L839` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L382-L383) · [Before (L829-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L829-L839)

```diff
-     }
-     let yH = !1;
-     async function EH(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jH();
-       if (null === mm) return null;
-       const Um = await eH(Hm);
-       yH = !("missing" in Um) && "webgpu" === Um.backend && "claim" === Um.source, (0, Km.h)(!("missing" in Um) && "webgpu" === Um.backend);
-       const dm = (0, Zm.o)();
-       return "missing" in Um || "webgpu" === Um.backend ? (0, Mm.y)() : null !== dm && (0, Mm.q)(dm.renderer), "missing" in Um ? Um : {
-         ...Um,
-         load: mm[Um.backend]
+       emit(mm) {
+         0 === this.listeners.size ? this.held.push(mm) : this.tell(mm)
```

#### 26. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L841-L864` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L385-L389) · [Before (L841-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L841-L864)

```diff
-     }
- 
-     function VH(mm, Hm, Um) {
-       var dm;
-       return "webgpu" === mm.backend && (null !== (dm = PU(mm, Hm, "indirectDraws", "off", "on")) && void 0 !== dm ? dm : WH(mm, Um))
-     }
- 
-     function WH(mm, Hm) {
-       return "vega_webgpu_no_indirect" === mm.vegaArm || (!(null === mm.adapter || !(0, pm.v)(mm.adapter, Hm) || "gen9_no_indirect" !== Rm.d.intel_gen9_indirect_v1) || (!(null === mm.adapter || !(0, pm.r)(mm.adapter, Hm)) || null))
-     }
-     async function OH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jH().gpu,
-         dm = arguments.length > 3 ? arguments[3] : void 0;
-       const xm = VH(mm, Hm, dm);
-       if (null !== xm) return xm;
-       if (null === Um) return !1;
- ... (8 more removed lines; see GitHub link above)
+       dropHeld() {
+         this.held = []
+       }
+       tell(mm) {
+         for (const xm of this.listeners) xm(mm)
```

#### 27. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L867-L917` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L392-L395) · [Before (L867-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L867-L917)

```diff
- 
-     function fH(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, km.pageOperatingSystem)();
-       if ("webgpu" !== mm.backend) return !1;
-       const xm = PU(mm, Hm, "terrainFetch", "texture", "storage");
-       return null !== xm ? xm : null !== mm.adapter && ((0, pm.k)(mm.adapter, Um) || (0, pm.g)(mm.adapter, dm))
-     }
- 
-     function GH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
-       if ("webgpu" !== mm.backend) return !1;
-       const dm = PU(mm, Hm, "terrainSlots", "offset", "instance");
-       return null !== dm ? dm : null !== mm.adapter && null !== Um && (0, pm.e)(mm.adapter, Um)
-     }
- 
-     function wH(mm, Hm) {
- ... (35 more removed lines; see GitHub link above)
+     class Pm {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.f;
+         this.sender = mm, this.Xy = xm, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new um, this.backfills = new um, this.claimed = new um, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(tm())
```

#### 28. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L919-L920` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L397-L398) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L919-L920)

```diff
-       if ("webgpu" === mm.backend) {
-         return (!0 === PU(mm, Hm, "gpuWorkDoneTrim", "on", "off") ? Sm.l : 0) | ("vega_webgpu_pacing" === mm.vegaArm ? Sm.r : 0)
+       getSnapshot() {
+         return this.snapshot
```

#### 29. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L922-L978` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L400-L405) · [Before (L922-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L922-L978)

```diff
-       return 0
-     }
- 
-     function xU(mm, Hm) {
-       if ("webgl1" !== mm.backend) return 0;
-       const Um = PU(mm, Hm, "slowLinks", "on", "off");
-       return null === Um ? 0 : Um ? Sm.w : Sm.u
-     }
- 
-     function AU(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
-       if ("webgl" !== mm.backend) return 0;
-       const dm = PU(mm, Hm, "vaoPool", "1", "0");
-       if (!(null !== dm && void 0 !== dm ? dm : "ios" === Um)) return 0;
-       const xm = !0 === PU(mm, Hm, "vaoPoolSize", "256", "64");
-       return Sm.y | (xm ? Sm.x : 0)
- ... (41 more removed lines; see GitHub link above)
+       subscribe(mm) {
+         return this.listeners.add(mm), this.stopWatchingClaimXp ??= (0, em.d)((() => {
+           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
+         })), () => {
+           var xm;
+           (this.listeners.delete(mm), 0 === this.listeners.size) && (null === (xm = this.stopWatchingClaimXp) || void 0 === xm || xm.call(this), this.stopWatchingClaimXp = null)
```

#### 30. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L996-L1045` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L408-L409) · [Before (L996-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L996-L1045)

```diff
-     }
- 
-     function RU(mm) {
-       return !!IU(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${nm.I.RenderSurfaceUnusable}:`)
-     }
-     const lU = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;
- 
-     function IU(mm) {
-       const Hm = mm instanceof Jm.d ? mm.trap : mm,
-         {
-           name: Um,
-           message: dm
-         } = null !== Hm && void 0 !== Hm ? Hm : {};
-       return "InvalidStateError" === Um && "string" === typeof dm && (dm.startsWith("GPUDevice.") || lU.test(dm))
-     }
- 
- ... (34 more removed lines; see GitHub link above)
+       onUnlock(mm) {
+         return this.unlocks.subscribe(mm)
```

#### 31. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1047-L1054` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L411-L412) · [Before (L1047-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1047-L1054)

```diff
-     }
-     async function cU(mm, Hm, Um, dm, xm, Am) {
-       if ("function" !== typeof mm.kmm) throw new Error("this core has no set_renderer");
-       const Dm = await qU(Hm, MU, Um, xm, dm, Am);
-       try {
-         mm.kmm(Dm)
-       } catch (Bm) {
-         throw vU(Dm), Bm
+       onBackfill(mm) {
+         return this.backfills.subscribe(mm)
```

#### 32. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1056-L1080` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L414-L415) · [Before (L1056-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1056-L1080)

```diff
-     }
- 
-     function vU(mm) {
-       try {
-         mm.free()
-       } catch {}
-     }
-   },
-   42722: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       d: () => Im,
-       h: () => Rm,
-       l: () => lm,
-       n: () => bm,
-       q: () => am,
- ... (9 more removed lines; see GitHub link above)
+       onClaimed(mm) {
+         return this.claimed.subscribe(mm)
```

#### 33. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1082-L1093` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L417-L419) · [Before (L1082-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1082-L1093)

```diff
-     }
-     let xm = null,
-       Am = null,
-       Dm = null;
-     const Bm = [];
-     let Pm = null;
- 
-     function Lm(mm, Hm) {
-       try {
-         mm(Hm)
-       } catch (Um) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Um)
+       setRequestSender(mm) {
+         const xm = this.sender;
+         return this.sender = mm, xm
```

#### 34. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1095-L1108` → after: `L421-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L421-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L421-L444) · [Before (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1095-L1108)

```diff
-     }
- 
-     function Fm() {
-       return Pm
-     }
- 
-     function hm(mm) {
-       null === Pm ? Bm.push(mm) : Lm(mm, Pm)
-     }
- 
-     function bm(mm) {
-       return xm ??= Promise.all([Um.e(102), Um.e(139), Um.e(227), Um.e(106), Um.e(265), Um.e(308), Um.e(166), Um.e(291), Um.e(136), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(113), Um.e(290), Um.e(170), Um.e(269), Um.e(60), Um.e(127), Um.e(349), Um.e(335), Um.e(322), Um.e(3 … [truncated]
-         Hm.loadAudio(mm), Pm = Hm;
-         for (const mm of Bm.splice(0)) Lm(mm, Hm);
+       applyServerMessage(mm) {
+         const xm = (0, nm.h)(mm);
+         xm && this.apply(xm)
+       }
+       setShowcase(mm) {
+         return mm.length <= gm.g && new Set(mm).size === mm.length && mm.every((mm => Object.hasOwn(this.snapshot.unlocks, mm) && null !== this.snapshot.shown.getDefinition(mm))) && this.sendShown({
+           achKind: "setShowcase",
+           achKeys: [...mm]
+         }, {
+           ...this.snapshot,
+           showcase: [...mm]
+         })
+       }
+       claim(mm) {
+         const xm = [...new Set(mm)].filter((mm => this.snapshot.claimable.includes(mm)));
+         let Qm = !1;
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1121-L1126` → after: `L447-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L447-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L447-L618) · [Before (L1121-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1121-L1126)

```diff
-     }
- 
-     function km(mm, Hm) {
-       Am = {
-         running: mm,
-         shell: Hm
+       claimAll(mm) {
+         const xm = this.snapshot.claimable.filter((xm => {
+           var Qm;
+           return null === mm || (null === (Qm = (0, Ym.m)(xm)) || void 0 === Qm ? void 0 : Qm.scope) === mm
+         }));
+         return xm.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: mm
+         }, this.withClaimed(xm))
+       }
+       sendShown(mm, xm) {
+         const Qm = this.snapshot;
+         return this.snapshot = xm, this.notify(), !!this.sender.send(mm) || (this.snapshot === xm && (this.snapshot = Qm, this.notify()), !1)
+       }
+       apply(mm) {
+         switch (mm.achKind) {
+ ... (156 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1131-L1178` → after: `L623-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L623-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L623-L635) · [Before (L1131-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1131-L1178)

```diff
-       return Dm
-     }
-     async function lm(mm) {
-       const Hm = Am;
-       if ((null === Hm || void 0 === Hm ? void 0 : Hm.running) !== mm) throw new Error("the core's session has ended");
-       const Um = await bm(Hm.shell.audio).catch((mm => {
-         throw new dm(mm)
-       }));
-       if (null !== Dm) return Dm;
-       if (Am !== Hm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (Dm = Um.startGameHost(mm, Hm.shell), null === Dm) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return Dm
-     }
- 
-     function Im() {
-       null !== Dm && (null !== Pm ? Pm.endGameHost(Dm) : Dm.closeGame()), Dm = null, Am = null
- ... (32 more removed lines; see GitHub link above)
+       return {
+         hasRecord: !1,
+         releasedScopes: Km.d.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, am.d)(),
+         claims: (0, am.d)(),
+         counters: (0, am.d)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, am.d)()
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1196-L1204` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L639-L641) · [Before (L1196-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1196-L1204)

```diff
-       const Hm = km[mm] ??= ("low" === mm ? Um.e(46).then((() => Um.t(46046, 17))) : Um.e(45).then((() => Um.t(46050, 17)))).then((mm => {
-         let {
-           default: Hm
-         } = mm;
-         return Hm
-       }));
-       return Hm.catch((() => {
-         km[mm] === Hm && delete km[mm]
-       })), Hm
+       const xm = (0, am.d)();
+       for (const Qm in mm) xm[Qm] = mm[Qm];
+       return xm
```

#### 38. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1206-L1208` → after: `L643-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L643-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L643-L647) · [Before (L1206-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1206-L1208)

```diff
-     class lm {
-       constructor(mm) {
-         this.module = mm, this.loading = {}
+     const Am = new Pm(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Dm.b.subscribe("connectedGameChanged", (() => {
+           (0, Vm.e)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1210-L1211` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L649-L657) · [Before (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1210-L1211)

```diff
-       mN() {
-         return this.module.mN()
+       send(mm) {
+         if (null === (0, Vm.e)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, Vm.e)().websocketUrl), this.queued.push(mm);
+         try {
+           this.flush()
+         } catch (xm) {
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", xm), !1
+         }
+         return !0
```

#### 40. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1213-L1214` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L659-L660) · [Before (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1213-L1214)

```diff
-       loaded(mm) {
-         return this.module.dHm(Pm[mm])
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 41. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1216-L1225` → after: `L662-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L662-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L662-L676) · [Before (L1216-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1216-L1225)

```diff
-       ensure(mm) {
-         if (this.loaded(mm)) return Promise.resolve();
-         const Hm = this.loading[mm] ??= Rm(mm).then((Hm => {
-           var Um;
-           const xm = this.module.xHm(Pm[mm], Hm);
-           if (xm !== Lm) throw xm === hm && (0, dm.p)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${mm} look's file was refused (${null!==(Um=am[xm])&&void 0!==Um?Um:xm})`)
-         }));
-         return Hm.catch((() => {
-           this.loading[mm] === Hm && delete this.loading[mm]
-         })), Hm
+       flush() {
+         const mm = Date.now();
+         for (; this.sentAtMs.length > 0 && mm - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const xm = this.queued.shift();
+           bm.gameBridge.send("achievementRequest", xm), this.sentAtMs.push(mm)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+           } catch (mm) {
+             this.dropQueued(), console.warn("Dropped achievement requests", mm)
+           }
+         }), this.sentAtMs[0] + 1e4 - mm))
```

#### 42. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1227-L1232` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L678) · [Before (L1227-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1227-L1232)

```diff
-     }
- 
-     function Im(mm) {
-       const Hm = mm;
-       return "function" !== typeof Hm.xHm || "function" !== typeof Hm.dHm ? null : new lm(Hm)
-     }
+     })
```

#### 43. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1234` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L680) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1234)

```diff
-   42582: (mm, Hm, Um) => {
+   44819: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1237-L1238` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L683-L684) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1237-L1238)

```diff
-       h: () => Fm,
-       k: () => Lm
+       f: () => Ym,
+       j: () => cm
```

#### 45. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1240-L1248` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L686-L689) · [Before (L1240-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1240-L1248)

```diff
-     var dm = Um(1616),
-       xm = Um(977);
-     const Am = "wasmNoContextWaited",
-       Dm = "wasmNoContextBlockedAt",
-       Bm = xm.b + 1e4;
- 
-     function Pm(mm, Hm) {
-       return mm && (0, dm.e)(Dm, Hm, dm.b), (0, dm.e)(Am, Hm, dm.b) ? "full" : mm && Lm(Hm) > 0 ? "blockLeft" : null
-     }
+     var am = Qm(42440),
+       Xm = Qm(5275),
+       Om = Qm(5261),
+       nm = Qm(5268);
```

#### 46. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1251-L1260` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L692) · [Before (L1251-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1251-L1260)

```diff
-       var Hm;
-       const Um = Number(null !== (Hm = (0, dm.o)((0, dm.A)(), Dm)) && void 0 !== Hm ? Hm : NaN) + Bm - mm;
-       return Um > 0 && Um <= Bm ? Um : 0
-     }
- 
-     function Fm() {
-       try {
-         var mm;
-         null === (mm = (0, dm.A)()) || void 0 === mm || mm.removeItem(Dm)
-       } catch {}
+       return (0, Xm.f)() || am.j.includes(mm)
```

#### 47. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1295` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L696-L697) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1295)

```diff
-       return 0 === Hm ? mm : (null !== mm && void 0 !== mm ? mm : 0) | Hm
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Xm.f)() || (0, am.g)(mm, xm, Qm)
```

#### 48. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1298-L1305` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L700-L701) · [Before (L1298-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1298-L1305)

```diff
-     function sm(mm) {
-       var Hm;
-       const Um = (0, Am.pageOperatingSystem)();
-       return null !== (Hm = function(mm, Hm, Um, dm) {
-         return (Um ? dm : "android" === Hm) && "webgl" === mm ? Dm : void 0
-       }(mm, Um, (0, Am.isMobileApp)(), (0, dm.f)())) && void 0 !== Hm ? Hm : function(mm, Hm, Um) {
-         return "windows" !== Hm || "webgl" !== mm && "webgpu" !== mm || "capped" !== Um ? void 0 : Bm
-       }(mm, Um, xm.d.cpu_warm_links_v1)
+     function cm(mm, xm) {
+       return xm === nm._ || (0, Om.j)(xm) || ("all" === mm || mm.includes(xm)) && gm(xm)
```

#### 49. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1308` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L714) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1308)

```diff
-   42521: (mm, Hm, Um) => {
+   42005: (mm, xm, Qm) => {
```

#### 50. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1310-L1311` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L716-L717) · [Before (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1310-L1311)

```diff
-       d: () => aH,
-       g: () => DH,
+       b: () => Xm,
+       f: () => Vm,
```

#### 51. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1313-L1333` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L719) · [Before (L1313-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1313-L1333)

```diff
-       l: () => dH,
-       o: () => MH,
-       s: () => IH,
-       w: () => UH,
-       A: () => AH,
-       C: () => mH,
-       G: () => LH,
-       H: () => hH,
-       J: () => jH,
-       N: () => ZH,
-       R: () => tH,
-       T: () => lH,
-       V: () => BH,
-       Z: () => kH,
-       bb: () => nH,
-       db: () => CH,
- ... (5 more removed lines; see GitHub link above)
+       n: () => ym
```

#### 52. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1335-L1363` → after: `L721-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L721-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L721-L732) · [Before (L1335-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1335-L1363)

```diff
-     var dm = Um(135),
-       xm = Um(14),
-       Am = Um(7173),
-       Dm = Um(92),
-       Bm = Um(812),
-       Pm = Um(6486),
-       Lm = Um(2559),
-       Fm = Um(7479),
-       hm = Um(986),
-       bm = Um(977),
-       am = Um(25),
-       km = Um(2550),
-       Rm = Um(966),
-       lm = Um(42528),
-       Im = Um(42576),
-       Nm = Um(42582),
- ... (13 more removed lines; see GitHub link above)
+     var am = Qm(39912);
+     const Xm = !1,
+       Om = 12e3,
+       nm = 101,
+       gm = am.c,
+       Ym = (() => {
+         const mm = (Om / 1e3) ** (1 / (nm - 2)),
+           xm = 1e3 / gm,
+           Qm = [0, 0];
+         for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
+         return Qm
+       })();
```

#### 53. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1366-L1374` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L735) · [Before (L1366-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1366-L1374)

```diff
-       return function(mm, Hm, Um, dm) {
-         const xm = jm(mm, Hm, dm);
-         if (null !== xm) return cm.has(xm) || Xm.has(xm) && "capped" === Um ? qm : void 0
-       }(mm.backend, (0, Dm.pageOperatingSystem)(), Km.d.khr_warm_links_v1, (() => (0, Qm.b)(mm)))
-     }
- 
-     function Cm(mm, Hm, Um) {
-       const dm = jm(mm, Hm, Um);
-       return null !== dm && Xm.has(dm)
+       return mm < nm ? Ym[mm + 1] - Ym[mm] : Om
```

#### 54. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1378-L1383` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L739) · [Before (L1378-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1378-L1383)

```diff
-       const {
-         khr_warm_links_v1: Hm,
-         khr_later_links_v1: Um
-       } = Km.d;
-       return dm = mm.backend, xm = (0, Dm.pageOperatingSystem)(), Am = Um, Bm = () => (0, Qm.b)(mm), "capped" === Hm && "side_by_side" === Am && Cm(dm, xm, Bm) ? Mm.p : 0;
-       var dm, xm, Am, Bm
+       return mm <= nm ? Ym[Math.max(mm, 1)] : Ym[nm] + (mm - nm) * Om
```

#### 55. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1387-L1407` → after: `L743-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L743-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L743-L771) · [Before (L1387-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1387-L1407)

```diff
-       return function(mm, Hm, Um) {
-         if ("android" === Hm) return !1;
-         const dm = jm(mm, Hm, Um);
-         return (null === dm || !tm.has(dm)) && void 0
-       }(mm.backend, (0, Dm.pageOperatingSystem)(), (() => (0, Qm.b)(mm)))
-     }
-     var zm = Um(42627),
-       Jm = (Um(42682), Um(42829)),
-       um = Um(934),
-       Tm = Um(936),
-       em = Um(843),
-       Sm = Um(888);
-     const rm = new Set(["windows", "macos", "chrome_os"]);
- 
-     function gm() {
-       const mm = (0, Dm.getOperatingSystem)();
- ... (5 more removed lines; see GitHub link above)
+       let xm;
+       if (mm >= Ym[nm]) xm = nm + Math.floor((mm - Ym[nm]) / Om);
+       else
+         for (xm = 1; Ym[xm + 1] <= mm;) xm++;
+       return {
+         level: xm,
+         xpIntoLevel: mm - Km(xm),
+         xpForNextLevel: cm(xm)
+       }
+     }
+     const em = [
+         ["plain", 1],
+         ["bronze", 10],
+         ["silver", 20],
+         ["gold", 30],
+         ["diamond", 40],
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1557-L1642` → after: `L775-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L775-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L775-L781) · [Before (L1557-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1557-L1642)

```diff
-       am.f.setItem(Gm, mm)
-     }
- 
-     function sH() {
-       return null !== am.f.getItem(Gm)
-     }
- 
-     function pH(mm, Hm) {
-       const Um = am.f.getItem(Gm);
-       return null === Um ? function(mm) {
-         if (!1 === (0, Bm.v)()) return "webgl1";
-         if (void 0 !== (0, dm.c)(mm, "webgpu") && ym()) return "webgpu";
-         return function() {
-           try {
-             return (0, lm.Nb)((0, Dm.getOperatingSystem)(), Bm.o)
-           } catch (mm) {
- ... (70 more removed lines; see GitHub link above)
+       return Fm[function(mm) {
+         var xm;
+         return (null !== (xm = em.findLast((xm => {
+           let [, Qm] = xm;
+           return mm >= Qm
+         }))) && void 0 !== xm ? xm : em[0])[0]
+       }(mm)]
```

#### 57. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1645` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L785) · [Before (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1645)

```diff
-   42550: (mm, Hm, Um) => {
+   42465: (mm, xm, Qm) => {
```

#### 58. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1647-L1648` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L787-L791) · [Before (L1647-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1647-L1648)

```diff
-       c: () => Bm,
-       d: () => Am
+       d: () => Ym,
+       g: () => gm,
+       j: () => em,
+       l: () => cm,
+       p: () => Fm
```

#### 59. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1650-L1651` → after: `L793-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L793-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L793-L802) · [Before (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1650-L1651)

```diff
-     var dm = Um(936);
-     const xm = "provokingVertex";
+     var am = Qm(123),
+       Xm = Qm(5261),
+       Om = Qm(5268),
+       nm = Qm(5256);
+     const gm = 3,
+       Ym = 64,
+       cm = 20,
+       Km = 64,
+       ym = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 60. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1653-L1656` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L804-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L804-L819) · [Before (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1653-L1656)

```diff
-     function Am(mm, Hm) {
-       if ("webgl" !== mm) return;
-       const Um = new URLSearchParams(Hm).get(xm);
-       return "first" === Um || "last" !== Um && null
+     function em() {
+       return {
+         unlocks: (0, am.d)(),
+         claims: (0, am.d)(),
+         counters: (0, am.d)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, am.d)(),
+         companions: (0, am.d)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, am.d)(),
+         schema: ym,
+         unknownFields: (0, am.d)()
+       }
```

#### 61. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1660-L1681` → after: `L822-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L822-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L822-L828) · [Before (L1660-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1660-L1681)

```diff
-     function Bm(mm, Hm) {
-       var Um, xm;
-       let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Um = null === (xm = globalThis.navigator) || void 0 === xm ? void 0 : xm.userAgent) && void 0 !== Um ? Um : "";
-       try {
-         !1 === Hm || Dm.has(mm) || (Dm.add(mm), mm.addEventListener("webglcontextrestored", (() => {
-           Bm(mm, Hm, Am)
-         })));
-         const Um = mm.getContext("webgl2");
-         if (null === Um || Um.isContextLost()) return !1;
-         if (!(null !== Hm && void 0 !== Hm ? Hm : function(mm, Hm) {
-             var Um, xm;
-             const Am = mm.getExtension("WEBGL_debug_renderer_info");
-             if (null === Am) return !1;
-             return function(mm, Hm, Um) {
-               return Um.includes("Windows") && "adreno_6" === (0, dm.l)(mm, Hm)
-             }(String(null !== (Um = mm.getParameter(Am.UNMASKED_VENDOR_WEBGL)) && void 0 !== Um ? Um : ""), String(null !== (xm = mm.getParameter(Am.UNMASKED_RENDERER_WEBGL)) && void 0 !== xm ? xm : ""), Hm)
- ... (6 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       const xm = new Set(mm.filter((mm => {
+           var xm;
+           return "string" === typeof mm && (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Om._
+         }))),
+         Qm = nm.f.filter((mm => xm.has(mm)));
+       return [...new Set([...Qm, ...xm])].slice(0, Km)
```

#### 62. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1684` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L831) · [Before (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1684)

```diff
-   42572: (mm, Hm, Um) => {
+   44811: (mm, xm, Qm) => {
```

#### 63. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1686-L1689` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L833) · [Before (L1686-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1686-L1689)

```diff
-       b: () => Lm,
-       f: () => Bm,
-       h: () => Fm,
-       j: () => Dm
+       e: () => Vm
```

#### 64. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1691-L1693` → after: `L835-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L835-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L835-L839) · [Before (L1691-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1691-L1693)

```diff
-     var dm = Um(998),
-       xm = Um(1011);
-     let Am;
+     var am = Qm(123),
+       Xm = Qm(44819),
+       Om = Qm(5261),
+       nm = Qm(42432),
+       gm = Qm(5268);
```

#### 65. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1696-L1698` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L842) · [Before (L1696-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1696-L1698)

```diff
-       var Hm;
-       const Um = Am;
-       return Am = void 0, null !== (Hm = Pm(mm)) && void 0 !== Hm ? Hm : Um
+       return (0, gm.Y)(mm, Number.POSITIVE_INFINITY)
```

#### 66. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1702-L1708` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L846) · [Before (L1702-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1702-L1708)

```diff
-       let Hm;
-       try {
-         Hm = Pm(mm), void 0 !== Hm && (Am = Hm, (0, xm.c)((0, dm.k)(Hm.reason, Hm.message)))
-       } catch (Um) {
-         console.warn("Couldn't keep the WebGPU loss's cause", Um)
-       }
-       return Hm
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym(mm)).reduce(((xm, Qm) => xm + (0, gm.X)(mm.achievements[Qm])), 0)
```

#### 67. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1711-L1717` → after: `L849-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L849-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L849-L853) · [Before (L1711-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1711-L1717)

```diff
-     function Pm(mm) {
-       var Hm;
-       const Um = null === mm || void 0 === mm || null === (Hm = mm.Gw) || void 0 === Hm ? void 0 : Hm.call(mm),
-         dm = null === mm || void 0 === mm ? void 0 : mm.Jw();
-       if (void 0 === dm) return;
-       const xm = new Error(dm);
-       return void 0 !== Um && (xm.reason = Um), xm
+     function Km(mm, xm, Qm) {
+       return Ym(mm).filter((am => {
+         const Xm = mm.achievements[am].progress;
+         return (null === Xm || void 0 === Xm ? void 0 : Xm.counter) === xm && Xm.target > Qm
+       }))
```

#### 68. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1721-L1725` → after: `L857-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L857-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L857-L863) · [Before (L1721-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1721-L1725)

```diff
-       return mm instanceof Error ? mm : void 0
-     }
- 
-     function Fm(mm, Hm) {
-       return "lost" !== mm && "frames_refused" !== mm ? {} : (0, dm.k)("frames_refused" === mm ? mm : null === Hm || void 0 === Hm ? void 0 : Hm.reason, null === Hm || void 0 === Hm ? void 0 : Hm.message)
+       const xm = xm => (0, Xm.f)(mm.scope, xm),
+         Qm = xm => (0, Xm.f)(mm.scope, xm, "counter");
+       return Object.keys(mm.achievements).every(xm) && Object.keys(mm.counters).every(Qm) ? mm : {
+         ...mm,
+         achievements: (0, am.f)(mm.achievements, xm),
+         counters: (0, am.f)(mm.counters, Qm)
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1727-L1778` → after: `L865-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L865-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L865-L896) · [Before (L1727-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1727-L1778)

```diff
-   },
-   42627: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm,
-       e: () => Am
-     });
-     var dm = Um(42636);
-     const xm = new WeakSet;
-     const Am = {
-         webgpu: async () => (function() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === mm || xm.has(mm.prototype)) return;
-           xm.add(mm.prototype);
-           const Hm = mm.prototype.requestDevice;
-           mm.prototype.requestDevice = function(mm) {
-             var Um;
- ... (36 more removed lines; see GitHub link above)
+     class em {
+       constructor(mm, xm) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = mm => (0, Om.j)(mm) || null !== this.shown.getAchievementSet(mm), this.isKeyShown = mm => {
+           var xm;
+           const Qm = null === (xm = (0, Om.m)(mm)) || void 0 === xm ? void 0 : xm.scope;
+           return void 0 !== Qm && ((0, Om.j)(Qm) || null !== this.shown.getDefinition(mm))
+         }, this.isCounterShown = mm => {
+           const xm = (0, Om.m)(mm);
+           if (!xm) return !1;
+           if ((0, Om.j)(xm.scope)) return !0;
+           const Qm = this.shown.getAchievementSet(xm.scope);
+           return null !== Qm && Object.hasOwn(Qm.counters, xm.name)
+         };
+         const Qm = mm.sets.filter((Qm => Qm !== mm.globalSet && (0, Xm.j)(xm, Qm.scope))).map(ym),
+           am = function(mm, xm) {
+             const Qm = xm.reduce(((mm, xm) => mm + Ym(xm).length), 0),
+ ... (16 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1780-L1793` → after: `L898-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L898-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L898-L912) · [Before (L1780-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1780-L1793)

```diff
-           if (mm = null !== (Hm = Dm.getContext("webgl2", Bm)) && void 0 !== Hm ? Hm : Dm.getContext("webgl", Bm), !mm) return null;
-           const Pm = mm.getExtension("WEBGL_debug_renderer_info");
-           if (!Pm) return "unknown";
-           const Lm = String(null !== (Um = mm.getParameter(Pm.UNMASKED_RENDERER_WEBGL)) && void 0 !== Um ? Um : "");
-           return "" === Lm ? "unknown" : (0, dm.l)(String(null !== (xm = mm.getParameter(Pm.UNMASKED_VENDOR_WEBGL)) && void 0 !== xm ? xm : ""), Lm)
-         } catch {
-           return null
-         } finally {
-           try {
-             var Dm, Bm;
-             null === (Dm = mm) || void 0 === Dm || null === (Bm = Dm.getExtension("WEBGL_lose_context")) || void 0 === Bm || Bm.loseContext()
-           } catch {}
-         }
-       }(), Bm
+             for (const gm of Xm) delete Fm[gm];
+             return {
+               ...mm,
+               achievements: Fm
+             }
+           }(ym(mm.globalSet), Qm),
+           em = [am, ...Qm],
+           Fm = em.length === mm.sets.length && em.every((xm => mm.sets.includes(xm)));
+         this.shown = Fm ? mm : new nm.b(em), this.scopes = em.map((mm => {
+           let {
+             scope: xm
+           } = mm;
+           return xm
+         }))
+       }
```

#### 71. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1796-L1802` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L917-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L917-L922) · [Before (L1796-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1796-L1802)

```diff
-     function Lm(mm) {
-       const Hm = (0, xm.pageOperatingSystem)();
-       return null === Hm ? null : function(mm, Hm, Um) {
-         const xm = "software_adapter" === mm.reason ? null : mm.adapter,
-           Am = null === xm || "" === xm.vendor ? null : (0, dm.i)(xm.vendor, xm.architecture);
-         return null !== Am && "other_intel" !== Am ? Am : Dm.has(Hm) ? null : Um()
-       }(mm, Hm, Pm)
+     function Vm(mm, xm) {
+       const Qm = "all" === xm ? "*" : [...xm].sort().join(",");
+       let am = Fm.get(mm);
+       am || (am = new Map, Fm.set(mm, am));
+       let Xm = am.get(Qm);
+       return Xm || (am.size >= bm && am.clear(), Xm = new em(mm, xm), am.set(Qm, Xm)), Xm
```

#### 72. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1805` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L925) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1805)

```diff
-   42567: (mm, Hm, Um) => {
+   44826: (mm, xm, Qm) => {
```

#### 73. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1807-L1808` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L927) · [Before (L1807-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1807-L1808)

```diff
-       c: () => Bm,
-       g: () => Pm
+       b: () => gm
```

#### 74. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1810-L1825` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L929-L930) · [Before (L1810-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1810-L1825)

```diff
-     var dm = Um(812);
-     let xm = !1;
- 
-     function Am() {
-       let mm = null;
-       try {
-         return mm = document.createElement("canvas").getContext("webgl2"), null !== mm
-       } catch {
-         return !1
-       } finally {
-         try {
-           var Hm, Um;
-           null === (Hm = mm) || void 0 === Hm || null === (Um = Hm.getExtension("WEBGL_lose_context")) || void 0 === Um || Um.loseContext()
-         } catch {}
-       }
-     }
+     var am = Qm(5261),
+       Xm = Qm(5268);
```

#### 75. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1827-L1828` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L932-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L932-L937) · [Before (L1827-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1827-L1828)

```diff
-     function Dm() {
-       "hidden" === document.visibilityState && (xm = !1, document.removeEventListener("visibilitychange", Dm))
+     function Om(mm, xm) {
+       var Qm, Om;
+       const nm = (0, am.m)(xm),
+         gm = nm && mm.getAchievementSet(nm.scope),
+         Ym = null === (Qm = mm.getDefinition(xm)) || void 0 === Qm || null === (Om = Qm.progress) || void 0 === Om ? void 0 : Om.counter;
+       return gm && void 0 !== Ym ? (0, Xm.T)(gm, Ym).map((mm => (0, am.h)(gm.scope, mm))) : []
```

#### 76. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1831-L1832` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L940-L942) · [Before (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1831-L1832)

```diff
-     function Bm() {
-       xm || "visible" !== document.visibilityState || !(0, dm.s)() && !Am() || (xm = !0, document.addEventListener("visibilitychange", Dm))
+     function nm(mm, xm, Qm) {
+       const am = mm.indexOf(xm);
+       return am >= 0 && am < mm.indexOf(Qm) ? Qm : xm
```

#### 77. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L1835-L1836` → after: `L945-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L945-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/316.js#L945-L948) · [Before (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/316.js#L1835-L1836)

```diff
-     function Pm() {
-       return xm || Am()
+     function gm(mm, xm, Qm) {
+       const am = Om(mm, xm),
+         Xm = Qm.map((mm => nm(am, mm, xm)));
+       return [...new Set(Xm)]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L224` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/317.js#L4-L224)

```diff
-   42858: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Rm
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(42873),
-       Bm = Um(5127),
-       Pm = Um(42864),
-       Lm = Um(1844),
-       Fm = Um(1361);
-     const hm = new Map;
-     const bm = 128;
-     let am = 0;
- 
- ... (205 more removed lines; see GitHub link above)
+   42099: (mm, xm, Qm) => {
+     function am() {
+       return Qm(42103)
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L228-L229` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L10) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/317.js#L228-L229)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, Am.l)((0, Dm.L)(mm))
+       return Qm(42112)
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L232-L233` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L13-L14) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/317.js#L232-L233)

```diff
-     function am(mm, Hm, Um) {
-       return bm(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? km(mm, Hm, Um) : null
+     function Om(mm) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L235-L341` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L16-L20) · [Before (L235-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/317.js#L235-L341)

```diff
- 
-     function km(mm, Hm, Um) {
-       return Um > 0 ? mm("achievements:seasonPassXp", {
-         xp: Um.toLocaleString(Hm)
-       }) : null
-     }
- 
-     function Rm(mm, Hm, Um, dm) {
-       const xm = null === Um ? [] : [Um];
-       for (const Am of dm) xm.push(hm(mm, Hm, Am));
-       return xm
-     }
- 
-     function lm(mm, Hm, Um, dm) {
-       return Rm(mm, Hm, am(mm, Hm, Um), dm)
-     }
- ... (91 more removed lines; see GitHub link above)
+     Qm.d(xm, {
+       d: () => Om,
+       h: () => am,
+       i: () => Xm
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L343-L345` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/317.js#L22-L26) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/317.js#L343-L345)

```diff
-   42846: (mm, Hm, Um) => {
-     const dm = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coin … [truncated]
-     (0, Um(1471).d)(dm)
+   42103: (mm, xm, Qm) => {
+     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   42112: (mm, xm, Qm) => {
+     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42858: (mm, Hm, Um) => {
+   42277: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L6)

```diff
-       d: () => Rm
+       d: () => am,
+       h: () => Km,
+       k: () => nm,
+       l: () => Xm,
+       o: () => gm,
+       p: () => cm
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L18` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L13-L17) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L8-L18)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(42873),
-       Bm = Um(5127),
-       Pm = Um(42864),
-       Lm = Um(1844),
-       Fm = Um(1361);
-     const hm = new Map;
-     const bm = 128;
-     let am = 0;
+     class am extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L21-L73` → after: `L20-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L20-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L20-L242) · [Before (L21-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L21-L73)

```diff
-       let {
-         src: Hm,
-         silhouette: Um
-       } = mm;
-       const [xm] = (0, dm.useState)((() => am++)), [Am, Dm] = (0, dm.useState)(!1);
-       if (Am) return null;
-       const Bm = `AchievementArtOutline${xm}${Um?"Silhouette":""}`;
-       return (0, Fm.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Fm.jsxs)("filter", {
-           id: Bm,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Fm.jsx)("feComponentTransfer", {
-             in: Um ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (37 more removed lines; see GitHub link above)
+       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
+     }
+     const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function nm(mm) {
+       var xm;
+       return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
+     }
+ 
+     function gm(mm, xm) {
+       if (nm(mm)) throw mm;
+       console.error(xm, mm)
+     }
+ 
+     function Ym(mm, xm, Qm, Xm, Om) {
+       if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
+ ... (207 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L75-L76` → after: `L244-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L244-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L244-L322) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L75-L76)

```diff
-         })]
-       })
+         }),
+         Om = (xm, Qm) => {
+           const am = mm.createBuffer({
+             size: Qm.byteLength,
+             usage: xm | GPUBufferUsage.COPY_DST
+           });
+           return mm.queue.writeBuffer(am, 0, Qm), am
+         },
+         nm = Om(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
+         gm = Om(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
+         Ym = Om(GPUBufferUsage.VERTEX, new Uint8Array(Lm.flatMap((mm => {
+           let {
+             color: xm
+           } = mm;
+           return [...xm]
+         })))),
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L78-L87` → after: `L324-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L324-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L324-L486) · [Before (L78-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L78-L87)

```diff
-     const Rm = (0, dm.memo)((function(mm) {
-       let {
-         scope: Hm,
-         id: Um,
-         locked: xm,
-         hidden: bm = !1,
-         lockBadge: am = !0,
-         className: Rm
-       } = mm;
-       const lm = function(mm) {
+     async function xx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : im,
+         am = null,
+         Xm = !1;
+       const Om = async () => {
+         const Qm = await mm.requestAdapter({
+           powerPreference: sm.b
+         });
+         if (null === Qm) return "error";
+         const Om = await Qm.requestDevice();
+         if (Xm) return Om.destroy(), "timeout";
+         am = Om;
+         const nm = am.lost.then((() => "error")),
+           gm = await Promise.race([mx(am, xm), nm]);
+         return "error" === gm ? "error" : function(mm) {
+           return !(mm.length < qm * Mm) && Rm.every((xm => {
+ ... (147 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L89-L99` → after: `L488-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L488-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L488-L523) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L89-L99)

```diff
-           const [Um, xm] = (0, dm.useState)(null);
-           return (0, dm.useEffect)((() => {
-             if (null === mm || hm.has(mm) || !(0, Pm.b)(mm)) return;
-             let Hm = !0;
-             return (0, Pm.e)(mm).then((Um => {
-               null !== Um && (hm.set(mm, Um), Hm && xm({
-                 scope: mm,
-                 art: Um
-               }))
-             })), () => {
-               Hm = !1
+           return Qm = !0, Xm = null !== (mm = (0, sm.m)()) && void 0 !== mm ? mm : (0, sm.y)(), Xm
+         }));
+         if ((0, Am.t)(gm, Qm ? function(mm, xm, Qm) {
+             const am = null === Qm ? "unknown" : (0, Am.e)(Qm.renderer);
+             return mm || "other" === am && null !== Qm && function(mm, xm) {
+               const Qm = (0, nm.l)(xm.vendor, xm.renderer),
+                 am = (0, nm.j)(mm.vendor, mm.architecture);
+               if ("amd_gcn" === Qm && "amd_gcn" === am) return /vega/i.test(xm.renderer);
+               return "other_amd" === Qm || ("other_amd" === am ? (0, nm.q)("amd", Qm) : Qm === am)
+             }(xm, Qm) ? am : "unknown"
+           }(gm, mm, Xm) : "" === mm.vendor ? "unknown" : "other"), !gm) return null;
+         const Ym = Vm.e.vega_igpu_webgpu_v1;
+         return "vega_webgl2" !== Ym && am.vb.has(Ym) ? "vega_webgl2" : Ym
+       }))
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L101-L104` → after: `L525-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L525-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L525-L582) · [Before (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L101-L104)

```diff
-           }), [mm]), null === mm ? null : (null === Um || void 0 === Um ? void 0 : Um.scope) === mm ? Um.art : null !== (Hm = hm.get(mm)) && void 0 !== Hm ? Hm : null
-         }(bm ? null : Hm),
-         Im = lm && Object.hasOwn(lm, Um) ? lm[Um] : null,
-         Nm = bm ? null : function(mm, Hm) {
+             const mm = xm.getShaderPrecisionFormat(xm.VERTEX_SHADER, xm.HIGH_FLOAT);
+             (null === mm || mm.precision < Qm.vertexHighFloatBits) && am.push("precision:vertex_high_float")
+           } catch {
+             am.push(Yx)
+           }
+           try {
+             var Xm;
+             null === (Xm = xm.getExtension("WEBGL_lose_context")) || void 0 === Xm || Xm.loseContext()
+           } catch {}
+           return am
+         }(document.createElement("canvas")),
+         webgl1First: () => Nx((() => kx((0, bm.getOperatingSystem)(), sm.y))),
+         offAfterLoss: mm => Nx((() => mm ? (0, tm.I)() : gm.e.isWebGpuOffAfterLoss())),
+         fewWasmMemories: rm.b,
+         firefox148: Tm.c,
+         winOldChromium: () => om.m,
+ ... (42 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L106-L129` → after: `L584-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L584-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L584-L1062) · [Before (L106-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L106-L129)

```diff
-           return null !== (Um = null === (dm = Dm.i.getDefinition((0, Bm.h)(mm, Hm))) || void 0 === dm ? void 0 : dm.category) && void 0 !== Um ? Um : null
-         }(Hm, Um);
-       return (0, Fm.jsxs)("span", {
-         className: Am()("AchievementIcon", Nm && `AchievementTile-${Nm}`, Rm, {
-           AchievementIconLocked: xm
-         }),
-         "aria-hidden": "true",
-         children: [(0, Fm.jsxs)("span", {
-           className: "AchievementIconFace",
-           children: [bm && (0, Fm.jsx)("span", {
-             className: "AchievementIconSecretMark",
-             children: "?"
-           }), null !== Im && (0, Fm.jsx)(km, {
-             src: Im,
-             silhouette: xm
-           }, Im)]
- ... (8 more removed lines; see GitHub link above)
+           const Qm = hx();
+           return Gx ??= null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.from) && void 0 !== mm ? mm : null, null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.asked) && void 0 !== xm ? xm : null
+         },
+         claimed: () => {
+           const mm = wx((0, cm.e)());
+           return "webgpu" === mm && (0, Sm.h)() ? null : mm
+         },
+         webGpuSetting: () => {
+           if ((0, Sm.h)()) return null;
+           if ("setting" === (0, em.p)()) return !1;
+           const mm = Pm.f.getItem(Xm.Uc);
+           return "boolean" === typeof mm ? mm : null
+         },
+         heldBack: () => om.e,
+         storeHoldbackSpared: mm => {
+           Pm.f.setItem(Jm.Q, mm)
+ ... (463 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L131` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1064) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L131)

```diff
-   42864: (mm, Hm, Um) => {
+   42310: (mm, xm, Qm) => {
```

#### 11. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L134` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1067-L1074) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L134)

```diff
-       e: () => Dm
+       f: () => um,
+       g: () => Vm,
+       h: () => Dm,
+       l: () => em,
+       m: () => Fm,
+       q: () => Km,
+       t: () => ym,
+       x: () => bm
```

#### 12. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L136-L139` → after: `L1076-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1076-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1076-L1099) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L136-L139)

```diff
-     var dm = Um(5132);
-     const xm = new Map([
-       [dm.cb, () => Um.e(358).then((() => Um(54945))).then((mm => mm.default))]
-     ]);
+     class am extends Error {
+       constructor(mm) {
+         super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
+           cause: mm
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
+       }
+     }
+     let Xm = null,
+       Om = null,
+       nm = null;
+     const gm = [];
+     let Ym = null;
+ 
+     function cm(mm, xm) {
+       try {
+         mm(xm)
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L142` → after: `L1102-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1102-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1102-L1131) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L142)

```diff
-       return xm.has(mm)
+       null === Ym ? gm.push(mm) : cm(mm, Ym)
+     }
+ 
+     function em(mm) {
+       return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(3 … [truncated]
+         xm.loadAudio(mm), Ym = xm;
+         for (const mm of gm.splice(0)) cm(mm, xm);
+         return xm
+       })).catch((mm => {
+         throw Xm = null, mm
+       })), Xm
+     }
+     async function Fm(mm, xm) {
+       try {
+         const Qm = await em(mm);
+         await Qm.loadClientGame(xm)
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L145-L146` → after: `L1134-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1134-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1134-L1163) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L145-L146)

```diff
-       const Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm).get(mm);
-       return Hm ? Hm().catch((Hm => (console.error(`Failed to load achievement art for ${mm}`, Hm), null))) : null
+       const xm = Om;
+       if ((null === xm || void 0 === xm ? void 0 : xm.running) !== mm) throw new Error("the core's session has ended");
+       const Qm = await em(xm.shell.audio).catch((mm => {
+         throw new am(mm)
+       }));
+       if (null !== nm) return nm;
+       if (Om !== xm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (nm = Qm.startGameHost(mm, xm.shell), null === nm) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return nm
+     }
+ 
+     function um() {
+       null !== nm && (null !== Ym ? Ym.endGameHost(nm) : nm.closeGame()), nm = null, Om = null
+     }
+   },
+   42142: (mm, xm, Qm) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L149-L154` → after: `L1166-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1166-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1166-L1170) · [Before (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L149-L154)

```diff
-   56142: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       FriendsFeedAchievementIcon: () => hm,
-       getFriendsFeedAchievementDescription: () => Lm,
-       getFriendsFeedAchievementTitle: () => Pm,
-       hasFriendsFeedAchievementIcon: () => Fm
+   42189: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => um,
+       h: () => gm
```

#### 16. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L156-L160` → after: `L1172-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1172-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1172-L1193) · [Before (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L156-L160)

```diff
-     var dm = Um(42873),
-       xm = Um(5127),
-       Am = Um(42858),
-       Dm = Um(42864),
-       Bm = Um(1361);
+     var am = Qm(8265),
+       Xm = Qm(6485),
+       Om = Qm(1067),
+       nm = Qm(6511);
+ 
+     function gm() {
+       return (0, Xm.i)() || (0, nm.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Om.g)() ? "low" : "classic"
+     }
+     const Ym = {
+         classic: 0,
+         low: 1
+       },
+       cm = 0,
+       Km = 1,
+       ym = 2,
+       em = 3,
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L163-L164` → after: `L1196-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1196-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1196-L1383) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L163-L164)

```diff
-       var Hm, Um;
-       return null !== (Hm = null === (Um = dm.i.getDefinition(mm)) || void 0 === Um ? void 0 : Um.title) && void 0 !== Hm ? Hm : null
+       const xm = bm[mm] ??= ("low" === mm ? Qm.e(46).then((() => Qm.t(45623, 17))) : Qm.e(45).then((() => Qm.t(45629, 17)))).then((mm => {
+         let {
+           default: xm
+         } = mm;
+         return xm
+       }));
+       return xm.catch((() => {
+         bm[mm] === xm && delete bm[mm]
+       })), xm
+     }
+     class Dm {
+       constructor(mm) {
+         this.module = mm, this.loading = {}
+       }
+       pD() {
+         return this.module.pD()
+ ... (172 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L169` → after: `L1662-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1662-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1662-L1681) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L169)

```diff
-       return null !== (Hm = null === (Um = dm.i.getDefinition(mm)) || void 0 === Um ? void 0 : Um.description) && void 0 !== Hm ? Hm : null
+       let Om = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Qm = null === (Xm = globalThis.navigator) || void 0 === Xm ? void 0 : Xm.userAgent) && void 0 !== Qm ? Qm : "";
+       try {
+         !1 === xm || nm.has(mm) || (nm.add(mm), mm.addEventListener("webglcontextrestored", (() => {
+           gm(mm, xm, Om)
+         })));
+         const Qm = mm.getContext("webgl2");
+         if (null === Qm || Qm.isContextLost()) return !1;
+         if (!(null !== xm && void 0 !== xm ? xm : function(mm, xm) {
+             var Qm, Xm;
+             const Om = mm.getExtension("WEBGL_debug_renderer_info");
+             if (null === Om) return !1;
+             return function(mm, xm, Qm) {
+               return Qm.includes("Windows") && "adreno_6" === (0, am.l)(mm, xm)
+             }(String(null !== (Qm = mm.getParameter(Om.UNMASKED_VENDOR_WEBGL)) && void 0 !== Qm ? Qm : ""), String(null !== (Xm = mm.getParameter(Om.UNMASKED_RENDERER_WEBGL)) && void 0 !== Xm ? Xm : ""), xm)
+           }(Qm, Om))) return !1;
+         const Xm = Qm.getExtension("WEBGL_provoking_vertex");
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L173-L174` → after: `L1696-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1696-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1696-L1698) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L173-L174)

```diff
-       const Hm = (0, xm.m)(mm);
-       return null !== Hm && void 0 !== dm.i.getDefinition(mm) && (0, Dm.b)(Hm.scope)
+       var xm;
+       const Qm = Om;
+       return Om = void 0, null !== (xm = Ym(mm)) && void 0 !== xm ? xm : Qm
```

#### 20. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L178-L186` → after: `L1702-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L1702-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/318.js#L1702-L1883) · [Before (L178-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/318.js#L178-L186)

```diff
-       let {
-         achievementKey: Hm
-       } = mm;
-       const Um = (0, xm.m)(Hm);
-       return Um && dm.i.getDefinition(Hm) ? (0, Bm.jsx)(Am.d, {
-         scope: Um.scope,
-         id: Um.name,
-         locked: !1
-       }) : null
+       let xm;
+       try {
+         xm = Ym(mm), void 0 !== xm && (Om = xm, (0, Xm.d)((0, am.m)(xm.reason, xm.message)))
+       } catch (Qm) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Qm)
+       }
+       return xm
+     }
+ 
+     function Ym(mm) {
+       var xm;
+       const Qm = null === mm || void 0 === mm || null === (xm = mm.Aq) || void 0 === xm ? void 0 : xm.call(mm),
+         am = null === mm || void 0 === mm ? void 0 : mm.Fq();
+       if (void 0 === am) return;
+       const Xm = new Error(am);
+       return void 0 !== Qm && (Xm.reason = Qm), Xm
+ ... (166 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   42875: (mm, Hm, Um) => {
+   42416: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/319.js#L6-L8)

```diff
-       d: () => Fm,
-       f: () => bm,
-       i: () => hm
+       e: () => Vm
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L8-L18) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/319.js#L10)

```diff
-     var dm = Um(5132);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(42432),
+       gm = Qm(5261),
+       Ym = Qm(42423),
+       cm = Qm(1835),
+       Km = Qm(1375);
+     const ym = new Map;
+     const em = 128;
+     let Fm = 0;
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L13` → after: `L21-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L21-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L21-L198) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/319.js#L13)

```diff
-       return Number.isInteger(mm) && mm > 0 && mm <= dm.r
+       let {
+         src: xm,
+         silhouette: Qm
+       } = mm;
+       const [Xm] = (0, am.useState)((() => Fm++)), [Om, nm] = (0, am.useState)(!1);
+       if (Om) return null;
+       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
+       return (0, Km.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, Km.jsxs)("filter", {
+           id: gm,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, Km.jsx)("feComponentTransfer", {
+             in: Qm ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (162 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L17-L702` → after: `L202-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L202-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L202-L340) · [Before (L17-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/319.js#L17-L702)

```diff
-       const Pm = (0, dm.mb)(Hm);
-       return void 0 === Hm.reward || Am && xm(Hm.reward) || Pm.push(`reward must be an integer 1-${dm.r}, in a set with a reward`), (0, dm.gb)(mm) || Pm.push(`id must match ${dm.i} and not be a prototype key`), Hm.progress && (Object.hasOwn(Um, Hm.progress.counter) || Pm.push(`pr … [truncated]
-     }
-     const Dm = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function Bm(mm) {
-       return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
-     }
- 
-     function Pm(mm, Hm) {
-       return void 0 === Hm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(Hm) ? mm : {
-         ...mm,
-         retiresAt: Hm
-       }
-     }
-     const Lm = function(mm) {
- ... (670 more removed lines; see GitHub link above)
+       const nm = Om.filter((mm => {
+         var xm;
+         return (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Qm
+       })).length;
+       if (Qm === am._) return 1 === nm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
+         count: nm.toLocaleString(xm)
+       });
+       const Ym = gm(mm, Qm);
+       return 1 === nm ? mm("achievements:toastBackfillOne", {
+         game: Ym
+       }) : mm("achievements:toastBackfillMany", {
+         count: nm.toLocaleString(xm),
+         game: Ym
+       })
+     }
+ 
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L705-L808` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/319.js#L343-L345) · [Before (L705-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/319.js#L705-L808)

```diff
-   42880: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Bm,
-       f: () => Dm,
-       j: () => Pm,
-       l: () => Am
-     });
-     var dm = Um(2077),
-       xm = Um(5132);
- 
-     function Am(mm) {
-       return null !== function(mm) {
-         return (0, dm.g)(mm)
-       }(mm)
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+   42402: (mm, xm, Qm) => {
+     const am = JSON.parse('{"achievements":{"accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coin … [truncated]
+     (0, Qm(1469).c)(am)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L4-L149) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   42899: (mm, Hm, Um) => {
+   42416: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Vm
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(42432),
+       gm = Qm(5261),
+       Ym = Qm(42423),
+       cm = Qm(1835),
+       Km = Qm(1375);
+     const ym = new Map;
+     const em = 128;
+     let Fm = 0;
+ 
+ ... (130 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6-L9` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L151-L154) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L6-L9)

```diff
-       getPlayerAchievementsRequest: () => Mm,
-       invalidatePlayerAchievements: () => Rm,
-       prefetchPlayerAchievements: () => Km,
-       usePlayerAchievements: () => Qm
+       FriendsFeedAchievementIcon: () => ym,
+       getFriendsFeedAchievementDescription: () => cm,
+       getFriendsFeedAchievementTitle: () => Ym,
+       hasFriendsFeedAchievementIcon: () => Km
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L11-L25` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L156-L160) · [Before (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L11-L25)

```diff
-     var dm = Um(50),
-       xm = Um(2238),
-       Am = Um.n(xm),
-       Dm = Um(454),
-       Bm = Um(469),
-       Pm = Um(2483),
-       Lm = Um(1988),
-       Fm = Um(2255),
-       hm = Um(2251),
-       bm = Um(1376);
-     const am = new(Am())({
-         ttl: 6e4,
-         max: 100
-       }),
-       km = new Set;
+     var am = Qm(42432),
+       Xm = Qm(5261),
+       Om = Qm(42416),
+       nm = Qm(42423),
+       gm = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L27-L29` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L162-L164) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L27-L29)

```diff
-     function Rm() {
-       am.clear();
-       for (const mm of km) mm()
+     function Ym(mm) {
+       var xm, Qm;
+       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.title) && void 0 !== xm ? xm : null
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L33-L72` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L168-L169) · [Before (L33-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L33-L72)

```diff
-       var Hm, Um, dm;
-       return `${null!==(Hm=mm.playerUrlId)&&void 0!==Hm?Hm:""}|${null!==(Um=mm.playerLowerCaseName)&&void 0!==Um?Um:""}|${null!==(dm=mm.achScope)&&void 0!==dm?dm:""}|${!0===mm.achAll}`
-     }
-     const Im = new Set([420, 435]),
-       Nm = new WeakSet;
-     const sm = 1500;
- 
-     function pm(mm, Hm) {
-       const Um = lm(Hm),
-         dm = am.get(Um);
-       if ((null === dm || void 0 === dm ? void 0 : dm.userContext) === mm) return dm.response;
-       const xm = async function(mm, Hm) {
-         try {
-           return await mm()
-         } catch (dm) {
-           var Um;
- ... (24 more removed lines; see GitHub link above)
+       var xm, Qm;
+       return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.description) && void 0 !== xm ? xm : null
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L76-L84` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L173-L174) · [Before (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L76-L84)

```diff
-       return mm.urlId ? {
-         playerUrlId: mm.urlId
-       } : {
-         playerLowerCaseName: mm.name.toLowerCase()
-       }
-     }
- 
-     function Km(mm, Hm) {
-       pm(mm, Mm(Hm))
+       const xm = (0, Xm.m)(mm);
+       return null !== xm && void 0 !== am.f.getDefinition(mm) && (0, nm.b)(xm.scope)
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L88-L141` → after: `L178-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L178-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/320.js#L178-L186) · [Before (L88-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/320.js#L88-L141)

```diff
-       const {
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [hm, am] = (0, dm.useState)(0);
-       return (0, dm.useEffect)((() => {
-         const mm = () => {
-           am((mm => mm + 1))
-         };
-         return km.add(mm), () => {
-           km.delete(mm)
- ... (38 more removed lines; see GitHub link above)
+       let {
+         achievementKey: xm
+       } = mm;
+       const Qm = (0, Xm.m)(xm);
+       return Qm && am.f.getDefinition(xm) ? (0, gm.jsx)(Om.e, {
+         scope: Qm.scope,
+         id: Qm.name,
+         locked: !1
+       }) : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [320, 321];
+ export const ids = [321];
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   45273: (mm, Hm, Um) => {
+   42440: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L119` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L6) · [Before (L6-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L6-L119)

```diff
-       c: () => Pm,
-       e: () => Bm
-     });
-     var dm = Um(5132),
-       xm = Um(1471),
-       Am = Um(42888),
-       Dm = Um(1361);
- 
-     function Bm(mm) {
-       return `AchievementDifficulty-${mm}`
-     }
- 
-     function Pm(mm) {
-       let {
-         difficulty: Hm,
-         labelShown: Um = !0
- ... (98 more removed lines; see GitHub link above)
+       d: () => Km,
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L121-L127` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L8) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L121-L127)

```diff
-       i: () => lm,
-       l: () => Bm,
-       n: () => bm,
-       q: () => Im,
-       t: () => Nm,
-       u: () => Rm,
-       x: () => Lm
+       j: () => ym
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L129-L131` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L10) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L129-L131)

```diff
-     var dm = Um(5132),
-       xm = Um(45247),
-       Am = Um(45289);
+     var am = Qm(5268);
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L134-L145` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L13) · [Before (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L134-L145)

```diff
-       var Hm, Um;
-       const dm = mm.filter((mm => null !== mm.unlockedAt)),
-         xm = null !== (Hm = dm.at(-1)) && void 0 !== Hm ? Hm : mm[0],
-         Am = null !== (Um = mm.slice(null === xm.unlockedAt ? 0 : mm.indexOf(xm) + 1).find((mm => null === mm.unlockedAt))) && void 0 !== Um ? Um : null,
-         Dm = dm.filter((mm => mm.toClaim));
-       return {
-         key: mm[0].key,
-         tiers: mm,
-         face: xm,
-         next: Am,
-         toClaim: Dm
-       }
+       return Number.isInteger(mm) && mm > 0 && mm <= am.q
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L148-L159` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L16-L18) · [Before (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L148-L159)

```diff
-     function Bm(mm) {
-       if (0 === mm.toClaim.length) return null;
-       const Hm = mm.toClaim.filter((mm => mm.claimableHere)),
-         Um = Hm.length > 0 ? Hm : mm.toClaim;
-       let dm = 0;
-       for (const xm of Um) dm += xm.xp;
-       return {
-         keys: Hm.map((mm => mm.key)),
-         xp: dm,
-         rewards: (0, xm.j)(Um.map((mm => mm.reward))),
-         here: Hm.length > 0
-       }
+     function Om(mm, xm, Qm, Om) {
+       const Ym = (0, am.fb)(xm);
+       return void 0 === xm.reward || Om && Xm(xm.reward) || Ym.push(`reward must be an integer 1-${am.q}, in a set with a reward`), (0, am.db)(mm) || Ym.push(`id must match ${am.h} and not be a prototype key`), xm.progress && (Object.hasOwn(Qm, xm.progress.counter) || Ym.push(`pr … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L163-L165` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L23) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L163-L165)

```diff
-       let Hm = null;
-       for (const Um of mm.toClaim) Um.claimableHere && (null === Hm || Um.unlockedAt > Hm) && (Hm = Um.unlockedAt);
-       return Hm
+       return void 0 === mm || /(Z|[+-]\d\d:\d\d)$/.test(mm) && !Number.isNaN(Date.parse(mm))
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L169-L190` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L27-L29) · [Before (L169-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L169-L190)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return hm((0, Am.x)(mm, Hm, Um).filter((mm => !(0, dm.db)(mm.definition, Um))), (0, dm.Y)(Hm))
-     }
- 
-     function Fm(mm, Hm) {
-       return (0, dm._)(mm, Hm).length > 0
-     }
- 
-     function hm(mm, Hm) {
-       const Um = new Map(mm.map((mm => [mm.id, mm]))),
-         dm = new Map;
-       for (const Am of Hm) {
-         const mm = Am.ids.flatMap((mm => {
-           var Hm;
-           return null !== (Hm = Um.get(mm)) && void 0 !== Hm ? Hm : []
-         }));
- ... (6 more removed lines; see GitHub link above)
+       return void 0 === xm || void 0 !== mm.retiresAt && Date.parse(mm.retiresAt) <= Date.parse(xm) ? mm : {
+         ...mm,
+         retiresAt: xm
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L194-L230` → after: `L32-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L32-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L32-L693) · [Before (L194-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L194-L230)

```diff
- 
-     function bm(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const Um = mm.scopes.filter((mm => mm !== dm.cb)),
-         xm = mm => {
-           if (mm.scope === dm.cb) return Um.length;
-           const Hm = Um.indexOf(mm.scope);
-           return -1 === Hm ? Um.length + 1 : Hm
-         };
-       return mm.shown.sets.filter((mm => Fm(mm, Hm))).sort(((mm, Hm) => xm(mm) - xm(Hm)))
-     }
- 
-     function am(mm, Hm) {
-       return mm.tiers.some((mm => mm.key === Hm))
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     const cm = function(mm) {
+         var xm, Qm, cm, Km, ym;
+         const em = null !== (xm = mm.counters) && void 0 !== xm ? xm : {},
+           Fm = function(mm) {
+             const xm = [],
+               Qm = mm.scope === am._;
+             (0, am.db)(mm.scope) || xm.push(`scope must match ${am.h} and not be a prototype key`), Qm !== (mm.games === am.v) ? xm.push(`games is "${am.v}" exactly for the ${am._} set`) : 0 === mm.games.length && xm.push("games must list at least one analytics id"), Number.isNaN … [truncated]
+             const {
+               seedVersion: Xm = null
+             } = mm;
+             null === Xm || Number.isInteger(Xm) && Xm > 0 || xm.push("seedVersion must be a positive integer");
+             for (const Om in mm.counters) {
+               (0, am.db)(Om) || xm.push(`counter ${Om} must match ${am.h} and not be a prototype key`);
+               const {
+                 kind: Xm = "sum",
+                 mirrorsStat: nm,
+ ... (646 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L232-L237` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L695-L696) · [Before (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L232-L237)

```diff
-         if (!mm || !(0, Am.F)(mm)) continue;
-         const Hm = null === (xm = dm) || void 0 === xm ? void 0 : xm.next;
-         (!Hm || (0, Am.h)(mm, Hm) < 0) && (dm = Dm)
-       }
-       return null !== (Hm = null === (Um = dm) || void 0 === Um ? void 0 : Um.key) && void 0 !== Hm ? Hm : null
-     }
+         return xm.scope
+       }));
```

#### 12. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L240-L269` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L699-L702) · [Before (L240-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L240-L269)

```diff
-       var Um, dm, xm, Dm, Bm;
-       let Lm = null;
-       for (const Am of Hm) {
-         const mm = Pm(Am);
-         null !== mm && (null === Lm || mm > Lm.at) && (Lm = {
-           key: Am.key,
-           at: mm
-         })
-       }
-       if (Lm) return Lm.key;
-       const Fm = null === (Um = Hm[0]) || void 0 === Um ? void 0 : Um.face.scope,
-         hm = void 0 !== Fm && mm.scopes.includes(Fm) ? Im(Hm) : null;
-       if (null !== hm) return hm;
-       const bm = null !== (dm = null !== (xm = null !== (Dm = Hm.find((mm => {
-         let {
-           next: Hm
- ... (14 more removed lines; see GitHub link above)
+       var Qm;
+       let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Xm = null === (Qm = Km.find((xm => xm.set.scope === mm))) || void 0 === Qm ? void 0 : Qm.set;
+       return void 0 !== Xm && Object.hasOwn("achievement" === am ? Xm.achievements : Xm.counters, xm)
```

#### 13. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L272` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L705) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L272)

```diff
-   45229: (mm, Hm, Um) => {
+   42447: (mm, xm, Qm) => {
```

#### 14. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L274` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L707) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L274)

```diff
-       e: () => hm,
+       c: () => gm,
```

#### 15. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L276` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L709-L710) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L276)

```diff
-       i: () => am
+       h: () => Ym,
+       j: () => Om
```

#### 16. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L278-L279` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L712-L713) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L278-L279)

```diff
-     var dm = Um(50),
-       xm = Um(45238);
+     var am = Qm(2067),
+       Xm = Qm(5268);
```

#### 17. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L282-L354` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L716-L718) · [Before (L282-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L282-L354)

```diff
-       let {
-         achRarities: Hm
-       } = mm;
-       return new Map(Object.entries(Hm).map((mm => {
-         let [Hm, {
-           achPercent: Um,
-           achTier: dm
-         }] = mm;
-         return [Hm, {
-           percent: Um,
-           tier: dm
-         }]
-       })))
-     }
-     var Dm = Um(1988),
-       Bm = Um(1385),
- ... (57 more removed lines; see GitHub link above)
+       return null !== function(mm) {
+         return (0, am.f)(mm)
+       }(mm)
```

#### 18. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L377-L440` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L722) · [Before (L377-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L377-L440)

```diff
-       const Um = mm - Hm;
-       return Um <= 0 ? null : Um >= Fm ? {
-         unit: "days",
-         count: Math.floor(Um / Fm)
-       } : Um >= Lm ? {
-         unit: "hours",
-         count: Math.floor(Um / Lm)
-       } : {
-         unit: "minutes",
-         count: Math.max(1, Math.floor(Um / Pm))
-       }
-     }
- 
-     function bm(mm) {
-       let {
-         retiresAt: Hm
- ... (48 more removed lines; see GitHub link above)
+       return Om(xm) ? (0, Xm.X)(mm) : 0
```

#### 19. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L444-L465` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L726) · [Before (L444-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L444-L465)

```diff
-       const dm = Object.keys(Hm.achievements).filter((mm => (0, xm.db)(Hm.achievements[mm], Um))).map((Um => (0, Bm.p)(mm, Hm, Um))).filter((mm => null !== mm.unlockedAt)),
-         Dm = Object.keys(Hm.counters).map((mm => ({
-           counter: mm,
-           ids: (0, xm.N)(Hm, mm)
-         })));
-       return (0, Am.g)(dm, Dm)
-     }
- 
-     function pm(mm, Hm) {
-       const Um = [],
-         dm = [];
-       for (const xm of mm.shown.sets) {
-         const Dm = sm(mm, xm, Hm);
-         0 !== Dm.length && ((0, Am.C)(xm, Hm) ? Um.push(...Dm) : dm.push({
-           set: xm,
-           badges: Dm
- ... (6 more removed lines; see GitHub link above)
+       return null !== xm || nm(mm, Qm) > 0
```

#### 20. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L469-L482` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L730-L733) · [Before (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L469-L482)

```diff
-       const [Hm, Um] = (0, dm.useState)(Date.now);
-       let Am = Number.POSITIVE_INFINITY;
-       for (const dm of mm)
-         for (const mm of Object.values(dm.achievements)) {
-           const Um = (0, xm.db)(mm, Hm) ? null : bm(mm);
-           Am = Math.min(Am, null !== Um && void 0 !== Um ? Um : Number.POSITIVE_INFINITY)
-         }
-       return (0, dm.useEffect)((() => {
-         if (Am === Number.POSITIVE_INFINITY) return;
-         const mm = setTimeout((() => {
-           Um(Date.now())
-         }), Math.min(Pm, Am - Hm));
-         return () => {
-           clearTimeout(mm)
+       let xm = null;
+       for (const {
+           startsAtMs: Qm,
+           endsAtMs: Xm
```

#### 21. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L484` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L735-L737) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L484)

```diff
-       }), [Hm, Am]), Hm
+         of am.k)
+         for (const am of [Qm, Xm]) am > mm && (null === xm || am < xm) && (xm = am);
+       return xm
```

#### 22. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L487` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L740) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L487)

```diff
-   45289: (mm, Hm, Um) => {
+   42432: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L489-L498` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L742-L743) · [Before (L489-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L489-L498)

```diff
-       B: () => Rm,
-       F: () => Km,
-       I: () => pm,
-       J: () => cm,
-       e: () => km,
-       h: () => Qm,
-       l: () => Im,
-       p: () => am,
-       t: () => lm,
-       x: () => sm
+       b: () => gm,
+       f: () => Ym
```

#### 24. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L500-L519` → after: `L745-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L745-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L745-L756) · [Before (L500-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L500-L519)

```diff
-     var dm = Um(135),
-       xm = Um(5132),
-       Am = Um(5127),
-       Dm = Um(42873),
-       Bm = Um(45209),
-       Pm = Um(42411),
-       Lm = Um(5121);
-     const Fm = new Map;
- 
-     function hm(mm) {
-       let Hm = Fm.get(mm);
-       if (!Hm) {
-         Hm = new Map;
-         for (const Um of (0, xm.Y)(mm)) Um.ids.forEach(((mm, dm) => {
-           Hm.set(mm, {
-             index: dm + 1,
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(5261),
+       Xm = Qm(5268),
+       Om = Qm(42440),
+       nm = Qm(42447);
+     class gm {
+       constructor(mm) {
+         this.sets = mm, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const xm = mm.filter((mm => mm.games === Xm.v));
+         if (1 !== xm.length) throw new Error(`Expected one global achievement set, got ${xm.length}`);
+         this.globalSet = xm[0];
+         for (const Qm of mm) this.add(Qm);
+         for (const Qm of this.setsByGame.values()) Qm.sort(((mm, xm) => mm.games.length - xm.games.length))
```

#### 25. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L521-L563` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L758-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L758-L765) · [Before (L521-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L521-L563)

```diff
-       return Hm
-     }
- 
-     function bm(mm, Hm) {
-       var Um;
-       const dm = null === (Um = Hm.progress) || void 0 === Um ? void 0 : Um.counter;
-       return mm.scope === xm.cb && void 0 !== dm && xm.B.includes(dm)
-     }
- 
-     function am(mm, Hm, Um) {
-       var Bm, Pm, Lm, Fm;
-       const am = Hm.achievements[Um],
-         km = (0, Am.h)(Hm.scope, Um),
-         Rm = Object.hasOwn(mm.unlocks, km) ? mm.unlocks[km] : null,
-         lm = mm.unclaimed.includes(km),
-         Im = null !== (Bm = null === (Pm = am.progress) || void 0 === Pm ? void 0 : Pm.target) && void 0 !== Bm ? Bm : 0,
- ... (27 more removed lines; see GitHub link above)
+       add(mm) {
+         if (this.setByScope.has(mm.scope) || (0, am.j)(mm.scope)) throw new Error(`Achievement set scope ${mm.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(mm.scope, mm), mm.games !== Xm.v)
+           for (const Qm of mm.games) {
+             var xm;
+             const am = null !== (xm = this.setsByGame.get(Qm)) && void 0 !== xm ? xm : [];
+             am.push(mm), this.setsByGame.set(Qm, am)
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L565-L590` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L767-L769) · [Before (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L565-L590)

```diff
-     }
- 
-     function km(mm, Hm, Um) {
-       var xm, Am;
-       const Lm = (0, dm.f)();
-       for (const dm of Hm.achUnlocked) Lm[dm] = 0;
-       return {
-         hasRecord: !0,
-         releasedScopes: Um,
-         shown: (0, Bm.b)(Dm.i, Um).shown,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: Lm,
-         claims: Lm,
-         counters: (0, dm.f)(),
-         xp: null !== (xm = mm.achXp) && void 0 !== xm ? xm : 0,
- ... (10 more removed lines; see GitHub link above)
+       getAchievementSet(mm) {
+         var xm;
+         return null !== (xm = this.setByScope.get(mm)) && void 0 !== xm ? xm : null
```

#### 27. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L592-L604` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L771) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L592-L604)

```diff
-     }
- 
-     function Rm(mm, Hm) {
-       var Um, xm, Am;
-       return null !== (Um = (0, dm.c)(null !== (xm = null === (Am = mm.otherPlayer) || void 0 === Am ? void 0 : Am.secrets) && void 0 !== xm ? xm : {}, Hm)) && void 0 !== Um ? Um : 0
-     }
- 
-     function lm(mm) {
-       const Hm = new Map;
-       for (const {
-           definition: dm
-         }
-         of mm) {
+       getAchievementSetsForGame(mm) {
```

#### 28. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L606` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L773) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L606)

```diff
-         if (dm.hint) Hm.set(dm.hint, (null !== (Um = Hm.get(dm.hint)) && void 0 !== Um ? Um : 0) + 1)
+         return null !== (xm = this.setsByGame.get(mm)) && void 0 !== xm ? xm : []
```

#### 29. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L608-L637` → after: `L775-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L775-L777) · [Before (L608-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L608-L637)

```diff
-       return [...Hm]
-     }
- 
-     function Im(mm, Hm) {
-       const Um = (0, Am.m)(Hm),
-         dm = Um && mm.shown.getAchievementSet(Um.scope);
-       return dm && Object.hasOwn(dm.achievements, Um.name) ? am(mm, dm, Um.name) : null
-     }
- 
-     function Nm(mm, Hm) {
-       return (0, Lm.f)(Hm) || Object.hasOwn(mm.unlocks, Hm)
-     }
- 
-     function sm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(Hm.achievements).map((Um => am(mm, Hm, Um))).filter((Hm => Nm(mm, Hm.key) && (!(0, xm.db)(Hm.definition, Um) || null !== Hm.unlockedAt)))
- ... (14 more removed lines; see GitHub link above)
+       getModeKey(mm) {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = this.getAchievementSetsForGame(mm)[0]) || void 0 === Qm ? void 0 : Qm.scope) && void 0 !== xm ? xm : mm
```

#### 30. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L639-L650` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L779-L782) · [Before (L639-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L639-L650)

```diff
-       return dm = Math.min(Pm.length, dm + Rm(mm, Hm.scope)), {
-         scope: Hm.scope,
-         unlocked: dm,
-         total: Pm.length,
-         toClaim: mm.unclaimed.filter((mm => {
-           const Um = (0, Am.m)(mm);
-           return (null === Um || void 0 === Um ? void 0 : Um.scope) === Hm.scope && Pm.includes(Um.name)
-         })).length,
-         earnedXp: Dm,
-         totalXp: Bm,
-         fraction: 0 === Pm.length ? 0 : dm / Pm.length,
-         mastered: Pm.length > 0 && dm === Pm.length
+       getDefinition(mm) {
+         const xm = (0, am.m)(mm),
+           Qm = xm && this.getAchievementSet(xm.scope);
+         return Qm && Object.hasOwn(Qm.achievements, xm.name) ? Qm.achievements[xm.name] : null
```

#### 31. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L652-L744` → after: `L784-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L784-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L784-L793) · [Before (L652-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L652-L744)

```diff
-     }
- 
-     function Mm(mm) {
-       return null === mm.progress ? 0 : mm.progress.value / mm.progress.target
-     }
- 
-     function Km(mm) {
-       return null === mm.unlockedAt && !mm.hidden && !(0, xm.db)(mm.definition) && null !== mm.progress && mm.progress.value > 0
-     }
- 
-     function Qm(mm, Hm) {
-       return Mm(Hm) - Mm(mm) || mm.xp - Hm.xp
-     }
-     const qm = [
-       [10, "X"],
-       [9, "IX"],
- ... (77 more removed lines; see GitHub link above)
+       getReward(mm) {
+         const xm = (0, am.m)(mm),
+           Qm = xm && this.getAchievementSet(xm.scope);
+         return Qm ? (0, Xm.R)(Qm, xm.name) : null
+       }
+       givesClaimAt(mm, xm) {
+         const Qm = this.getDefinition(mm);
+         return null !== Qm && (0, nm.c)(Qm, this.getReward(mm), xm)
+       }
+       isClaimableIn(mm, xm) {
```

#### 32. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L746-L756` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L795-L797) · [Before (L746-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L746-L756)

```diff
-         ! function(mm) {
-           mm instanceof Dm.b && Im.has(mm.httpCode) || mm instanceof Error && Nm.has(mm) || (0, Pm.reportClientError)("uncaught", mm, `achievements_${(0,hm.d)(mm)}`)
-         }(mm), (null === (Hm = am.get(Um)) || void 0 === Hm ? void 0 : Hm.response) === xm && am.delete(Um)
-       })), xm
-     }
- 
-     function Mm(mm) {
-       return mm.urlId ? {
-         playerUrlId: mm.urlId
-       } : {
-         playerLowerCaseName: mm.name.toLowerCase()
+         if (null === this.getReward(mm)) return !0;
+         const Xm = null === (Qm = (0, am.m)(mm)) || void 0 === Qm ? void 0 : Qm.scope;
+         return void 0 !== Xm && xm.includes(Xm)
```

#### 33. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L758-L817` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L799-L800) · [Before (L758-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L758-L817)

```diff
-     }
- 
-     function Km(mm, Hm) {
-       pm(mm, Mm(Hm))
-     }
- 
-     function Qm(mm) {
-       const {
-         userContext: Hm,
-         isUserContextUpdating: Um
-       } = (0, bm.e)(), xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Am = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, Dm = null === mm || void 0 === mm ? void 0 : mm.achScope, Bm = null === mm || void 0 === mm ? void 0 : mm.achAll, Pm = mm && lm … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
- ... (44 more removed lines; see GitHub link above)
+       getKnownKeys(mm) {
+         return mm.filter((mm => null !== this.getDefinition(mm)))
```

#### 34. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L820-L839` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L803-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/321.js#L803-L809) · [Before (L820-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/321.js#L820-L839)

```diff
-   },
-   43294: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => xm,
-       f: () => dm,
-       j: () => Bm
-     });
-     const dm = "Plugin|Achievements",
-       xm = 8,
-       Am = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function Dm(mm) {
-       return "object" === typeof mm && null !== mm && !Array.isArray(mm)
-     }
- 
-     function Bm(mm) {
- ... (4 more removed lines; see GitHub link above)
+     const Ym = new gm(Om.d.map((mm => {
+       let {
+         set: xm
+       } = mm;
+       return xm
+     })).sort(((mm, xm) => Number(xm.games === Xm.v) - Number(mm.games === Xm.v) || (mm.scope < xm.scope ? -1 : mm.scope > xm.scope ? 1 : 0))))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L4-L6)

```diff
-   44945: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Dm
+   42472: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getPlayerAchievementsRequest: () => Am,
+       invalidatePlayerAchievements: () => Vm,
+       prefetchPlayerAchievements: () => Zm,
+       usePlayerAchievements: () => km
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L9` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L11-L25) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L8-L9)

```diff
-     var dm = Um(1116),
-       xm = Um(876);
+     var am = Qm(54),
+       Xm = Qm(2229),
+       Om = Qm.n(Xm),
+       nm = Qm(433),
+       gm = Qm(447),
+       Ym = Qm(2469),
+       cm = Qm(1994),
+       Km = Qm(2244),
+       ym = Qm(2238),
+       em = Qm(1394);
+     const Fm = new(Om())({
+         ttl: 6e4,
+         max: 100
+       }),
+       bm = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L12` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L28-L29) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L12)

```diff
-       return Date.now() - performance.now()
+       Fm.clear();
+       for (const mm of bm) mm()
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L169` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L33-L34) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L169)

```diff
-       return "js" === mm ? Fm.jsClient : Fm.wasmClient
+       var xm, Qm, am;
+       return `${null!==(xm=mm.playerUrlId)&&void 0!==xm?xm:""}|${null!==(Qm=mm.playerLowerCaseName)&&void 0!==Qm?Qm:""}|${null!==(am=mm.achScope)&&void 0!==am?am:""}|${!0===mm.achAll}`
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L171-L192` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L36-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L36-L53) · [Before (L171-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L171-L192)

```diff
-     class Nm {
-       constructor() {
-         this.steps = new Dm(Bm, hm), this.events = new Dm(am.length, hm), this.frames = new Dm(km.length, hm), this.cameraSets = new Dm(Am.v, 256), this.changes = new Dm(lm.length, 256)
-       }
-     }
-     const sm = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(am.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(mm, Hm) {
-         this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Im(mm)) : Hm && this.allocate()
-       }
-       lockGained() {
- ... (6 more removed lines; see GitHub link above)
+     const um = new Set([420, 435]),
+       Pm = new WeakSet;
+     const tm = 1500;
+ 
+     function Jm(mm, xm) {
+       const Qm = Dm(xm),
+         am = Fm.get(Qm);
+       if ((null === am || void 0 === am ? void 0 : am.userContext) === mm) return am.response;
+       const Xm = async function(mm, xm) {
+         try {
+           return await mm()
+         } catch (am) {
+           var Qm;
+           if (!(am instanceof nm.d) || 429 !== am.httpCode) throw am;
+           if (await (0, gm.J)((0, Km.i)(Math.max(tm, null !== (Qm = am.retryAfterMs) && void 0 !== Qm ? Qm : 0))), !xm()) throw Pm.add(am), am;
+           return mm()
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L194-L196` → after: `L55-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L55-L67) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L194-L196)

```diff
-         mm[Hm + 6] !== Pm.ak && (null === (Um = this.rings) || void 0 === Um || Um.steps.push(mm, Hm))
-       }
-       cameraSet(mm, Hm) {
+         return (null === (mm = Fm.get(Qm)) || void 0 === mm ? void 0 : mm.response) === Xm
+       })).then((mm => function(mm) {
+         var xm, Qm;
+         return null === mm.achView ? mm : {
+           ...mm,
+           achReleasedScopes: null !== (xm = mm.achReleasedScopes) && void 0 !== xm ? xm : [],
+           achOwnAll: null !== (Qm = mm.achOwnAll) && void 0 !== Qm ? Qm : null
+         }
+       }(mm)));
+       return Fm.set(Qm, {
+         userContext: mm,
+         response: Xm
+       }), Xm.catch((mm => {
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L198-L283` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L69-L72) · [Before (L198-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L198-L283)

```diff
-         null === (Um = this.rings) || void 0 === Um || Um.cameraSets.push(mm, Hm)
-       }
-       mouseMove(mm, Hm) {
-         const Um = this.rings;
-         if (null === Um) return;
-         const dm = this.sample;
-         dm[0] = mm.timeStamp, dm[1] = performance.now(), dm[2] = mm.movementX, dm[3] = mm.movementY, dm[4] = Hm ? 1 : 0, Um.events.push(dm)
-       }
-       frame(mm, Hm, Um, dm) {
-         const xm = this.rings;
-         if (null === xm || dm === Lm.none) return;
-         const Am = this.sample;
-         Am[0] = performance.now(), Am[1] = mm, Am[2] = Hm, Am[3] = Um, Am[4] = dm, xm.frames.push(Am)
-       }
-       change(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (70 more removed lines; see GitHub link above)
+         ! function(mm) {
+           mm instanceof nm.d && um.has(mm.httpCode) || mm instanceof Error && Pm.has(mm) || (0, Ym.reportClientError)("uncaught", mm, `achievements_${(0,ym.f)(mm)}`)
+         }(mm), (null === (xm = Fm.get(Qm)) || void 0 === xm ? void 0 : xm.response) === Xm && Fm.delete(Qm)
+       })), Xm
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L446-L564` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L76-L79) · [Before (L446-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L446-L564)

```diff
-       const Hm = {
-         ...Dm.e[mm]
-       };
-       for (const Um of Object.keys(Pm[mm])) delete Hm[Um];
-       return Hm
-     }
- 
-     function Fm() {
-       var mm, Hm;
-       return null === (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.localPlayerAlive()) || void 0 === mm || mm
-     }
- 
-     function hm() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = (0, Am.h)()) || void 0 === Hm ? void 0 : Hm.localDeaths()) && void 0 !== mm ? mm : null
-     }
- ... (103 more removed lines; see GitHub link above)
+       return mm.urlId ? {
+         playerUrlId: mm.urlId
+       } : {
+         playerLowerCaseName: mm.name.toLowerCase()
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L569-L583` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L84) · [Before (L569-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L569-L583)

```diff
-       if (Dm) return !1;
-       switch (mm) {
-         case dm.ib.MouseDown:
-         case dm.ib.MouseUp:
-         case dm.ib.TouchStart:
-         case dm.ib.TouchEnd:
-         case dm.ib.TouchCancel:
-         case dm.ib.TouchButton:
-           return !0;
-         case dm.ib.KeyDown:
-         case dm.ib.KeyUp:
-           return 0 === (Hm & xm.g.Repeat) && !(0, Am.i)(document.activeElement);
-         default:
-           return !1
-       }
+       Jm(mm, Am(xm))
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L587-L635` → after: `L88-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L88-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/322.js#L88-L141) · [Before (L587-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/322.js#L587-L635)

```diff
-       Bm || (Bm = !0, queueMicrotask((() => {
-         Bm = !1, mm()
-       })))
-     }
-   },
-   45113: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     const dm = 2e3
-   },
-   45122: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Dm,
-       e: () => Am,
-       i: () => xm
- ... (33 more removed lines; see GitHub link above)
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, em.d)(), Xm = null === mm || void 0 === mm ? void 0 : mm.playerUrlId, Om = null === mm || void 0 === mm ? void 0 : mm.playerLowerCaseName, nm = null === mm || void 0 === mm ? void 0 : mm.achScope, gm = null === mm || void 0 === mm ? void 0 : mm.achAll, Ym = mm && Dm … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [ym, Fm] = (0, am.useState)(0);
+       return (0, am.useEffect)((() => {
+         const mm = () => {
+           Fm((mm => mm + 1))
+         };
+         return bm.add(mm), () => {
+           bm.delete(mm)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L2)

```diff
- export const ids = [323];
+ export const ids = [322, 323];
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   42927: (mm, Hm, Um) => {
+   44864: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L6)

```diff
-       showInterestPopup: () => Pm
+       e: () => Ym,
+       f: () => gm
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L13` → after: `L9-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L9-L298) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L8-L13)

```diff
-     Um(7753);
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(7755),
-       Dm = Um(7351),
-       Bm = Um(1361);
+     var am = Qm(5268),
+       Xm = Qm(1469),
+       Om = Qm(42456),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       return `AchievementDifficulty-${mm}`
+     }
+ 
+     function Ym(mm) {
+       let {
+         difficulty: xm,
+         labelShown: Qm = !0
+       } = mm;
+       const {
+         t: Ym
+ ... (274 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L16-L31` → after: `L301-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L301-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L301-L439) · [Before (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L16-L31)

```diff
-       const mm = {
-         saved: !1
-       };
-       return xm.NotificationProvider.showCustomPopup({
-         body: Hm => (0, Bm.jsx)(Lm, {
-           onSave: Um => {
-             mm.saved = !0, (0, Dm.r)(Um), Hm()
-           },
-           onSkip: Hm
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           mm.saved || (0, Dm.v)("popup")
-         }
+       const [mm, xm] = (0, am.useState)((() => Xm.achievementClientState.getSnapshot()));
+       return (0, am.useEffect)((() => (xm(Xm.achievementClientState.getSnapshot()), Xm.achievementClientState.subscribe((() => {
+         xm(Xm.achievementClientState.getSnapshot())
+       })))), []), mm
+     }
+     const Km = new class {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = mm, this.now = xm, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(mm) {
+         return this.listeners.add(mm), () => {
+           this.listeners.delete(mm)
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L35-L39` → after: `L443-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L443-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L443-L475) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L35-L39)

```diff
-     function Lm(mm) {
-       let {
-         onSave: Hm,
-         onSkip: Um
-       } = mm;
+     function tm(mm, xm, Qm) {
+       const am = Object.keys(xm.achievements).filter((mm => (0, Xm.cb)(xm.achievements[mm], Qm))).map((Qm => (0, gm.n)(mm, xm, Qm))).filter((mm => null !== mm.unlockedAt)),
+         nm = Object.keys(xm.counters).map((mm => ({
+           counter: mm,
+           ids: (0, Xm.J)(xm, mm)
+         })));
+       return (0, Om.d)(am, nm)
+     }
+ 
+     function Jm(mm, xm) {
+       const Qm = [],
+         am = [];
+       for (const Xm of mm.shown.sets) {
+         const nm = tm(mm, Xm, xm);
+         0 !== nm.length && ((0, Om.B)(Xm, xm) ? Qm.push(...nm) : am.push({
+           set: Xm,
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L41-L48` → after: `L477-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L477-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/323.js#L477-L839) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/323.js#L41-L48)

```diff
-         (0, Dm.n)()
-       }), []), (0, Bm.jsx)(Am.d, {
-         onSave: Hm,
-         onSkip: Um,
-         padDefaultFocus: !0
-       })
-     }
-   }
+         if (Om === Number.POSITIVE_INFINITY) return;
+         const mm = setTimeout((() => {
+           Qm(Date.now())
+         }), Math.min(Ym, Om - xm));
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [xm, Om]), xm
+     }
+   },
+   44884: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Jm,
+       G: () => Sm,
+       e: () => bm,
+       h: () => km,
+ ... (347 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L16` → after: `L4-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L4-L184) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L4-L16)

```diff
-   42961: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       PartyStripFigures: () => pm
-     });
-     var dm = Um(50),
-       xm = Um(7828),
-       Am = Um(40125),
-       Dm = Um(42969),
-       Bm = Um(42991),
-       Pm = Um(7819),
-       Lm = Um(42356),
-       Fm = Um(42369),
-       hm = Um(7824);
+   44573: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm
+     });
+     var am = Qm(1117),
+       Xm = Qm(857);
+ 
+     function Om() {
+       return Date.now() - performance.now()
+     }
+     class nm {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.longestRunMs = 0, this.longestRunWord = null, this.longestRunPartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Om(), this.focused = !0, this.blurred = !1, this.resumed = … [truncated]
+           for (const xm of mm) this.viewChanges.push([xm.time, xm.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (165 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L19` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L187) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L19)

```diff
-       return (0, Lm.e)(mm)
+       return "js" === mm ? Km.jsClient : Km.wasmClient
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L22-L82` → after: `L190-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L190-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L190-L302) · [Before (L22-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L22-L82)

```diff
-       constructor(mm, Hm, Um) {
-         this.container = mm, this.onDone = Um, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Rb = () => {
-           this.frame++;
-           let mm = !1,
-             Hm = 0;
-           if (this.keys.forEach(((Um, dm) => {
-               var xm;
-               if (void 0 !== hm.f.current().still(Um)) return;
-               Hm++;
-               const Am = function(mm, Hm, Um) {
-                 const dm = mm.getBoundingClientRect(),
-                   xm = dm.left + Hm * dm.width / Um,
-                   Am = dm.left + (Hm + 1) * dm.width / Um,
-                   Dm = (xm + Am) / 2;
-                 let Bm = null;
-                 for (const Rm of mm.querySelectorAll("canvas")) {
- ... (45 more removed lines; see GitHub link above)
+       constructor() {
+         this.steps = new nm(gm, ym), this.events = new nm(Fm.length, ym), this.frames = new nm(bm.length, ym), this.cameraSets = new nm(Om.t, 256), this.changes = new nm(Dm.length, 256)
+       }
+     }
+     const tm = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(Fm.length), this.startedClient = null, this.startedAtMs = 0
+       }
+       get client() {
+         return this.startedClient
+       }
+       start(mm, xm) {
+         this.startedClient = mm, this.startedAtMs = performance.now(), null !== this.rings ? this.change(um(mm)) : xm && this.allocate()
+       }
+       lockGained() {
+         this.allocate(), this.change(Km.lockGained)
+ ... (97 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L85-L96` → after: `L305-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L305-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L305-L508) · [Before (L85-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L85-L96)

```diff
-       const [Um, xm] = (0, dm.useState)(new Map), Am = (0, dm.useRef)(mm);
-       Am.current = mm;
-       const Dm = JSON.stringify(mm.map((mm => mm.name)));
-       return (0, dm.useEffect)((() => {
-         const mm = Am.current.map((mm => mm.name)).filter((mm => "" !== mm));
-         if (!Hm || 0 === mm.length) return;
-         const Um = new Set,
-           dm = (mm, Hm) => {
-             const dm = setTimeout((() => {
-               Um.delete(dm), Hm()
-             }), mm);
-             Um.add(dm)
+       return xm - am <= mm
+     }
+   },
+   44571: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => am
+     });
+     const am = {
+       stop: () => am,
+       fade: () => am,
+       rate: () => am,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => am,
+       fadeRelativeVolume: () => am,
+       setPannerAttr: () => am,
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L98-L111` → after: `L510-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L510-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L510-L546) · [Before (L98-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L98-L111)

```diff
-           Dm = mm => {
-             dm(2e4 + 2e4 * Math.random(), (() => {
-               const Hm = Am.current.find((Hm => Hm.name === mm));
-               if (void 0 === Hm) return;
-               if (document.hidden) return void Dm(mm);
-               const Um = (0, lm.Rb)(function(mm) {
-                 const Hm = (0, km.h)(mm.cosmetics.emote);
-                 return Hm.length > 0 ? Hm : Rm.e
-               }(Hm));
-               xm((Hm => new Map(Hm).set(mm, Um))), dm((0, Im.e)(Um) + 250, (() => {
-                 xm((Hm => {
-                   const Um = new Map(Hm);
-                   return Um.delete(mm), Um
-                 })), Dm(mm)
+           playEmote: mm => {
+             var xm;
+             null === (xm = (0, Om.g)()) || void 0 === xm || xm.send(gm.e.PlayEmote, (0, gm.S)({
+               tY: mm
+             }))
+           },
+           applyTemporaryThirdPerson: mm => {
+             var xm;
+             let {
+               durationMs: Qm
+             } = mm;
+             null === (xm = (0, Om.g)()) || void 0 === xm || xm.thirdPersonFor(Qm)
+           },
+           bindCustomButtonKeys: mm => {
+             var xm;
+             null === (xm = (0, Om.g)()) || void 0 === xm || xm.bindCustomButtonKeys(mm)
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L157-L179` → after: `L554-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L554-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L554-L641) · [Before (L157-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L157-L179)

```diff
-         }), [lm]),
-         pm = void 0 !== Lm,
-         Mm = Nm(Hm, !pm),
-         Km = (0, dm.useMemo)((() => void 0 === Mm ? Im : {
-           ...Im,
-           emotes: Mm
-         }), [Im, Mm]);
-       return (0, Bm.b)(Fm, Am.e, Km), (0, dm.useEffect)((() => {
-         var mm;
-         bm.current = !1, null === (mm = hm.current) || void 0 === mm || mm.call(hm, !1)
-       }), [Im]), (0, dm.useEffect)((() => {
-         if (!pm) return;
-         const mm = new am(Fm.current, Hm, Lm);
-         return bm.current && mm.drawn(), km.current = mm, () => {
-           mm.stop(), km.current = null
-         }
- ... (7 more removed lines; see GitHub link above)
+         },
+         queries: cm("queries"),
+         lookups: {
+           ...cm("lookups"),
+           cameraZoom: () => {
+             var mm, xm;
+             return null !== (mm = null === (xm = (0, Om.g)()) || void 0 === xm ? void 0 : xm.cameraZoom()) && void 0 !== mm ? mm : 0
+           }
+         }
+       }
+   },
+   44610: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km,
+       e: () => cm,
+       h: () => Ym
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L182-L261` → after: `L644-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L644-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/324.js#L644-L654) · [Before (L182-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/324.js#L182-L261)

```diff
-     });
-     var dm = Um(50),
-       xm = Um(6308);
- 
-     function Am(mm, Hm, Um) {
-       const Am = (0, dm.useRef)(null),
-         {
-           width: Dm,
-           height: Bm
-         } = (0, xm.e)(mm);
-       (0, dm.useEffect)((() => {
-         const Um = Hm(mm.current);
-         return Am.current = Um, () => {
-           Um.close(), Am.current = null
-         }
-       }), [mm, Hm]), (0, dm.useEffect)((() => {
- ... (64 more removed lines; see GitHub link above)
+     })
+   },
+   44584: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = 0;
+ 
+     function Xm(mm) {
+       return "__private_" + am++ + "_" + mm
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/325.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/325.js#L4-L6)

```diff
-   55361: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       PostMatchWinners: () => am
+   42505: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       showInterestPopup: () => Ym
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L65` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/325.js#L8-L31) · [Before (L8-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/325.js#L8-L65)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(40125),
-       Bm = Um(42969),
-       Pm = Um(42991),
-       Lm = Um(2755),
-       Fm = Um(10854),
-       hm = Um(10847),
-       bm = Um(1361);
-     const am = (0, dm.memo)((function(mm) {
-       var Hm, Um;
-       let {
-         view: xm
-       } = mm;
-       const am = (0, Lm.h)("players"),
- ... (42 more removed lines; see GitHub link above)
+     Qm(7767);
+     var am = Qm(54),
+       Xm = Qm(1805),
+       Om = Qm(7770),
+       nm = Qm(7392),
+       gm = Qm(1375);
+ 
+     function Ym() {
+       const mm = {
+         saved: !1
+       };
+       return Xm.NotificationProvider.showCustomPopup({
+         body: xm => (0, gm.jsx)(cm, {
+           onSave: Qm => {
+             mm.saved = !0, (0, nm.n)(Qm), xm()
+           },
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L114-L144` → after: `L35-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L35-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/325.js#L35-L46) · [Before (L114-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/325.js#L114-L144)

```diff
-     function Dm(mm, Hm, Um) {
-       return {
-         Cd: 3200,
-         loop: !0,
-         od: {
-           Root: {
-             timeline: [0, .5, 1].map((mm => ({
-               timeFraction: mm,
-               position: {
-                 ud: "catmull-rom-spline",
-                 point: [0, .5 === mm ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((mm => ({
- ... (15 more removed lines; see GitHub link above)
+     function cm(mm) {
+       let {
+         onSave: xm,
+         onSkip: Qm
+       } = mm;
+       return (0, am.useEffect)((() => {
+         (0, nm.m)()
+       }), []), (0, gm.jsx)(Om.d, {
+         onSave: xm,
+         onSkip: Qm,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L4-L179) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   42975: (mm, Hm, Um) => {
+   42543: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       PartyStripFigures: () => Jm
+     });
+     var am = Qm(54),
+       Xm = Qm(7844),
+       Om = Qm(39832),
+       nm = Qm(42546),
+       gm = Qm(42559),
+       Ym = Qm(7838),
+       cm = Qm(41957),
+       Km = Qm(41972),
+       ym = Qm(7842);
+ 
+     function em(mm) {
+       return (0, cm.c)(mm)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L7` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L181) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/326.js#L6-L7)

```diff
-       c: () => xm,
-       g: () => Am
+       b: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L9` → after: `L183-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L183-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L183-L211) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/326.js#L9)

```diff
-     const dm = new WeakMap;
+     var am = Qm(54),
+       Xm = Qm(6397);
+ 
+     function Om(mm, xm, Qm) {
+       const Om = (0, am.useRef)(null),
+         {
+           width: nm,
+           height: gm
+         } = (0, Xm.d)(mm);
+       (0, am.useEffect)((() => {
+         const Qm = xm(mm.current);
+         return Om.current = Qm, () => {
+           Qm.close(), Om.current = null
+         }
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L12-L87` → after: `L214-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L214-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L214-L251) · [Before (L12-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/326.js#L12-L87)

```diff
-       return dm.set(mm, Hm), mm
-     }
- 
-     function Am(mm) {
-       var Hm;
-       return null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : null
-     }
-   },
-   42983: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Bm
-     });
-     let dm = function(mm) {
-         return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
-       }({}),
-       xm = function(mm) {
- ... (60 more removed lines; see GitHub link above)
+       let [Qm, am, Xm] = mm;
+       return [0, .5, 1].map((mm => ({
+         timeFraction: mm,
+         rotation: {
+           Bm: "catmull-rom-spline",
+           point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
+         }
+       })))
+     }
+ 
+     function nm(mm, xm, Qm) {
+       return {
+         Um: 3200,
+         loop: !0,
+         wm: {
+           Root: {
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L90-L316` → after: `L254-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L254-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/326.js#L254-L261) · [Before (L90-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/326.js#L90-L316)

```diff
-         const Am = [];
-         for (let Lm = 0; Lm < xm.length; Lm++) {
-           var Dm, Bm, Pm;
-           const mm = xm[Lm],
-             Hm = null !== (Dm = xm[Lm - 1]) && void 0 !== Dm ? Dm : mm,
-             dm = null !== (Bm = xm[Lm + 1]) && void 0 !== Bm ? Bm : mm,
-             Fm = null !== (Pm = xm[Lm + 2]) && void 0 !== Pm ? Pm : dm;
-           Am.push({
-             ...mm,
-             ...Um(Hm.post, Hm.timeFraction, mm.post, mm.timeFraction, dm.pre, dm.timeFraction, Fm.pre, Fm.timeFraction)
-           })
-         }
-         return Am
-       }
-       createAnimationFrameWithoutPrecomputes(mm, Hm, Um) {
-         let dm, xm, Am = null;
- ... (211 more removed lines; see GitHub link above)
+       }
+     }
+     const gm = nm([0, 0, 0], [0, 0, 0], .07),
+       Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
+       cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
+       em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   43003: (mm, Hm, Um) => {
+   55065: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       PostMatchWinners: () => Fm
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(39832),
+       gm = Qm(42546),
+       Ym = Qm(42559),
+       cm = Qm(2762),
+       Km = Qm(10845),
+       ym = Qm(10837),
+       em = Qm(1375);
+     const Fm = (0, am.memo)((function(mm) {
+       var xm, Qm;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L71) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/327.js#L6)

```diff
-       settleGuestBackupConflict: () => am
+       b: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L34` → after: `L73-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L73-L85) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/327.js#L8-L34)

```diff
-     var dm = Um(1176),
-       xm = Um(2629),
-       Am = Um(1607),
-       Dm = Um(2392),
-       Bm = Um(14),
-       Pm = Um(3108),
-       Lm = Um(1478),
-       Fm = Um(1104),
-       hm = Um(1385),
-       bm = Um(3121);
-     async function am() {
-       try {
-         await Dm.d;
-         const Hm = await hm.userContextManager.getCurrentUserContext(),
-           Um = Fm.e.heldConflict();
-         if (null === Um) return;
- ... (11 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(6397);
+ 
+     function Om(mm, xm, Qm) {
+       const Om = (0, am.useRef)(null),
+         {
+           width: nm,
+           height: gm
+         } = (0, Xm.d)(mm);
+       (0, am.useEffect)((() => {
+         const Qm = xm(mm.current);
+         return Om.current = Qm, () => {
+           Qm.close(), Om.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L36-L39` → after: `L87-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L87-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L87-L141) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/327.js#L36-L39)

```diff
-         await async function(mm, Hm) {
-           if ("reason" in Hm) {
-             var Um;
-             return "hasProgress" === Hm.reason && (null === (Um = Fm.e.heldConflict()) || void 0 === Um ? void 0 : Um.pageAccountId) !== mm.pageAccountId ? void Rm("held", mm) : (await Fm.e.settle(), void Rm("hasProgress" === Hm.reason ? "Gh" : Hm.reason, mm))
+       }), [mm, xm]), (0, am.useEffect)((() => {
+         nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
+       }), [nm, gm]), (0, am.useEffect)((() => {
+         Om.current.show(Qm)
+       }), [Qm])
+     }
+   },
+   42546: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => ym,
+       h: () => Ym
+     });
+     var am = Qm(42556),
+       Xm = Qm(42552);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L41-L56` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L143) · [Before (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/327.js#L41-L56)

```diff
-           if (!km(await hm.userContextManager.getCurrentUserContext(), mm)) return void Rm("held", mm);
-           const {
-             backup: dm
-           } = mm;
-           Rm("yielded", mm);
-           const {
-             gameAccountReleased: xm
-           } = Hm, Am = await (0, bm.h)(dm, {
-             leftKeepsGameAccount: !xm,
-             gameAccountReleased: xm
-           });
-           if (Am !== dm.accountId) return void console.error(`The app's guest backup gave the device ${dm.accountId}, but it signed in as ${Am}`);
-           (0, Pm.h)(await hm.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Um, dm)
-       } catch (mm) {
-         console.error("Failed to settle the app's guest backup's conflict:", mm)
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L59-L80` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/327.js#L146-L151) · [Before (L59-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/327.js#L59-L80)

```diff
- 
-     function km(mm, Hm) {
-       let {
-         whamm: Um,
-         type: Am
-       } = mm;
-       return Um === Hm.pageAccountId && null !== Am && (Am === dm.b.ANONYMOUS || (0, xm.b)(Am)) && !(0, Bm.e)(Bm.d.get("gameState"))
-     }
- 
-     function Rm(mm, Hm) {
-       let {
-         unread: Um,
-         pageAccountId: dm,
-         backup: xm
-       } = Hm;
-       (0, Am.logClientLineFromEveryPage)("guest_backup_conflict", {
- ... (6 more removed lines; see GitHub link above)
+     const gm = nm([0, 0, 0], [0, 0, 0], .07),
+       Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
+       cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
+       em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L4-L9)

```diff
-   44886: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       reportLowDroppedToClassic: () => am,
-       reportShaderPackCouldntRun: () => hm,
-       reportShaderPackFailedInGame: () => bm,
-       reportShaderPackSession: () => km
+   42552: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L11-L59` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L9-L15) · [Before (L11-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L11-L59)

```diff
-     var dm = Um(454),
-       xm = Um(906),
-       Am = Um(1976),
-       Dm = Um(2483),
-       Bm = Um(1988),
-       Pm = Um(43027),
-       Lm = Um(1197),
-       Fm = Um(43023);
- 
-     function hm(mm) {
-       (0, Dm.reportClientError)("matchmake_failed", mm, dm.n[dm.n.SHADER_PACK])
-     }
- 
-     function bm() {
-       hm("shaderPack:failedToCompile"), Fm.shaderPackPage.loadActivePreset().then((async mm => {
-         if (null !== mm && void 0 !== mm && mm.presetCopy) {
- ... (33 more removed lines; see GitHub link above)
+     const am = new WeakMap;
+ 
+     function Xm(mm, xm) {
+       return am.set(mm, xm), mm
+     }
+ 
+     function Om(mm) {
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L61-L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L17) · [Before (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L61-L69)

```diff
-       const dm = null === (Um = await Fm.shaderPackPage.preload()) || void 0 === Um ? void 0 : Um.listing,
-         Dm = (0, Pm.d)();
-       dm && null !== Dm && await Bm.d.reportShaderPackSession(mm, {
-         packId: dm.packId,
-         sourceHash: dm.sourceHash,
-         game: (0, Am.g)(Hm, xm.H, "other"),
-         playSessionId: Dm,
-         visitSessionId: (0, Lm.f)()
-       })
+       return null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L72` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L20) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L72)

```diff
-   43027: (mm, Hm, Um) => {
+   42556: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L74-L77` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L22) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L74-L77)

```diff
-       d: () => bm,
-       f: () => Fm,
-       h: () => am,
-       k: () => hm
+       b: () => gm
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L79-L113` → after: `L24-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L24-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L24-L197) · [Before (L79-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L79-L113)

```diff
-     var dm = Um(151),
-       xm = Um(1111),
-       Am = Um(1200),
-       Dm = Um(25);
-     const Bm = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       Pm = "playSessionGameNameWithVariation",
-       Lm = "wasMatchmakePlayer";
- 
-     function Fm() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i;
-       (0, Am.f)(mm, Bm)
-     }
- ... (19 more removed lines; see GitHub link above)
+     let am = function(mm) {
+         return mm[mm.Linear = 0] = "Linear", mm[mm.CatmullRomSpline = 1] = "CatmullRomSpline", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.NoLoop = 0] = "NoLoop", mm[mm.LoopOnLastFrame = 1] = "LoopOnLastFrame", mm[mm.HoldOnLastFrame = 2] = "HoldOnLastFrame", mm
+       }({});
+     var Om = Qm(135),
+       nm = Qm(2651);
+ 
+     function gm(mm) {
+       if ("Um" in mm) return om.createAnimationScript(mm);
+       return new cm(mm).createAnimationScript()
+     }
+     class Ym {
+       createAnimationScript(mm) {
+         const {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L115-L126` → after: `L199-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L199-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/328.js#L199-L316) · [Before (L115-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/328.js#L115-L126)

```diff
-       let bm;
-       return bm = null !== Um && null !== Fm && (0, Am.e)(Hm, Bm) && function(mm, Hm, Um) {
-           const xm = (0, dm.Db)(mm),
-             Am = (0, dm.Db)(Hm),
-             Dm = (0, dm.xb)(mm),
-             Bm = (0, dm.xb)(Hm);
-           return !(xm !== Am || !Um) || xm === Am && Dm === Bm
-         }(Fm, mm, hm) ? Um : (0, xm.e)(), (0, Am.h)(Hm, Bm, bm), Hm.setItem(Pm, mm),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.i).removeItem(Lm)
-         }(Hm), bm
-     }
+         const Om = [];
+         for (let cm = 0; cm < Xm.length; cm++) {
+           var nm, gm, Ym;
+           const mm = Xm[cm],
+             xm = null !== (nm = Xm[cm - 1]) && void 0 !== nm ? nm : mm,
+             am = null !== (gm = Xm[cm + 1]) && void 0 !== gm ? gm : mm,
+             Km = null !== (Ym = Xm[cm + 2]) && void 0 !== Ym ? Ym : am;
+           Om.push({
+             ...mm,
+             ...Qm(xm.post, xm.timeFraction, mm.post, mm.timeFraction, am.pre, am.timeFraction, Km.pre, Km.timeFraction)
+           })
+         }
+         return Om
+       }
+       createAnimationFrameWithoutPrecomputes(mm, xm, Qm) {
+         let am, Xm, Om = null;
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L138` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/329.js#L4-L138)

```diff
-   54940: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CLASSIC_MAX_PLAYERS: () => zm.e,
-       DOCS_AGENT_PART_CHARS: () => SH.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => SH.f,
-       DOCS_LLMS_TXT_PATH: () => SH.g,
-       DOCS_LLMS_TXT_URL: () => SH.i,
-       DOCS_SLUG_PATTERN: () => SH.j,
-       ROOT_LLMS_TXT_PATH: () => SH.n,
-       allGamemodeSettings: () => dm.b,
-       arcadeModeStaticConfig: () => lm.b,
-       arenaStaticConfig: () => PH,
-       backroomsStaticConfig: () => BH.b,
-       battleBoxStaticConfig: () => bH,
-       bedwarsStaticConfig: () => Cm.b,
-       bloxdAggregatorConfig: () => Pm.e,
- ... (119 more removed lines; see GitHub link above)
+   42565: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       settleGuestBackupConflict: () => Fm
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L140-L421` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L8-L57) · [Before (L140-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/329.js#L140-L421)

```diff
-     var dm = Um(121),
-       xm = Um(1279),
-       Am = Um(43047),
-       Dm = Um(1291),
-       Bm = Um(1306),
-       Pm = Um(1288),
-       Lm = Um(1272),
-       Fm = Um(1285),
-       hm = Um(1263),
-       bm = Um(1257),
-       am = Um(497),
-       km = Um(526),
-       Rm = Um(503),
-       lm = Um(507),
-       Im = Um(512),
-       Nm = Um(518),
- ... (266 more removed lines; see GitHub link above)
+     var am = Qm(1165),
+       Xm = Qm(2632),
+       Om = Qm(1595),
+       nm = Qm(2361),
+       gm = Qm(16),
+       Ym = Qm(3077),
+       cm = Qm(1485),
+       Km = Qm(1102),
+       ym = Qm(1397),
+       em = Qm(3097);
+     async function Fm() {
+       try {
+         await nm.d;
+         const xm = await ym.userContextManager.getCurrentUserContext(),
+           Qm = Km.c.heldConflict();
+         if (null === Qm) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L424-L425` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L60-L65) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/329.js#L424-L425)

```diff
-     function nH(mm) {
-       return mm.map((mm => `<p>${(0,jH.g)(mm)}</p>`)).join("")
+     function bm(mm, xm) {
+       let {
+         whamm: Qm,
+         type: Om
+       } = mm;
+       return Qm === xm.pageAccountId && null !== Om && (Om === am.b.ANONYMOUS || (0, Xm.e)(Om)) && !(0, gm.i)(gm.e.get("gameState"))
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L428-L469` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/329.js#L68-L79) · [Before (L428-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/329.js#L428-L469)

```diff
-     function oH(mm) {
-       return `<ul>${mm.map((mm=>`<li>${mm}</li>`)).join("")}</ul>`
-     }
- 
-     function zH(mm) {
-       return oH(mm.map(jH.g))
-     }
- 
-     function JH(mm, Hm) {
-       return oH(mm.similarGames.map((mm => {
-         var Um, xm;
-         const Am = null !== (Um = null === (xm = ZH.b[mm]) || void 0 === xm ? void 0 : xm.name) && void 0 !== Um ? Um : Hm(dm.b[mm].title);
-         return `<a href="${(0,jH.g)((0,jH.z)(mm))}">${(0,jH.g)(Am)}</a>`
-       })))
-     }
-     async function uH(mm, Hm) {
- ... (26 more removed lines; see GitHub link above)
+     function Vm(mm, xm) {
+       let {
+         unread: Qm,
+         pageAccountId: am,
+         backup: Xm
+       } = xm;
+       (0, Om.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: mm,
+         unread: Qm ? "1" : "0",
+         page: am,
+         backup: Xm.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   44063: (mm, Hm, Um) => {
+   44522: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L6)

```diff
-       default: () => fm
+       reportLowDroppedToClassic: () => Fm,
+       reportShaderPackCouldntRun: () => ym,
+       reportShaderPackFailedInGame: () => em,
+       reportShaderPackSession: () => bm
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L66` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L11-L18) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L8-L66)

```diff
-     Um(10243);
-     var dm = Um(50),
-       xm = Um(44070),
-       Am = Um(44318),
-       Dm = Um(44453),
-       Bm = Um(44478),
-       Pm = Um(44484),
-       Lm = Um(44561),
-       Fm = Um(44564),
-       hm = Um(44568),
-       bm = Um(44611),
-       am = (Um(44619), Um(780)),
-       km = Um(911),
-       Rm = Um(1471),
-       lm = Um(14),
-       Im = Um(6308),
- ... (43 more removed lines; see GitHub link above)
+     var am = Qm(433),
+       Xm = Qm(896),
+       Om = Qm(1985),
+       nm = Qm(2469),
+       gm = Qm(1994),
+       Ym = Qm(42596),
+       cm = Qm(1189),
+       Km = Qm(42585);
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L69-L249` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L21-L35) · [Before (L69-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L69-L249)

```diff
-       let {
-         heatmap: Hm,
-         scale: Um,
-         fullyOpaqueFrom: om,
-         bounds: em,
-         fitBounds: Sm,
-         schematic: rm,
-         controls: gm,
-         onStepTime: ym,
-         onShowAllTime: Em,
-         onTogglePlaying: Vm,
-         getReadout: Om = null
-       } = mm;
-       const {
-         t: fm
-       } = (0, Rm.I)(), {
- ... (165 more removed lines; see GitHub link above)
+       (0, nm.reportClientError)("matchmake_failed", mm, am.k[am.k.SHADER_PACK])
+     }
+ 
+     function em() {
+       ym("shaderPack:failedToCompile"), Km.shaderPackPage.loadActivePreset().then((async mm => {
+         if (null !== mm && void 0 !== mm && mm.presetCopy) {
+           const {
+             turnOffFailedPreset: xm
+           } = await Qm.e(203).then((() => Qm(11086)));
+           await xm(mm.presetCopy)
+         } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: mm
+           } = await Promise.resolve().then((() => Qm(6511)));
+           mm()
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L251-L255` → after: `L37-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L37-L53) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L251-L255)

```diff
-         return hH.current = Hm, Hm.engine.runRenderLoop((() => {
-           const mm = Hm.camera;
-           mm.fov !== Hm.targetFieldOfView && (mm.fov += (Hm.targetFieldOfView - mm.fov) * (mm.fov > Hm.targetFieldOfView ? .3 : .2), Math.abs(Hm.targetFieldOfView - mm.fov) < 5e-4 && (mm.fov = Hm.targetFieldOfView), Hm.needsRender = !0), Hm.needsRender && (Hm.xx.render(), Hm.need … [truncated]
-         })), () => {
-           hH.current = null, Hm.engine.dispose()
+       })).catch((mm => {
+         console.error("Failed to turn off the shader pack preset", mm)
+       }))
+     }
+ 
+     function Fm() {
+       ym("shaderPack:lowDroppedToClassic"), Km.shaderPackPage.loadActivePreset().then((async mm => {
+         if (null !== mm && void 0 !== mm && mm.presetCopy) {
+           const {
+             turnOffFailedPreset: xm
+           } = await Qm.e(203).then((() => Qm(11086)));
+           await xm(mm.presetCopy)
+         } else if (null !== mm && void 0 !== mm && mm.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowDroppedOnGl: mm
+           } = await Promise.resolve().then((() => Qm(6511)));
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L257-L447` → after: `L55-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L55-L68) · [Before (L257-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L257-L447)

```diff
-       }), []), (0, dm.useEffect)((() => {
-         const mm = FH.current;
-         if (!mm) return;
-         const Hm = () => {
-             sH.current = !1, lH(document.pointerLockElement === mm)
-           },
-           Um = () => {
-             sH.current && (sH.current = !1, NH(!1))
-           },
-           dm = Hm => {
-             const Um = !SH.current.canLock && document.activeElement === mm && 0 !== (1 & Hm.buttons);
-             if (document.pointerLockElement !== mm && !Um) return;
-             const dm = SH.current.mouseSensitivity * Qm.h;
-             tH((mm => function(mm, Hm, Um) {
-               const dm = 2 * Math.PI;
-               return {
- ... (175 more removed lines; see GitHub link above)
+       })).catch((mm => {
+         console.error("Failed to turn off the Low WebGL2 dropped", mm)
+       }))
+     }
+     async function bm(mm, xm) {
+       var Qm;
+       const am = null === (Qm = await Km.shaderPackPage.preload()) || void 0 === Qm ? void 0 : Qm.listing,
+         nm = (0, Ym.e)();
+       am && null !== nm && await gm.b.reportShaderPackSession(mm, {
+         packId: am.packId,
+         sourceHash: am.sourceHash,
+         game: (0, Om.i)(xm, Xm.K, "other"),
+         playSessionId: nm,
+         visitSessionId: (0, cm.g)()
```

#### 7. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L452-L772` → after: `L106-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L106-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/330.js#L106-L125) · [Before (L452-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/330.js#L452-L772)

```diff
-       let {
-         heading: Hm,
-         pitch: Um,
-         onViewFrom: xm,
-         onTurn: Am,
-         onFlip: Dm
-       } = mm;
-       const {
-         t: Bm
-       } = (0, Rm.I)(), Pm = (0, dm.useRef)(null), Lm = HH({
-         heading: Hm,
-         pitch: Um
-       }), Fm = UH(Hm), hm = FH(Lm, Fm), bm = ym + Em + 2, am = gm.flatMap((mm => [1, -1].map((Hm => {
-         const Um = PH(mm.direction, Hm);
-         return {
-           ...mm,
- ... (305 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.i;
+       const Qm = (0, Om.c)(xm, gm),
+         Km = function(mm) {
+           const xm = mm.getItem(Ym);
+           return "string" !== typeof xm ? null : xm
+         }(xm),
+         ym = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).getItem(cm)
+         }(xm);
+       let em;
+       return em = null !== Qm && null !== Km && (0, Om.e)(xm, gm) && function(mm, xm, Qm) {
+           const Xm = (0, am.qb)(mm),
+             Om = (0, am.qb)(xm),
+             nm = (0, am.ob)(mm),
+             gm = (0, am.ob)(xm);
+           return !(Xm !== Om || !Qm) || Xm === Om && nm === gm
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L178` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L4-L178)

```diff
-   44798: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       d: () => xm
-     });
-     const dm = "The world isn't loaded, so no blocks can be seen.",
-       xm = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43411: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Km,
-       f: () => Mm
-     });
-     var dm = Um(4781),
-       xm = Um(1934),
-       Am = Um(50),
- ... (159 more removed lines; see GitHub link above)
+   54674: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L180` → after: `L6-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L6-L138) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L180)

```diff
-       startWasmPadGameplay: () => OH
+       CLASSIC_MAX_PLAYERS: () => Um.e,
+       DOCS_AGENT_PART_CHARS: () => Bx.e,
+       DOCS_LLMS_FULL_TXT_PATH: () => Bx.i,
+       DOCS_LLMS_TXT_PATH: () => Bx.j,
+       DOCS_LLMS_TXT_URL: () => Bx.m,
+       DOCS_SLUG_PATTERN: () => Bx.p,
+       ROOT_LLMS_TXT_PATH: () => Bx.t,
+       allGamemodeSettings: () => am.c,
+       arcadeModeStaticConfig: () => Dm.c,
+       arenaStaticConfig: () => Yx,
+       backroomsStaticConfig: () => gx.e,
+       battleBoxStaticConfig: () => yx,
+       bedwarsStaticConfig: () => Gm.b,
+       bloxdAggregatorConfig: () => Ym.d,
+       bloxdPreprodAggregatorConfig: () => cm.e,
+       bloxdStagingAggregatorConfig: () => Km.c,
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L182-L242` → after: `L140-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L140-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L140-L195) · [Before (L182-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L182-L242)

```diff
-     var dm = Um(13764);
-     var xm = Um(17),
-       Am = Um(13655),
-       Dm = Um(13666),
-       Bm = Um(13023),
-       Pm = Um(13063),
-       Lm = Um(13035),
-       Fm = Um(12994);
-     class hm {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(mm, Hm, Um) {
-         const dm = (0, Fm.i)(mm, Hm.lookDeadzone);
-         if (Math.hypot(dm.x, dm.y) < .9 || Math.abs(dm.x) < Math.abs(dm.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Um);
- ... (45 more removed lines; see GitHub link above)
+     var am = Qm(110),
+       Xm = Qm(1295),
+       Om = Qm(42615),
+       nm = Qm(1312),
+       gm = Qm(1330),
+       Ym = Qm(1303),
+       cm = Qm(1288),
+       Km = Qm(1299),
+       ym = Qm(1282),
+       em = Qm(1274),
+       Fm = Qm(470),
+       bm = Qm(493),
+       Vm = Qm(472),
+       Dm = Qm(476),
+       um = Qm(483),
+       Pm = Qm(487),
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L244-L246` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L197-L207) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L244-L246)

```diff
-         emoteWheel: Am.e,
-         quickChatWheel: pm.b,
-         actionWheel: Mm.p
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L248-L291` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L209-L221) · [Before (L248-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L248-L291)

```diff
-       Qm = Object.keys(Km),
-       qm = "dead",
-       cm = mm => (0, km.t)().includes(mm),
-       Xm = [{
-         isOpen: Am.g,
-         openButton: () => (0, Bm.g)("emoteWheel"),
-         aim: mm => {
-           xm.l.Oh("emoteWheelPadAim", mm)
-         },
-         commit: mm => {
-           xm.l.Oh("requestEmoteWheelPadCommit", mm)
-         },
-         close: () => {
-           xm.l.Oh("requestEmoteWheelClose")
-         }
-       }, {
- ... (28 more removed lines; see GitHub link above)
+       vx = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L293-L343` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L223-L232) · [Before (L293-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L293-L343)

```diff
-       jm = mm => (0, Bm.H)(mm.openButton()),
-       Zm = (mm, Hm) => !(0, Fm.B)(mm.frame.values, Hm);
-     var Cm = Um(14),
-       nm = Um(2179),
-       om = Um(7272),
-       zm = Um(13564),
-       Jm = Um(13071),
-       um = Um(1867),
-       Tm = Um(2321),
-       em = Um(13519),
-       Sm = Um(13677),
-       rm = Um(2704),
-       gm = Um(13610),
-       ym = Um(13606),
-       Em = Um(13573);
-     class Vm {
- ... (35 more removed lines; see GitHub link above)
+       cx = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L473-L474` → after: `L235-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L235-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/331.js#L235-L251) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/331.js#L473-L474)

```diff
-         running: !1,
-         latchedAtMs: -1 / 0
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+         },
+ ... (1 more added lines; see GitHub link above)
```
