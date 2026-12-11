# Changed — Bundle Modifications Report (Part 046 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `46 / 117` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 045](part-045.md) · [Part 047 →](part-047.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 44. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L778-L804` → after: `L737-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L737-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L737-L860) · [Before (L778-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L778-L804)

```diff
-       merge() {
-         const ff = function(ff) {
-           const tf = [];
-           let If = !1;
-           for (const bf of ff) {
-             const ff = tf.at(-1);
-             if (null === bf.telemetry) {
-               If = !1;
-               continue
-             }
-             const ef = ct(bf.telemetry, bf.chunk);
-             void 0 !== ff && If && bf.chunk.startMs <= ff.endMs + 1e3 ? (ff.telemetry.push(ef), ff.endMs = bf.chunk.endMs) : (tf.push({
-               telemetry: [ef],
-               endMs: bf.chunk.endMs
-             }), If = !0)
-           }
- ... (11 more removed lines; see GitHub link above)
+       applyChunkIds(xx, Ex) {
+         return xx.map((xx => (xx.filename && Ex && (xx.chunk_id = Ex[xx.filename]), xx)))
+       }
+       applyCoercers(xx, Ex) {
+         for (const Hx of this.coercers)
+           if (Hx.match(xx)) return Hx.coerce(xx, Ex);
+         return this.coerceFallback(Ex)
+       }
+       applyModifiers(xx) {
+         var Ex = this;
+         return eH((function*() {
+           let Hx = xx;
+           for (const xx of Ex.modifiers) Hx = yield xx(Hx);
+           return Hx
+         }))()
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L806-L814` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L862-L885) · [Before (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L806-L814)

```diff
-             of ff.events) "hidden" === Lf && null === bf ? bf = ef : "visible" === Lf && null !== bf && (If.push({
-             startMs: bf,
-             endMs: ef
-           }), bf = null);
-           return null !== bf && If.push({
-             startMs: bf,
-             endMs: tf
-           }), Pf(If)
-         }(ff.telemetry, ff.endMs)))
+             return dr(dr({}, jx), {}, {
+               errors: Sx
+             })
+           },
+           px = function(Hx) {
+             let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return dr(dr({}, Ex), {}, {
+               syntheticException: 0 == Hx ? Ex.syntheticException : void 0,
+               mechanism: 0 == Hx ? xx : {},
+               apply(xx) {
+                 const Ex = Tx(xx, Hx, Kx + 1);
+                 if (!Ex) throw cx;
+                 return Ex
+               },
+               next: xx => Tx(xx, Hx + 1)
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L819-L825` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L951-L965) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L819-L825)

```diff
-       return {
-         inputRecorded: ff.some((ff => ff.keys.length > 0)),
-         frames: ff.flatMap((ff => ff.frames)),
-         states: ff.flatMap((ff => ff.states)),
-         events: ff.flatMap((ff => ff.events)),
-         actions: ff.flatMap((ff => ff.actions)),
-         keys: ff.flatMap((ff => ff.keys))
+       for (let Ex = 1; 10 >= Ex; Ex++) {
+         const Hx = xx.length - 2 * Ex;
+         if (0 > Hx) break;
+         let Kx = !0;
+         for (let rx = 0; Ex > rx; rx++)
+           if (!kr(xx[Hx + rx], xx[Hx + Ex + rx])) {
+             Kx = !1;
+             break
+           } if (Kx) {
+           for (let Kx = 0; Ex > Kx; Kx++) xx[Hx + Kx] = xx[Hx + Ex + Kx];
+           return xx.length = Hx + Ex, {
+             start: Hx,
+             length: Ex
+           }
+         }
```

#### 47. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L830-L839` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L970-L972) · [Before (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L830-L839)

```diff
-       const {
-         actions: If
-       } = ff;
-       return !ff.inputRecorded || If.length > 0 && If[0].atMs <= tf.startMs + 1 ? ff : {
-         ...ff,
-         actions: [{
-           atMs: tf.startMs,
-           bits: 0
-         }, ...If]
-       }
+       const Hx = Ex.start + Ex.length,
+         Kx = mr(xx, Ex);
+       Kx && xx.splice(Hx + Kx === xx.length ? Hx : Ex.start, Kx)
```

#### 48. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L843-L850` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L976-L978) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L843-L850)

```diff
-       const If = ff.actions.at(-1);
-       return void 0 === If || 0 === If.bits ? ff : {
-         ...ff,
-         actions: [...ff.actions, {
-           atMs: tf,
-           bits: 0
-         }]
-       }
+       let Hx = Ex.start;
+       for (; Hx > 0 && kr(xx[Hx - 1], xx[Hx - 1 + Ex.length]);) Hx--;
+       return Ex.start - Hx
```

#### 49. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L853-L863` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L981-L985) · [Before (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L853-L863)

```diff
-     function Dt(ff) {
-       return ff.flatMap((ff => {
-         let {
-           sequence: tf,
-           url: If
-         } = ff;
-         return void 0 === tf || void 0 === If ? [] : [{
-           sequence: tf,
-           url: If
-         }]
-       }))
+     function mr(xx, Ex) {
+       const Hx = Ex.start + Ex.length;
+       let Kx = Hx;
+       for (; xx.length > Kx && kr(xx[Kx], xx[Kx - Ex.length]);) Kx++;
+       return Kx - Hx
```

#### 50. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L867` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L989-L992) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L867)

```diff
-       return ff < tf.startMs ? tf.startMs - ff : ff > tf.endMs ? 2 * (ff - tf.endMs) : 0
+       const Hx = Ex[0];
+       let Kx = xx.length - (Hx ? er(xx, Hx) : 0);
+       for (const rx of Ex) Kx -= mr(xx, rx);
+       return Kx
```

#### 51. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L869-L900` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L994-L999) · [Before (L869-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L869-L900)

```diff
-     class ut {
-       constructor(ff, tf, If, bf) {
-         this.data = ff, this.domClock = tf, this.timeline = If, this.options = bf, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Et(ff.telemetryChunks, bf.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), bf.onTelemetryFailed, bf.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
-       }
-       get frames() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Or(xx, Ex, Hx) {
+       for (let Kx = 0; xx.length > Kx; Kx++) {
+         const rx = xx[(Ex + Kx) % xx.length],
+           vx = xx[(Hx + Kx) % xx.length];
+         if (rx !== vx) return vx > rx
```

#### 52. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L902-L903` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1001-L1093) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L902-L903)

```diff
-       isHiddenAt(ff) {
-         return this.telemetry.hiddenRanges.some(Xt(ff))
+       return !1
+     }
+     var Wr = class {
+         match(xx) {
+           return this.isDOMException(xx) || this.isDOMError(xx)
+         }
+         coerce(xx, Ex) {
+           const Hx = AH(xx.stack);
+           return {
+             type: this.getType(xx),
+             value: this.getValue(xx),
+             stack: Hx ? xx.stack : void 0,
+             cause: xx.cause ? Ex.next(xx.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L905-L906` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1095-L1103) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L905-L906)

```diff
-       isVideoGapAt(ff) {
-         return this.videoGapRanges.some(Xt(ff))
+       coerce(xx, Ex) {
+         var Hx;
+         const [Kx, rx] = this.getInfos(xx);
+         return {
+           type: null != Kx ? Kx : "Error",
+           value: null != rx ? rx : xx,
+           stack: null === (Hx = Ex.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L908-L960` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1105-L1109) · [Before (L908-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L908-L960)

```diff
-       rebuild() {
-         const ff = this.telemetry.telemetry,
-           tf = this.telemetry.hiddenRanges;
-         var If, bf;
-         this.videoGapRanges = gf(ff.frames, this.data.videoSegments, tf), null !== this.activity && (If = this.activity.hidden, bf = tf, If.length === bf.length && If.every(((ff, tf) => ff.startMs === bf[tf].startMs && ff.endMs === bf[tf].endMs))) || (this.activity = {
-           hidden: tf,
-           zD: It(this.data.domEvents, this.domClock, tf)
-         }), this.inactiveRangeList = function(ff, tf, If, bf) {
-           const ef = [...tf];
-           if (ff.length > 0) {
-             let tf = If.startMs;
-             for (const Lf of [...ff, {
-                 startMs: If.endMs,
-                 endMs: If.endMs
-               }]) {
-               const ff = Lf.startMs - 1e3;
- ... (37 more removed lines; see GitHub link above)
+       getInfos(xx) {
+         let Ex = "Error",
+           Hx = xx;
+         const Kx = xx.match(Nr);
+         return Kx && (Ex = Kx[1], Hx = Kx[2]), [Ex, Hx]
```

#### 55. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L962` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1111-L1112) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L962)

```diff
-     }
+     };
+     const sr = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 56. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L965` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1115-L1122) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L965)

```diff
-       return tf => ff >= tf.startMs && ff < tf.endMs
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Hx = Object.keys(xx);
+       if (Hx.sort(), !Hx.length) return "[object has no keys]";
+       for (let Kx = Hx.length; Kx > 0; Kx--) {
+         const xx = Hx.slice(0, Kx).join(", ");
+         if (Ex >= xx.length) return Kx === Hx.length ? xx : xx.length > Ex ? `${xx.slice(0,Ex)}...` : xx
+       }
+       return ""
```

#### 57. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L967-L976` → after: `L1124-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1124-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1124-L1136) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L967-L976)

```diff
-     class ot {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (ff, tf, If) => {
-             let {
-               replayer: bf
-             } = If;
-             this.record(ff), tf && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(bf)
-             })))
+     var Ev = class {
+         match(xx) {
+           return "object" == typeof xx && null !== xx
+         }
+         coerce(xx, Ex) {
+           var Hx, Kx;
+           const rx = this.getErrorPropertyFromObject(xx);
+           return rx ? Ex.apply(rx) : {
+             type: this.getType(xx),
+             value: this.getValue(xx),
+             stack: null !== (Hx = this.getStack(xx)) && void 0 !== Hx ? Hx : null === (Kx = Ex.syntheticException) || void 0 === Kx ? void 0 : Kx.stack,
+             level: this.isSeverityLevel(xx.level) ? xx.level : "error",
+             synthetic: !0
```

#### 58. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L979-L990` → after: `L1139-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1139-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1139-L1147) · [Before (L979-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L979-L990)

```diff
-       }
-       settle(ff) {
-         const tf = ff.iframe.contentDocument;
-         if (null === tf || void 0 === tf || !tf.documentElement.classList.contains("rrweb-paused")) return;
-         const If = ff.getMetaData().startTime + ff.getCurrentTime();
-         ! function(ff, tf, If, bf) {
-           for (const ef of ff) {
-             const ff = ef.effect,
-               Lf = If.get(tf.getId(ff.target)),
-               nf = void 0 === Lf ? 1 / 0 : bf - Lf,
-               Ef = Math.min(Math.max(nf, Number(ef.currentTime)), Number(ff.getComputedTiming().endTime));
-             Number.isFinite(Ef) && (ef.currentTime = Ef)
+         getType(xx) {
+           if (lH(xx)) return xx.constructor.name;
+           const Ex = "name" in xx ? xx.name : void 0;
+           return AH(Ex) && !bH(Ex) ? Ex : "Error"
+         }
+         getValue(xx) {
+           if ("name" in xx && "string" == typeof xx.name) {
+             let Ex = `'${xx.name}' captured as exception`;
+             return "message" in xx && "string" == typeof xx.message && (Ex += ` with message: '${xx.message}'`), Ex
```

#### 59. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L992-L998` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1149-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1149-L1167) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L992-L998)

```diff
-         }(tf.getAnimations(), ff.getMirror(), this.addedAt, If)
-       }
-       record(ff) {
-         if (ff.type === Rf.b.FullSnapshot) this.addedAt.clear();
-         else if (ff.type === Rf.b.IncrementalSnapshot && ff.data.source === Rf.e.Mutation) {
-           for (const {
-               id: tf
+           if ("message" in xx && "string" == typeof xx.message) return xx.message;
+           const Ex = this.getObjectClassName(xx);
+           return `${Ex&&"Object"!==Ex?`'${Ex}'`:"Object"} captured as exception with keys: ${xv(xx)}`
+         }
+         isSeverityLevel(xx) {
+           return AH(xx) && !bH(xx) && sr.indexOf(xx) >= 0
+         }
+         getStack(xx) {
+           try {
+             return AH(xx.stacktrace) && xx.stacktrace.length > 0 ? xx.stacktrace : AH(xx.stack) && xx.stack.length > 0 ? xx.stack : void 0
+           } catch (xx) {
+             return
+           }
+         }
+         getErrorPropertyFromObject(xx) {
+           for (const Ex in xx)
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1000-L1002` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1169-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1169-L1279) · [Before (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1000-L1002)

```diff
-             of ff.data.removes) this.addedAt.delete(tf);
-           for (const {
-               node: tf
+         }
+         getObjectClassName(xx) {
+           try {
+             const Ex = Object.getPrototypeOf(xx);
+             return Ex ? Ex.constructor.name : void 0
+           } catch (xx) {
+             return
+           }
+         }
+       },
+       Hv = class {
+         match(xx) {
+           return lH(xx)
+         }
+         coerce(xx, Ex) {
+           var Hx;
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1004` → after: `L1281-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1281-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1281-L1310) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1004)

```diff
-             of ff.data.adds) this.addedAt.set(tf.id, ff.timestamp)
+           } catch (xx) {
+             return
+           }
+         }(xx);
+         if (!Ex) return;
+         const Hx = function(xx) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(xx).length;
+           const Ex = encodeURIComponent(xx);
+           let Hx = 0;
+           for (let Kx = 0; Ex.length > Kx; Kx++) "%" === Ex[Kx] ? (Hx += 1, Kx += 2) : Hx += 1;
+           return Hx
+         }(Ex.json);
+         Hx > this._config.max_bytes || (this._entries.push({
+           step: Ex.step,
+           bytes: Hx
+         }), this._totalBytes += Hx, this._trimToMaxBytes())
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1007-L1018` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1313) · [Before (L1007-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1007-L1018)

```diff
-     }
-     const Ct = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       wt = new Set(["srcset", "imagesrcset"]),
-       Ut = new Set(["to", "from", "by", "values"]),
-       Jt = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       rt = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       Tt = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       Ot = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       kt = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       Kt = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       lt = /^data:image\/(?!svg)/i,
-       Bt = "about:invalid";
+     };
```

#### 63. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1021-L1027` → after: `L1316-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1316-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1316-L1321) · [Before (L1021-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1021-L1027)

```diff
-       let {
-         hosts: If
-       } = tf, bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const ef = ff.trim();
-       if (/[\\\u0000-\u001f]/.test(ef)) return !1;
-       if (!Kt.test(ef)) return !0;
-       let Lf;
+       if (!wH(xx) || 1 / 0 === xx || -1 / 0 === xx) return Ex;
+       const Hx = Math.floor(xx);
+       return 0 > Hx ? Ex : Hx
+     }
+     const hv = xx => {
+       if ("string" != typeof xx) return xx;
```

#### 64. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1029-L1031` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1323-L1325) · [Before (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1029-L1031)

```diff
-         Lf = new URL(ef.startsWith("//") ? `https:${ef}` : ef)
-       } catch {
-         return !1
+         return JSON.parse(xx)
+       } catch (rx) {
+         return xx
```

#### 65. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1033-L1034` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1327) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1033-L1034)

```diff
-       return "data:" === Lf.protocol ? bf ? "text/css" !== ef.slice(5).split(/[,;]/)[0].trim().toLowerCase() : lt.test(ef) : "blob:" === Lf.protocol || ("http:" === Lf.protocol || "https:" === Lf.protocol) && If.some((ff => Lf.hostname === ff || Lf.hostname.endsWith(`.${ff}`)))
-     }
+     };
```

#### 66. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1036-L1042` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1329-L1330) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1036-L1042)

```diff
-     function Yt(ff, tf) {
-       return ff.replace(rt, (function(ff) {
-         for (var If = arguments.length, bf = new Array(If > 1 ? If - 1 : 0), ef = 1; ef < If; ef++) bf[ef - 1] = arguments[ef];
-         if (Qt(bf.slice(0, 7).find((ff => "string" === typeof ff)), tf, !0)) return ff;
-         const Lf = ff.slice(0, 4).toLowerCase();
-         return "url(" === Lf ? `url("${Bt}")` : "@imp" === Lf ? `@import "${Bt}"` : `"${Bt}"`
-       }))
+     function Pv(xx) {
+       return "string" == typeof xx || xx
```

#### 67. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1046` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1334) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1046)

```diff
-       return kt.test(ff.replace(rt, '""'))
+       return "string" == typeof xx ? xx : void 0
```

#### 68. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1049-L1060` → after: `L1372-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1372-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1372-L1412) · [Before (L1049-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1049-L1060)

```diff
-     function St(ff) {
-       let tf = "between";
-       for (let If = 0; If < ff.length; If++) {
-         const bf = ff[If];
-         if ("/" === bf && "*" === ff[If + 1]) {
-           if (If = ff.indexOf("*/", If + 2), -1 === If) return "open";
-           If++, tf = "between"
-         } else if ('"' === bf || "'" === bf) {
-           for (If++; If < ff.length && ff[If] !== bf && !/[\n\r\f]/.test(ff[If]); If++) "\\" === ff[If] && If++;
-           if (If >= ff.length) return "open";
-           tf = "token"
-         } else "\\" === bf ? (If++, tf = "token") : ";" === bf || "{" === bf || "}" === bf ? tf = "between" : /\s/.test(bf) || (tf = "token")
+     function Av() {
+       return Av = eH((function*(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Hx = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const Ex = (new TextEncoder).encode(xx),
+             Hx = new globalThis.CompressionStream("gzip"),
+             rx = Hx.writable.getWriter(),
+             vx = rx.write(Ex).then((() => rx.close())).catch((Kx = eH((function*(xx) {
+               try {
+                 yield rx.abort(xx)
+               } catch (xx) {}
+               throw xx
+             })), function(xx) {
+               return Kx.apply(this, arguments)
+             })),
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1065-L1072` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1442-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1442-L1445) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1065-L1072)

```diff
-     function Vt(ff, tf) {
-       const If = Yt(ff, tf);
-       if (At(If) || "open" === St(If)) return "";
-       if (!If.includes("\\")) return If;
-       const bf = function(ff) {
-         return ff.replace(Ot, ((ff, tf, If) => void 0 !== tf ? String.fromCodePoint(Math.min(parseInt(tf, 16), 1114111)) : null !== If && void 0 !== If ? If : ""))
-       }(If);
-       return Yt(bf, tf) !== bf || At(bf) ? "" : If
+     function sv(xx) {
+       return function(xx) {
+         return gv.test(xx)
+       }(xx) || Mv.test(xx) || Jv.test(xx)
```

#### 70. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1075-L1077` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1448-L1449) · [Before (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1075-L1077)

```diff
-     function jt(ff, tf) {
-       const If = Tt.test(ff) ? Vt(ff, tf) : ff;
-       return If.split("/* rr_split */").every((ff => "between" === St(ff))) ? If : ""
+     function xB(xx) {
+       return xx.split("&", 129).length > 128
```

#### 71. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1081-L1093` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1453-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1453-L1470) · [Before (L1081-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1081-L1093)

```diff
-       if ("string" === typeof tf) {
-         const bf = ff.toLowerCase();
-         if (Jt.has(bf)) return null;
-         if (wt.has(bf)) return function(ff, tf) {
-           return ff.split(",").every((ff => {
-             const If = ff.trim().split(/\s+/)[0];
-             return void 0 === If || "" === If || Qt(If, tf)
-           }))
-         }(tf, If) ? tf : null;
-         if (Ut.has(bf)) {
-           return tf.split(";").every((ff => Qt(ff, If))) ? Rt("", tf, If) : null
-         }
-         return Ct.has(bf) ? Qt(tf, If) ? tf : null : "_csstext" === bf ? jt(tf, If) : Tt.test(tf) ? Vt(tf, If) : tf
+       return sv(xx) || Ex.includes(";") && function(xx) {
+         return xx.split(";").some((xx => sv(xx.split("=", 1)[0])))
+       }(Ex) ? Qv : lv.test(Ex) ? Hx ? oB(Ex, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Qv : Ex
+     }
+ 
+     function HB(xx, Ex) {
+       const Hx = new URLSearchParams;
+       let Kx = !1,
+         rx = !1;
+       for (const [vx, Bx] of new URLSearchParams(xx)) {
+         const xx = fB(vx),
+           ox = fB(Bx);
+         Kx || (Kx = xx !== vx || ox !== Bx);
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1095-L1108` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1472-L1475) · [Before (L1095-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1095-L1108)

```diff
-       if (Array.isArray(tf)) return tf.map((ff => Rt("", ff, If)));
-       if (null !== tf && "object" === typeof tf) {
-         const bf = "style" === ff.toLowerCase(),
-           ef = {};
-         for (const [ff, nf] of Object.entries(tf)) ef[ff] = Rt(bf ? "" : ff, nf, If);
-         const {
-           id: Lf
-         } = ef;
-         if ("number" === typeof Lf && If.styleTextIds.has(Lf))
-           for (const ff of ["textContent", "value"]) {
-             const tf = ef[ff];
-             "string" === typeof tf && (ef[ff] = jt(tf, If))
-           }
-         return ef
+       return {
+         changed: Kx,
+         lastFieldSensitive: rx,
+         serialized: Hx.toString()
```

#### 73. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1114-L1118` → after: `L1480-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1480-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1480-L1482) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1114-L1118)

```diff
-       const If = (ff, bf) => {
-         if (null === ff || "object" !== typeof ff) return;
-         const ef = ff;
-         if (tf(ef, bf), Array.isArray(ef.childNodes))
-           for (const tf of ef.childNodes) If(tf, ef.id)
+       if (!xx.includes("=")) return {
+         value: rB(xx, Ex),
+         lastFieldSensitive: !1
```

#### 74. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1120-L1124` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1484-L1487) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1120-L1124)

```diff
-       for (const bf of ff) {
-         const ff = bf.data;
-         if (bf.type === Rf.b.FullSnapshot) If(null === ff || void 0 === ff ? void 0 : ff.node, null);
-         else if (bf.type === Rf.b.IncrementalSnapshot && Array.isArray(null === ff || void 0 === ff ? void 0 : ff.adds))
-           for (const tf of ff.adds) If(null === tf || void 0 === tf ? void 0 : tf.node, null === tf || void 0 === tf ? void 0 : tf.parentId)
+       const Hx = HB(xx, Ex);
+       return {
+         value: Hx.changed ? Hx.serialized : xx,
+         lastFieldSensitive: Hx.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1128-L1147` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1491-L1495) · [Before (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1128-L1147)

```diff
-     function yt(ff) {
-       const tf = new Set,
-         If = [];
-       Pt(ff, ((ff, bf) => {
-         let {
-           id: ef,
-           tagName: Lf
-         } = ff;
-         "number" === typeof ef && ("string" === typeof Lf && "style" === Lf.toLowerCase() && tf.add(ef), If.push({
-           id: ef,
-           parentId: bf
-         }))
-       }));
-       const bf = new Set;
-       for (const {
-           id: ef,
- ... (4 more removed lines; see GitHub link above)
+     function rB(xx, Ex) {
+       return Ex ? oB(xx, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : lv.test(xx) ? Qv : xx
```

#### 76. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1176-L1180` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1498-L1499) · [Before (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1176-L1180)

```diff
-     function Mt(ff) {
-       const tf = ff.attributes,
-         If = null === tf || void 0 === tf ? void 0 : tf.rel,
-         bf = null === tf || void 0 === tf ? void 0 : tf.href;
-       return "link" === ff.tagName && "string" === typeof If && If.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof bf ? bf : null
+     function vB(xx, Ex, Hx) {
+       return "#" === xx ? !Ex.fragment && (Ex.fragment = !0) : "?" === xx && (Ex.fragment ? "=" !== Hx && !Ex.fragmentQuery && (Ex.fragmentQuery = !0) : !Ex.query && (Ex.query = !0))
```

#### 77. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1183-L1197` → after: `L1502-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1502-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1502-L1535) · [Before (L1183-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1183-L1197)

```diff
-     function Wt(ff) {
-       const tf = new Map;
-       Pt(ff, (ff => {
-         const If = Mt(ff);
-         null !== If && tf.set(ff.id, If)
-       }));
-       const If = new Map;
-       for (const ef of ff) {
-         const ff = ef.data;
-         if (ef.type === Rf.b.IncrementalSnapshot && (null === ff || void 0 === ff ? void 0 : ff.source) === Rf.e.Mutation)
-           for (const ef of null !== (bf = ff.attributes) && void 0 !== bf ? bf : []) {
-             var bf;
-             const ff = ef.attributes._cssText,
-               Lf = tf.get(ef.id);
-             "string" !== typeof ff || void 0 === Lf || If.has(Lf) || If.set(Lf, ff)
+     function BB(xx, Ex) {
+       var Hx;
+       if (xx.length > 8192 && Uv.test(xx)) return Qv;
+       const {
+         address: Kx,
+         suffix: rx
+       } = Ex.stripPunctuation ? function(xx) {
+         let Ex = xx.length;
+         for (; Ex > 0 && ".,;:!?)]}'".includes(xx[Ex - 1]);) Ex--;
+         return {
+           address: xx.slice(0, Ex),
+           suffix: xx.slice(Ex)
+         }
+       }(xx) : {
+         address: xx,
+         suffix: ""
+ ... (18 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1199-L1200` → after: `L1537-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1537-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1537-L1552) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1199-L1200)

```diff
-       }
-       return If
+         }(vx.hash);
+       if (xB(Bx) || xB(fx.head) || xB(null !== (Hx = fx.tail) && void 0 !== Hx ? Hx : "")) return Qv + rx;
+       let cx = !1;
+       (vx.username || vx.password) && (vx.username = Qv, vx.password = "", cx = !0);
+       const Tx = HB(Bx, Ex.allowNestedUrls);
+       Tx.changed && (vx.search = Tx.serialized, cx = !0);
+       const px = KB(fx.head, Ex.allowNestedUrls),
+         hx = null === fx.tail ? null : (Px = fx.tail, px.lastFieldSensitive ? {
+           value: "" === Px ? "" : Qv,
+           lastFieldSensitive: !0
+         } : KB(Px, Ex.allowNestedUrls));
+       var Px;
+       const Zx = null === hx ? px.value : `${px.value}?${hx.value}`;
+       Zx !== vx.hash.slice(1) && (vx.hash = Zx, cx = !0);
+       const jx = ox ? null != hx ? hx : px : Tx;
+       return (cx ? fB(vx.toString()) : Kx) + (jx.lastFieldSensitive ? "" : rx)
```

#### 79. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1203-L1206` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1555-L1556) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1203-L1206)

```diff
-     function qt(ff, tf, If) {
-       var bf;
-       if ("string" === typeof ff) {
-         if (!tf) return ff;
+     function oB(xx, Ex) {
+       return xx.replace(Vv, (Hx => function(xx, Ex) {
```

#### 80. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1208` → after: `L1558-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1558-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1558-L1574) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1208)

```diff
-           return ff.replace(xt, "$1-webkit-mask-clip: $3; $2")
+           if (!xx.includes("://")) return [];
+           const Ex = [...xx.matchAll(kv)].map((xx => xx.index)),
+             Hx = [],
+             Kx = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let rx = 0,
+             vx = !1,
+             Bx = "";
+           for (let ox = 0; xx.length > ox && Ex.length > rx; ox++) {
+             Ex[rx] === ox && (ox > 0 && "=" !== Bx && Hx.push(ox), rx++);
+             const fx = xx[ox];
+             vB(fx, Kx, Bx) ? (Bx = fx, vx = !0) : vx && "=&".includes(fx) && (Bx = fx)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1210-L1218` → after: `L1576-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1576-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1576-L1598) · [Before (L1210-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1210-L1218)

```diff
-         return null === If.pointer ? bf : function(ff, tf) {
-           return ff.replace(Gt, (ff => ff.replace(Zt, ((ff, If, bf) => {
-             const ef = If.toLowerCase(),
-               Lf = mt[tf][ef];
-             if (void 0 === bf) return "none" === Lf ? Nt : vt;
-             const nf = bf.toLowerCase();
-             return ht[ef].includes(nf) ? nf === Lf ? vt : Nt : ff
-           }))))
-         }(bf, If.pointer)
+         if (0 === Hx.length) return BB(xx, Ex);
+         let Kx = "",
+           rx = 0;
+         for (const vx of Hx) Kx += BB(xx.slice(rx, vx), dr(dr({}, Ex), {}, {
+           stripPunctuation: !1
+         })), rx = vx;
+         return Kx + BB(xx.slice(rx), Ex)
+       }(Hx, dr(dr({}, Ex), {}, {
+         stripPunctuation: Ex.stripPunctuation && Hx.length !== xx.length
+       }))))
+     }
+ 
+     function fB(xx) {
+       return xx.replace(qv, Qv)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1220-L1226` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1600-L1617) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1220-L1226)

```diff
-       if (Array.isArray(ff)) {
-         let tf = !1;
-         const bf = ff.map((ff => {
-           const bf = qt(ff, !1, If);
-           return tf ||= bf !== ff, bf
-         }));
-         return tf ? bf : ff
+       return Ex % 10 == 0
+     }
+ 
+     function TB(xx) {
+       const Ex = [];
+       for (let vx = zv.exec(xx); null !== vx; vx = zv.exec(xx)) Ex.push({
+         digits: vx[0],
+         start: vx.index,
+         end: vx.index + vx[0].length
+       });
+       let Hx = "",
+         Kx = 0,
+         rx = 0;
+       for (; Ex.length > rx;) {
+         let vx = "",
+           Bx = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1228-L1264` → after: `L1619-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1619-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1619-L1656) · [Before (L1228-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1228-L1264)

```diff
-       if (null === ff || "object" !== typeof ff) return ff;
-       const ef = function(ff, tf) {
-           const If = ff.attributes,
-             bf = Mt(ff),
-             ef = null !== bf && void 0 === (null === If || void 0 === If ? void 0 : If._cssText) ? tf.sheets.get(bf) : void 0;
-           return void 0 === ef ? ff : {
-             ...ff,
-             attributes: {
-               ...If,
-               _cssText: ef
-             }
-           }
-         }(ff, If),
-         {
-           id: Lf
-         } = ef,
- ... (21 more removed lines; see GitHub link above)
+       return Hx + xx.slice(Kx)
+     }
+     const pB = {}.propertyIsEnumerable;
+ 
+     function hB(xx, Ex) {
+       try {
+         return jB(xx, Ex, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (xx) {
+         return []
+       }
+     }
+ 
+     function PB(xx, Ex, Hx, Kx) {
+ ... (22 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1266-L1277` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1658-L1659) · [Before (L1266-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1266-L1277)

```diff
-           return ff.map((ff => {
-             if (ff.type !== Rf.b.FullSnapshot && ff.type !== Rf.b.IncrementalSnapshot) return ff;
-             const tf = qt(ff.data, !1, If);
-             return tf === ff.data ? ff : {
-               ...ff,
-               data: tf
-             }
-           }))
-         }(function(ff, tf) {
-           const If = {
-             hosts: tf,
-             styleTextIds: yt(ff)
+           if (typeof BigInt > "u") return {
+             stringValue: String(xx)
```

#### 85. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1279-L1334` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1661-L1670) · [Before (L1279-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1279-L1334)

```diff
-           return ff.map((ff => ff.type === Rf.b.Meta ? ff : {
-             ...ff,
-             data: Rt("data", ff.data, If)
-           }))
-         }(tf, Lf), If);
-         return new Ht(ff, af, bf, ef, nf, Ef)
-       }
-       constructor(ff, tf, If, bf, ef, Lf) {
-         var nf, Ef, af, df;
-         this.domClock = If, this.canvasSelectors = bf, this.videoLayer = ef, this.replayer = void 0, this.pausedAnimations = new ot, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (nf = n … [truncated]
-           root: ff,
-           speed: 1,
-           skipInactive: !1,
-           mouseTail: !1,
-           showWarning: !1,
-           triggerFocus: !1,
- ... (40 more removed lines; see GitHub link above)
+           const Hx = BigInt(xx).toString();
+           return xx >= 0x8000000000000000 || -0x8000000000000000 > xx ? (null == Ex || Ex.debug(`Attribute ${Hx} is outside the int64 range; encoding it as a string`), {
+             stringValue: Hx
+           }) : {
+             intValue: Hx
+           }
+         }
+         return {
+           doubleValue: xx
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1336-L1341` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1672-L1703) · [Before (L1336-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1336-L1341)

```diff
-       placeVideoOverCanvas() {
-         const ff = this.replayer.iframe.contentDocument,
-           tf = null === ff ? null : function(ff, tf) {
-             for (const If of tf) {
-               const tf = ff.querySelector(If);
-               if (null !== tf) return tf
+       if ("string" == typeof xx) return {
+         stringValue: Kr(xx)
+       };
+       if ("function" == typeof xx) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof xx) return {
+         stringValue: String(xx)
+       };
+       if ("object" == typeof xx && null !== xx) {
+         if (Hx.ancestors.has(xx)) return {
+           stringValue: "[Circular]"
+         };
+         if (Kx >= 20) return {
+           stringValue: Er
+         };
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1343-L1364` → after: `L1705-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1705-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1705-L1712) · [Before (L1343-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1343-L1364)

```diff
-             return null
-           }(ff, this.canvasSelectors),
-           If = this.videoLayer.element;
-         null !== tf ? (If.previousSibling !== tf && tf.after(If), If.style.display = "", If.style.left = `${tf.offsetLeft}px`, If.style.top = `${tf.offsetTop}px`, If.style.width = `${tf.offsetWidth}px`, If.style.height = `${tf.offsetHeight}px`) : If.style.display = "none"
-       }
-     }
-     const fI = {
-       width: 1280,
-       height: 720
-     };
-     class tI {
-       constructor(ff, tf) {
-         this.root = ff, this.onViewportChanged = tf, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ff.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ff)
-       }
- ... (6 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: jB(xx, Ex, Hx, Kx + 1)
+             }
+           }
+         } finally {
+           Hx.ancestors.delete(xx)
+         }
```

#### 88. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1366-L1373` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1714-L1715) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1366-L1373)

```diff
-       fit() {
-         var ff;
-         const tf = null !== (ff = this.viewport) && void 0 !== ff ? ff : fI,
-           If = this.root.getBoundingClientRect(),
-           bf = Math.min(If.width / tf.width, If.height / tf.height),
-           ef = (If.width - tf.width * bf) / 2,
-           Lf = (If.height - tf.height * bf) / 2;
-         this.element.style.transform = `translate(${ef}px, ${Lf}px) scale(${bf})`
+       return {
+         stringValue: Kr(String(xx))
```

#### 89. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1376-L1405` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1718-L1730) · [Before (L1376-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1376-L1405)

```diff
-     class II {
-       constructor(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : et;
-         this.urls = void 0, this.urls = new nt(ff, "video URLs", tf, If)
-       }
-       reset(ff) {
-         this.urls.reset(ff.flatMap((ff => {
-           var tf;
-           return null !== (tf = function(ff) {
-             return "url" in ff ? null === ff.url ? null : {
-               sequence: ff.sequence,
-               url: ff.url
-             } : void 0 === ff.partUrls ? null : {
-               sequence: ff.sequence,
-               partUrls: ff.partUrls
- ... (14 more removed lines; see GitHub link above)
+ 
+     function ZB(xx, Ex, Hx, Kx) {
+       const rx = [],
+         vx = Math.min(xx.length, 1e3);
+       let Bx = 0;
+       for (; vx > Bx && Hx.remainingNodes > 0; Bx++) try {
+         const vx = Bx in xx ? xx[Bx] : void 0;
+         if (nH(vx)) continue;
+         rx.push(PB(vx, Ex, Hx, Kx))
+       } catch (xx) {
+         rx.push({
+           stringValue: Hr
+         })
```

#### 90. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1736-L1737) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1408)

```diff
-     async function bI(ff, tf, If) {
+ 
+     function jB(xx, Ex, Hx, Kx) {
```

#### 91. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1410-L1416)

```diff
-       let ef = ff.length,
-         Lf = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, ff.length)
-       }, (() => (async () => {
-         for (; Lf < ef;) {
-           const Ef = Lf++;
+       for (const vx in xx)
+         if (pB.call(xx, vx)) {
+           if (!vx) {
+             null == Ex || Ex.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (rx.length >= 1e3 || 0 >= Hx.remainingNodes) {
+             null == Ex || Ex.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1750-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1750-L1755) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1418)

```diff
-             bf[Ef] = await tf(ff[Ef], If)
+             const Bx = xx[vx];
+             if (QH(Bx) || tH(Bx)) continue;
+             rx.push({
+               key: Kr(vx),
+               value: PB(Bx, Ex, Hx, Kx)
+             })
```

#### 93. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1420-L1421)

```diff
-             if (If.aborted) throw nf;
-             console.warn(`Replay video part ${Ef} failed to load; playing the parts before it.`, nf), ef = Math.min(ef, Ef)
+             rx.push({
+               key: Kr(vx),
+               value: {
+                 stringValue: Hr
+               }
+             })
```

#### 94. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1764) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1423-L1424)

```diff
-         }
-       })()))), bf.slice(0, ef)
+         } return rx
```

#### 95. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1427-L1493)

```diff
-     function eI(ff) {
-       const tf = [];
-       let If = 0;
-       for (const sf of ff) tf.push(If), If += sf.byteLength;
-       let bf = 0;
-       const ef = If => {
-           for (; tf[bf] > If;) bf--;
-           for (; bf + 1 < tf.length && tf[bf + 1] <= If;) bf++;
-           return ff[bf][If - tf[bf]]
-         },
-         Lf = ff => ef(ff) * 2 ** 24 + 65536 * ef(ff + 1) + 256 * ef(ff + 2) + ef(ff + 3);
-       let nf = 0,
-         Ef = !1,
-         af = !1,
-         df = 0;
-       for (; nf + 8 <= If;) {
- ... (51 more removed lines; see GitHub link above)
+     function YB(xx, Ex, Hx) {
+       return dr(dr(dr(dr({}, rr({}, xx.resourceAttributes)), {}, {
+         "service.name": xx.serviceName || "unknown_service"
+       }, xx.environment && {
+         "deployment.environment": xx.environment
+       }), xx.serviceVersion && {
+         "service.version": xx.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": Ex,
+         "telemetry.sdk.version": Hx
+       })
```

#### 96. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1782-L1785) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1497)

```diff
-       return `${ff}/${tf}`
+       const Hx = rr({}, xx),
+         Kx = {};
+       for (const rx of SB)({}).hasOwnProperty.call(Hx, rx) && (Kx[rx] = Hx[rx], delete Hx[rx]);
+       return [...hB(Hx, Ex), ...hB(Kx, Ex)]
```

#### 97. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1501-L1510)

```diff
-       const tf = function(ff) {
-         return ff.map(((tf, If) => {
-           const bf = ff[If + 1];
-           return void 0 === bf ? tf.endMs : Math.min(tf.endMs, bf.startMs)
-         }))
-       }(ff);
-       return ff.map(((ff, If) => ({
-         ...ff,
-         endMs: tf[If]
-       }))).filter((ff => ff.endMs > ff.startMs))
+       try {
+         return Kr(String(xx))
+       } catch (xx) {
+         return Hr
+       }
```

#### 98. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1837-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1513-L1522)

```diff
-     function dI(ff, tf) {
-       let If = 0,
-         bf = ff.length - 1;
-       for (; If <= bf;) {
-         const ef = If + bf >> 1,
-           Lf = ff[ef];
-         if (tf < Lf.startMs) bf = ef - 1;
-         else {
-           if (!(tf >= Lf.endMs)) return Lf;
-           If = ef + 1
+     function tB(xx, Ex, Hx, Kx) {
+       const rx = xx.level || "info",
+         {
+           text: vx,
+           number: Bx
+         } = uB[rx] || aB,
+         ox = function() {
+           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(xx) + "000000"
+         }(wH(Kx) ? Kx : void 0),
+         fx = {};
+       Ex.distinctId && (fx.posthogDistinctId = Ex.distinctId), Ex.sessionId && (fx.sessionId = Ex.sessionId), Ex.windowId && (fx["window.id"] = Ex.windowId), nH(Ex.sessionStartTimestamp) || (fx.sessionStartTimestamp = String(Ex.sessionStartTimestamp)), nH(Ex.lastActivityTimestamp … [truncated]
+       const cx = dr({}, fx),
+         Tx = xx.attributes;
+       if (Tx) {
+         let xx = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1873-L1883) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1525)

```diff
-       return null
+       const px = {
+         timeUnixNano: ox,
+         observedTimeUnixNano: ox,
+         severityNumber: Bx,
+         severityText: vx,
+         body: {
+           stringValue: RB(xx.body)
+         },
+         attributes: hB(cx, Hx)
+       };
+       return xx.trace_id && (px.traceId = xx.trace_id), xx.span_id && (px.spanId = xx.span_id), tH(xx.trace_flags) || (px.flags = xx.trace_flags), px
```

#### 100. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1528-L1529)

```diff
-     function cI(ff, tf) {
-       return (tf - ff.startMs) / 1e3
+     function AB(xx, Ex, Hx) {
+       return YB(xx, Ex, Hx)
```

#### 101. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1532-L1533)

```diff
-     function sI(ff) {
-       return Math.max(.4, .1 * ff)
+     function bB(xx, Ex, Hx, Kx) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: dB(Ex)
+           },
+           scopeLogs: [{
+             scope: {
+               name: Hx,
+               version: Kx
+             },
+             logRecords: xx
+           }]
+         }]
+       }
```

#### 102. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1535-L1560)

```diff
- 
-     function DI(ff) {
-       return Math.max(.0625, Math.min(16, ff))
-     }
-     class zI {
-       constructor(ff, tf, If, bf, ef, Lf, nf) {
-         this.still = tf, this.clock = If, this.frameDurationS = bf, this.wallNowMs = ef, this.onLoadFailed = nf, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new nI, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = aI(ff), this.segmentUrls = new II(Lf), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var QB = class {
+       constructor(xx) {
+         this._onFire = xx, this._firesAt = 0
```

#### 103. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1562-L1564)

```diff
-       failedAt(ff) {
-         const tf = dI(this.segments, ff);
-         return null !== tf && this.failed.has(tf.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1566-L1568)

```diff
-       replaceSegments(ff, tf) {
-         for (const If of this.slots.values()) this.release(If);
-         this.slots.clear(), this.failed.clear(), this.segments = aI(ff), this.segmentUrls.reset(this.segments), this.still = tf
+       arm(xx) {
+         this.clear(), this._firesAt = Date.now() + xx, this._timer = hr((() => {
+           this._timer = void 0, this._onFire()
+         }), xx)
```

#### 105. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1570-L1590)

```diff
-       update(ff) {
-         var tf, If;
-         this.segmentUrls.update(this.segments, ff, this.clock.speed);
-         const bf = dI(this.segments, ff),
-           ef = function(ff, tf) {
-             const If = ff.find((ff => ff.startMs > tf));
-             return void 0 === If ? null : If.startMs - tf <= ("parts" in If ? 15e3 : 8e3) ? If : null
-           }(this.segments, ff);
-         this.evictExcept([bf, ef, null !== (tf = null === (If = this.shown) || void 0 === If ? void 0 : If.segment) && void 0 !== tf ? tf : null]), null !== ef && this.getSlot(ef), this.showStill(null === bf ? function(ff, tf, If) {
-           if (null === tf) return null;
-           const bf = ff.at(-1);
-           return void 0 === bf ? If >= tf.atMs - 1e4 ? tf : null : If >= bf.endMs && Math.abs(tf.atMs - bf.endMs) <= 1e4 ? tf : null
-         }(this.segments, this.still, ff) : null);
-         const Lf = null === bf ? null : this.getSlot(bf);
-         if (null !== Lf) {
-           this.sync(Lf, cI(Lf.segment, ff)), Lf.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Lf.video.seeking && this.show(Lf);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(xx) {
+         this._timer && Date.now() + xx <= this._firesAt || this.arm(xx)
```

#### 106. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: ff,
-           sumAbsDriftMs: tf,
-           maxAbsDriftMs: If,
-           withinOneFrame: bf,
-           seeks: ef
-         } = this.stats;
-         return {
-           frames: ff,
-           meanAbsDriftMs: 0 === ff ? 0 : tf / ff,
-           maxAbsDriftMs: If,
-           withinOneFrame: 0 === ff ? 1 : bf / ff,
-           seeks: ef
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1608-L1615)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+     };
+ 
+     function nB() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function wB(xx, Ex, Hx, Kx) {
+       const rx = Math.min(Math.max(0, Ex - 1), 6),
+         vx = xx * Math.pow(2, rx);
+       return Math.round((void 0 === Kx ? vx : Math.min(vx, Math.max(Kx, xx))) * Hx)
+     }
+     var DB = class {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Bx = arguments.length > 6 ? arguments[6] : void 0;
+         var ox;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(fH.LogsQueue, [])
```

#### 109. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1620-L1622)

```diff
-       destroy() {
-         for (const ff of this.slots.values()) this.release(ff);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1948-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1624-L1684)

```diff
-       sync(ff, tf) {
-         const {
-           video: If
-         } = ff;
-         if (If.seeking) return;
-         const {
-           playing: bf,
-           speed: ef
-         } = this.clock, Lf = bf && ef < 16, nf = function(ff) {
-           let {
-             targetS: tf,
-             currentS: If,
-             playing: bf,
-             speed: ef,
-             frameDurationS: Lf
-           } = ff;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(xx, Ex) {
+         var Hx;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == xx ? void 0 : xx.body)) return;
+         const Kx = this._runBeforeSend(xx);
+         if (null === Kx) return;
+         if (!Kx.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1961) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1686-L1690)

```diff
-           segment: ff,
-           video: ef,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: tB(Kx, null !== (Hx = null == Ex ? void 0 : Ex.context) && void 0 !== Hx ? Hx : this._getContext(), this._logger, null == Ex ? void 0 : Ex.occurredAtMs)
```

#### 112. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1963) · [Before (L1692-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1692-L1708)

```diff
-         return null !== If ? this.playBlob(Lf, If) : null !== bf && ("url" in bf ? ef.src = bf.url : this.loadParts(Lf, bf.partUrls)), ef.addEventListener("seeked", (() => {
-           if (null !== Lf.seekStartedWallMs) {
-             const ff = (this.wallNowMs() - Lf.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ff), Lf.seekStartedWallMs = null
-           }
-         })), ef.addEventListener("loadeddata", (() => {
-           this.slots.get(ff.sequence) === Lf && this.failed.delete(ff.sequence)
-         })), ef.addEventListener("error", (() => {
-           this.slots.get(ff.sequence) === Lf && (console.error(`Replay video segment ${ff.sequence} failed to load.`, ef.error), this.markFailed(ff))
-         })), this.watchFrames(Lf), this.element.appendChild(ef), this.slots.set(ff.sequence, Lf), Lf
-       }
-       loadParts(ff, tf) {
-         this.blobs.load(ff.segment.sequence, tf, ff.abort.signal).then((tf => {
-           if (this.slots.get(ff.segment.sequence) === ff) return null === tf ? (console.error(`Replay video segment ${ff.segment.sequence} has no playable parts.`), void this.markFailed(ff.segment)) : void this.playBlob(ff, tf)
-         }), (tf => {
-           this.slots.get(ff.segment.sequence) === ff && (console.error(`Replay video segment ${ff.segment.sequence} failed to load.`, tf), this.markFailed(ff.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(rx)))
```

#### 113. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1710-L1714)

```diff
-       playBlob(ff, tf) {
-         ff.objectUrl = URL.createObjectURL(tf), ff.video.src = ff.objectUrl
-       }
-       markFailed(ff) {
-         this.failed.add(ff.sequence), this.onLoadFailed()
+       _runBeforeSend(xx) {
+         const Ex = this._config.beforeSend;
+         if (!Ex) return xx;
+         const Hx = GH(Ex) ? Ex : [Ex];
+         let Kx = xx;
+         for (const rx of Hx) try {
+           const xx = rx(Kx);
+           if (!xx) return this._logger.info("Log was rejected in beforeSend function"), null;
+           Kx = xx
+         } catch (xx) {
+           return this._logger.error("Error in beforeSend function for log:", xx), null
+         }
+         return Kx
```

#### 114. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1716-L1720)

```diff
-       showStill(ff) {
-         const tf = null !== ff && ff.url !== this.failedStillUrl ? ff : null;
-         null !== tf && this.stillImage.getAttribute("src") !== tf.url && (this.stillImage.src = tf.url);
-         const If = null !== tf && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         If !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", If), this.stillShown = If)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const xx = Date.now(),
+           Ex = xx - this._intervalWindowStart;
+         return this._rateCapWindowMs > Ex && Ex >= 0 || (this._intervalWindowStart = xx, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var xx = this;
+         return eH((function*() {
+           if (!xx._instance.isDisabled) return xx._flushPromise || (xx._flushPromise = xx._flushInner().finally((() => {
+             xx._flushPromise = null
+           }))), xx._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var xx = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1722-L1724)

```diff
-       show(ff) {
-         var tf;
-         this.shown !== ff && (null === (tf = this.shown) || void 0 === tf || tf.video.classList.remove("brv-video-shown"), null === ff || void 0 === ff || ff.video.classList.add("brv-video-shown"), this.shown = ff)
+       _persistQueueAdvance(xx) {
+         var Ex = this;
+         return eH((function*() {
+           var Hx;
+           const Kx = Math.max(0, xx - Ex._evictedSinceAdvance),
+             rx = null !== (Hx = Ex._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Hx ? Hx : [];
+           Ex._instance.setPersistedProperty(fH.LogsQueue, rx.slice(Kx)), yield Ex._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1726-L1727)

```diff
-       evictExcept(ff) {
-         for (const [tf, If] of this.slots) ff.includes(If.segment) || (this.release(If), this.slots.delete(tf))
+       _buildResourceAttributes() {
+         return AB(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2031-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1729-L1730)

```diff
-       release(ff) {
-         this.shown === ff && (this.shown = null), ff.abort.abort(), ff.video.pause(), ff.video.removeAttribute("src"), ff.video.load(), ff.video.remove(), null !== ff.objectUrl && URL.revokeObjectURL(ff.objectUrl)
+       _enqueue(xx) {
+         var Ex;
+         if (this._instance.optedOut) return;
+         const Hx = null !== (Ex = this._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Ex ? Ex : [];
+         this._maxQueueSize > Hx.length || (Hx.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Hx.push(xx), this._instance.setPersistedProperty(fH.LogsQueue, Hx), this._maxBufferSize > Hx.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(wB(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const xx = this._instance.getPersistedProperty(fH.LogsQueue);
+         return !!xx && xx.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2064-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1732-L1756)

```diff
-       watchFrames(ff) {
-         const {
-           video: tf
-         } = ff;
-         if ("function" !== typeof tf.requestVideoFrameCallback) return;
-         const If = (bf, ef) => {
-           if (!this.slots.has(ff.segment.sequence)) return;
-           const Lf = tf.ownerDocument.defaultView,
-             nf = null === Lf ? 0 : Lf.performance.timeOrigin - performance.timeOrigin,
-             Ef = cI(ff.segment, this.clock.timeAtWall(ef.expectedDisplayTime + nf)),
-             af = this.lastPresented,
-             df = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== af && af.slot === ff && df && this.clock.playing && ef.mediaTime > af.mediaTimeS) {
-             const ff = Math.abs(function(ff, tf, If) {
-               return If < ff ? 1e3 * (If - ff) : 1e3 * Math.max(0, If - tf)
-             }(af.mediaTimeS, ef.mediaTime, af.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (xx => {
+           this._consecutiveFlushFailures++, this._flushJitter = nB(), this._logger.error("PostHog logs flush failed:", xx)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2079-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1759-L1798)

```diff
-     const uI = 1 / 30,
-       XI = ["#noa-canvas", "#noa-container"];
-     class oI {
-       constructor(ff, tf) {
-         var If, bf, ef, Lf, nf, Ef, af, df;
-         let sf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.tD);
-           const ff = performance.now();
-           this.applySkips();
-           const tf = this.clock.timeMs();
-           this.annotations.update(tf, this.clock.speed), this.videoLayer.update(tf), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(tf)) : this.domLayer.update(tf, this.clock.playing, ff);
-           const If = this.getState();
-           (null === this.lastState || function(ff, tf) {
-             return Object.keys(ff).some((If => "positionMs" === If ? Math.floor(ff.positionMs / 1e3) !== Math.floor(tf.positionMs / 1e3) : ff[If] !== tf[If]))
-           }(If, this.lastState)) && this.emitState(If)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function qB(xx, Ex, Hx, Kx) {
+       let rx = "";
+       return Kx && (rx = Object.keys(Kx).sort().map((xx => `${JSON.stringify(xx)}:${JSON.stringify(Kx[xx])}`)).join(",")), `${xx}\0${Ex}\0${null!=Hx?Hx:""}\0${rx}`
+     }
+     var gB = class {
+       constructor(xx, Ex, Hx) {
+         this._instance = xx, this._config = Ex, this._logger = Hx, this._series = new Map, this._flushTimer = new QB((() => this.flush().catch((xx => {
+           this._logger.error("Metrics flush failed:", xx)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Br, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Hx = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: xx,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(xx, Ex, Hx) {
+         this._capture({
+           name: xx,
+           type: "gauge",
+           value: Ex,
+           unit: null == Hx ? void 0 : Hx.unit,
+           attributes: null == Hx ? void 0 : Hx.attributes
+         })
```

#### 121. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(xx, Ex, Hx) {
+         this._capture({
+           name: xx,
+           type: "histogram",
+           value: Ex,
+           unit: null == Hx ? void 0 : Hx.unit,
+           attributes: null == Hx ? void 0 : Hx.attributes
+         })
```

#### 122. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2119-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var xx = this;
+         const Ex = this._flushPromise,
+           Hx = function() {
+             var Hx = eH((function*() {
+               Ex && (yield Ex.catch((() => {}))), yield xx._doFlush()
+             }));
+             return function() {
+               return Hx.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Hx && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Hx, Hx
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2172-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1812-L1814)

```diff
-       subscribe(ff) {
-         return this.listeners.add(ff), ff(this.getState()), () => {
-           this.listeners.delete(ff)
+       _fold(xx, Ex) {
+         switch (xx.type) {
+           case "count":
+             var Hx;
+             xx.total = (null !== (Hx = xx.total) && void 0 !== Hx ? Hx : 0) + Ex;
+             break;
+           case "gauge":
+             xx.last = Ex;
+             break;
+           case "histogram": {
+             xx.hist || (xx.hist = {
+               count: 0,
+               sum: 0,
+               min: Ex,
+               max: Ex,
+               bucketCounts: new Array(FB.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2199-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1817-L1827)

```diff
-       getState() {
-         const ff = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ff),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ff),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(xx) {
+         const Ex = this._config.beforeSend;
+         if (!Ex) return xx;
+         const Hx = GH(Ex) ? Ex : [Ex];
+         let Kx = xx;
+         for (const rx of Hx) try {
+           const xx = rx(Kx);
+           if (!xx) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           Kx = xx
+         } catch (xx) {
+           return this._logger.error("Error in beforeSend function for metric:", xx), null
+         }
+         return Kx
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2331-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const VB = function(xx) {
+         let {
+           debugEnabled: Ex
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Hx = {
+           _log(Hx) {
+             let Kx;
+             try {
+               Kx = typeof window > "u" ? void 0 : window
+             } catch (xx) {
+               return
+             }
+             for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
+             Kx && (rx.DEBUG || Kx.POSTHOG_DEBUG || Ex) && !tH(Kx.console) && Kx.console && ("__rrweb_original__" in Kx.console[Hx] ? Kx.console[Hx].__rrweb_original__ : Kx.console[Hx])(xx, ...Bx)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(xx) {
+       return 0 > xx ? Math.ceil(xx) : Math.floor(xx)
+     }), Number.isInteger || (Number.isInteger = function(xx) {
+       return wH(xx) && isFinite(xx) && Math.floor(xx) === xx
+     });
+     var NB = class xx {
+         constructor(xx) {
+           if (this.bytes = xx, 16 !== xx.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(Ex, Hx, Kx, rx) {
+           if (!Number.isInteger(Ex) || !Number.isInteger(Hx) || !Number.isInteger(Kx) || !Number.isInteger(rx) || 0 > Ex || 0 > Hx || 0 > Kx || 0 > rx || Ex > 0xffffffffffff || Hx > 4095 || Kx > 1073741823 || rx > 4294967295) throw new RangeError("invalid field value");
+           const vx = new Uint8Array(16);
+           return vx[0] = Ex / Math.pow(2, 40), vx[1] = Ex / Math.pow(2, 32), vx[2] = Ex / Math.pow(2, 24), vx[3] = Ex / Math.pow(2, 16), vx[4] = Ex / 256, vx[5] = Ex, vx[6] = 112 | Hx >>> 8, vx[7] = Hx, vx[8] = 128 | Kx >>> 24, vx[9] = Kx >>> 16, vx[10] = Kx >>> 8, vx[11] = Kx, v … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let Eo;
+     const Ho = () => Ko().toString(),
+       Ko = () => (Eo || (Eo = new CB)).generate();
+     let ro = "";
+     const vo = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let Bo = null;
+     const oo = {
+       _is_supported() {
+         if (!QH(Bo)) return Bo;
+         if (Bo = !1, sE) try {
+           const xx = `__ph_cookie_support_${Ho()}`;
+           oo._set(xx, "xyz"), Bo = '"xyz"' === zB(xx), oo._remove(xx)
+         } catch (Kx) {
+           Bo = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let fo = null;
+     const co = {
+         _is_supported() {
+           if (!QH(fo)) return fo;
+           let xx = !0;
+           if (tH(zE)) xx = !1;
+           else try {
+             const Ex = "__mplssupport__";
+             co._set(Ex, "xyz"), '"xyz"' !== co._get(Ex) && (xx = !1), co._remove(Ex)
+           } catch (rx) {
+             xx = !1
+           }
+           return xx || IB.error("localStorage unsupported; falling back to cookie store"), fo = xx, xx
+         },
+         _error(xx) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var bo = class {
+       constructor(xx) {
+         this._instance = xx
```

#### 132. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1848-L1849)

```diff
-       seekToPosition(ff) {
-         this.seekToTime(this.timeline.toTime(ff))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1851-L1852)

```diff
-       seekBy(ff) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ff)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1854-L1855)

```diff
-       stepFrame(ff) {
-         this.clock.pause(), this.seekBy(ff * uI * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1857-L1859)

```diff
-       setSpeed(ff) {
-         var tf;
-         this.clock.setSpeed(ff), null === (tf = this.domLayer) || void 0 === tf || tf.setSpeed(ff), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 136. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1861-L1862)

```diff
-       setSkipInactive(ff) {
-         this.skipInactive = ff, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1864-L1867)

```diff
-       goToChapter(ff) {
-         const tf = this.clock.timeMs(),
-           If = 1 === ff ? this.chapters.find((ff => ff.startMs > tf + 500)) : this.chapters.findLast((ff => ff.startMs < tf - 2e3));
-         void 0 !== If && this.seekToTime(If.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1869-L1871)

```diff
-       destroy() {
-         var ff;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ff = this.domLayer) || void 0 === ff || ff.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(xx) {
+         this.sKx._set(this._storageKey, xx ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1873-L1874)

```diff
-       getNotice(ff) {
-         return this.annotations.isHiddenAt(ff) ? "tabHidden" : this.videoLayer.failedAt(ff) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ff) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.sKx._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2810-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1876-L1891)

```diff
-       applySkips() {
-         var ff;
-         if (!this.clock.playing) return;
-         const tf = this.clock.timeMs(),
-           If = this.timeline.nextPlayableTime(tf);
-         if (null === If) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const bf = this.skipInactive ? this.annotations.inactiveRanges.find((ff => If >= ff.startMs && If < ff.endMs - 500)) : void 0,
-           ef = null !== (ff = null === bf || void 0 === bf ? void 0 : bf.endMs) && void 0 !== ff ? ff : If;
-         ef !== tf && this.seekToTime(ef)
-       }
-       seekToTime(ff) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ff))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var ff;
-         null === (ff = this.domLayer) || void 0 === ff || ff.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: xx,
+           opt_out_capturing_cookie_prefix: Ex,
+           consent_persistence_name: Hx
+         } = this._instance.config;
+         return Hx || (Ex ? Ex + xx : "__ph_opt_in_out_" + xx)
+       }
+       get _storedConsent() {
+         const xx = this.sKx._get(this._storageKey);
+         return kH(xx) ? 1 : hH(MH, xx) ? 0 : -1
+       }
+       get sKx() {
+         const xx = this._config.opt_out_capturing_persistence_type,
+           Ex = "localStorage" === xx ? co : oo,
+           Hx = Ex._is_supported() ? Ex : Ro;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == CE ? void 0 : CE.doNotTrack, null == CE ? void 0 : CE.msDoNotTrack, oH.doNotTrack, null == CE ? void 0 : CE.globalPrivacyControl].some((xx => kH(xx)))
```

#### 142. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1896-L1898)

```diff
-       emitState(ff) {
-         this.lastState = ff;
-         for (const tf of this.listeners) tf(ff)
+     };
+ 
+     function Qo(xx, Ex) {
+       var Hx;
+       const Kx = null == xx || null === (Hx = xx.config) || void 0 === Hx ? void 0 : Hx.get_current_url;
+       if (!uH(Kx)) return Ex;
+       try {
+         const xx = Kx(Ex);
+         return AH(xx) && xx ? xx : Ex
+       } catch (xx) {
+         return IB.error("Error in get_current_url, falling back to window.location.href", xx), Ex
```

#### 143. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1905-L1913)

```diff
-       let {
-         label: tf,
-         held: If,
-         wide: bf = !1
-       } = ff;
-       return (0, Cf.jsx)("span", {
-         className: `brv-key${If?" brv-key-held":""}${bf?" brv-key-wide":""}`,
-         children: tf
-       })
+       var Ex;
+       return xx instanceof Element && ("__POSTHOG_TOOLBAR__" === xx.id || !!(null === (Ex = xx.closest) || void 0 === Ex ? void 0 : Ex.call(xx, ".toolbar-global-fade-container")))
```

#### 144. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1927-L1978)

```diff
-       const [tf, If] = (0, bf.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, bf.useEffect)((() => {
-         let tf = 0,
-           bf = "";
-         const ef = () => {
-           tf = requestAnimationFrame(ef);
-           const Lf = ff.timeline.toTime(ff.getPositionMs()),
-             {
-               actions: nf,
-               keys: Ef
-             } = ff.input,
-             zf = function(ff, tf) {
-               const If = df(ff, tf);
- ... (36 more removed lines; see GitHub link above)
+       return !!xx && 1 === xx.nodeType
+     }
+ 
+     function Do(xx, Ex) {
+       return !!xx && !!xx.tagName && xx.tagName.toLowerCase() === Ex.toLowerCase()
```

#### 145. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2864) · [Before (L1982-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L1982-L2053)

```diff
-       let {
-         controller: tf,
-         labels: If
-       } = ff;
-       const {
-         bits: bf,
-         presses: ef
-       } = rI(tf), Lf = ff => function(ff, tf) {
-         return 0 !== (ff & 1 << nf.indexOf(tf))
-       }(bf, ff);
-       return (0, Cf.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, Cf.jsx)("div", {
-           className: "brv-input-slot",
-           children: ef.map((ff => {
- ... (56 more removed lines; see GitHub link above)
+       return !!xx && 3 === xx.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2868) · [Before (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2075-L2084)

```diff
-       let {
-         path: tf
-       } = ff;
-       return (0, Cf.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Cf.jsx)("path", {
-           d: tf
-         })
-       })
+       return !!xx && 11 === xx.nodeType && wo(xx.host)
```

#### 147. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2872-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2093-L2105)

```diff
-       let {
-         label: tf,
-         onClick: If,
-         children: bf
-       } = ff;
-       return (0, Cf.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: tf,
-         "aria-label": tf,
-         onClick: If,
-         children: bf
-       })
+       return xx ? PH(xx).split(/\s+/) : []
+     }
+ 
+     function go(xx, Ex) {
+       const Hx = function(xx) {
+         var Ex;
+         const Hx = null == zE || null === (Ex = zE.location) || void 0 === Ex ? void 0 : Ex.href;
+         return tH(Hx) ? void 0 : Qo(xx, Hx)
+       }(Ex);
+       return !!(Hx && xx && xx.some((xx => Hx.match(xx))))
```

#### 148. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === ff ? document.exitFullscreen() : ff.requestFullscreen()).catch((ff => {
-         console.warn("Couldn't toggle fullscreen.", ff)
-       }))
+       let Ex = "";
+       switch (typeof xx.className) {
+         case "string":
+           Ex = xx.className;
+           break;
+         case "object":
+           Ex = (xx.className && "baseVal" in xx.className ? xx.className.baseVal : null) || xx.getAttribute("class") || "";
+           break;
+         default:
+           Ex = ""
+       }
+       return qo(Ex)
```

#### 149. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2900) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2116-L2347)

```diff
-       let {
-         data: tf,
-         className: If,
-         autoPlay: ef = !1,
-         options: Lf,
-         labels: nf = OI,
-         onController: Ef
-       } = ff;
-       const af = (0, bf.useRef)(null),
-         df = (0, bf.useRef)(null),
-         sf = (0, bf.useRef)(Lf);
-       sf.current = Lf;
-       const Df = (0, bf.useRef)(ef);
-       Df.current = ef;
-       const zf = (0, bf.useRef)(Ef);
-       zf.current = Ef;
- ... (216 more removed lines; see GitHub link above)
+       return nH(xx) ? null : PH(xx).split(/(\s+)/).filter((xx => jf(xx))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2904-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: tf,
-         recordingId: If,
-         userContext: ef,
-         autoPlay: Lf
-       } = ff;
+       let Ex = "";
+       return vf(xx) && !Bf(xx) && xx.childNodes && xx.childNodes.length && UB(xx.childNodes, (function(xx) {
+         var Hx;
+         Fo(xx) && xx.textContent && (Ex += null !== (Hx = Io(xx.textContent)) && void 0 !== Hx ? Hx : "")
+       })), PH(Ex)
+     }
+ 
+     function Uo(xx) {
+       var Ex;
+       return tH(xx.target) ? xx.srcElement || null : (null === (Ex = xx.target) || void 0 === Ex ? void 0 : Ex.shadowRoot) ? xx.composedPath()[0] || null : xx.target || null
+     }
+     const ko = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function Mo(xx, Ex) {
+       const Hx = xx.matches || xx.matchesSelector || xx.msMatchesSelector || xx.mozMatchesSelector || xx.webkitMatchesSelector || xx.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2977-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2360-L2386)

```diff
-         t: nf
-       } = (0, Kf.B)(), [Ef, af] = (0, bf.useState)({
-         status: "loading"
-       }), [df, sf] = (0, bf.useState)(0), Df = (0, bf.useMemo)((() => function(ff) {
-         return {
-           play: ff("studio:replayPlay"),
-           pause: ff("studio:replayPause"),
-           speed: ff("studio:replaySpeed"),
-           skipInactive: ff("studio:replaySkipIdle"),
-           fullscreen: ff("studio:replayFullscreen"),
-           tabHidden: ff("studio:replayTabHidden"),
-           videoFailed: ff("studio:replayVideoFailed"),
-           nothingToShow: ff("studio:replayNothingToShow"),
-           videoGap: ff("studio:replayVideoGap"),
-           error: ff("general:error"),
-           graphicsCrash: ff("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: ox
+       } = rf(xx, !1);
+       return !(Kx && function(xx, Ex) {
+         let Hx, {
+           safeText: Kx,
+           ariaLabel: rx
+         } = Ex;
+         if (!0 === xx) Hx = Lo;
+         else {
+           if (!GH(xx)) return !1;
+           if (xx.length > Wo) return IB.error(`[PostHog] content_ignorelist array cannot exceed ${Wo} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           Hx = xx.map((xx => xx.toLowerCase()))
```

#### 152. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2388-L2398)

```diff
-       }(nf)), [nf]), zf = (0, bf.useMemo)((() => ({
-         resourceHosts: AI,
-         loadTelemetryChunk: Af.A,
-         refreshUrls: async () => (0, Af.r)(await YI.e.getReplay(ef, tf, If)),
-         segmentUrls: {
-           load: async ff => (await YI.e.getReplaySegmentUrls(ef, tf, If, ff, [])).videoSegments,
-           maxSequences: Vf.d
-         },
-         telemetryUrls: {
-           load: async ff => (await YI.e.getReplaySegmentUrls(ef, tf, If, [], ff)).telemetrySegments,
-           maxSequences: Vf.k
+         return Hx.some((xx => No(Kx, xx) || No(rx, xx)))
+       }(Kx, function(xx, Ex) {
+         for (const Hx of Ex)
+           if (Co(Hx)) return so(Hx);
+         for (const Hx of Ex) {
+           try {
+             if ("pointer" !== (null == zE ? void 0 : zE.getComputedStyle(Hx).getPropertyValue("cursor"))) break
+           } catch (xx) {
+             break
+           }
+           const Ex = so(Hx);
+           if (Ex.safeText || Ex.ariaLabel) return Ex
```

#### 153. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3003-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2400-L2401)

```diff
-       })), [tf, If]);
-       return (0, bf.useEffect)((() => {
+         return so(xx)
+       }(xx, ox)) || Jo(ox, Hx))
+     }
+     const Kf = xx => !xx || Do(xx, "html") || !wo(xx),
+       rf = (xx, Ex) => {
+         if (!zE || Kf(xx)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3013-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2403-L2425)

```diff
-         return af({
-           status: "loading"
-         }), (0, Af.C)({
-           getReplay: () => YI.e.getReplay(ef, tf, If),
-           loadDomEvents: Af.x,
-           onPreparing: () => {
-             af({
-               status: "preparing"
-             })
-           },
-           wait: ff => new Promise((tf => {
-             setTimeout(tf, ff)
-           })),
-           isCancelled: () => ff
-         }).then((tf => {
-           if (!ff && null !== tf) {
- ... (7 more removed lines; see GitHub link above)
+         const Kx = [xx];
+         let rx = xx;
+         for (; rx.parentNode && !Do(rx, "body");) {
+           if (Xo(rx.parentNode)) {
+             Kx.push(rx.parentNode.host), rx = rx.parentNode.host;
+             continue
```

#### 155. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3020-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2427-L2455)

```diff
-         })).catch((tf => {
-           console.error("Failed to load studio replay", tf), ff || af({
-             status: "error",
-             message: (0, Af.m)(tf, nf("studio:replayLoadFailed"))
-           })
-         })), () => {
-           ff = !0
-         }
-       }), [tf, If, df]), "loading" === Ef.status ? (0, Cf.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, Cf.jsx)(Bf.d, {})
-       }) : "preparing" === Ef.status ? (0, Cf.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, Cf.jsx)(Bf.d, {}), nf("studio:replayPreparing")]
-       }) : "error" === Ef.status ? (0, Cf.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const vx = eo(rx);
+           if (!vx) break;
+           if (Ex || ko.indexOf(vx.tagName.toLowerCase()) > -1) Hx = !0;
+           else try {
+             const xx = zE.getComputedStyle(vx);
+             xx && "pointer" === xx.getPropertyValue("cursor") && (Hx = !0)
+           } catch (xx) {}
+           Kx.push(vx), rx = vx
+         }
+         return {
+           parentIsUsefulElement: Hx,
+           targetElementList: Kx
+         }
+       };
+ 
+     function vf(xx) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3056) · [Before (L2459-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2459-L2476)

```diff
-       let {
-         onPlay: tf
-       } = ff;
-       const {
-         t: If
-       } = (0, Kf.B)();
-       return (0, Cf.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": If("general:play"),
-         onClick: tf,
-         children: (0, Cf.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, Cf.jsx)(Yf.b, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(Do(xx, "input") && !["button", "checkbox", "submit", "reset"].includes(xx.type) || Do(xx, "select") || Do(xx, "textarea") || "true" === xx.getAttribute("contenteditable"))
```

#### 157. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2478-L2503` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3058) · [Before (L2478-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2478-L2503)

```diff
-     const jI = Af.Q.replay,
-       RI = Af.Q.filters,
-       PI = Af.Q.endedAt,
-       yI = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       mI = {
-         mobile: "studio:replayTagMobile",
- ... (10 more removed lines; see GitHub link above)
+     const of = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), ff = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Tf = [16, 15, 14,  … [truncated]
```

#### 158. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2506-L2535` → after: `L3061-L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3061-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3061-L3067) · [Before (L2506-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2506-L2535)

```diff
-       let {
-         item: tf,
-         selected: If,
-         onSelect: bf
-       } = ff;
-       const {
-         t: ef
-       } = (0, Kf.B)(), nf = (0, Af.q)(tf);
-       return (0, Cf.jsxs)("button", {
-         type: "button",
-         className: Lf()("StudioReplayListItem", {
-           StudioReplayListItemSelected: If
-         }),
-         onClick: bf,
-         children: [(0, Cf.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let Ex = 0,
+         Hx = !1;
+       for (let Kx = xx.length - 1; Kx >= 0; Kx--) {
+         let rx = xx.charCodeAt(Kx) - 48;
+         Hx && (rx *= 2, rx > 9 && (rx -= 9)), Ex += rx, Hx = !Hx
+       }
+       return Ex % 10 == 0
```

#### 159. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2539-L2563` → after: `L3071-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3071-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3071-L3101) · [Before (L2539-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2539-L2563)

```diff
-       let {
-         gameAnalyticsId: tf,
-         userContext: If,
-         availability: bf
-       } = ff;
-       const {
-         t: ef
-       } = (0, Kf.B)();
-       return "on" === bf ? (0, Cf.jsx)(NI, {
-         gameAnalyticsId: tf,
-         userContext: If
-       }) : "failed" === bf ? (0, Cf.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Cf.jsx)(Yf.b, {
-           name: "face-dizzy"
-         }), ef("studio:replaysStartFailed"), (0, Cf.jsx)(Qf.db, {
- ... (9 more removed lines; see GitHub link above)
+       let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (nH(xx)) return !1;
+       if (AH(xx)) {
+         if (xx = PH(xx), Ex ? of.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
+             let Ex;
+             for (ff.lastIndex = 0; Ex = ff.exec(xx);) {
+               const xx = Ex[2];
+               if (!xx) continue;
+               const Hx = xx.replace(/[- ]/g, "");
+               for (let Ex = 0; Hx.length > Ex; Ex++)
+                 for (const xx of Tf) {
+                   const Kx = Ex + xx;
+                   if (Hx.length >= Kx) {
+                     const xx = Hx.slice(Ex, Kx);
+                     if (of.test(xx) && Zf(xx)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2567-L2598` → after: `L3105-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3105-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3105-L3107) · [Before (L2567-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2567-L2598)

```diff
-       var tf, If;
-       let {
-         gameAnalyticsId: ef,
-         userContext: nf
-       } = ff;
-       const {
-         t: Ef
-       } = (0, Kf.B)(), af = function(ff, tf) {
-         const {
-           t: If
-         } = (0, Kf.B)(), [ef, Lf] = (0, bf.useState)({
-           status: "loading"
-         });
-         return (0, bf.useEffect)((() => {
-           let bf = !1;
-           return Lf({
- ... (16 more removed lines; see GitHub link above)
+       let Ex = yo(xx);
+       return Ex = `${Ex} ${Sf(xx)}`.trim(), jf(Ex) ? Ex : ""
+     }
```

#### 161. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2600-L2604` → after: `L3109-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3109-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3109-L3160) · [Before (L2600-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2600-L2604)

```diff
-       function jf(ff) {
-         ff === Uf && ff === wf || (Vf.current = null, kf.current = !0, Tf(!0), Jf(ff), sf((tf => {
-           (0, lf.i)(tf, jI, ff)
-         }), {
-           push: !0
+     function Sf(xx) {
+       let Ex = "";
+       return xx && xx.childNodes && xx.childNodes.length && UB(xx.childNodes, (function(xx) {
+         var Hx;
+         if (xx && "span" === (null === (Hx = xx.tagName) || void 0 === Hx ? void 0 : Hx.toLowerCase())) try {
+           const Hx = yo(xx);
+           Ex = `${Ex} ${Hx}`.trim(), xx.childNodes && xx.childNodes.length && (Ex = `${Ex} ${Sf(xx)}`.trim())
+         } catch (xx) {
+           IB.error("[AutoCapture]", xx)
+         }
+       })), Ex
+     }
+ 
+     function df(xx) {
+       return xx.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2608-L2611` → after: `L3178-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L3178-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L3178-L3245) · [Before (L2608-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L2608-L2611)

```diff
-       function Rf(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         wf !== Uf && (Vf.current = wf), sf((If => {
-           (0, lf.i)(If, jI, wf), (0, lf.i)(If, RI, (0, Af.e)(ff)), tf && (0, lf.i)(If, PI, null)
+     function bf(xx, Ex) {
+       let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const Kx = xx.config.segment;
+       if (!Kx) return Ex();
+       const {
+         analytics: rx,
+         filterProperties: vx
+       } = (xx => uH(xx.register))(Bx = Kx) ? {
+         analytics: Bx
+       } : Bx;
+       var Bx;
+       ! function(xx, Ex, Hx, Kx) {
+         const rx = Ex => {
+             const rx = () => Ex.anonymousId() || Ho();
+             xx.config.get_device_id = rx, Kx && Ex.id() && (xx.register({
+               distinct_id: Ex.id(),
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5-L10` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L4-L10) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L5-L10)

```diff
-   41802: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Vn,
-       e: () => jn,
-       h: () => Rn,
-       l: () => za
+   41254: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       getBlockFaces: () => hx,
+       getIngameIconUrl: () => jx,
+       getItemIconUrl: () => Zx,
+       getItemTextureUrl: () => Px,
+       getParticleTextureUrl: () => Yx
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L12-L282` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L12-L18) · [Before (L12-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L12-L282)

```diff
-     var bf, ef = Object.defineProperty,
-       Lf = (ff, tf, If) => ((ff, tf, If) => tf in ff ? ef(ff, tf, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: If
-       }) : ff[tf] = If)(ff, "symbol" !== typeof tf ? tf + "" : tf, If),
-       nf = Object.defineProperty,
-       Ef = (ff, tf, If) => ((ff, tf, If) => tf in ff ? nf(ff, tf, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: If
-       }) : ff[tf] = If)(ff, "symbol" !== typeof tf ? tf + "" : tf, If),
-       af = (ff => (ff[ff.Document = 0] = "Document", ff[ff.DocumentType = 1] = "DocumentType", ff[ff.Element = 2] = "Element", ff[ff.Text = 3] = "Text", ff[ff.CDATA = 4] = "CDATA", ff[ff.Comment = 5] = "Comment", ff))(af || {});
-     const df = {
- ... (255 more removed lines; see GitHub link above)
+     var Kx = Hx(12135),
+       rx = Hx(41257),
+       vx = Hx(12044),
+       Bx = Hx(5616);
+     const ox = new Set,
+       fx = new Set;
+     let cx = null;
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L285-L286` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L21-L23) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L285-L286)

```diff
-       const tf = ff.type;
-       return ff.hasAttribute("data-rr-is-password") ? "password" : tf ? Yf(tf) : null
+       ox.has(xx) || (ox.add(xx), fx.add(xx), cx ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${fx.size} names`, [...fx]), fx.clear(), cx = null
+       }), 1e3))
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L292-L294` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L28-L30) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L292-L294)

```diff
-         If = new URL(ff, tf ?? window.location.href)
-       } catch (ef) {
-         return null
+         return (0, vx.getDefaultTexture)(xx, Ex).url
+       } catch {
+         return Tx(xx), null
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L326-L483` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L35-L37) · [Before (L326-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L326-L483)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ff.replace(Nf, "") : ff.replace(vf, "$1")
-     }
- 
-     function Zf(ff, tf) {
-       return function(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const bf = Array.from(tf.childNodes),
-           ef = [];
-         let Lf = 0;
-         if (bf.length > 1 && ff && "string" === typeof ff) {
-           let tf = Gf(ff, If);
-           const nf = tf.length / ff.length;
-           for (let Ef = 1; Ef < bf.length; Ef++)
-             if (bf[Ef].textContent && "string" === typeof bf[Ef].textContent) {
-               const af = Gf(bf[Ef].textContent, If),
-                 df = 100;
- ... (142 more removed lines; see GitHub link above)
+       var Ex, Hx;
+       const vx = rx.o[xx];
+       if (!vx || vx.itemTexture || !vx.textureInfo) return null;
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L485-L695` → after: `L39-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L39-L49) · [Before (L485-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L485-L695)

```diff
-         doc: If,
-         mirror: bf,
-         blockClass: ef,
-         blockSelector: Lf,
-         needsMask: nf,
-         inlineStylesheet: Ef,
-         maskInputOptions: df = {},
-         maskTextFn: sf,
-         maskInputFn: Df,
-         dataURLOptions: zf = {},
-         inlineImages: uf,
-         recordCanvas: Xf,
-         keepIframeSrcFn: of,
-         newlyAddedElement: Cf = !1,
-         cssCaptured: wf = !1
-       } = tf, Uf = function(ff, tf) {
- ... (195 more removed lines; see GitHub link above)
+         textureInfo: ox,
+         texturePerSide: fx
+       } = vx, cx = xx => {
+         return "string" === typeof(Ex = fx && Array.isArray(ox) ? ox[fx[xx]] : ox) ? px(Ex, Bx.i.BLOCK) : Ex && "object" === typeof Ex && "animTextures" in Ex ? px((0, Kx.o)(Ex), Bx.i.BLOCK) : null;
+         var Ex
+       }, Tx = cx(2);
+       return Tx ? {
+         top: Tx,
+         left: null !== (Ex = cx(4)) && void 0 !== Ex ? Ex : Tx,
+         right: null !== (Hx = cx(0)) && void 0 !== Hx ? Hx : Tx
+       } : null
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L699` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L53-L55) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L699)

```diff
-       return void 0 === ff || null === ff ? "" : ff.toLowerCase()
+       var Ex;
+       const Hx = rx.o[xx];
+       return px(null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.itemTexture) && void 0 !== Ex ? Ex : "string" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.textureInfo) ? Hx.textureInfo : xx, Bx.i.ITEM)
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L703-L935` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L59-L60) · [Before (L703-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L703-L935)

```diff
-       return !0 === ff || "all" === ff ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === ff,
-         headMetaDescKeywords: "all" === ff,
-         headTitleMutations: "all" === ff
-       } : ff || {}
-     }
- 
-     function st(ff, tf) {
- ... (217 more removed lines; see GitHub link above)
+       var Ex, Hx;
+       return rx.o[xx] ? null !== (Ex = null === (Hx = hx(xx)) || void 0 === Hx ? void 0 : Hx.top) && void 0 !== Ex ? Ex : Px(xx) : null
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L962` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L64) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L962)

```diff
-       return ff && ff.__esModule && Object.prototype.hasOwnProperty.call(ff, "default") ? ff.default : ff
+       return px(xx, Bx.i.ICON)
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L966-L1744` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L68-L71) · [Before (L966-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L966-L1744)

```diff
-       if (ff.__esModule) return ff;
-       var tf = ff.default;
-       if ("function" == typeof tf) {
-         var If = function ff() {
-           return this instanceof ff ? Reflect.construct(tf, arguments, this.constructor) : tf.apply(this, arguments)
-         };
-         If.prototype = tf.prototype
-       } else If = {};
-       return Object.defineProperty(If, "__esModule", {
-         value: !0
-       }), Object.keys(ff).forEach((function(tf) {
-         var bf = Object.getOwnPropertyDescriptor(ff, tf);
-         Object.defineProperty(If, tf, bf.get ? bf : {
-           enumerable: !0,
-           get: function() {
-             return ff[tf]
- ... (763 more removed lines; see GitHub link above)
+       try {
+         return Hx(5765)(`./${xx}.png`)
+       } catch {
+         return Tx(xx), null
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1748-L3280` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L74-L78) · [Before (L1748-L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L1748-L3280)

```diff
- 
-     function RI() {
-       if (Nt) return vt;
-       Nt = 1;
-       let {
-         SourceMapConsumer: ff,
-         SourceMapGenerator: tf
-       } = Jt, {
-         dirname: If,
-         relative: bf,
-         resolve: ef,
-         sep: Lf
-       } = Jt, {
-         pathToFileURL: nf
-       } = Jt, Ef = jI(), af = Boolean(ff && tf), df = Boolean(If && ef && bf && Lf);
-       return vt = class {
- ... (1517 more removed lines; see GitHub link above)
+   },
+   41290: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx
+     });
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L3282-L11230` → after: `L80-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L80-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/302.js#L80-L235) · [Before (L3282-L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/302.js#L3282-L11230)

```diff
-       script: "noscript",
-       altglyph: "altGlyph",
-       altglyphdef: "altGlyphDef",
-       altglyphitem: "altGlyphItem",
-       animatecolor: "animateColor",
-       animatemotion: "animateMotion",
-       animatetransform: "animateTransform",
-       clippath: "clipPath",
-       feblend: "feBlend",
-       fecolormatrix: "feColorMatrix",
-       fecomponenttransfer: "feComponentTransfer",
-       fecomposite: "feComposite",
-       feconvolvematrix: "feConvolveMatrix",
-       fediffuselighting: "feDiffuseLighting",
-       fedisplacementmap: "feDisplacementMap",
-       fedistantlight: "feDistantLight",
- ... (7933 more removed lines; see GitHub link above)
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
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/303.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/303.js#L4-L7)

```diff
-   41808: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => zf,
-       installListedShaderPack: () => Df
+   41309: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       playDocsSound: () => fx
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L21` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/303.js#L8-L32) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/303.js#L9-L21)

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
+     var Kx = Hx(7234),
+       rx = Hx(12032),
+       vx = Hx(1404),
+       Bx = Hx(12026);
+     const ox = new Map;
+ 
+     function fx(xx, Ex, Hx, fx, cx) {
+       let Tx, px = 0;
+       if (Ex) Tx = new Kx.Howl({
+         src: [`${vx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
+         html5: !0,
+         volume: Hx
+       });
+       else {
+         const Ex = (0, rx.s)(xx);
+         px = Ex.ms / 1e3, Tx = ox.get(xx), Tx || (Tx = new Kx.Howl({
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L45` → after: `L34-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/303.js#L34-L71) · [Before (L23-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/303.js#L23-L45)

```diff
-       const If = await zf(ff, tf);
-       return "failed" === If.kind ? If : await (0, df.saveShaderPack)(If.stored, tf) ? ((0, af.e)(), If) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function zf(ff, tf) {
-       const If = await async function(ff) {
-         let {
-           packId: tf,
-           sourceHash: If
-         } = ff;
-         try {
-           const ff = await fetch(`${Lf.clientSideServerUrls.s3Url}/${(0,bf.S)(tf,If)}`, {
-             headers: {
-               Accept: "application/json"
- ... (7 more removed lines; see GitHub link above)
+       let Zx = !1;
+       const jx = xx => {
+           Zx || (Zx = !0, Tx.off("play", Yx, hx), Tx.off("end", Sx, hx), Tx.off("loaderror", Gx), Tx.off("playerror", dx, hx), Ex && Tx.unload(), cx.onEnd(xx))
+         },
+         Yx = () => {
+           cx.onPlay(Px())
+         },
+         Sx = () => {
+           jx(!1)
+         },
+         dx = (Ex, Hx) => {
+           console.error(`Could not play docs sound ${xx}`, Hx), jx(!0)
+         },
+         Gx = (Hx, Kx) => {
+           Ex || ox.get(xx) !== Tx || (ox.delete(xx), Tx.unload()), dx(Hx, Kx)
+         };
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/304.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/304.js#L1)

```diff
- /*! For license information please see b4ruis.304.eee248d0.chunk.js.LICENSE.txt */
+ /*! For license information please see bvbs3a.304.52a62da5.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L5-L27` → after: `L5-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L5-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/304.js#L5-L4814) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/304.js#L5-L27)

```diff
-   41817: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       FirebaseError: () => bf.d,
-       SDK_VERSION: () => bf.g,
-       _DEFAULT_ENTRY_NAME: () => bf.j,
-       JN: () => bf.m,
-       _addOrOverwriteComponent: () => bf.p,
-       _apps: () => bf.r,
-       _clearComponents: () => bf.u,
-       _components: () => bf.v,
-       _getProvider: () => bf.y,
-       _registerComponent: () => bf.C,
-       _removeServiceInstance: () => bf.G,
-       deleteApp: () => bf.H,
-       getApp: () => bf.M,
-       getApps: () => bf.I,
- ... (7 more removed lines; see GitHub link above)
+   43385: xx => {
+     xx.exports = function(xx) {
+       return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
+     }
+   },
+   43367: (xx, Ex, Hx) => {
+     var Kx = Hx(43369),
+       rx = Hx(43376),
+       vx = Hx(43385);
+     Hx.g.__TYPEDARRAY_POOL || (Hx.g.__TYPEDARRAY_POOL = {
+       UINT8: rx([32, 0]),
+       UINT16: rx([32, 0]),
+       UINT32: rx([32, 0]),
+       INT8: rx([32, 0]),
+       INT16: rx([32, 0]),
+       INT32: rx([32, 0]),
+ ... (4794 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L5)

```diff
-   41835: (ff, tf, If) => {
+   41691: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L7-L30` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L6-L9) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L7-L30)

```diff
-       $: () => rf,
-       A: () => Df,
-       D: () => sf,
-       H: () => zf,
-       I: () => Nf,
-       J: () => Xf,
-       K: () => Cf,
-       M: () => lf,
-       N: () => Uf,
-       R: () => Jf,
-       V: () => of,
-       W: () => wf,
-       Y: () => Af,
-       _: () => Yf,
-       b: () => uf,
-       f: () => kf,
- ... (8 more removed lines; see GitHub link above)
+       d: () => ox,
+       g: () => jx,
+       i: () => cx,
+       m: () => fx
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L32-L126` → after: `L11-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L11-L56) · [Before (L32-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L32-L126)

```diff
-     const bf = function(ff) {
-         const tf = [];
-         let If = 0;
-         for (let bf = 0; bf < ff.length; bf++) {
-           let ef = ff.charCodeAt(bf);
-           ef < 128 ? tf[If++] = ef : ef < 2048 ? (tf[If++] = ef >> 6 | 192, tf[If++] = 63 & ef | 128) : 55296 === (64512 & ef) && bf + 1 < ff.length && 56320 === (64512 & ff.charCodeAt(bf + 1)) ? (ef = 65536 + ((1023 & ef) << 10) + (1023 & ff.charCodeAt(++bf)), tf[If++] = ef >> 1 … [truncated]
-         }
-         return tf
-       },
-       ef = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (79 more removed lines; see GitHub link above)
+     var Kx = Hx(41466),
+       rx = Hx(41392),
+       vx = Hx(41614),
+       Bx = Hx(41509);
+     class ox {
+       get JC() {
+         return this._isDisposed
+       }
+       constructor(xx, Ex, Hx) {
+         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           cx = arguments.length > 7 ? arguments[7] : void 0,
+           Tx = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Bx.c)(), xx && xx.r_ ? this._engine = xx.r_().bS() : this._engine = xx, this._updatable = Hx, this._instanced = ox, this._divisor = cx || 1, this._label = Tx, Ex instanceof Kx.d ? (this._data = null, this._buffer = Ex) … [truncated]
+ ... (30 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L128-L131` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L58-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L58-L70) · [Before (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L128-L131)

```diff
-       };
-     class Lf extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+       update(xx) {
+         this.create(xx)
+       }
+       updateDirectly(xx, Ex, Hx) {
+         let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, xx, Kx ? Ex : Ex * Float32Array.BYTES_PER_ELEMENT, Hx ? Hx * this.byteStride : void 0), this._data = 0 === Ex && void 0 === Hx ? xx : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L186-L189` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L74-L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L186-L189)

```diff
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((ff, tf) => {
-           this.resolve = ff, this.reject = tf
-         }))
+       get JC() {
+         return this._isDisposed
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L191-L193` → after: `L77-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L77-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L77-L119) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L191-L193)

```diff
-       wrapCallback(ff) {
-         return (tf, If) => {
-           tf ? this.reject(tf) : this.resolve(If), "function" === typeof ff && (this.promise.catch((() => {})), 1 === ff.length ? ff(tf) : ff(tf, If))
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(xx) {
+         const Ex = 0 != xx;
+         this._instanceDivisor = xx, Ex !== this._instanced && (this._instanced = Ex, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const xx = this.getData();
+         return xx ? Array.isArray(xx) ? xx.length / (this.byteStride / 4) - this.byteOffset / 4 : (xx.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(xx, Ex, Hx, Kx, rx, Bx, px, hx, Px, Zx) {
+         let jx, Yx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           Sx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           dx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           Gx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L198-L199` → after: `L183-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L183-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L183-L205) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L198-L199)

```diff
-     function Xf() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function cx(xx) {
+       switch (xx) {
+         case fx.UVKind:
+         case fx.UV2Kind:
+         case fx.UV3Kind:
+         case fx.UV4Kind:
+         case fx.UV5Kind:
+         case fx.UV6Kind:
+           return 2;
+         case fx.NormalKind:
+         case fx.PositionKind:
+           return 3;
+         case fx.ColorKind:
+         case fx.ColorInstanceKind:
+         case fx.MatricesIndicesKind:
+         case fx.MatricesIndicesExtraKind:
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L202-L203` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L208-L209) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L202-L203)

```diff
-     function of() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Xf())
+     function Tx(xx) {
+       return xx instanceof Int8Array ? fx.BYTE : xx instanceof Uint8Array ? fx.UNSIGNED_BYTE : xx instanceof Int16Array ? fx.SHORT : xx instanceof Uint16Array ? fx.UNSIGNED_SHORT : xx instanceof Int32Array ? fx.INT : xx instanceof Uint32Array ? fx.UNSIGNED_INT : fx.FLOAT
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L206-L208` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L212-L213) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L206-L208)

```diff
-     function Cf() {
-       const ff = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ff && void 0 !== ff.id
+     function px(xx) {
+       return (0, vx.l)(xx)
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L211-L212` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L216-L219) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L211-L212)

```diff
-     function wf() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function hx(xx, Ex, Hx, Kx, rx, Bx, ox, fx) {
+       (0, vx.f)(xx, Ex, Hx, Kx, rx, Bx, ox, ((xx, Ex) => {
+         for (let Hx = 0; Hx < Kx; Hx++) fx(xx[Hx], Ex + Hx)
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L215-L217` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L222-L223) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L215-L217)

```diff
-     function Uf() {
-       const ff = Xf();
-       return ff.indexOf("MSIE ") >= 0 || ff.indexOf("Trident/") >= 0
+     function Px(xx, Ex, Hx, Kx, rx, Bx, ox, fx) {
+       return (0, vx.i)(xx, Ex, Hx, Kx, rx, Bx, ox, fx)
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L221-L225` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L229) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L221-L225)

```diff
-       try {
-         return "object" === typeof indexedDB
-       } catch (ff) {
-         return !1
-       }
+       Zx || (Zx = !0, fx.DeduceStride = cx, fx.GetDataType = Tx, fx.GetTypeByteLength = px, fx.ForEach = hx, fx.GetFloatData = Px)
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L228-L243` → after: `L244-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L244-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L244-L248) · [Before (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L228-L243)

```diff
-     function rf() {
-       return new Promise(((ff, tf) => {
-         try {
-           let If = !0;
-           const bf = "validate-browser-context-for-indexeddb-analytics-module",
-             ef = self.indexedDB.open(bf);
-           ef.onsuccess = () => {
-             ef.result.close(), If || self.indexedDB.deleteDatabase(bf), ff(!0)
-           }, ef.onupgradeneeded = () => {
-             If = !1
-           }, ef.onerror = () => {
-             var ff;
-             tf((null === (ff = ef.error) || void 0 === ff ? void 0 : ff.message) || "")
-           }
-         } catch (If) {
-           tf(If)
+     function vx(xx, Ex, Hx, Kx) {
+       switch (Ex) {
+         case 5120: {
+           let Ex = xx.getInt8(Hx);
+           return Kx && (Ex = Math.max(Ex / 127, -1)), Ex
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L245-L271` → after: `L250-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L250-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L250-L271) · [Before (L245-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L245-L271)

```diff
-       }))
-     }
- 
-     function Tf() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class Of extends Error {
-       constructor(ff, tf, If) {
-         super(tf), this.code = ff, this.customData = If, this.name = "FirebaseError", Object.setPrototypeOf(this, Of.prototype), Error.captureStackTrace && Error.captureStackTrace(this, kf.prototype.create)
-       }
-     }
-     class kf {
-       constructor(ff, tf, If) {
-         this.service = ff, this.serviceName = tf, this.errors = If
-       }
-       create(ff) {
- ... (11 more removed lines; see GitHub link above)
+         case 5121: {
+           let Ex = xx.getUint8(Hx);
+           return Kx && (Ex /= 255), Ex
+         }
+         case 5122: {
+           let Ex = xx.getInt16(Hx, !0);
+           return Kx && (Ex = Math.max(Ex / 32767, -1)), Ex
+         }
+         case 5123: {
+           let Ex = xx.getUint16(Hx, !0);
+           return Kx && (Ex /= 65535), Ex
+         }
+         case 5131:
+           return (0, rx.d)(xx.getUint16(Hx, !0));
+         case 5124:
+           return xx.getInt32(Hx, !0);
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L282-L292` → after: `L275-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L275-L302) · [Before (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L282-L292)

```diff
-     function Bf(ff, tf) {
-       if (ff === tf) return !0;
-       const If = Object.keys(ff),
-         bf = Object.keys(tf);
-       for (const ef of If) {
-         if (!bf.includes(ef)) return !1;
-         const If = ff[ef],
-           Lf = tf[ef];
-         if (Qf(If) && Qf(Lf)) {
-           if (!Bf(If, Lf)) return !1
-         } else if (If !== Lf) return !1
+     function Bx(xx, Ex, Hx, Kx, vx) {
+       switch (Ex) {
+         case 5120:
+           Kx && (vx = Math.round(127 * vx)), xx.setInt8(Hx, vx);
+           break;
+         case 5121:
+           Kx && (vx = Math.round(255 * vx)), xx.setUint8(Hx, vx);
+           break;
+         case 5122:
+           Kx && (vx = Math.round(32767 * vx)), xx.setInt16(Hx, vx, !0);
+           break;
+         case 5123:
+           Kx && (vx = Math.round(65535 * vx)), xx.setUint16(Hx, vx, !0);
+           break;
+         case 5131:
+           xx.setUint16(Hx, (0, rx.i)(vx), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L300-L308` → after: `L307-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L307-L321) · [Before (L300-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L300-L308)

```diff
-       return null !== ff && "object" === typeof ff
-     }
- 
-     function Yf(ff) {
-       const tf = [];
-       for (const [If, bf] of Object.entries(ff)) Array.isArray(bf) ? bf.forEach((ff => {
-         tf.push(encodeURIComponent(If) + "=" + encodeURIComponent(ff))
-       })) : tf.push(encodeURIComponent(If) + "=" + encodeURIComponent(bf));
-       return tf.length ? "&" + tf.join("&") : ""
+       switch (xx) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${xx}'`)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L311-L316` → after: `L324-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L324-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L324-L334) · [Before (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L311-L316)

```diff
-     function Af(ff) {
-       const tf = {};
-       return ff.replace(/^\?/, "").split("&").forEach((ff => {
-         if (ff) {
-           const [If, bf] = ff.split("=");
-           tf[decodeURIComponent(If)] = decodeURIComponent(bf)
+     function fx(xx, Ex, Hx, Kx, rx, fx, cx, Tx) {
+       const px = new Array(Kx),
+         hx = new Array(Kx);
+       if (xx instanceof Array) {
+         let rx = Ex / 4;
+         const vx = Hx / 4;
+         for (let Ex = 0; Ex < fx; Ex += Kx) {
+           for (let Ex = 0; Ex < Kx; Ex++) px[Ex] = hx[Ex] = xx[rx + Ex];
+           Tx(hx, Ex);
+           for (let Ex = 0; Ex < Kx; Ex++) px[Ex] !== hx[Ex] && (xx[rx + Ex] = hx[Ex]);
+           rx += vx
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L318-L325` → after: `L336-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L336-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L336-L345) · [Before (L318-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L318-L325)

```diff
-       })), tf
-     }
- 
-     function Sf(ff) {
-       const tf = ff.indexOf("?");
-       if (!tf) return "";
-       const If = ff.indexOf("#", tf);
-       return ff.substring(tf, If > 0 ? If : void 0)
+       } else {
+         const Px = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
+           Zx = ox(rx);
+         for (let xx = 0; xx < fx; xx += Kx) {
+           for (let xx = 0, Hx = Ex; xx < Kx; xx++, Hx += Zx) px[xx] = hx[xx] = vx(Px, rx, Hx, cx);
+           Tx(hx, xx);
+           for (let xx = 0, Hx = Ex; xx < Kx; xx++, Hx += Zx) px[xx] !== hx[xx] && Bx(Px, rx, Hx, cx, hx[xx]);
+           Ex += Hx
+         }
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L328-L353` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L348-L355) · [Before (L328-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L328-L353)

```diff
-     function Vf(ff, tf) {
-       const If = new jf(ff, tf);
-       return If.subscribe.bind(If)
-     }
-     class jf {
-       constructor(ff, tf) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = tf, this.task.then((() => {
-           ff(this)
-         })).catch((ff => {
-           this.error(ff)
-         }))
-       }
-       next(ff) {
-         this.forEachObserver((tf => {
-           tf.next(ff)
-         }))
- ... (10 more removed lines; see GitHub link above)
+     function cx(xx, Ex, Hx, rx, vx, Bx, cx, Tx) {
+       const px = Ex * ox(Hx),
+         hx = cx * Ex;
+       if (5126 !== Hx || vx !== px) {
+         const Kx = new Float32Array(hx);
+         return fx(xx, rx, vx, Ex, Hx, hx, Bx, ((xx, Hx) => {
+           for (let rx = 0; rx < Ex; rx++) Kx[Hx + rx] = xx[rx]
+         })), Kx
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L355-L380` → after: `L357-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L357-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L357-L366) · [Before (L355-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L355-L380)

```diff
-       subscribe(ff, tf, If) {
-         let bf;
-         if (void 0 === ff && void 0 === tf && void 0 === If) throw new Error("Missing Observer.");
-         bf = function(ff, tf) {
-           if ("object" !== typeof ff || null === ff) return !1;
-           for (const If of tf)
-             if (If in ff && "function" === typeof ff[If]) return !0;
-           return !1
-         }(ff, ["next", "error", "complete"]) ? ff : {
-           next: ff,
-           error: tf,
-           complete: If
-         }, void 0 === bf.next && (bf.next = Rf), void 0 === bf.error && (bf.error = Rf), void 0 === bf.complete && (bf.complete = Rf);
-         const ef = this.unsubscribeOne.bind(this, this.observers.length);
-         return this.finalized && this.task.then((() => {
-           try {
- ... (10 more removed lines; see GitHub link above)
+       if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== rx || xx.length !== hx) {
+         if (xx instanceof Array) {
+           const Ex = rx / 4;
+           return xx.slice(Ex, Ex + hx)
+         }
+         if (ArrayBuffer.isView(xx)) {
+           const Ex = xx.byteOffset + rx;
+           return 0 !== (3 & Ex) && (Kx.d.Warn("Float array must be aligned to 4-bytes border"), Tx = !0), Tx ? new Float32Array(xx.buffer.slice(Ex, Ex + hx * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(xx.buffer, Ex, hx)
+         }
+         return new Float32Array(xx, rx, hx)
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L382-L387` → after: `L368-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L368-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L368-L391) · [Before (L382-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L382-L387)

```diff
-       sendOne(ff, tf) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[ff]) try {
-             tf(this.observers[ff])
-           } catch (If) {
-             "undefined" !== typeof console && console.error && console.error(If)
+       return Tx ? xx.slice() : xx
+     }
+ 
+     function Tx(xx, Ex, Hx, rx, vx, Bx, cx) {
+       const Tx = ox(Hx),
+         px = function(xx) {
+           switch (xx) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L389` → after: `L393-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L393-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L393-L407) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L389)

```diff
-         }))
+         }(Hx),
+         hx = Bx * Ex;
+       if (Array.isArray(xx)) {
+         if (0 !== (3 & rx) || 0 !== (3 & vx)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
+         const Kx = rx / 4,
+           ox = vx / 4;
+         if (Kx + (Bx - 1) * ox + Ex > xx.length) throw new Error("Last accessed index is out of bounds.");
+         if (ox < Ex) throw new Error("Data stride cannot be smaller than the component size.");
+         if (ox !== Ex) {
+           const Kx = new px(hx);
+           return fx(xx, rx, vx, Ex, Hx, hx, !1, ((xx, Hx) => {
+             for (let rx = 0; rx < Ex; rx++) Kx[Hx + rx] = xx[rx]
+           })), Kx
+         }
+         return new px(xx.slice(Kx, Kx + hx))
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L391-L394` → after: `L409-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L409-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L409-L420) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L391-L394)

```diff
-       close(ff) {
-         this.finalized || (this.finalized = !0, void 0 !== ff && (this.finalError = ff), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       let Px, Zx = rx;
+       ArrayBuffer.isView(xx) ? (Px = xx.buffer, Zx += xx.byteOffset) : Px = xx;
+       if (Zx + (Bx - 1) * vx + Ex * Tx > Px.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const jx = Ex * Tx;
+       if (vx < jx) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (vx !== jx) {
+         const xx = new px(hx),
+           Hx = new Uint8Array(Px, Zx),
+           Kx = new Uint8Array(xx.buffer),
+           rx = Ex * Tx;
+         for (let Ex = 0, ox = 0, fx = 0; Ex < Bx; Ex++, ox += vx, fx += rx) Kx.set(Hx.subarray(ox, ox + rx), fx);
+         return xx
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L398-L408` → after: `L425-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L425-L443) · [Before (L398-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L398-L408)

```diff
-     function Rf() {}
-     const Pf = 1e3,
-       yf = 2,
-       mf = 144e5,
-       hf = .5;
- 
-     function vf(ff) {
-       let tf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yf;
-       const If = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pf) * Math.pow(tf, ff),
-         bf = Math.round(hf * If * (Math.random() - .5) * 2);
-       return Math.min(mf, If + bf)
+     function px(xx, Ex, Hx, rx, vx, Bx, cx, Tx) {
+       const px = Ex * ox(Hx),
+         hx = cx * Ex;
+       if (Tx.length !== hx) throw new Error("Output length is not valid");
+       if (5126 === Hx && vx === px)
+         if (xx instanceof Array) {
+           const Ex = rx / 4;
+           Tx.set(xx, Ex)
+         } else if (ArrayBuffer.isView(xx)) {
+         const Ex = xx.byteOffset + rx;
+         if (0 !== (3 & Ex)) return Kx.d.Warn("Float array must be aligned to 4-bytes border"), void Tx.set(new Float32Array(xx.buffer.slice(Ex, Ex + hx * Float32Array.BYTES_PER_ELEMENT)));
+         const Hx = new Float32Array(xx.buffer, Ex, hx);
+         Tx.set(Hx)
+       } else {
+         const Ex = new Float32Array(xx, rx, hx);
+         Tx.set(Ex)
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L412` → after: `L447-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L447-L450) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L412)

```diff
-       return ff && ff._delegate ? ff._delegate : ff
+       const Ex = xx.buffer;
+       if (Ex instanceof ArrayBuffer) return xx;
+       const Hx = new ArrayBuffer(xx.byteLength);
+       return new Uint8Array(Hx).set(new Uint8Array(Ex, xx.byteOffset, xx.byteLength)), Hx
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L415` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L453) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L415)

```diff
-   41823: (ff, tf, If) => {
+   41466: (xx, Ex, Hx) => {
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L417-L468` → after: `L455-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L455-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L455-L462) · [Before (L417-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L417-L468)

```diff
-       d: () => Lf.j,
-       g: () => ut,
-       j: () => ft,
-       m: () => et,
-       p: () => Lt,
-       r: () => It,
-       u: () => ct,
-       v: () => bt,
-       y: () => Et,
-       C: () => nt,
-       G: () => dt,
-       H: () => wt,
-       M: () => ot,
-       I: () => Ct,
-       N: () => Xt,
-       P: () => Jt,
- ... (36 more removed lines; see GitHub link above)
+       d: () => Kx
+     });
+     class Kx {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Kx._Counter++
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L471-L538` → after: `L465-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L465-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L465-L1085) · [Before (L471-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L471-L538)

```diff
- 
-     function of(ff) {
-       return "function" === typeof ff ? Xf(ff) : (ff instanceof IDBTransaction && function(ff) {
-         if (df.has(ff)) return;
-         const tf = new Promise(((tf, If) => {
-           const bf = () => {
-               ff.removeEventListener("complete", ef), ff.removeEventListener("error", Lf), ff.removeEventListener("abort", Lf)
-             },
-             ef = () => {
-               tf(), bf()
-             },
-             Lf = () => {
-               If(ff.error || new DOMException("AbortError", "AbortError")), bf()
-             };
-           ff.addEventListener("complete", ef), ff.addEventListener("error", Lf), ff.addEventListener("abort", Lf)
-         }));
- ... (52 more removed lines; see GitHub link above)
+     Kx._Counter = 0
+   },
+   41782: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => jx
+     });
+     var Kx = Hx(41556),
+       rx = Hx(41563),
+       vx = Hx(41657),
+       Bx = Hx(41363),
+       ox = Hx(41527),
+       fx = Hx(41790),
+       cx = Hx(41392),
+       Tx = Hx(41432),
+       px = Hx(41792),
+       hx = Hx(41753),
+ ... (605 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L541` → after: `L1088-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1088-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L1088-L1110) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L541)

```diff
-         this.container = ff
+         this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
+       }
+       add(xx) {
+         const Ex = xx.getSimpleName();
+         this.attached[Ex] ? Kx.d.Warn("camera input of type " + Ex + " already exists on camera") : (this.attached[Ex] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(t … [truncated]
+       }
+       remove(xx) {
+         for (const Ex in this.attached) {
+           const Hx = this.attached[Ex];
+           if (Hx === xx) return Hx.detachControl(), Hx.camera = null, delete this.attached[Ex], void this.rebuildInputCheck()
+         }
+       }
+       removeByType(xx) {
+         for (const Ex in this.attached) {
+           const Hx = this.attached[Ex];
+           Hx.getClassName() === xx && (Hx.detachControl(), Hx.camera = null, delete this.attached[Ex], this.rebuildInputCheck())
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L543-L550` → after: `L1112-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1112-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L1112-L1164) · [Before (L543-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L543-L550)

```diff
-       getPlatformInfoString() {
-         return this.container.getProviders().map((ff => {
-           if (function(ff) {
-               const tf = ff.getComponent();
-               return "VERSION" === (null === tf || void 0 === tf ? void 0 : tf.type)
-             }(ff)) {
-             const tf = ff.getImmediate();
-             return `${tf.library}/${tf.version}`
+       attachInput(xx) {
+         this.attachedToElement && xx.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           xx = !vx.e.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
+           for (const Ex in this.attached) this.attached[Ex].attachControl(xx)
+         }
+       }
+       detachElement() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Ex in this.attached) this.attached[Ex].detachControl(), xx && (this.attached[Ex].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+ ... (37 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L622-L648` → after: `L1168-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1168-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L1168-L1222) · [Before (L622-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L622-L648)

```diff
- 
-     function Lt(ff, tf) {
-       ff.container.addOrOverwriteComponent(tf)
-     }
- 
-     function nt(ff) {
-       const tf = ff.name;
-       if (bt.has(tf)) return lf.debug(`There were multiple attempts to register component ${tf}.`), !1;
-       bt.set(tf, ff);
-       for (const If of It.values()) et(If, ff);
-       return !0
-     }
- 
-     function Et(ff, tf) {
-       const If = ff.container.getProvider("heartbeat").getImmediate({
-         optional: !0
- ... (11 more removed lines; see GitHub link above)
+   },
+   41806: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
+     });
+     var Kx = Hx(41527);
+     class rx {
+       constructor(xx, Ex, Hx) {
+         this._cameraPosition = Ex, this._behavior = Hx, this.activeInput = !1, this.speed = 1, this.qKx = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const xx = this._scene.bS().getDeltaTime(),
+           Ex = this._getEffectiveDeltaMs(xx);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.mC(0), this.rotationDeltaCurrentFrame.mC(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.jHx(this._calculateCurrentVelocity(this._p … [truncated]
+ ... (39 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L650-L663` → after: `L1224-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L1224-L1228) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L650-L663)

```diff
-     const st = {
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
-       Dt = new Lf.f("app", "Firebase", st);
+   },
+   41810: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx
+     });
```

#### 33. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L666` → after: `L1353-L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L1353-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L1353-L29715) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L666)

```diff
-         this._isDeleted = !1, this._options = Object.assign({}, ff), this._config = Object.assign({}, tf), this._name = tf.name, this._automaticDataCollectionEnabled = tf.automaticDataCollectionEnabled, this._container = If, this.container.Qq(new bf.c("app", (() => this), "PUBLIC … [truncated]
+         super(xx, Ex, Hx), this.input = new Tx.d({
+           translate: (xx, Ex, Hx) => {
+             this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += Ex, this.panAccumulatedPixels.z += Hx
+           },
+           rotate: (xx, Ex) => {
+             this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += Ex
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
+ ... (28347 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L668-L669` → after: `L29717-L29728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29717-L29728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29717-L29728) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       _activeMesh(xx, Ex) {
+         this._prepareSkeleton(Ex);
+         let Hx = xx.GHx || xx.SHx || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Ex.PJ;
+         if (Ex && Ex.lD && Ex.lD.length > 0) {
+           const Kx = this.getActiveSubMeshCandidates(Ex),
+             rx = Kx.length;
+           Hx = Hx || 1 === rx;
+           for (let vx = 0; vx < rx; vx++) {
+             const rx = Kx.data[vx];
+             this._evaluateSubMesh(rx, Ex, xx, Hx)
+           }
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L671-L672` → after: `L29730-L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29730-L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29730-L29737) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(ff) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = ff
+       updateTransformMatrix(xx) {
+         const Ex = this.activeCamera;
+         if (Ex)
+           if (Ex._renderingMultiview) {
+             const Hx = Ex._rigCameras[0],
+               Kx = Ex._rigCameras[1];
+             this.setTransformMatrix(Hx.getViewMatrix(), Hx.getProjectionMatrix(xx), Kx.getViewMatrix(), Kx.getProjectionMatrix(xx))
+           } else this.setTransformMatrix(Ex.getViewMatrix(), Ex.getProjectionMatrix(xx))
```

#### 36. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L674-L675` → after: `L29739-L29741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29739-L29741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29739-L29741) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       _bindFrameBuffer(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (xx && xx._multiviewTexture ? xx._multiviewTexture._bindFrameBuffer() : xx && xx.outputRenderTarget ? xx.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L678` → after: `L29743-L29748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29743-L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29743-L29748) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       _clearFrameBuffer(xx) {
+         if (xx && xx._multiviewTexture);
+         else if (xx && xx.outputRenderTarget && !xx._renderingMultiview) {
+           const Ex = xx.outputRenderTarget;
+           Ex.onClearObservable.hasObservers() ? Ex.onClearObservable.notifyObservers(this._engine) : Ex.skipInitialClear || xx.isRightCamera || (this.autoClear && this._engine.clear(Ex.clearColor || this._clearColor, !Ex._cleared, !0, !0), Ex._cleared = !0)
+         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
```

#### 38. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L680-L681` → after: `L29750-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29750-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29750-L29811) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       _renderForCamera(xx, Ex) {
+         let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (xx && xx._skipRendering) return;
+         const rx = this._engine;
+         if (this._activeCamera = xx, !this.activeCamera) throw new Error("Active camera not set");
+         if (rx.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && Hx) {
+           let Ex = !0;
+           xx._renderingMultiview && xx.outputRenderTarget && (Ex = xx.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, xx.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), xx._renderingMultiview &&  … [truncated]
+         }
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = xx.outputRenderTarget?.renderPassId ?? xx.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let Kx = 0; Kx < this._softwareSkinnedMeshes.length; Kx++) {
+           const xx = this._softwareSkinnedMeshes.data[Kx];
+           xx.applySkeleton(xx.skeleton)
+         }
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), xx.customRenderTargets && xx.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(xx.customRenderTargets), Ex  … [truncated]
+         for (let Kx = 0, ox = this._gatherActiveCameraRenderTargetsStage; Kx < ox.length; Kx++) {
+ ... (46 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L683-L684` → after: `L29813-L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29813-L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29813-L29821) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       _processSubCameras(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === xx.cameraRigMode || xx._renderingMultiview) return xx._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(xx, void 0, Ex), void this.onAfterRenderCameraObservable.notifyObservers(xx);
+         if (xx._useMultiviewToSingleView) this._renderMultiviewToSingleView(xx);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(xx);
+           for (let Ex = 0; Ex < xx._rigCameras.length; Ex++) this._renderForCamera(xx._rigCameras[Ex], xx)
+         }
+         this._activeCamera = xx, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(xx)
```

#### 40. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L686-L687` → after: `L29823-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29823-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29823-L29840) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _checkIntersections() {
+         for (let xx = 0; xx < this._meshesForIntersections.length; xx++) {
+           const Ex = this._meshesForIntersections.data[xx];
+           if (Ex.actionManager)
+             for (let xx = 0; Ex.actionManager && xx < Ex.actionManager.actions.length; xx++) {
+               const Hx = Ex.actionManager.actions[xx];
+               if (12 === Hx.trigger || 13 === Hx.trigger) {
+                 const xx = Hx.getTriggerParameter(),
+                   Kx = xx.mesh ? xx.mesh : xx,
+                   rx = Kx.aKx(Ex, xx.usePreciseIntersection),
+                   vx = Ex._intersectionsInProgress.indexOf(Kx);
+                 rx && -1 === vx ? 12 === Hx.trigger ? (Hx._executeCurrent(Zx.CreateNew(Ex, void 0, Kx)), Ex._intersectionsInProgress.push(Kx)) : 13 === Hx.trigger && Ex._intersectionsInProgress.push(Kx) : !rx && vx > -1 && (13 === Hx.trigger && Hx._executeCurrent(Zx.CreateNew(Ex, … [truncated]
+                   const Ex = xx.mesh ? xx.mesh : xx;
+                   return Kx === Ex
+                 })) && 13 !== Hx.trigger || Ex._intersectionsInProgress.splice(vx, 1))
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L689-L690` → after: `L29842-L29857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29842-L29857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29842-L29857) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L689-L690)

```diff
-       set isDeleted(ff) {
-         this._isDeleted = ff
+       _advancePhysicsEngineStep(xx) {}
+       _animate(xx) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let xx = Math.max(vH.MinDeltaTime, Math.min(this._engine.getDeltaTime(), vH.MaxDeltaTime)) + this._timeAccumulator;
+           const Ex = this._engine.getTimeStep(),
+             Hx = 1e3 / Ex / 1e3;
+           let Kx = 0;
+           const rx = this._engine.getLockstepMaxSteps();
+           let vx = Math.floor(xx / Ex);
+           for (vx = Math.min(vx, rx); xx > 0 && Kx < vx;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Ex * Hx, this._animate(Ex), this.onAfterAnimationsObservable.notifyObservers(this), this.CKx && this._advancePhysicsEngineStep(Ex), this.onAfterStep … [truncated]
+           this._timeAccumulator = xx < 0 ? 0 : xx
+         } else {
+           const xx = this.useConstantAnimationDeltaTime ? 16 : Math.max(vH.MinDeltaTime, Math.min(this._engine.getDeltaTime(), vH.MaxDeltaTime));
+           this._animationRatio = .06 * xx, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.CKx && this._advancePhysicsEngineStep(xx)
+         }
```

#### 42. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L692-L695` → after: `L29859-L29860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29859-L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29859-L29860) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw Dt.create("app-deleted", {
-           appName: this._name
-         })
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
```

#### 43. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L697-L722` → after: `L29862-L29867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29862-L29867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29862-L29867) · [Before (L697-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L697-L722)

```diff
-     }
-     const ut = "9.23.0";
- 
-     function Xt(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         If = ff;
-       if ("object" !== typeof tf) {
-         tf = {
-           name: tf
-         }
-       }
-       const ef = Object.assign({
-           name: ft,
-           automaticDataCollectionEnabled: !1
-         }, tf),
-         nf = ef.name;
- ... (10 more removed lines; see GitHub link above)
+       _checkCameraRenderTarget(xx) {
+         if (xx?.outputRenderTarget && !xx?.isRigCamera && (xx.outputRenderTarget._cleared = !1), xx?.rigCameras?.length)
+           for (let Ex = 0; Ex < xx.rigCameras.length; ++Ex) {
+             const Hx = xx.rigCameras[Ex].outputRenderTarget;
+             Hx && (Hx._cleared = !1)
+           }
```

#### 44. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L724-L756` → after: `L29869-L29871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29869-L29871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29869-L29871) · [Before (L724-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L724-L756)

```diff
-       const af = new bf.b(nf);
-       for (const bf of bt.values()) af.Qq(bf);
-       const df = new zt(If, ef, af);
-       return It.set(nf, df), df
-     }
- 
-     function ot() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ft;
-       const tf = It.get(ff);
-       if (!tf && ff === ft && (0, Lf.A)()) return Xt();
-       if (!tf) throw Dt.create("no-app", {
-         appName: ff
-       });
-       return tf
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       resetDrawCache(xx) {
+         if (this.meshes)
+           for (const Ex of this.meshes) Ex.resetDrawCache(xx)
```

#### 45. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L758-L811` → after: `L29873-L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29873-L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29873-L29884) · [Before (L758-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L758-L811)

```diff
-       nt(new bf.c(`${Lf}-version`, (() => ({
-         library: Lf,
-         version: tf
-       })), "VERSION"))
-     }
- 
-     function Jt(ff, tf) {
-       if (null !== ff && "function" !== typeof ff) throw Dt.create("invalid-log-argument");
-       (0, ef.j)(ff, tf)
-     }
- 
-     function rt(ff) {
-       (0, ef.i)(ff)
-     }
-     const Tt = "firebase-heartbeat-store";
-     let Ot = null;
- ... (38 more removed lines; see GitHub link above)
+       _renderWithFrameGraph() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Ex = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, xx)
+           for (const Hx of this.cameras)
+             if (Hx.update(), 0 !== Hx.cameraRigMode)
+               for (let xx = 0; xx < Hx._rigCameras.length; xx++) Hx._rigCameras[xx].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(Ex)
+         } finally {
+           this._renderingMeshEvaluationDepth--
```

#### 46. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L814-L858` → after: `L29887-L29911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29887-L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29887-L29911) · [Before (L814-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L814-L858)

```diff
-     }
- 
-     function lt(ff) {
-       return `${ff.name}!${ff.options.appId}`
-     }
-     class Bt {
-       constructor(ff) {
-         this.container = ff, this._heartbeatsCache = null;
-         const tf = this.container.getProvider("app").getImmediate();
-         this.Kbf = new Yt(tf), this._heartbeatsCachePromise = this.Kbf.read().then((ff => (this._heartbeatsCache = ff, ff)))
-       }
-       async triggerHeartbeat() {
-         const ff = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           tf = Qt();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== tf && !this._heartbeatsCache.heartbeats.some((ff => ff.date === tf))) return this._heartbeatsCache.heartbeats.push({
-           date: tf,
- ... (29 more removed lines; see GitHub link above)
+       _renderWithFrameGraphAfterBeforeRender(xx) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const Ex = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Kx.e.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let xx = 0; xx < this._renderTargets.length; xx++) {
+             const Hx = this._renderTargets.data[xx],
+               Kx = Hx.activeCamera || Ex;
+             this._renderRenderTarget(Hx, Kx, !0, this.dumpNextRenderTargets)
+           }
+           Kx.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Hx = 0, Kx = this._beforeClearStage; Hx < Kx.length; Hx++) {
+           Kx[Hx].action()
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L860` → after: `L29913-L29915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29913-L29915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29913-L29915) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L860)

```diff
-               bf = bf.slice(1)
+             if (this.particlesEnabled) {
+               const xx = this._activeParticleSystems.length;
+               for (let Ex = 0; Ex < xx; Ex++) this._activeParticleSystems.data[Ex].animate()
```

#### 48. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L862-L864` → after: `L29917-L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29917-L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29917-L29921) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: If,
-               unsentEntries: bf
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let Kx = 0; Kx < Hx; Kx++) {
+               const Hx = Ex.data[Kx];
+               Hx._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Hx.isBlocked || (this._totalVertices.addCount(Hx.getTotalVertices(), !1), Hx.isReady() && Hx.isEnabled() && !Hx.mp.hasAZeroComponent && (Hx.computeWorldMatrix(xx), Hx.actionManager && Hx.actionManager.hasSpe … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L866-L897` → after: `L29923-L29928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29923-L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29923-L29928) · [Before (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L866-L897)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           bf = (0, Lf.r)(JSON.stringify({
-             version: 2,
-             heartbeats: tf
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = ff, If.length > 0 ? (this._heartbeatsCache.heartbeats = If, await this.Kbf.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Kbf.overwrite(this._heartbeatsCache)), bf
-       }
-     }
- 
-     function Qt() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Yt {
-       constructor(ff) {
-         this.app = ff, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (16 more removed lines; see GitHub link above)
+             if (this.particlesEnabled)
+               for (let xx = 0; xx < this.mD.length; xx++) {
+                 const Ex = this.mD[xx];
+                 if (!Ex.isStarted() || !Ex.emitter) continue;
+                 const Hx = Ex.emitter;
+                 Hx.position && !Hx.isEnabled() || (this._activeParticleSystems.push(Ex), Ex.animate())
```

#### 50. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L904-L905` → after: `L29932-L29939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29932-L29939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29932-L29939) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L904-L905)

```diff
-         return {
-           heartbeats: []
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, xx._shouldRender()) {
+           if (this._renderId++, this.activeCamera = Ex, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), xx.render(Hx, Kx)
```

#### 51. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L908-L915` → after: `L29943-L29951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29943-L29951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29943-L29951) · [Before (L908-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L908-L915)

```diff
-       async overwrite(ff) {
-         var tf;
-         if (await this._canUseIndexedDBPromise) {
-           const If = await this.read();
-           return Kt(this.app, {
-             lastSentHeartbeatDate: null !== (tf = ff.lastSentHeartbeatDate) && void 0 !== tf ? tf : If.lastSentHeartbeatDate,
-             heartbeats: ff.heartbeats
-           })
+       render() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.JC) return;
+         const Hx = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(xx, Ex)
+         } finally {
+           this._renderingMeshEvaluationDepth = Hx
```

#### 52. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L918-L925` → after: `L29954-L29999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L29954-L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L29954-L29999) · [Before (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L918-L925)

```diff
-       async add(ff) {
-         var tf;
-         if (await this._canUseIndexedDBPromise) {
-           const If = await this.read();
-           return Kt(this.app, {
-             lastSentHeartbeatDate: null !== (tf = ff.lastSentHeartbeatDate) && void 0 !== tf ? tf : If.lastSentHeartbeatDate,
-             heartbeats: [...If.heartbeats, ...ff.heartbeats]
-           })
+       _renderFrame(xx, Ex) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Yx.c.r_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const Hx of this.activeCameras) this._checkCameraRenderTarget(Hx);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let Hx = 0, Kx = this._beforeCameraUpdateStage; Hx < Kx.length; Hx++) {
+           Kx[Hx].action()
+         }
+         if (xx)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Hx = 0; Hx < this.activeCameras.length; Hx++) {
+               const xx = this.activeCameras[Hx];
+               if (xx.update(), 0 !== xx.cameraRigMode)
+                 for (let Ex = 0; Ex < xx._rigCameras.length; Ex++) xx._rigCameras[Ex].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let Hx = 0; Hx < this.activeCamera._rigCameras.length; Hx++) this.activeCamera._rigCameras[Hx].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(xx, Ex);
+ ... (30 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L928-L947` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30010-L30011) · [Before (L928-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L928-L947)

```diff
-     }
- 
-     function At(ff) {
-       return (0, Lf.r)(JSON.stringify({
-         version: 2,
-         heartbeats: ff
-       })).length
-     }
-     var St;
-     St = "", nt(new bf.c("platform-logger", (ff => new Of(ff)), "PRIVATE")), nt(new bf.c("heartbeat", (ff => new Bt(ff)), "PRIVATE")), Ut(kf, Kf, St), Ut(kf, Kf, "esm2017"), Ut("fire-js", "")
-   },
-   41826: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Ef,
-       c: () => ef
-     });
- ... (4 more removed lines; see GitHub link above)
+       freezeMaterials() {
+         for (let xx = 0; xx < this.materials.length; xx++) this.materials[xx].freeze()
```

#### 54. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L949-L950` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30013-L30014) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L949-L950)

```diff
-       setInstantiationMode(ff) {
-         return this.instantiationMode = ff, this
+       unfreezeMaterials() {
+         for (let xx = 0; xx < this.materials.length; xx++) this.materials[xx].unfreeze()
```

#### 55. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L952-L953` → after: `L30016-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30016-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30016-L30051) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L952-L953)

```diff
-       setMultipleInstances(ff) {
-         return this.multipleInstances = ff, this
+       dispose() {
+         if (this.JC) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const xx of this._activeAnimatables) xx.onAnimationEndObservable.clear(), xx.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const xx = this._activeRequests.slice();
+         for (const vx of xx) vx.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.h_.notifyObservers(this)
+         } catch (rx) {
+           xH.d.Error("An error occurred while calling onDisposeObservable!", rx)
+         }
+         this.detachControl();
+ ... (20 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L955-L956` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30053-L30057) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L955-L956)

```diff
-       setServiceProps(ff) {
-         return this.serviceProps = ff, this
+       _disposeList(xx, Ex) {
+         const Hx = xx.slice(0);
+         Ex = Ex ?? (xx => xx.dispose());
+         for (const Kx of Hx) Ex(Kx);
+         xx.length = 0
```

#### 57. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L958-L959` → after: `L30059-L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30059-L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30059-L30060) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L958-L959)

```diff
-       setInstanceCreatedCallback(ff) {
-         return this.onInstanceCreated = ff, this
+       get JC() {
+         return this._isDisposed
```

#### 58. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L961-L965` → after: `L30062-L30066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30062-L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30062-L30066) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L961-L965)

```diff
-     }
-     const Lf = "[DEFAULT]";
-     class nf {
-       constructor(ff, tf) {
-         this.name = ff, this.container = tf, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       clearCachedVertexData() {
+         for (let xx = 0; xx < this.meshes.length; xx++) {
+           const Ex = this.meshes[xx].geometry;
+           Ex && Ex.clearCachedData()
+         }
```

#### 59. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L967-L976` → after: `L30068-L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30068-L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30068-L30070) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L967-L976)

```diff
-       get(ff) {
-         const tf = this.normalizeInstanceIdentifier(ff);
-         if (!this.instancesDeferred.has(tf)) {
-           const ff = new bf.b;
-           if (this.instancesDeferred.set(tf, ff), this.isInitialized(tf) || this.shouldAutoInitialize()) try {
-             const If = this.getOrInitializeService({
-               instanceIdentifier: tf
-             });
-             If && ff.resolve(If)
-           } catch (If) {}
+       cleanCachedTextureBuffer() {
+         for (const xx of this.textures) {
+           xx._buffer && (xx._buffer = null)
```

#### 60. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L980-L986` → after: `L30073-L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30073-L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30073-L30083) · [Before (L980-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L980-L986)

```diff
-       getImmediate(ff) {
-         var tf;
-         const If = this.normalizeInstanceIdentifier(null === ff || void 0 === ff ? void 0 : ff.identifier),
-           bf = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.optional) && void 0 !== tf && tf;
-         if (!this.isInitialized(If) && !this.shouldAutoInitialize()) {
-           if (bf) return null;
-           throw Error(`Service ${this.name} is not available`)
+       getWorldExtends(xx) {
+         const Ex = new Tx.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Hx = new Tx.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         xx = xx || (() => !0);
+         const Kx = this.meshes.filter(xx);
+         for (const rx of Kx) {
+           if (rx.computeWorldMatrix(!0), !rx.lD || 0 === rx.lD.length || rx.infiniteDistance) continue;
+           const xx = rx.v_(),
+             Kx = xx.boundingBox.minimumWorld,
+             vx = xx.boundingBox.maximumWorld;
+           Tx.m.CheckExtends(Kx, Ex, Hx), Tx.m.CheckExtends(vx, Ex, Hx)
```

#### 61. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L988-L1019` → after: `L30085-L30090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30085-L30090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30085-L30090) · [Before (L988-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L988-L1019)

```diff
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: If
-           })
-         } catch (ef) {
-           if (bf) return null;
-           throw ef
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(ff) {
-         if (ff.name !== this.name) throw Error(`Mismatching Component ${ff.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = ff, this.shouldAutoInitialize()) {
- ... (16 more removed lines; see GitHub link above)
+         return Ex.x === Number.MAX_VALUE ? {
+           min: Tx.m.Zero(),
+           max: Tx.m.Zero()
+         } : {
+           min: Ex,
+           max: Hx
```

#### 62. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1022-L1024` → after: `L30093-L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30093-L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30093-L30094) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1022-L1024)

```diff
-       clearInstance() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
-         this.instancesDeferred.delete(ff), this.instancesOptions.delete(ff), this.instances.delete(ff)
+       createPickingRay(xx, Ex, Hx, Kx) {
+         throw (0, ax.j)("Ray")
```

#### 63. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1026-L1028` → after: `L30096-L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30096-L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30096-L30097) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1026-L1028)

```diff
-       async delete() {
-         const ff = Array.from(this.instances.values());
-         await Promise.all([...ff.filter((ff => "INTERNAL" in ff)).map((ff => ff.INTERNAL.delete())), ...ff.filter((ff => "_delete" in ff)).map((ff => ff._delete()))])
+       createPickingRayToRef(xx, Ex, Hx, Kx, rx) {
+         throw (0, ax.j)("Ray")
```

#### 64. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1030-L1031` → after: `L30099-L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30099-L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30099-L30100) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       createPickingRayInCameraSpace(xx, Ex, Hx) {
+         throw (0, ax.j)("Ray")
```

#### 65. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1033-L1035` → after: `L30102-L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30102-L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30102-L30103) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
-         return this.instances.has(ff)
+       createPickingRayInCameraSpaceToRef(xx, Ex, Hx, Kx) {
+         throw (0, ax.j)("Ray")
```

#### 66. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1037-L1039` → after: `L30105-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30105-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30105-L30107) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1037-L1039)

```diff
-       getOptions() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
-         return this.instancesOptions.get(ff) || {}
+       PP(xx, Ex, Hx, Kx, rx, vx) {
+         const Bx = (0, ax.j)("Ray", !0);
+         return Bx && xH.d.Warn(Bx), new Px.b
```

#### 67. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1041-L1053` → after: `L30109-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30109-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30109-L30146) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1041-L1053)

```diff
-       initialize() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: tf = {}
-         } = ff, If = this.normalizeInstanceIdentifier(ff.instanceIdentifier);
-         if (this.isInitialized(If)) throw Error(`${this.name}(${If}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const bf = this.getOrInitializeService({
-           instanceIdentifier: If,
-           options: tf
-         });
-         for (const [ef, Lf] of this.instancesDeferred.entries()) {
-           If === this.normalizeInstanceIdentifier(ef) && Lf.resolve(bf)
+       pickWithBoundingInfo(xx, Ex, Hx, Kx, rx) {
+         const vx = (0, ax.j)("Ray", !0);
+         return vx && xH.d.Warn(vx), new Px.b
+       }
+       pickWithRay(xx, Ex, Hx, Kx) {
+         throw (0, ax.j)("Ray")
+       }
+       multiPick(xx, Ex, Hx, Kx, rx) {
+         throw (0, ax.j)("Ray")
+       }
+       multiPickWithRay(xx, Ex, Hx) {
+         throw (0, ax.j)("Ray")
+       }
+       setPointerOverMesh(xx, Ex, Hx) {
+         this._inputManager.setPointerOverMesh(xx, Ex, Hx)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1057-L1064` → after: `L30150-L30219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30150-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30150-L30219) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1057-L1064)

```diff
-       LD(ff, tf) {
-         var If;
-         const bf = this.normalizeInstanceIdentifier(tf),
-           ef = null !== (If = this.onInitCallbacks.get(bf)) && void 0 !== If ? If : new Set;
-         ef.add(ff), this.onInitCallbacks.set(bf, ef);
-         const Lf = this.instances.get(bf);
-         return Lf && ff(Lf, bf), () => {
-           ef.delete(ff)
+       getMeshesByTags(xx, Ex) {
+         return this._getByTags(this.meshes, xx, Ex)
+       }
+       getCamerasByTags(xx, Ex) {
+         return this._getByTags(this.cameras, xx, Ex)
+       }
+       getLightsByTags(xx, Ex) {
+         return this._getByTags(this.lights, xx, Ex)
+       }
+       getMaterialByTags(xx, Ex) {
+         return this._getByTags(this.materials, xx, Ex).concat(this._getByTags(this.multiMaterials, xx, Ex))
+       }
+       getTransformNodesByTags(xx, Ex) {
+         return this._getByTags(this.transformNodes, xx, Ex)
+       }
+       setRenderingOrder(xx) {
+ ... (54 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1067-L1072` → after: `L30223-L30227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30223-L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30223-L30227) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(ff, tf) {
-         const If = this.onInitCallbacks.get(tf);
-         if (If)
-           for (const ef of If) try {
-             ef(ff, tf)
-           } catch (bf) {}
+       _requestFile(xx, Ex, Hx, Kx, rx, vx, Bx) {
+         const ox = (0, ix.t)(xx, Ex, Hx, Kx ? this.offlineProvider : void 0, rx, vx, Bx);
+         return this._activeRequests.push(ox), ox.onCompleteObservable.add((xx => {
+           this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
+         })), ox
```

#### 70. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1074-L1086` → after: `L30229-L30236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30229-L30236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30229-L30236) · [Before (L1074-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1074-L1086)

```diff
-       getOrInitializeService(ff) {
-         let {
-           instanceIdentifier: tf,
-           options: If = {}
-         } = ff, bf = this.instances.get(tf);
-         if (!bf && this.component && (bf = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (ef = tf, ef === Lf ? void 0 : ef),
-             options: If
-           }), this.instances.set(tf, bf), this.instancesOptions.set(tf, If), this.invokeOnInitCallbacks(bf, tf), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, tf, bf)
-         } catch (nf) {}
-         var ef;
-         return bf || null
+       async _requestFileAsync(xx, Ex, Hx, Kx, rx) {
+         return await new Promise(((vx, Bx) => {
+           this._requestFile(xx, (xx => {
+             vx(xx)
+           }), Ex, Hx, Kx, (xx => {
+             Bx(xx)
+           }), rx)
+         }))
```

#### 71. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1088-L1090` → after: `L30238-L30242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30238-L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30238-L30242) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
-         return this.component ? this.component.multipleInstances ? ff : Lf : ff
+       _readFile(xx, Ex, Hx, Kx, rx) {
+         const vx = (0, ix.o)(xx, Ex, Hx, Kx, rx);
+         return this._activeRequests.push(vx), vx.onCompleteObservable.add((xx => {
+           this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
+         })), vx
```

#### 72. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1092-L1093` → after: `L30244-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30244-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30244-L30251) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       async _readFileAsync(xx, Ex, Hx) {
+         return await new Promise(((Kx, rx) => {
+           this._readFile(xx, (xx => {
+             Kx(xx)
+           }), Ex, Hx, (xx => {
+             rx(xx)
+           }))
+         }))
```

#### 73. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1095-L1098` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30253-L30254) · [Before (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1095-L1098)

```diff
-     }
-     class Ef {
-       constructor(ff) {
-         this.name = ff, this.providers = new Map
+       getPerfCollector() {
+         throw (0, ax.j)("performanceViewerSceneExtension")
```

#### 74. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1100-L1103` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30256-L30257) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1100-L1103)

```diff
-       Qq(ff) {
-         const tf = this.getProvider(ff.name);
-         if (tf.isComponentSet()) throw new Error(`Component ${ff.name} has already been registered with ${this.name}`);
-         tf.setComponent(ff)
+       setActiveCameraByID(xx) {
+         return this.setActiveCameraById(xx)
```

#### 75. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1105-L1106` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30259-L30260) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(ff) {
-         this.getProvider(ff.name).isComponentSet() && this.providers.delete(ff.name), this.Qq(ff)
+       getMaterialByID(xx) {
+         return this.getMaterialById(xx)
```

#### 76. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1108-L1111` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30262-L30263) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1108-L1111)

```diff
-       getProvider(ff) {
-         if (this.providers.has(ff)) return this.providers.get(ff);
-         const tf = new nf(ff, this);
-         return this.providers.set(ff, tf), tf
+       getLastMaterialByID(xx) {
+         return this.getLastMaterialById(xx)
```

#### 77. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1113-L1114` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30265-L30266) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       getTextureByUniqueID(xx) {
+         return this.getTextureByUniqueId(xx)
```

#### 78. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1116-L1156` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30268-L30269) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1116-L1156)

```diff
-     }
-   },
-   41843: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => ef,
-       g: () => df,
-       i: () => sf,
-       j: () => Df
-     });
-     const bf = [];
-     var ef;
-     ! function(ff) {
-       ff[ff.DEBUG = 0] = "DEBUG", ff[ff.VERBOSE = 1] = "VERBOSE", ff[ff.INFO = 2] = "INFO", ff[ff.WARN = 3] = "WARN", ff[ff.ERROR = 4] = "ERROR", ff[ff.SILENT = 5] = "SILENT"
-     }(ef || (ef = {}));
-     const Lf = {
-         debug: ef.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       getCameraByID(xx) {
+         return this.getCameraById(xx)
```

#### 79. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1158-L1159` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30271-L30272) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       getCameraByUniqueID(xx) {
+         return this.getCameraByUniqueId(xx)
```

#### 80. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1161-L1163` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30274-L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30274-L30275) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1161-L1163)

```diff
-       set logLevel(ff) {
-         if (!(ff in ef)) throw new TypeError(`Invalid value "${ff}" assigned to \`logLevel\``);
-         this._logLevel = ff
+       getBoneByID(xx) {
+         return this.getBoneById(xx)
```

#### 81. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1165-L1166` → after: `L30277-L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30277-L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30277-L30278) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1165-L1166)

```diff
-       setLogLevel(ff) {
-         this._logLevel = "string" === typeof ff ? Lf[ff] : ff
+       getLightByID(xx) {
+         return this.getLightById(xx)
```

#### 82. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1168-L1169` → after: `L30280-L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30280-L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30280-L30281) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       getLightByUniqueID(xx) {
+         return this.getLightByUniqueId(xx)
```

#### 83. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1171-L1173` → after: `L30283-L30284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30283-L30284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30283-L30284) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1171-L1173)

```diff
-       set logHandler(ff) {
-         if ("function" !== typeof ff) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ff
+       getParticleSystemByID(xx) {
+         return this.getParticleSystemById(xx)
```

#### 84. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1175-L1176` → after: `L30286-L30287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30286-L30287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30286-L30287) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       getGeometryByID(xx) {
+         return this.getGeometryById(xx)
```

#### 85. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1178-L1179` → after: `L30289-L30290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30289-L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30289-L30290) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1178-L1179)

```diff
-       set userLogHandler(ff) {
-         this._userLogHandler = ff
+       getMeshByID(xx) {
+         return this.getMeshById(xx)
```

#### 86. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1181-L1183` → after: `L30292-L30293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30292-L30293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30292-L30293) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1181-L1183)

```diff
-       debug() {
-         for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
-         this._userLogHandler && this._userLogHandler(this, ef.DEBUG, ...tf), this._logHandler(this, ef.DEBUG, ...tf)
+       getMeshByUniqueID(xx) {
+         return this.getMeshByUniqueId(xx)
```

#### 87. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1185-L1187` → after: `L30295-L30296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30295-L30296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30295-L30296) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1185-L1187)

```diff
-       log() {
-         for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
-         this._userLogHandler && this._userLogHandler(this, ef.VERBOSE, ...tf), this._logHandler(this, ef.VERBOSE, ...tf)
+       getLastMeshByID(xx) {
+         return this.getLastMeshById(xx)
```

#### 88. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1189-L1191` → after: `L30298-L30299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30298-L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30298-L30299) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1189-L1191)

```diff
-       info() {
-         for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
-         this._userLogHandler && this._userLogHandler(this, ef.INFO, ...tf), this._logHandler(this, ef.INFO, ...tf)
+       getMeshesByID(xx) {
+         return this.getMeshesById(xx)
```

#### 89. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1193-L1195` → after: `L30301-L30302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30301-L30302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30301-L30302) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1193-L1195)

```diff
-       warn() {
-         for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
-         this._userLogHandler && this._userLogHandler(this, ef.WARN, ...tf), this._logHandler(this, ef.WARN, ...tf)
+       getTransformNodeByID(xx) {
+         return this.getTransformNodeById(xx)
```

#### 90. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1197-L1199` → after: `L30304-L30317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30304-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30304-L30317) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1197-L1199)

```diff
-       error() {
-         for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
-         this._userLogHandler && this._userLogHandler(this, ef.ERROR, ...tf), this._logHandler(this, ef.ERROR, ...tf)
+       getTransformNodeByUniqueID(xx) {
+         return this.getTransformNodeByUniqueId(xx)
+       }
+       getTransformNodesByID(xx) {
+         return this.getTransformNodesById(xx)
+       }
+       getNodeByID(xx) {
+         return this.getNodeById(xx)
+       }
+       getLastEntryByID(xx) {
+         return this.getLastEntryById(xx)
+       }
+       getLastSkeletonByID(xx) {
+         return this.getLastSkeletonById(xx)
```

#### 91. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1203-L1206` → after: `L30323-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30323-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30323-L30354) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1203-L1206)

```diff
-     function sf(ff) {
-       bf.forEach((tf => {
-         tf.setLogLevel(ff)
-       }))
+     function oH() {
+       BH || (BH = !0, (0, EH.f)("BABYLON.Scene", vH))
+     }(sx = vH.prototype).sortActiveAnimatables ?? (sx.sortActiveAnimatables = (0, ax.h)("Scene", "sortActiveAnimatables")), (xE = vH.prototype).beginWeightedAnimation ?? (xE.beginWeightedAnimation = (0, ax.h)("Scene", "beginWeightedAnimation")), (EE = vH.prototype).beginAnimation … [truncated]
+   },
+   41719: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       g: () => rx
+     });
+     class Kx {}
+     Kx.NAME_EFFECTLAYER = "EffectLayer", Kx.NAME_LAYER = "Layer", Kx.NAME_LENSFLARESYSTEM = "LensFlareSystem", Kx.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Kx.NAME_PARTICLESYSTEM = "ParticleSystem", Kx.NAME_GAMEPAD = "Gamepad", Kx.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class rx extends Array {
+       constructor(xx) {
+         super(...xx)
+       }
+       static Create() {
+ ... (16 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1209-L1231` → after: `L30365-L30368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30365-L30368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/305.js#L30365-L30368) · [Before (L1209-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/305.js#L1209-L1231)

```diff
-     function Df(ff, tf) {
-       for (const If of bf) {
-         let bf = null;
-         tf && tf.level && (bf = Lf[tf.level]), If.userLogHandler = null === ff ? null : function(tf, If) {
-           for (var Lf = arguments.length, nf = new Array(Lf > 2 ? Lf - 2 : 0), Ef = 2; Ef < Lf; Ef++) nf[Ef - 2] = arguments[Ef];
-           const af = nf.map((ff => {
-             if (null == ff) return null;
-             if ("string" === typeof ff) return ff;
-             if ("number" === typeof ff || "boolean" === typeof ff) return ff.toString();
-             if (ff instanceof Error) return ff.message;
-             try {
-               return JSON.stringify(ff)
-             } catch (tf) {
-               return null
-             }
-           })).filter((ff => ff)).join(" ");
- ... (7 more removed lines; see GitHub link above)
+     function Kx(xx, Ex, Hx, Kx, rx, vx) {
+       function Bx(xx) {
+         if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
+         return xx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L5-L18)

```diff
-   41850: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       getAnalytics: () => gt,
-       getGoogleAnalyticsClientId: () => fI,
-       initializeAnalytics: () => pt,
-       isSupported: () => Ft,
-       logEvent: () => LI,
-       setAnalyticsCollectionEnabled: () => bI,
-       setConsent: () => nI,
-       setCurrentScreen: () => Ht,
-       setDefaultEventParameters: () => eI,
-       setUserId: () => tI,
-       setUserProperties: () => II,
-       settings: () => Wt
+   41770: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Qx
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L20-L310` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L8-L51) · [Before (L20-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L20-L310)

```diff
-     var bf = If(41823),
-       ef = If(41843),
-       Lf = If(41835),
-       nf = If(41826);
-     let Ef, af;
-     const df = new WeakMap,
-       sf = new WeakMap,
-       Df = new WeakMap,
-       zf = new WeakMap,
-       uf = new WeakMap;
-     let Xf = {
-       get(ff, tf, If) {
-         if (ff instanceof IDBTransaction) {
-           if ("done" === tf) return sf.get(ff);
-           if ("objectStoreNames" === tf) return ff.objectStoreNames || Df.get(ff);
-           if ("store" === tf) return If.objectStoreNames[1] ? void 0 : If.objectStore(If.objectStoreNames[0])
- ... (275 more removed lines; see GitHub link above)
+     var Kx = Hx(41556),
+       rx = Hx(41563),
+       vx = Hx(41527),
+       Bx = Hx(41774),
+       ox = Hx(41814),
+       fx = Hx(41736),
+       cx = Hx(41636);
+     let Tx = (() => {
+       var xx;
+       let Ex, Hx, Bx, ox, Tx, px, hx, Px, Zx, jx, Yx, Sx = [],
+         dx = [],
+         Gx = [],
+         ux = [],
+         ax = [],
+         Rx = [],
+         tx = [],
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L312-L370` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L53-L55) · [Before (L312-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L312-L370)

```diff
-               }
-               const If = {
-                   fid: tf.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 bf = async function(ff, tf) {
-                   try {
-                     const If = await async function(ff, tf) {
-                       let {
-                         appConfig: If,
-                         heartbeatServiceProvider: bf
-                       } = ff, {
-                         fid: ef
-                       } = tf;
-                       const Lf = jf(If),
- ... (43 more removed lines; see GitHub link above)
+               } else if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(H … [truncated]
+               const Ex = this._keys.indexOf(Hx.keyCode);
+               Ex >= 0 && this._keys.splice(Ex, 1), xx || Hx.preventDefault()
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L372-L376` → after: `L57-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L57-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L57-L75) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L372-L376)

```diff
-             return 1 === tf.registrationStatus ? {
-               installationEntry: tf,
-               registrationPromise: Lt(ff)
-             } : {
-               installationEntry: tf
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const xx = this.camera,
+               Ex = xx.movement.input,
+               Hx = Ex.getEntry("keyboard", "translate"),
+               Kx = Ex.getEntry("keyboard", "rotate"),
+               rx = Kx?.sensitivity ?? 1,
+               Bx = xx._localDirection.jHx(0, 0, 0);
+             for (let vx = 0; vx < this._keys.length; vx++) {
+               const Ex = this._keys[vx]; - 1 !== this.keysLeft.indexOf(Ex) ? Bx.x -= 1 : -1 !== this.keysUp.indexOf(Ex) ? Bx.z += 1 : -1 !== this.keysRight.indexOf(Ex) ? Bx.x += 1 : -1 !== this.keysDown.indexOf(Ex) ? Bx.z -= 1 : -1 !== this.keysUpward.indexOf(Ex) ? Bx.y += 1 : -1 … [truncated]
+             }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L439-L495` → after: `L78-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L78-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L78-L220) · [Before (L439-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L439-L495)

```diff
-         },
-         af = {
-           method: "POST",
-           headers: Lf,
-           body: JSON.stringify(Ef)
-         },
-         df = await hf((() => fetch(ef, af)));
-       if (df.ok) {
-         return Rf(await df.json())
-       }
-       throw await Pf("Generate Auth Token", df)
-     }
-     async function ct(ff) {
-       let tf, If = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const bf = await bt(ff.appConfig, (bf => {
-         if (!Dt(bf)) throw Sf.create("not-registered");
- ... (41 more removed lines; see GitHub link above)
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
+           const xx = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * xx
+         }
+       }, (() => {
+         const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (127 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L497` → after: `L222-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L222-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L222-L261) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L497)

```diff
-           }(ff, If), If
+           },
+           metadata: vx
+         }, Ix, lx), (0, Kx.g)(null, null, Yx, {
+           kind: "field",
+           name: "keysRotateDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: xx => "keysRotateDown" in xx,
+             get: xx => xx.keysRotateDown,
+             set: (xx, Ex) => {
+               xx.keysRotateDown = Ex
+             }
+           },
+           metadata: vx
+         }, yx, Ux), vx && Object.defineProperty(xx, Symbol.metadata, {
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L499-L509` → after: `L263-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L263-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L263-L321) · [Before (L499-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L499-L509)

```diff
-       }));
-       return tf ? await tf : bf.authToken
-     }
- 
-     function st(ff) {
-       return bt(ff, (ff => {
-         if (!Dt(ff)) throw Sf.create("not-registered");
-         const tf = ff.authToken;
-         return 1 === (If = tf).requestStatus && If.requestTime + lf < Date.now() ? Object.assign(Object.assign({}, ff), {
-           authToken: {
-             requestStatus: 0
+         constructor() {
+           let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = xx, this.buttons = (0, Kx.j)(this, vx, [0, 1, 2]), this.angularSensibility = ((0, Kx.j)(this, Bx), (0, Kx.j)(this, ox, 2e3)), this._pointerInput = (0, Kx.j)(this, fx), this._previousPosition = null, this.onPointerMovedObservable = new px.b, this._all … [truncated]
+         }
+         attachControl(xx) {
+           xx = cx.e.BackCompatCameraNoPreventDefault(arguments);
+           const Ex = this.camera.bS(),
+             Hx = Ex.getInputElement();
+           this._pointerInput || (this._pointerInput = Kx => {
+             const rx = Kx.event,
+               vx = "touch" === rx.pointerType;
+             if (!this.touchEnabled && vx) return;
+             if (Kx.type !== hx.c.POINTERMOVE && -1 === this.buttons.indexOf(rx.button)) return;
+             const Bx = rx.target;
+             if (Kx.type === hx.c.POINTERDOWN) {
+               if (vx && -1 !== this._activePointerId || !vx && -1 !== this._currentActiveButton) return;
+ ... (43 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L511-L549` → after: `L323-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L323-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L323-L342) · [Before (L511-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L511-L549)

```diff
-         }) : ff;
-         var If
-       }))
-     }
- 
-     function Dt(ff) {
-       return void 0 !== ff && 2 === ff.registrationStatus
-     }
-     async function zt(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const If = ff;
-       await async function(ff) {
-         const {
-           registrationPromise: tf
-         } = await et(ff);
-         tf && await tf
- ... (23 more removed lines; see GitHub link above)
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L551-L640` → after: `L344-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L344-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L344-L702) · [Before (L551-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L551-L640)

```diff
-           }(tf);
-         return {
-           app: tf,
-           appConfig: If,
-           heartbeatServiceProvider: (0, bf.y)(tf, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       Ct = ff => {
-         const tf = ff.getProvider("app").getImmediate(),
-           If = (0, bf.y)(tf, Xt).getImmediate();
-         return {
-           getId: () => async function(ff) {
-             const tf = ff,
-               {
-                 installationEntry: If,
- ... (74 more removed lines; see GitHub link above)
+           },
+           metadata: cx
+         }, vx, Bx), (0, Kx.g)(null, null, Hx, {
+           kind: "field",
+           name: "angularSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: xx => "angularSensibility" in xx,
+             get: xx => xx.angularSensibility,
+             set: (xx, Ex) => {
+               xx.angularSensibility = Ex
+             }
+           },
+           metadata: cx
+         }, ox, fx), cx && Object.defineProperty(xx, Symbol.metadata, {
+ ... (343 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L642-L659` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L704-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L704-L713) · [Before (L642-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L642-L659)

```diff
-                 }
-                 0 === Lf.length && (Lf = Object.values(tf)), await Promise.all(Lf), ff("event", bf, ef || {})
-               } catch (Lf) {
-                 Jt.error(Lf)
-               }
-             }(ff, tf, If, bf, ef)
-           } else if ("config" === ef) {
-             const [ef, Lf] = nf;
-             await async function(ff, tf, If, bf, ef, Lf) {
-               const nf = bf[ef];
-               try {
-                 if (nf) await tf[nf];
-                 else {
-                   const ff = (await kt(If)).find((ff => ff.measurementId === ef));
-                   ff && await tf[ff.appId]
-                 }
- ... (2 more removed lines; see GitHub link above)
+                 } else if (Hx.type === hx.c.POINTERUP) {
+                 xx || Kx.preventDefault();
+                 const Hx = this._pointerPressed.indexOf(Kx.pointerId);
+                 if (-1 === Hx) return;
+                 if (this._pointerPressed.splice(Hx, 1), 0 != Hx) return;
+                 Ex = null, this._offsetX = null, this._offsetY = null
+               } else if (Hx.type === hx.c.POINTERMOVE) {
+                 if (xx || Kx.preventDefault(), !Ex) return;
+                 if (0 != this._pointerPressed.indexOf(Kx.pointerId)) return;
+                 this._offsetX = Kx.clientX - Ex.x, this._offsetY = -(Kx.clientY - Ex.y)
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L661-L674` → after: `L715-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L715-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L715-L747) · [Before (L661-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L661-L674)

```diff
-               ff("config", ef, Lf)
-             }(ff, tf, If, bf, ef, Lf)
-           } else if ("consent" === ef) {
-             const [tf] = nf;
-             ff("consent", "update", tf)
-           } else if ("get" === ef) {
-             const [tf, If, bf] = nf;
-             ff("get", tf, If, bf)
-           } else if ("set" === ef) {
-             const [tf] = nf;
-             ff("set", tf)
-           } else ff(ef, ...nf)
-         } catch (af) {
-           Jt.error(af)
+             }), this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._pointerInput, hx.c.POINTERDOWN | hx.c.POINTERUP | hx.c.POINTERMOVE), this._onLostFocus) {
+             const xx = this.camera.bS().getInputElement();
+             xx && xx.addEventListener("blur", this._onLostFocus)
+           }
+         }
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const xx = this.camera.bS().getInputElement();
+               xx && xx.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L677-L682` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L797-L798) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L677-L682)

```diff
-     }
-     const Bt = new class {
-       constructor() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = ff, this.intervalMillis = tf
+       addKeyboard() {
+         return this.add(new Tx), this
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L684-L685` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L800-L802) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L684-L685)

```diff
-       getThrottleMetadata(ff) {
-         return this.throttleMetadata[ff]
+       addMouse() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new Px(xx), this.add(this._mouseInput)), this
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L687-L688` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L804-L805) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L687-L688)

```diff
-       setThrottleMetadata(ff, tf) {
-         this.throttleMetadata[ff] = tf
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L690-L691` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L807-L808) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L690-L691)

```diff
-       deleteThrottleMetadata(ff) {
-         delete this.throttleMetadata[ff]
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new Sx, this.add(this._mouseWheelInput)), this
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L693-L758` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L810-L811) · [Before (L693-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L693-L758)

```diff
-     };
- 
-     function Qt(ff) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": ff
-       })
-     }
-     async function Yt(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bt,
-         If = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: bf,
-         apiKey: ef,
-         measurementId: Lf
-       } = ff.options;
- ... (50 more removed lines; see GitHub link above)
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L760-L779` → after: `L813-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L813-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L813-L836) · [Before (L760-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L760-L779)

```diff
-       try {
-         const tf = await async function(ff) {
-           var tf;
-           const {
-             appId: If,
-             apiKey: bf
-           } = ff, ef = {
-             method: "GET",
-             headers: Qt(bf)
-           }, Lf = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", If), nf = await fetch(Lf, ef);
-           if (200 !== nf.status && 304 !== nf.status) {
-             let ff = "";
-             try {
-               const If = await nf.json();
-               (null === (tf = If.error) || void 0 === tf ? void 0 : tf.message) && (ff = If.error.message)
-             } catch (Ef) {}
- ... (4 more removed lines; see GitHub link above)
+       addTouch() {
+         return this.add(new dx), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(Gx = tx.prototype).addDeviceOrientation ?? (Gx.addDeviceOrientation = (0, Rx.h)("FreeCameraInputsManager", "addDeviceOrientation")), (ux = tx.prototype).addVirtualJoystick ?? (ux.addVirtualJoystick = (0, Rx.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ax = tx.prot … [truncated]
+     var Ax = Hx(41448),
+       bx = Hx(41552);
+     let Qx = (() => {
+         var xx;
+         let Ex, Hx, ox, fx, Tx = Bx.c,
+           px = [],
+           hx = [],
+           Px = [],
+           Zx = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L781-L795` → after: `L838-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L838-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L838-L1072) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L781-L795)

```diff
-           return nf.json()
-         }(ff);
-         return nf.deleteThrottleMetadata(af), tf
-       } catch (sf) {
-         const tf = sf;
-         if (! function(ff) {
-             if (!(ff instanceof Lf.j) || !ff.customData) return !1;
-             const tf = Number(ff.customData.httpStatus);
-             return 429 === tf || 500 === tf || 503 === tf || 504 === tf
-           }(tf)) {
-           if (nf.deleteThrottleMetadata(af), df) return Jt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${df} provided in the "measurementId" field in the local Firebase config. [${null===tf||void 0===tf?void 0:tf.me … [truncated]
-             appId: af,
-             measurementId: df
-           };
-           throw sf
+           set angularSensibility(xx) {
+             const Ex = this.inputs.attached.mouse;
+             Ex && (Ex.angularSensibility = xx)
+           }
+           get keysUp() {
+             const xx = this.inputs.attached.keyboard;
+             return xx ? xx.keysUp : []
+           }
+           set keysUp(xx) {
+             const Ex = this.inputs.attached.keyboard;
+             Ex && (Ex.keysUp = xx)
+           }
+           get keysUpward() {
+             const xx = this.inputs.attached.keyboard;
+             return xx ? xx.keysUpward : []
+           }
+ ... (219 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L804-L807` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1075-L1076) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L804-L807)

```diff
-     }
-     class St {
-       constructor() {
-         this.listeners = []
+       get shaderPath() {
+         return this._shaderPath
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L809-L810` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1078-L1079) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L809-L810)

```diff
-       addEventListener(ff) {
-         this.listeners.push(ff)
+       set shaderPath(xx) {
+         this._shaderPath = xx
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L812-L813` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1081-L1082) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((ff => ff()))
+       get options() {
+         return this._options
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L815-L855` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1084-L1085) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L815-L855)

```diff
-     }
-     let Vt, jt;
- 
-     function Rt(ff) {
-       jt = ff
-     }
- 
-     function Pt(ff) {
-       Vt = ff
-     }
-     async function yt(ff, tf, If, bf, ef, nf, Ef) {
-       var af;
-       const df = Yt(ff);
-       df.then((tf => {
-         If[tf.measurementId] = tf.appId, ff.options.measurementId && tf.measurementId !== ff.options.measurementId && Jt.warn(`The measurement ID in the local Firebase config (${ff.options.measurementId}) does not match the measurement ID fetched from the server (${tf.measurement … [truncated]
-       })).catch((ff => Jt.error(ff))), tf.push(df);
- ... (25 more removed lines; see GitHub link above)
+       get isMultiview() {
+         return this._multiview
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L857-L858` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1087-L1088) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L857-L858)

```diff
-       _delete() {
-         return delete ht[this.app.options.appId], Promise.resolve()
+       getClassName() {
+         return "ShaderMaterial"
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L860-L908` → after: `L1090-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1090-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1090-L1348) · [Before (L860-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L860-L908)

```diff
-     }
-     let ht = {},
-       vt = [];
-     const Nt = {};
-     let Gt, Zt, xt = "dataLayer",
-       it = "gtag",
-       Mt = !1;
- 
-     function Wt(ff) {
-       if (Mt) throw Tt.create("already-initialized");
-       ff.dataLayerName && (xt = ff.dataLayerName), ff.gtagName && (it = ff.gtagName)
-     }
- 
-     function qt(ff, tf, If) {
-       ! function() {
-         const ff = [];
- ... (33 more removed lines; see GitHub link above)
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
+       }
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
+       }
+       _checkUniform(xx) {
+         -1 === this._options.uniforms.indexOf(xx) && this._options.uniforms.push(xx)
+       }
+       setTexture(xx, Ex) {
+         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._textures[xx] = Ex, this
+       }
+       setInternalTexture(xx, Ex) {
+         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._internalTextures[xx] = Ex, this
+       }
+       removeTexture(xx) {
+ ... (243 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L910-L911` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1350-L1351) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L910-L911)

```diff
-         }(ht, vt, Nt, xt, it);
-         Zt = ff, Gt = tf, Mt = !0
+         }
+         this._afterBind(Ex, vx, Kx)
```

#### 26. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L913-L942` → after: `L1353-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1353-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1353-L1373) · [Before (L913-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L913-L942)

```diff
-       ht[bf] = yt(ff, vt, Nt, tf, Gt, xt, If);
-       return new mt(ff)
-     }
- 
-     function gt() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.M)();
-       ff = (0, Lf.I)(ff);
-       const tf = (0, bf.y)(ff, wt);
-       return tf.isInitialized() ? tf.getImmediate() : pt(ff)
-     }
- 
-     function pt(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const If = (0, bf.y)(ff, wt);
-       if (If.isInitialized()) {
-         const ff = If.getImmediate();
- ... (14 more removed lines; see GitHub link above)
+       getActiveTextures() {
+         const xx = super.getActiveTextures();
+         for (const Ex in this._textures) xx.push(this._textures[Ex]);
+         for (const Ex in this._textureArrays) {
+           const Hx = this._textureArrays[Ex];
+           for (let Ex = 0; Ex < Hx.length; Ex++) xx.push(Hx[Ex])
+         }
+         return xx
+       }
+       hasTexture(xx) {
+         if (super.hasTexture(xx)) return !0;
+         for (const Hx in this._textures)
+           if (this._textures[Hx] === xx) return !0;
+         const Ex = xx.getInternalTexture();
+         for (const Hx in this._internalTextures)
+           if (this._internalTextures[Hx] === Ex) return !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L946-L1008` → after: `L1477-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1477-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1477-L1497) · [Before (L946-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L946-L1008)

```diff
- 
-     function Ht(ff, tf, If) {
-       ff = (0, Lf.I)(ff), async function(ff, tf, If, bf) {
-         if (bf && bf.global) return ff("set", {
-           screen_name: If
-         }), Promise.resolve();
-         ff("config", await tf, {
-           update: !0,
-           screen_name: If
-         })
-       }(Zt, ht[ff.app.options.appId], tf, If).catch((ff => Jt.error(ff)))
-     }
-     async function fI(ff) {
-       return ff = (0, Lf.I)(ff), async function(ff, tf) {
-         const If = await tf;
-         return new Promise(((tf, bf) => {
- ... (47 more removed lines; see GitHub link above)
+     Sx.SnippetUrl = "https://snippet.babylonjs.com";
+     var dx, Gx, ux = Hx(41432);
+     class ax extends vx.e {
+       _isShaderMaterial(xx) {
+         return !!xx && "ShaderMaterial" === xx.getClassName()
+       }
+       constructor(xx) {
+         let Ex = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           vx = arguments.length > 5 ? arguments[5] : void 0,
+           Bx = arguments.length > 6 ? arguments[6] : void 0,
+           ox = arguments.length > 7 ? arguments[7] : void 0;
+         super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Ex, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = vx, this.useVertexAlpha = Bx, this.color = new  … [truncated]
+         const fx = {
+           attributes: [rx.m.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1010-L1013` → after: `L1499-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1499-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1499-L1503) · [Before (L1010-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L1010-L1013)

```diff
-           const ef = await tf;
-           ff("event", If, Object.assign(Object.assign({}, bf), {
-             send_to: ef
-           }))
+           this.r_().bS().isWebGPU && !ax.ForceGLSL && (this._shaderLanguage = 1), fx.shaderLanguage = this._shaderLanguage, fx.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([Hx.e(362).then((() => Hx(54360))), Hx.e(365).then((() => Hx(54365)))]) : await Promise.all([Hx.e(352).then((() => Hx(54367))), Hx.e(355).then((() => Hx(54373)))])
+           };
+           const xx = new Sx("colorShader", this.r_(), "color", fx, !1);
+           xx.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(xx)
```

#### 29. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1015-L1019` → after: `L1505-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1505-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1505-L1570) · [Before (L1015-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L1015-L1019)

```diff
-       }(Zt, ht[ff.app.options.appId], tf, If, bf).catch((ff => Jt.error(ff)))
-     }
- 
-     function nI(ff) {
-       Zt ? Zt("consent", "update", ff) : Rt(ff)
+       }
+       getClassName() {
+         return "LinesMesh"
+       }
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
+       }
+       set material(xx) {
+         const Ex = this.material;
+         if (Ex === xx) return;
+         const Hx = Ex && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(xx), Hx && Ex?.dispose()
+       }
+       _setInternalMaterial(xx) {
+         this._setMaterial(xx), this.material && (this.material.fillMode = ox.e.LineListDrawMode, this.material.disableLighting = !0)
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1021-L1037` → after: `L1572-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1572-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1572-L1578) · [Before (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L1021-L1037)

```diff
-     const EI = "@firebase/analytics",
-       aI = "0.10.0";
-     (0, bf.C)(new nf.c(wt, ((ff, tf) => {
-       let {
-         options: If
-       } = tf;
-       return qt(ff.getProvider("app").getImmediate(), ff.getProvider("installations-internal").getImmediate(), If)
-     }), "PUBLIC")), (0, bf.C)(new nf.c("analytics-internal", (function(ff) {
-       try {
-         const tf = ff.getProvider(wt).getImmediate();
-         return {
-           logEvent: (ff, If, bf) => LI(tf, ff, If, bf)
-         }
-       } catch (tf) {
-         throw Tt.create("interop-component-reg-failed", {
-           reason: tf
- ... (1 more removed lines; see GitHub link above)
+     ax.ForceGLSL = !1;
+     class Rx extends Bx.b {
+       constructor(xx, Ex) {
+         super(xx, Ex), this.intersectionThreshold = Ex.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 31. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L1039` → after: `L1580-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L1580-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/306.js#L1580-L1585) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/306.js#L1039)

```diff
-     }), "PRIVATE")), (0, bf.R)(EI, aI), (0, bf.R)(EI, aI, "esm2017")
+     }
+     let tx = !1;
+ 
+     function Ax() {
+       tx || (tx = !0, vx.e._LinesMeshParser = (xx, Ex) => ax.Parse(xx, Ex))
+     }(dx = ax.prototype).enableEdgesRendering ?? (dx.enableEdgesRendering = (0, ux.h)("LinesMesh", "enableEdgesRendering")), (Gx = Rx.prototype).enableEdgesRendering ?? (Gx.enableEdgesRendering = (0, ux.h)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L5-L139` → after: `L4-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L4-L151) · [Before (L5-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L5-L139)

```diff
-     41853: (ff, tf, If) => {
-         If.r(tf), If.d(tf, {
-           ActionCodeOperation: () => zf,
-           ActionCodeURL: () => fI,
-           AuthCredential: () => Nt,
-           AuthErrorCodes: () => wf,
-           EmailAuthCredential: () => qt,
-           EmailAuthProvider: () => II,
-           FacebookAuthProvider: () => nI,
-           FactorId: () => af,
-           GithubAuthProvider: () => aI,
-           GoogleAuthProvider: () => EI,
-           OAuthCredential: () => pt,
-           OAuthProvider: () => LI,
-           OperationType: () => Df,
-           PhoneAuthCredential: () => Ht,
- ... (119 more removed lines; see GitHub link above)
+   41998: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => yH
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx);
+     const Bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       ox = 3e3;
+ 
+     function fx(xx) {
+       return xx.down && xx.inPlay && !xx.bound
+     }
+ 
+     function cx(xx, Ex) {
+       let Hx = 0,
+ ... (132 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L141-L142` → after: `L153-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L153-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L153-L170) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L141-L142)

```diff
- 
-         function uf() {
+           return vx(), () => {
+             cancelAnimationFrame(Kx)
+           }
+         }), [xx])
+       }(Ex, nx, Rx), (0, Kx.useEffect)((() => {
+         const xx = Rx.current,
+           Ex = new ResizeObserver((() => {
+             Ax(xx.clientWidth)
+           }));
+         return Ex.observe(xx), () => {
+           Ex.disconnect()
+         }
+       }), []);
+       const Dx = (0, Kx.useMemo)((() => 0 === tx ? null : function(xx, Ex, Hx) {
+           const Kx = Math.max(1, Math.min(Hx, Math.floor(Ex.durationMs / Zx))),
+             rx = Ex.durationMs / Kx,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L144-L581` → after: `L172-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L172-L184) · [Before (L144-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L144-L581)

```diff
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
-         }
-         const Xf = function() {
-             return {
-               "admin-restricted-operation": "This operation is restricted to administrators only.",
-               "argument-error": "",
-               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
-               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
-               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
-               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
-               "cordova-not-ready": "Cordova framework is not ready.",
-               "cors-unsupported": "This browser is not supported.",
-               "credential-already-in-use": "This credential is already associated with a different user account.",
-               "custom-token-mismatch": "The custom token corresponds to a different audience.",
-               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
- ... (422 more removed lines; see GitHub link above)
+             bucketMs: rx,
+             fps: vx.map((xx => 0 === xx ? null : 1e3 * xx / rx))
+           }
+         }(Hx, hx, Math.round(tx))), [Hx, hx, tx]),
+         Fx = Ex.lowFps,
+         Xx = (0, Kx.useMemo)((() => null === Dx ? null : (xx, Ex, Hx, Kx) => {
+           ! function(xx, Ex, Hx, Kx, rx, vx) {
+             xx.clearRect(0, 0, Hx, Kx);
+             const Bx = Hx / Ex.fps.length;
+             Ex.fps.forEach(((Ex, Hx) => {
+               if (null === Ex) return;
+               const ox = Math.max(1, Math.min(Ex, jx) / jx * Kx);
+               xx.fillStyle = Ex < rx ? vx.lowFps : vx.fps, xx.fillRect(Hx * Bx, Kx - ox, Math.max(1, Bx), ox)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L583-L732` → after: `L186-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L186-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L186-L200) · [Before (L583-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L583-L732)

```diff
-           }
-           clearNetworkTimeout() {
-             clearTimeout(this.timer)
-           }
-         }
- 
-         function xf(ff, tf, If) {
-           const bf = {
-             appName: ff.name
-           };
-           If.email && (bf.email = If.email), If.phoneNumber && (bf.phoneNumber = If.phoneNumber);
-           const ef = Tf(ff, tf, bf);
-           return ef.customData._tokenResponse = If, ef
-         }
- 
-         function Mf(ff) {
- ... (134 more removed lines; see GitHub link above)
+           }(xx, Dx, Ex, Hx, Fx, {
+             fps: Gx(Kx, "--brv-fps"),
+             lowFps: Gx(Kx, "--brv-low-fps")
+           })
+         }), [Dx, Fx]),
+         qx = (0, Kx.useMemo)((() => {
+           if (0 === tx || !rx.inputRecorded) return null;
+           const xx = function(xx, Ex, Hx) {
+             const Kx = Math.max(1, Ex.durationMs) / Hx,
+               rx = new Array(Hx).fill(0),
+               vx = new Array(Hx).fill(0);
+             for (const Bx of xx) {
+               if (!Bx.down || !Ex.contains(Bx.atMs)) continue;
+               const xx = Math.min(Hx - 1, Math.floor(Ex.toPosition(Bx.atMs) / Kx));
+               rx[xx]++, fx(Bx) && vx[xx]++
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L830-L832` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L203-L204) · [Before (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L830-L832)

```diff
-               refreshToken: this.refreshToken,
-               accessToken: this.accessToken,
-               expirationTime: this.expirationTime
+               presses: rx,
+               unbound: vx
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L834-L920` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L206-L218) · [Before (L834-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L834-L920)

```diff
-           }
-           _assign(ff) {
-             this.accessToken = ff.accessToken, this.refreshToken = ff.refreshToken, this.expirationTime = ff.expirationTime
-           }
-           _clone() {
-             return Object.assign(new bt, this.toJSON())
-           }
-           _performRefresh() {
-             return Bf("not implemented")
-           }
-         }
- 
-         function et(ff, tf) {
-           lf("string" === typeof ff || "undefined" === typeof ff, "internal-error", {
-             appName: tf
-           })
- ... (71 more removed lines; see GitHub link above)
+           }(rx.keys, hx, Math.max(1, Math.round(tx)));
+           return (Ex, Hx, Kx, rx) => {
+             ! function(xx, Ex, Hx, Kx, rx) {
+               xx.clearRect(0, 0, Hx, Kx);
+               const vx = Hx / Ex.presses.length;
+               Ex.presses.forEach(((Hx, Bx) => {
+                 if (0 === Hx) return;
+                 const ox = Ex.unbound[Bx] > 0;
+                 xx.globalAlpha = ox ? 1 : Math.min(1, .35 + .15 * Hx), xx.fillStyle = ox ? rx.unbound : rx.presses, xx.fillRect(Bx * vx, 0, Math.max(ox ? 2 : 1, vx), Kx)
+               })), xx.globalAlpha = 1
+             }(Ex, xx, Hx, Kx, {
+               presses: Gx(rx, "--brv-key-press"),
+               unbound: Gx(rx, "--brv-key-unbound")
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L923-L1312` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L221-L224) · [Before (L923-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L923-L1312)

```diff
-           get refreshToken() {
-             return this.stsTokenManager.refreshToken || ""
-           }
-           static _fromJSON(ff, tf) {
-             var If, bf, ef, Lf, nf, Ef, af, df;
-             const sf = null !== (If = tf.displayName) && void 0 !== If ? If : void 0,
-               Df = null !== (bf = tf.email) && void 0 !== bf ? bf : void 0,
-               zf = null !== (ef = tf.phoneNumber) && void 0 !== ef ? ef : void 0,
-               uf = null !== (Lf = tf.photoURL) && void 0 !== Lf ? Lf : void 0,
-               Xf = null !== (nf = tf.tenantId) && void 0 !== nf ? nf : void 0,
-               of = null !== (Ef = tf._redirectEventId) && void 0 !== Ef ? Ef : void 0,
-               Cf = null !== (af = tf.createdAt) && void 0 !== af ? af : void 0,
-               wf = null !== (df = tf.lastLoginAt) && void 0 !== df ? df : void 0,
-               {
-                 uid: Uf,
-                 emailVerified: Jf,
- ... (374 more removed lines; see GitHub link above)
+         }), [rx, hx, tx]),
+         gx = (0, Kx.useMemo)((() => function(xx) {
+           const Ex = [];
+           for (const Kx of xx) {
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1314-L1348` → after: `L226-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L226-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L226-L243) · [Before (L1314-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L1314-L1348)

```diff
-             const If = await this.assertedPersistence.getCurrentUser();
-             let bf = If,
-               ef = !1;
-             if (ff && this.config.authDomain) {
-               await this.getOrInitRedirectPersistenceManager();
-               const If = null === (tf = this.redirectUser) || void 0 === tf ? void 0 : tf._redirectEventId,
-                 Lf = null === bf || void 0 === bf ? void 0 : bf._redirectEventId,
-                 nf = await this.tryRedirectSignIn(ff);
-               If && If !== Lf || !(null === nf || void 0 === nf ? void 0 : nf.user) || (bf = nf.user, ef = !0)
-             }
-             if (!bf) return this.directlySetCurrentUser(null);
-             if (!bf._redirectEventId) {
-               if (ef) try {
-                 await this.beforeStateQueue.runMiddleware(bf)
-               } catch (Lf) {
-                 bf = If, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Lf)))
- ... (19 more removed lines; see GitHub link above)
+             if (!fx(Kx)) continue;
+             let xx = Ex.at(-1);
+             (void 0 === xx || Kx.atMs - xx.endMs > ox) && (xx = {
+               startMs: Kx.atMs,
+               endMs: Kx.atMs,
+               counts: new Map
+             }, Ex.push(xx)), xx.endMs = Kx.atMs, xx.counts.set(Kx.code, (null !== (Hx = xx.counts.get(Kx.code)) && void 0 !== Hx ? Hx : 0) + 1)
+           }
+           return Ex.map((xx => {
+             let {
+               startMs: Ex,
+               endMs: Hx,
+               counts: Kx
+             } = xx;
+             return {
+               startMs: Ex,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3070-L3363` → after: `L246-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L246-L303) · [Before (L3070-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3070-L3363)

```diff
-         }
-         async function yb(ff, tf, If) {
-           const bf = Rb(ff, !0).put({
-             [Vb]: tf,
-             value: If
-           });
-           return new jb(bf).toPromise()
-         }
- 
-         function mb(ff, tf) {
-           const If = Rb(ff, !0).delete(tf);
-           return new jb(If).toPromise()
-         }
-         class hb {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
- ... (278 more removed lines; see GitHub link above)
+         }(rx.keys.filter((xx => hx.contains(xx.atMs))))), [rx.keys, hx]),
+         Vx = xx => hx.toPosition(xx) / wx * 100,
+         Ix = xx => Vx(xx) / 100 * tx,
+         lx = xx => {
+           const Ex = Rx.current.getBoundingClientRect();
+           return {
+             px: xx - Ex.left,
+             positionMs: Math.max(0, Math.min(Ex.width, xx - Ex.left)) / Ex.width * wx
+           }
+         },
+         yx = null === bx || 0 === tx ? null : {
+           px: bx,
+           positionMs: Math.max(0, Math.min(tx, bx)) / tx * wx
+         },
+         Ux = null === yx || null === Dx ? null : function(xx, Ex) {
+           const Hx = Math.max(0, Math.min(xx.fps.length - 1, Math.floor(Ex / xx.bucketMs))),
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3365-L3375` → after: `L305-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L305-L312) · [Before (L3365-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3365-L3375)

```diff
-             }
-           }
-           assertNotDestroyed() {
-             lf(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let ff = this.container;
-               if (!this.isInvisible) {
-                 const tf = document.createElement("div");
-                 ff.appendChild(tf), ff = tf
+             }, xx.startMs)
+           })), cx.map((xx => {
+             const Ex = Vx(xx.startMs);
+             return (0, Yx.jsx)("div", {
+               className: "brv-seekbar-video-gap",
+               style: {
+                 left: `${Ex}%`,
+                 width: Vx(xx.endMs) - Ex + "%"
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3377` → after: `L314-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L314-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L314-L320) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3377)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(ff, this.parameters)
+             }, xx.startMs)
+           })), (0, Yx.jsx)("div", {
+             className: "brv-seekbar-progress"
+           }), null !== yx && (0, Yx.jsx)("div", {
+             className: "brv-seekbar-hover",
+             style: {
+               left: yx.px
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3379-L3412` → after: `L322-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L322-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L322-L478) · [Before (L3379-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3379-L3412)

```diff
-             return this.widgetId
-           }
-           async init() {
-             lf(Af() && !Yb(), this.auth, "internal-error"), await
-             function() {
-               let ff = null;
-               return new Promise((tf => {
-                 "complete" !== document.readyState ? (ff = () => tf(), window.addEventListener("load", ff)) : tf()
-               })).catch((tf => {
-                 throw ff && window.removeEventListener("load", ff), tf
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const ff = await async function(ff) {
-               return (await hf(ff, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
-             }(this.auth);
-             lf(ff, this.auth, "internal-error"), this.parameters.sitekey = ff
- ... (18 more removed lines; see GitHub link above)
+           })]
+         }), rx.inputRecorded && (0, Yx.jsx)(ax, {
+           draw: qx,
+           className: "brv-seekbar-input"
+         }), (0, Yx.jsx)("div", {
+           className: "brv-seekbar-markers",
+           children: vx.map(((xx, Ex) => {
+             var Hx;
+             const Kx = Vx(xx.atMs),
+               rx = void 0 !== xx.endMs;
+             return (0, Yx.jsx)("div", {
+               className: `brv-marker brv-marker-${xx.kind}${rx?" brv-marker-range":""}`,
+               style: {
+                 left: `${Kx}%`,
+                 width: rx ? Vx(null !== (Hx = xx.endMs) && void 0 !== Hx ? Hx : xx.atMs) - Kx + "%" : void 0
+               }
+ ... (141 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3414-L3418` → after: `L480-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L480-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L480-L522) · [Before (L3414-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3414-L3418)

```diff
-         async function fe(ff, tf, If) {
-           const ef = (0, bf.I)(ff);
-           await rI(!1, ef, "phone");
-           const Lf = await Ie(ef.auth, tf, (0, bf.I)(If));
-           return new Fb(Lf, (ff => KI(ef, ff)))
+         this.samples.sort(((xx, Ex) => xx.domMs - Ex.domMs))
+       }
+       toEpoch(xx) {
+         return xx + this.offsetAtDom(xx)
+       }
+       toDom(xx) {
+         return xx - this.offsetAtDom(xx)
+       }
+       offsetAtDom(xx) {
+         var Ex, Hx;
+         let Kx = 0,
+           rx = this.samples.length - 1;
+         for (; Kx < rx;) {
+           const Ex = Math.ceil((Kx + rx) / 2);
+           this.samples[Ex].domMs <= xx ? Kx = Ex : rx = Ex - 1
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3420-L3423` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L524-L532) · [Before (L3420-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3420-L3423)

```diff
-         async function te(ff, tf, If) {
-           const ef = (0, bf.I)(ff),
-             Lf = await Ie(ef.auth, tf, (0, bf.I)(If));
-           return new Fb(Lf, (ff => lI(ef, ff)))
+         return Hx
+       }(function(xx) {
+         const Ex = [];
+         for (const Hx of xx) {
+           const xx = Ex.at(-1);
+           void 0 !== xx && Hx.atMs - xx.endMs <= 5e3 ? xx.endMs = Hx.atMs : Ex.push({
+             startMs: Hx.atMs,
+             endMs: Hx.atMs
+           })
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3425` → after: `L534-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L534-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L534-L607) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3425)

```diff
-         async function Ie(ff, tf, If) {
+         return Ex
+       }(xx), Vx([...Ex, ...Hx])).filter((xx => xx.endMs - xx.startMs >= 1e3))
+     }
+ 
+     function ix(xx) {
+       var Ex, Hx, Kx;
+       return xx.type === gx.d.IncrementalSnapshot ? Jx.has(null !== (Hx = null === (Kx = xx.data) || void 0 === Kx ? void 0 : Kx.source) && void 0 !== Hx ? Hx : -1) : xx.type === gx.d.Custom && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.tag) === ex
+     }
+     const zx = {
+         [gx.i.MouseDown]: "mouse",
+         [gx.i.TouchStart]: "touch"
+       },
+       Nx = {
+         [gx.i.MouseUp]: "mouse",
+         [gx.i.TouchEnd]: "touch",
+         [gx.i.TouchCancel]: "touch"
+ ... (58 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3427-L3472` → after: `L609-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L609-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L609-L927) · [Before (L3427-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3427-L3472)

```diff
-           const ef = await If.verify();
-           try {
-             let Lf;
-             if (lf("string" === typeof ef, ff, "argument-error"), lf(If.type === qb, ff, "argument-error"), Lf = "string" === typeof tf ? {
-                 phoneNumber: tf
-               } : tf, "session" in Lf) {
-               const tf = Lf.session;
-               if ("phoneNumber" in Lf) {
-                 lf("enroll" === tf.type, ff, "internal-error");
-                 const If = await
-                 function(ff, tf) {
-                   return hf(ff, "POST", "/v2/accounts/mfaEnrollment:start", mf(ff, tf))
-                 }(ff, {
-                   idToken: tf.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: Lf.phoneNumber,
- ... (30 more removed lines; see GitHub link above)
+           const xx = null === (Kx = Bx.data) || void 0 === Kx ? void 0 : Kx.tag,
+             rx = void 0 === xx ? void 0 : Ox[xx];
+           void 0 !== rx && Hx.push({
+             kind: rx,
+             atMs: Ex.toEpoch(Bx.timestamp)
+           })
+         } else if (Bx.type === gx.d.Plugin) {
+         var rx, vx;
+         const xx = Bx.data;
+         "rrweb/console@1" !== (null === xx || void 0 === xx ? void 0 : xx.plugin) || "error" !== (null === (rx = xx.payload) || void 0 === rx ? void 0 : rx.level) && "assert" !== (null === (vx = xx.payload) || void 0 === vx ? void 0 : vx.level) || Hx.push({
+           kind: "error",
+           atMs: Ex.toEpoch(Bx.timestamp)
+         })
+       }
+       return Hx
+     }
+ ... (303 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3498` → after: `L930-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L930-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L930-L935) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3498)

```diff
-           static credentialFromTaggedObject(ff) {
+           return Vx(rx).filter((xx => xx.endMs - xx.startMs >= Kx))
+         }(this.activity.Ph, Ex, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(xx) {
+           const {
+             timeline: Ex
+           } = xx;
+           return [...EE(xx.domEvents, xx.domClock), ...xx.telemetry.events.filter((xx => {
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3500` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L937) · [Before (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3500)

```diff
-               _tokenResponse: tf
+               event: Ex
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3502-L3505` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L939-L942) · [Before (L3502-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3502-L3505)

```diff
-             if (!tf) return null;
-             const {
-               phoneNumber: If,
-               temporaryProof: bf
+             return "contextLost" === Ex
+           })).map((xx => {
+             let {
+               atMs: Ex
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3507-L3585` → after: `L944-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L944-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L944-L972) · [Before (L3507-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3507-L3585)

```diff
-             return If && bf ? Ht._fromTokenResponse(If, bf) : null
-           }
-         }
- 
-         function Le(ff, tf) {
-           return tf ? Et(tf) : (lf(ff._popupRedirectResolver, ff, "argument-error"), ff._popupRedirectResolver)
-         }
-         ee.PROVIDER_ID = "phone", ee.PHONE_SIGN_IN_METHOD = "phone";
-         class ne extends Nt {
-           constructor(ff) {
-             super("custom", "custom"), this.params = ff
-           }
-           _getIdTokenResponse(ff) {
-             return gt(ff, this._buildIdpRequest())
-           }
-           _linkToIdToken(ff, tf) {
- ... (63 more removed lines; see GitHub link above)
+             return {
+               kind: "graphicsCrash",
+               atMs: Ex
+             }
+           })), ...xx.hidden.map((xx => ({
+             kind: "hidden",
+             atMs: xx.startMs,
+             endMs: xx.endMs
+           }))), ...xx.extraMarkers].filter((xx => xx.atMs >= Ex.startMs && xx.atMs <= Ex.endMs && (Ex.contains(xx.atMs) || Ex.contains(xx.atMs - 1)))).sort(((xx, Ex) => xx.atMs - Ex.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: xx,
+           extraMarkers: this.data.markers,
+           hidden: Ex,
+           timeline: this.timeline
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3587-L3600` → after: `L974-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L974-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L974-L998) · [Before (L3587-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3587-L3600)

```diff
-             if (Lf) return void this.reject(Lf);
-             const Ef = {
-               auth: this.auth,
-               requestUri: tf,
-               sessionId: If,
-               tenantId: ef || void 0,
-               postBody: bf || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
-             };
-             try {
-               this.resolve(await this.getIdpTask(nf)(Ef))
-             } catch (af) {
-               this.reject(af)
+             this.record(xx), Ex && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Kx)
+             })))
+           }
+         }
+       }
+       settle(xx) {
+         const Ex = xx.iframe.contentDocument;
+         if (null === Ex || void 0 === Ex || !Ex.documentElement.classList.contains("rrweb-paused")) return;
+         const Hx = xx.getMetaData().startTime + xx.getCurrentTime();
+         ! function(xx, Ex, Hx, Kx) {
+           for (const rx of xx) {
+             const xx = rx.effect,
+               vx = Hx.get(Ex.getId(xx.target)),
+               Bx = void 0 === vx ? 1 / 0 : Kx - vx,
+               ox = Math.min(Math.max(Bx, Number(rx.currentTime)), Number(xx.getComputedTiming().endTime));
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3602-L3618` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1000-L1002) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3602-L3618)

```diff
-           }
-           onError(ff) {
-             this.reject(ff)
-           }
-           getIdpTask(ff) {
-             switch (ff) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return Ee;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return de;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return ae;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             of xx.data.removes) this.addedAt.delete(Ex);
+           for (const {
+               node: Ex
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3620-L3667` → after: `L1004-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1004-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1004-L1193) · [Before (L3620-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3620-L3667)

```diff
-           }
-           resolve(ff) {
-             Qf(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ff), this.unregisterAndCleanUp()
-           }
-           reject(ff) {
-             Qf(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ff), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const se = new Vf(2e3, 1e4);
-         async function De(ff, tf, If) {
-           const bf = Rt(ff);
-           kf(ff, tf, bI);
-           const ef = Le(bf, If);
- ... (32 more removed lines; see GitHub link above)
+             of xx.data.adds) this.addedAt.set(Ex.id, xx.timestamp)
+         }
+       }
+     }
+     const ZE = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       jE = new Set(["srcset", "imagesrcset"]),
+       YE = new Set(["to", "from", "by", "values"]),
+       SE = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       dE = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       GE = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       uE = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       aE = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       RE = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       tE = /^data:image\/(?!svg)/i,
+       AE = "about:invalid";
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L3669-L3709` → after: `L1195-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1195-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/307.js#L1195-L1237) · [Before (L3669-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/307.js#L3669-L3709)

```diff
-             return (null === (ff = this.authWindow) || void 0 === ff ? void 0 : ff.associatedEvent) || null
-           }
-           cancel() {
-             this.reject(Tf(this.auth, "cancelled-popup-request"))
-           }
-           cleanUp() {
-             this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Xe.currentPopupAction = null
-           }
-           pollUserCancellation() {
-             const ff = () => {
-               var tf, If;
-               (null === (If = null === (tf = this.authWindow) || void 0 === tf ? void 0 : tf.window) || void 0 === If ? void 0 : If.closed) ? this.pollId = window.setTimeout((() => {
-                 this.pollId = null, this.reject(Tf(this.auth, "popup-closed-by-user"))
-               }), 8e3): this.pollId = window.setTimeout(ff, se.get())
-             };
-             ff()
- ... (25 more removed lines; see GitHub link above)
+             const xx = rx.attributes._cssText,
+               vx = Ex.get(rx.id);
+             "string" !== typeof xx || void 0 === vx || Hx.has(vx) || Hx.set(vx, xx)
+           }
+       }
+       return Hx
+     }
+ 
+     function LE(xx, Ex, Hx) {
+       var Kx;
+       if ("string" === typeof xx) {
+         if (!Ex) return xx;
+         const Kx = function(xx) {
+           return xx.replace(ME, "$1-webkit-mask-clip: $3; $2")
+         }(xx);
+         return null === Hx.pointer ? Kx : function(xx, Ex) {
+ ... (27 more added lines; see GitHub link above)
```
