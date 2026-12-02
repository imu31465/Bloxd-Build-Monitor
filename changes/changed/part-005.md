# Changed — Bundle Modifications Report (Part 005 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `5 / 79` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L3)

```diff
- export const ids = [11, 14, 15, 17, 18, 20, 22, 24, 25, 28, 31, 115];
+ export const ids = [115];
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L5-L29346` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L4-L17) · [Before (L5-L29346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L5-L29346)

```diff
-   42145: () => {
-     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
-   },
-   42166: (rr, Lr, tr) => {
-     var pr = [],
-       sr = [],
-       Kr = [],
-       Cr = [],
-       br = [],
-       kr = [],
-       Sr = [],
-       Rr = [],
-       Nr = [],
-       yr = [],
-       qr = [],
-       Br = [],
- ... (29326 more removed lines; see GitHub link above)
+   39205: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       g: () => kU,
+       k: () => ZU,
+       o: () => MU,
+       p: () => FU
+     });
+     var qU = yU(741),
+       RU = yU(2111),
+       DU = yU(6298);
+     class VU {
+       constructor(UU, oU) {
+         this.width = UU, this.capacity = oU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * oU)
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29348-L29377` → after: `L19-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L19-L33) · [Before (L29348-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L29348-L29377)

```diff
-       if ([][dp[13]] = dp[1], rr(86) + "N" in Xp && function(...rr) {
-           var Lr;
-           Mp(rr[dp[13]] = dp[1], Lr = function(rr) {
-             Mp(this.Ky = rr, this.length = dp[1], this.map = {}, this.head = dp[41], this.tail = dp[41])
-           }, Lr.prototype.get = function(...rr) {
-             var Lr;
-             return Mp(rr[dp[13]] = dp[2], Lr = this.map[rr[dp[1]]]), Lr ? (this.remove(Lr), this.insert(Lr.key, Lr.val), Lr.val) : -dp[2]
-           }, Lr.prototype.put = function(...rr) {
-             Mp(rr[dp[13]] = dp[14], this.map[rr[dp[1]]] ? (this.remove(this.map[rr[dp[1]]]), this.insert(rr[dp[1]], rr[dp[2]])) : this.length === this.Ky ? (this.remove(this.head), this.insert(rr[dp[1]], rr[dp[2]])) : (this.insert(rr[dp[1]], rr[dp[2]]), this.length++))
-           }, Lr.prototype.remove = function(...rr) {
-             Mp(rr[dp[13]] = dp[2], rr[dp[22]] = rr[dp[1]].prev, rr[dp[0]] = rr[dp[1]].next), rr[dp[0]] && (rr[dp[0]].prev = rr[dp[22]]), rr[dp[22]] && (rr[dp[22]].next = rr[dp[0]]), this.head === rr[dp[1]] && (this.head = rr[dp[0]]), this.tail === rr[dp[1]] && (this.tail = rr[dp[ … [truncated]
-           }, Lr.prototype.insert = function(...rr) {
-             Mp(rr[dp[13]] = dp[14], rr[dp[14]] = new List(rr[dp[1]], rr[dp[2]]), this.tail ? (this.tail.next = rr[dp[14]], rr[dp[14]].prev = this.tail, this.tail = rr[dp[14]]) : (this.tail = rr[dp[14]], this.head = rr[dp[14]]), this.map[rr[dp[1]]] = rr[dp[14]])
-           }, console.log(Lr))
-         }(), dp[49]) {
-         function Lr(...rr) {
- ... (14 more removed lines; see GitHub link above)
+       push(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const yU = this.data,
+           qU = this.next * this.width;
+         for (let RU = 0; RU < this.width; RU++) yU[qU + RU] = UU[oU + RU];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
+         const yU = [],
+           qU = (this.next - this.size + this.capacity) % this.capacity;
+         for (let RU = 0; RU < this.size; RU++) {
+           const DU = (qU + RU) % this.capacity * this.width;
+           this.data[DU + UU] >= oU && yU.push(Array.from(this.data.subarray(DU, DU + this.width)))
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29379-L29584` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L35) · [Before (L29379-L29584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L29379-L29584)

```diff
-         let pr = dp[48];
-         Mp(setInterval(((...Lr) => {
-           if (Lr[dp[13]] = dp[1], rr(87) in Xp && (module.exports = async (rr = (...rr) => {
-               function Lr(...rr) {
-                 for (Mp(rr[dp[13]] = dp[2], rr[dp[22]] = '|sNWD1uimoqAMc~&je)"=S!<vU_9%Y2.hZL>/$GwxByCn3*0E6f+`tpK5kV(^@X]a:}drI8g4O,b[;RF7JQ{TPzH#l?', rr[dp[59]] = "" + (rr[dp[1]] || ""), rr[dp[31]] = rr[dp[59]].length, rr[-dp[61]] = [], rr[dp[43]] = dp[1], rr[dp[34]] = dp[1], r … [truncated]
-                   if (rr[dp[51]] = rr[dp[22]].indexOf(rr[dp[59]][rr[-dp[60]]]), rr[dp[51]] !== -dp[2])
-                     if (rr[dp[9]] < dp[1]) rr[dp[9]] = rr[dp[51]];
-                     else {
-                       Mp(rr[dp[9]] += rr[dp[51]] * dp[33], rr[dp[43]] |= rr[dp[9]] << rr[dp[34]], rr[dp[34]] += (rr[dp[9]] & dp[35]) > dp[36] ? dp[37] : dp[38]);
-                       do {
-                         Mp(rr[-dp[61]].push(rr[dp[43]] & dp[12]), rr[dp[43]] >>= dp[11], rr[dp[34]] -= dp[11])
-                       } while (rr[dp[34]] > dp[26]);
-                       rr[dp[9]] = -dp[2]
-                     } return rr[dp[9]] > -dp[2] && rr[-dp[61]].push((rr[dp[43]] | rr[dp[9]] << rr[dp[34]]) & dp[12]), Ip(rr[-dp[61]])
-               }
- 
- ... (190 more removed lines; see GitHub link above)
+         return yU
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29586-L29678` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L37-L38) · [Before (L29586-L29678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L29586-L29678)

```diff
-     }));
- 
-     function ss() {
-       (0, jr.k)(), (0, ar.j)(ts()), (0, gr.b)();
-       for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-       const [, pr] = Lr;
-       return (0, Vp.d)(pr) && Qp.f.ensureWorker(), ps(...Lr)
-     }
-     Ar.l.subscribe("appManagerUpdated|gameState", (rr => {
-       "landingPage" === rr && Qp.f.stopWorker()
-     }));
-     let Ks = 0;
- 
-     function Cs(rr) {
-       if (null === rr || void 0 === rr) return null;
-       const Lr = Number(rr);
- ... (77 more removed lines; see GitHub link above)
+       lines() {
+         return this.rows().map((UU => UU.join(",")))
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29877-L29883` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L43-L47) · [Before (L29877-L29883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L29877-L29883)

```diff
-         position: 0,
-         time: 3,
-         direction: 4,
-         lifeTime: 7,
-         size: 8,
-         seed: 9,
-         colour: 12
+         idle: 0,
+         TT: 1,
+         UW: 2,
+         DW: 3,
+         bC: 4
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29888-L29898` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L50-L53) · [Before (L29888-L29898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L29888-L29898)

```diff
-         gravity: 0,
-         colorCount: 3,
-         colorDead: 4,
-         velocityCount: 8,
-         remapCount: 9,
-         ramp: 10,
-         colorPositions: 12,
-         color1: 12 + pr,
-         color2: 12 + 5 * pr,
-         De: 12 + 9 * pr,
-         remap: 12 + 13 * pr
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29900-L30214` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L55-L74) · [Before (L29900-L30214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L29900-L30214)

```diff
-       Sr = 12 + 17 * pr,
-       Rr = [kr.colorCount, kr.velocityCount, kr.remapCount, kr.ramp]
-   },
-   41046: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => er,
-       d: () => wr
-     });
-     var pr = tr(39319),
-       sr = tr(39277),
-       Kr = tr(39483),
-       Cr = tr(41048);
-     class br {
-       constructor(rr) {
-         this.Ky = rr, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
-         const Lr = Math.max(1, rr);
- ... (299 more removed lines; see GitHub link above)
+       nU = {
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+         droppedCopies: 10,
+         stepsLost: 11,
+         cameraSetsLost: 12
+       },
+       TU = 12e3,
+       hU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30216-L30217` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L76-L77) · [Before (L30216-L30217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30216-L30217)

```diff
-     function Zr(rr, Lr) {
-       void 0 === Lr ? qr.delete(rr) : qr.set(rr, Lr), Br++
+     function wU(UU) {
+       return "js" === UU ? nU.jsClient : nU.wasmClient
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30221-L30224` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L81) · [Before (L30221-L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30221-L30224)

```diff
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sr;
-         this.slots = rr, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.mLr = new Set, this.coords = void 0, this.QS = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
-         const Lr = Math.min(rr, 64);
-         this.visible = new Uint8Array(Lr).fill(1), this.recorded = new Uint8Array(Lr).fill(1), this.keys = new Float64Array(Lr).fill(-1), this.coords = new Int32Array(3 * Lr), this.QS = new Uint8Array(Lr)
+         this.steps = new VU(kU, TU), this.events = new VU(PU.length, TU), this.frames = new VU(pU.length, TU), this.cameraSets = new VU(DU.f, 256), this.changes = new VU(CU.length, 256)
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30226-L30236` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L83-L86) · [Before (L30226-L30236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30226-L30236)

```diff
-       jF(rr) {
-         const Lr = rr._objectCullSlot;
-         if (void 0 !== Lr) return Lr;
-         let tr = this.free.pop();
-         return void 0 === tr && (tr = this.top < this.slots ? this.top++ : 0, this.top > this.QS.length && this.grow()), 0 !== tr && (this.QS[tr] = 1, this.recorded[tr] = 0, this.coords[3 * tr] = rr.i, this.coords[3 * tr + 1] = rr.j, this.coords[3 * tr + 2] = rr.k, this.keys[tr]  … [truncated]
-           const pr = rr + 32768 & 65535,
-             sr = tr + 32768 & 65535;
-           let Kr = 0;
-           for (let Cr = 15; Cr >= 0; Cr--) Kr = 4 * Kr + 2 * (sr >> Cr & 1) + (pr >> Cr & 1);
-           return 4096 * Kr + (Lr + 2048 & 4095)
-         }(rr.i, rr.j, rr.k), this.used++), rr._objectCullSlot = tr, tr
+     }
+     const FU = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(PU.length), this.startedClient = null, this.startedAtMs = 0
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30238-L30240` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L88-L89) · [Before (L30238-L30240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30238-L30240)

```diff
-       release(rr) {
-         const Lr = rr._objectCullSlot;
-         rr._objectCullSlot = void 0, Lr && (this.QS[Lr] = 0, this.visible[Lr] = 1, this.used--, this.pending.push(Lr))
+       get client() {
+         return this.startedClient
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30242-L30247` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L91-L92) · [Before (L30242-L30247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30242-L30247)

```diff
-       uploaded() {
-         const {
-           pending: rr
-         } = this;
-         for (let Lr = 0; Lr < rr.length; Lr++) this.free.push(rr[Lr]);
-         rr.length = 0
+       start(UU, oU) {
+         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wU(UU)) : oU && this.allocate()
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30249-L30260` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L94-L95) · [Before (L30249-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30249-L30260)

```diff
-       grow() {
-         const rr = Math.min(this.slots, 2 * this.QS.length),
-           Lr = new Uint8Array(rr).fill(1);
-         Lr.set(this.visible), this.visible = Lr;
-         const tr = new Uint8Array(rr).fill(1);
-         tr.set(this.recorded), this.recorded = tr;
-         const pr = new Float64Array(rr).fill(-1);
-         pr.set(this.keys), this.keys = pr;
-         const sr = new Int32Array(3 * rr);
-         sr.set(this.coords), this.coords = sr;
-         const Kr = new Uint8Array(rr);
-         Kr.set(this.QS), this.QS = Kr
+       lockGained() {
+         this.allocate(), this.change(nU.lockGained)
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30262-L30297` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L97-L98) · [Before (L30262-L30297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30262-L30297)

```diff
-       update(rr, Lr, tr, sr) {
-         const {
-           coords: Kr,
-           QS: br,
-           visible: kr,
-           recorded: Sr
-         } = this, Rr = tr + 2;
-         let Nr = Cr !== this.recordedOn,
-           yr = 0;
-         for (let Cr = 1; Cr < this.top; Cr++) {
-           let qr = 1;
-           if (1 === br[Cr]) {
-             const br = Kr[3 * Cr],
-               kr = Kr[3 * Cr + 1],
-               Sr = Kr[3 * Cr + 2];
-             qr = (0, pr.b)(rr, br * tr - Lr[0] - 1, kr * tr - Lr[1] - 1, Sr * tr - Lr[2] - 1, Rr) && (null === sr || sr.isDrawn(br, kr, Sr)) ? 1 : 0
- ... (20 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new KU, null !== this.startedClient && this.changeAt(this.startedAtMs, wU(this.startedClient), 1))
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30299-L30314` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L100-L102) · [Before (L30299-L30314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30299-L30314)

```diff
-     }
- 
-     function wr(rr) {
-       var Lr;
-       return null === (Lr = rr.za) || void 0 === Lr ? void 0 : Lr.FLr
-     }
- 
-     function xr(rr, Lr, tr, pr, sr, Kr) {
-       let Cr = 0,
-         br = !1,
-         kr = 0,
-         Sr = 0,
-         Rr = 0;
-       for (let Nr = 0; Nr < tr; Nr++) {
-         const tr = Lr[Nr];
-         1 === pr[rr[Nr]] && (br && Rr - Sr <= sr || (br && (Kr[2 * Cr] = kr, Kr[2 * Cr + 1] = Sr - kr, Cr++), br = !0, kr = Rr), Sr = tr), Rr = tr
+       step(UU, oU) {
+         var yU;
+         UU[oU + 6] !== MU.bC && (null === (yU = this.rings) || void 0 === yU || yU.steps.push(UU, oU))
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30316-L30318` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L104-L106) · [Before (L30316-L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30316-L30318)

```diff
-       if (br) {
-         if (0 === Cr && 0 === kr && Sr === Rr) return -1;
-         Kr[2 * Cr] = kr, Kr[2 * Cr + 1] = Sr - kr, Cr++
+       cameraSet(UU, oU) {
+         var yU;
+         null === (yU = this.rings) || void 0 === yU || yU.cameraSets.push(UU, oU)
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30320-L30331` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L108-L112) · [Before (L30320-L30331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30320-L30331)

```diff
-       return Cr
-     }
- 
-     function jr(rr, Lr, tr, pr, sr, Kr, Cr) {
-       let br = 0;
-       for (let kr = 0; kr < 24; kr += 4) {
-         const Sr = rr[kr],
-           Rr = rr[kr + 1],
-           Nr = rr[kr + 2],
-           yr = Sr * (Sr >= 0 ? Lr + sr : Lr) + Rr * (Rr >= 0 ? tr + sr : tr) + Nr * (Nr >= 0 ? pr + sr : pr) + rr[kr + 3];
-         0 === kr && (br = Math.max(yr, 0));
-         if (yr + (4 === kr ? Cr : kr >= 8 ? Kr * br : 0) < 0) return !1
+       mouseMove(UU, oU) {
+         const yU = this.rings;
+         if (null === yU) return;
+         const qU = this.sample;
+         qU[0] = UU.timeStamp, qU[1] = performance.now(), qU[2] = UU.movementX, qU[3] = UU.movementY, qU[4] = oU ? 1 : 0, yU.events.push(qU)
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30333-L30351` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L114-L118) · [Before (L30333-L30351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30333-L30351)

```diff
-       return !0
-     }
-     const gr = 1e-4;
- 
-     function cr(rr, Lr, tr, pr, sr, Kr, Cr) {
-       const br = (tr.x + pr.x) / 2,
-         kr = (tr.y + pr.y) / 2,
-         Sr = (tr.z + pr.z) / 2,
-         Rr = (pr.x - tr.x) / 2,
-         Nr = (pr.y - tr.y) / 2,
-         yr = (pr.z - tr.z) / 2;
-       for (let qr = 0; qr < 3; qr++) {
-         const tr = 0 === qr ? sr : 1 === qr ? Kr : Cr,
-           pr = rr[Lr + qr],
-           Br = rr[Lr + 4 + qr],
-           ar = rr[Lr + 8 + qr],
- ... (3 more removed lines; see GitHub link above)
+       frame(UU, oU, yU, qU) {
+         const RU = this.rings;
+         if (null === RU || qU === ZU.none) return;
+         const DU = this.sample;
+         DU[0] = performance.now(), DU[1] = UU, DU[2] = oU, DU[3] = yU, DU[4] = qU, RU.frames.push(DU)
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30353-L30383` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L120-L122) · [Before (L30353-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30353-L30383)

```diff
-       return !0
-     }
- 
-     function lr(rr) {
-       var Lr;
-       const tr = rr.material,
-         pr = null !== (Lr = tr.Ztr) && void 0 !== Lr ? Lr : [tr];
-       for (const sr of pr)
-         if (sr && sr.needAlphaBlendingForMesh(rr)) return !1;
-       return !0
-     }
- 
-     function fr(rr) {
-       if (!rr.computeWorldMatrix(!0).isIdentity()) return null;
-       const Lr = rr.getVerticesData("position");
-       if (!Lr || Lr.length < 3) return null;
- ... (15 more removed lines; see GitHub link above)
+       change(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), UU, oU)
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30385-L30387` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L124-L128) · [Before (L30385-L30387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30385-L30387)

```diff
-       return {
-         min: tr,
-         max: pr
+       changeAt(UU, oU, yU) {
+         const qU = this.rings;
+         if (null === qU) return;
+         const RU = this.sample;
+         RU[0] = UU, RU[1] = oU, RU[2] = yU, qU.changes.push(RU)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30389-L30441` → after: `L130-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L130-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L130-L197) · [Before (L30389-L30441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30389-L30441)

```diff
-     }
-   },
-   41070: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Kr,
-       g: () => sr,
-       h: () => kr,
-       k: () => Nr
-     });
-     var pr = tr(39399);
-     const sr = 0,
-       Kr = 3,
-       Cr = 4,
-       br = new Map([
-         [sr, pr.d.ALPHA_ONEONE],
-         [1, pr.d.ALPHA_COMBINE],
- ... (37 more removed lines; see GitHub link above)
+       dumpText() {
+         var UU, oU;
+         const yU = this.rings;
+         return [`look records (${this.startedClient}): ${hU.join(",")}`, ...null !== (UU = null === yU || void 0 === yU ? void 0 : yU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${PU.join(",")}`, ...null !== (oU = null === yU || void 0 === yU ? void 0 : yU.event … [truncated]
+       }
+       toJson(UU, oU) {
+         var yU;
+         const RU = UU - 6e4,
+           DU = this.rings,
+           VU = function(UU, oU) {
+             var yU;
+             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const DU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.rows(qU, RU)) && void 0 !== yU ? yU : [];
+             return {
+               columns: oU,
+               fromMs: 0 === DU.length ? null : DU[0][qU],
+ ... (52 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30444` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L200) · [Before (L30444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30444)

```diff
-       return void 0 === rr ? void 0 : Cr.get(rr)
+       return (0, DU.D)(UU).toFixed(1)
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30448-L30452` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L204) · [Before (L30448-L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30448-L30452)

```diff
-       const tr = kr(rr);
-       if (!tr) throw new Error(`No shader pack code ${rr} for a ${Lr} program`);
-       if (tr.program !== Lr) throw new Error(`Shader pack code ${rr} is ${tr.program} code, for a ${Lr} program`);
-       if (tr.strict && tr.hooks.vertex) throw new Error(`Shader pack code ${rr} is strict and has a vertex hook, which strict mode never runs`);
-       return tr
+       return `camera set by ${VU.get(UU[oU+1])}: heading ${`${kU(UU[oU+2])} -> ${kU(UU[oU+4])}`} deg, pitch ${`${kU(UU[oU+3])} -> ${kU(UU[oU+5])}`} deg, at ${UU[oU].toFixed(1)} ms`
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30456-L30484` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L210) · [Before (L30456-L30484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30456-L30484)

```diff
-       if (!rr.skyCells) return rr.moduleCode;
-       const Lr = rr.skyCellReach ? `${sr.i.reach.declaration}\n` : "";
-       return `${sr.i.declaration}\n${Lr}${rr.moduleCode}`
-     }
- 
-     function Nr(rr, Lr, tr) {
-       if ("off" === Lr) return null;
-       const sr = "strict" === Lr,
-         Kr = rr.find((rr => rr.key.strict === sr && rr.key.program === tr));
-       return !Kr || (0, pr.o)(Kr) ? null : {
-         strict: sr,
-         program: tr,
-         code: Rr(Kr),
-         hooks: {
-           ...Kr.hooks
-         },
- ... (13 more removed lines; see GitHub link above)
+       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30510` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L214) · [Before (L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30510)

```diff
-       return [Math.floor(rr[0]) - sr[0], Math.floor(rr[1]) - sr[1], Math.floor(rr[2]) - sr[2]]
+       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30512-L30530` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L216-L218) · [Before (L30512-L30530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30512-L30530)

```diff
- 
-     function Nr(rr, Lr) {
-       const tr = pr,
-         sr = {
-           lo: [0, 0, 0],
-           size: [tr[0], tr[1], tr[2]]
-         };
-       if (!rr) return [sr];
-       const Kr = [];
-       for (let pr = 0; pr < 3; pr++) {
-         const Cr = Lr[pr] - rr[pr];
-         if (Math.abs(Cr) >= tr[pr]) return [sr];
-         if (0 === Cr) continue;
-         const br = [0, 0, 0],
-           kr = [tr[0], tr[1], tr[2]];
-         br[pr] = Cr > 0 ? tr[pr] - Cr : 0, kr[pr] = Math.abs(Cr), Kr.push({
- ... (3 more removed lines; see GitHub link above)
+     class PU {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.bC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30532-L30591` → after: `L220-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L220-L230) · [Before (L30532-L30591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30532-L30591)

```diff
-       return Kr
-     }
- 
-     function yr(rr, Lr) {
-       const tr = pr,
-         sr = tr[0] / Kr,
-         Cr = Lr * sr - rr[0] & tr[0] - 1,
-         br = Math.min(sr, tr[0] - Cr),
-         kr = [{
-           lo: [Cr, 0, 0],
-           size: [br, tr[1], tr[2]]
-         }];
-       return br < sr && kr.push({
-         lo: [0, 0, 0],
-         size: [sr - br, tr[1], tr[2]]
-       }), kr
- ... (44 more removed lines; see GitHub link above)
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       }
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 29. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30595-L30625` → after: `L233-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L233-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L233-L294) · [Before (L30595-L30625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30595-L30625)

```diff
-     tr.d(Lr, {
-       b: () => Kr,
-       f: () => pr
-     })
-   },
-   41112: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr,
-       f: () => Kr,
-       i: () => pr
-     });
-     const pr = {
-         texture: 20,
-         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
-         size: 512,
-         workgroups: 64,
- ... (15 more removed lines; see GitHub link above)
+     class pU {
+       constructor() {
+         var UU = this;
+         this.topicOn = (0, RU.n)("look"), this.remote = (0, RU.q)(), this.tally = new PU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(oU) {
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (ZU.p.step(oU, yU), !UU.topicOn) return;
+           const qU = oU[yU],
+             RU = oU[yU + 1],
+             DU = oU[yU + 2],
+             VU = oU[yU + 3],
+             kU = oU[yU + 4],
+             MU = oU[yU + 5],
+             nU = oU[yU + 6],
+             PU = oU[yU + 7],
+             pU = oU[yU + 8],
+             mU = oU[yU + 9],
+ ... (46 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30764-L40143` → after: `L303-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L303-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L303-L320) · [Before (L30764-L40143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L30764-L40143)

```diff
-     }
-   },
-   41605: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Kr,
-       d: () => Cr
-     });
-     var pr = tr(388),
-       sr = tr(41607);
-     const Kr = {
-       "Maple Wood Planks": [{
-         requires: [{
-           items: pr.wd,
-           amt: 1
-         }],
-         produces: 4,
- ... (9364 more removed lines; see GitHub link above)
+       start(UU, oU) {
+         if (ZU.p.start(UU, null !== document.pointerLockElement), this.takes = oU, this.topicOn) {
+           const {
+             screen: oU
+           } = window;
+           (0, RU.j)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${oU.width}x${oU.height}, pointer lock ${document.pointerLockElement?"AZ":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40145-L40160` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L322-L324) · [Before (L40145-L40160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40145-L40160)

```diff
-     }
- 
-     function Rr(rr, Lr) {
-       return Sr(rr, Lr, 3)
-     }
- 
-     function Nr(rr, Lr) {
-       return {
-         [rr]: [{
-           requires: [{
-             items: [Lr],
-             amt: 5
-           }],
-           produces: 3,
-           station: "Workbench"
-         }]
+       outlier(UU) {
+         const oU = this.tally;
+         oU.outliers >= 20 ? oU.suppressed++ : (oU.outliers++, (0, RU.j)("look", UU))
```

#### 32. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40162-L40173` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L326-L328) · [Before (L40162-L40173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40162-L40173)

```diff
-     }
- 
-     function yr(rr, Lr) {
-       return {
-         [rr]: [{
-           requires: [{
-             items: [Lr],
-             amt: 4
-           }],
-           produces: 1,
-           station: "Workbench"
-         }]
+       eventOutlier(UU) {
+         const oU = this.tally;
+         oU.eventLines >= 10 ? oU.suppressed++ : (oU.eventLines++, (0, RU.j)("look", UU))
```

#### 33. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40175-L40264` → after: `L330-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L330-L335) · [Before (L40175-L40264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40175-L40264)

```diff
-     }
- 
-     function qr(rr, Lr) {
-       return Sr(rr, Lr, 2)
-     }
-   },
-   41234: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => pr.i
-     });
-     var pr = tr(192)
-   },
-   35759: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr,
-       e: () => sr
- ... (74 more removed lines; see GitHub link above)
+       takeRecords() {
+         if (null === this.takes) return;
+         const UU = this.takes.look();
+         if (UU.length >= nU) {
+           this.counted(ZU.c.stepsLost, UU[0]), this.counted(ZU.c.droppedCopies, UU[1]);
+           for (let oU = nU; oU + ZU.g <= UU.length; oU += ZU.g) this.record(UU, oU)
```

#### 34. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40266-L40267` → after: `L337-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L337-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L337-L354) · [Before (L40266-L40267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40266-L40267)

```diff
-         return pr[rr]
-       }))
+         const oU = this.takes.cameraSets();
+         if (oU.length >= qU.e) {
+           this.counted(ZU.c.cameraSetsLost, oU[0]);
+           for (let UU = qU.e; UU + qU.f <= oU.length; UU += qU.f) ZU.p.cameraSet(oU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(MU(oU, UU)))
+         }
+       }
+       droppedCopy() {
+         this.counted(ZU.c.droppedCopies, 1)
+       }
+       counted(UU, oU) {
+         if (0 === oU) return;
+         if (ZU.p.change(UU, oU), !this.topicOn) return;
+         const yU = this.tally;
+         UU === ZU.c.droppedCopies ? yU.dropped += oU : UU === ZU.c.stepsLost ? yU.lost += oU : yU.cameraSetsLost += oU
+       }
+       endTake() {
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40269-L40310` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L356) · [Before (L40269-L40310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40269-L40310)

```diff
-     sr.keys = () => Object.keys(pr), sr.resolve = Kr, sr.id = 41638, rr.exports = sr
-   },
-   41159: (rr, Lr, tr) => {
-     var pr = {
-       "./animator.ts": 39270,
-       "./autoRemoveMesh.ts": 41165,
-       "./autoRotate.js": 41136,
-       "./bullet.js": 41174,
-       "./cameraShake.ts": 41177,
-       "./cape.ts": 41138,
-       "./crouchingHandler.ts": 41195,
-       "./doOnFirstTick.ts": 41185,
-       "./entityMultilineText.ts": 41203,
-       "./entityName.ts": 41214,
-       "./flashingMeshOverlay.js": 41231,
-       "./floating.ts": 41243,
- ... (26 more removed lines; see GitHub link above)
+     let mU = null;
```

#### 36. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40313-L40314` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L359-L360) · [Before (L40313-L40314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40313-L40314)

```diff
-       var Lr = Kr(rr);
-       return tr(Lr)
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return mU ??= new pU, mU.start(UU, oU), mU.record
```

#### 37. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40317-L40322` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L363-L365) · [Before (L40317-L40322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40317-L40322)

```diff
-     function Kr(rr) {
-       if (!tr.o(pr, rr)) {
-         var Lr = new Error("Cannot find module '" + rr + "'");
-         throw Lr.code = "MODULE_NOT_FOUND", Lr
-       }
-       return pr[rr]
+     function wU() {
+       var UU;
+       null === (UU = mU) || void 0 === UU || UU.endTake()
```

#### 38. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40336-L40370` → after: `L369-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L369-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L369-L382) · [Before (L40336-L40370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40336-L40370)

```diff
-       const rr = () => (0, pr.F)();
-       return {
-         memoryBytes: () => (0, pr.z)().buffer.byteLength,
-         reserveUpFront: Lr => rr().TR(Lr),
-         reserveAhead: Lr => rr().SR(Lr),
-         setCeiling: Lr => {
-           rr().AN(Lr)
-         },
-         lowWater: () => sr[rr().US()] ?? "none",
-         stats: () => function(rr) {
-           const Lr = new Uint32Array((0, pr.z)().buffer, rr, 17),
-             tr = rr => Lr[rr] ?? 0,
-             sr = rr => ({
-               upFront: tr(rr),
-               ahead: tr(rr + 1),
-               onDemandInFrame: tr(rr + 2),
- ... (19 more removed lines; see GitHub link above)
+       var UU;
+       null === (UU = mU) || void 0 === UU || UU.droppedCopy()
+     }
+     async function FU(UU) {
+       var oU;
+       null === (oU = mU) || void 0 === oU || oU.takeRecords();
+       const {
+         clientHintsRead: qU,
+         debugDeviceLines: RU
+       } = await yU.e(38).then((() => yU(36204)));
+       await qU, ZU.p.save({
+         ...UU,
+         device: RU()
+       })
```

#### 39. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40373` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L385) · [Before (L40373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40373)

```diff
-   7927: (rr, Lr, tr) => {
+   6298: (UU, oU, yU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40375` → after: `L387-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L387-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L387-L411) · [Before (L40375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40375)

```diff
-       c: () => pr,
+       $: () => nU,
+       C: () => rU,
+       Cb: () => uU,
+       Eb: () => SU,
+       F: () => VU,
+       Fb: () => IU,
+       G: () => kU,
+       Hb: () => zU,
+       K: () => qU,
+       Lb: () => gU,
+       Mb: () => vU,
+       O: () => DU,
+       Qb: () => wU,
+       R: () => lU,
+       Rb: () => QU,
+       T: () => fU,
+ ... (9 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L40381-L40409` → after: `L429-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L429-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/115.js#L429-L968) · [Before (L40381-L40409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/115.js#L40381-L40409)

```diff
-       r: () => br,
-       s: () => kr
-     });
-     const pr = ["terrain", "liquid", "model", "sky"],
-       sr = "bloxdSkyLight",
-       Kr = "bloxdSky",
-       Cr = "bloxdDefaultSkyLight";
- 
-     function br() {
-       const rr = [];
-       for (const Lr of [!1, !0])
-         for (const tr of pr) rr.push({
-           strict: Lr,
-           program: tr
-         });
-       return rr
- ... (13 more removed lines; see GitHub link above)
+       qc: () => iU,
+       s: () => OU,
+       tb: () => xU,
+       w: () => EU,
+       xb: () => HU,
+       z: () => aU,
+       zb: () => NU
+     });
+     const qU = 32,
+       RU = 33.333333333333336,
+       DU = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+ ... (524 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/116.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/116.js#L4)

```diff
-   6136: (rr, Lr, tr) => {
+   53838: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6-L10` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/116.js#L6-L132) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/116.js#L6-L10)

```diff
-       Howl: () => sr.Howl,
-       Howler: () => sr.Howler,
-       musicOutput: () => wr,
-       readyAudioContext: () => xr,
-       whenAudioOutput: () => ar
+       DOCS_AGENT_PART_CHARS: () => go.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => go.g,
+       DOCS_LLMS_TXT_PATH: () => go.j,
+       DOCS_LLMS_TXT_URL: () => go.k,
+       ROOT_LLMS_TXT_PATH: () => go.o,
+       allGamemodeSettings: () => qU.c,
+       arcadeModeStaticConfig: () => mU.b,
+       arenaStaticConfig: () => Vo,
+       backroomsStaticConfig: () => Do.b,
+       battleBoxStaticConfig: () => no,
+       bedwarsStaticConfig: () => QU.b,
+       bloxdAggregatorConfig: () => kU.e,
+       bloxdPreprodAggregatorConfig: () => MU.b,
+       bloxdStagingAggregatorConfig: () => ZU.b,
+       bridgeBattleStaticConfig: () => LU.b,
+       captureTheFlagStaticConfig: () => mo,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L12-L17` → after: `L134-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L134-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/116.js#L134-L513) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/116.js#L12-L17)

```diff
-     var pr, sr = tr(6143),
-       Kr = tr(5004),
-       Cr = tr(5838);
-     const br = sr.Howler;
- 
-     function kr() {
+     var qU = yU(996),
+       RU = yU(39398),
+       DU = yU(1311),
+       VU = yU(1345),
+       kU = yU(1303),
+       MU = yU(1289),
+       ZU = yU(1298),
+       nU = yU(1286),
+       TU = yU(1282),
+       hU = yU(1001),
+       PU = yU(1032),
+       pU = yU(1006),
+       mU = yU(1015),
+       CU = yU(1023),
+       wU = yU(1026),
+       KU = yU(1038),
+ ... (364 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L19-L140` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/116.js#L515-L516) · [Before (L19-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/116.js#L19-L140)

```diff
-       if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
-       const tr = navigator.audioSession;
-       let pr;
-       "auto" === (null === tr || void 0 === tr ? void 0 : tr.type) && (tr.type = "ambient");
-       try {
-         pr = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const sr = pr.createGain();
-       sr.gain.setValueAtTime(br._muted ? 0 : null !== (rr = br._volume) && void 0 !== rr ? rr : 1, pr.currentTime), sr.connect(pr.destination), br.ctx = pr, br.masterGain = sr, null === (Lr = br._setup) || void 0 === Lr || Lr.call(br)
-     }
-     br._mobileUnloaded = !0;
-     const Sr = br.volume.bind(sr.Howler);
- ... (106 more removed lines; see GitHub link above)
+       return null !== (oU = null === (yU = (0, qU.j)(UU)) || void 0 === yU ? void 0 : yU.defaultListedVariation) && void 0 !== oU ? oU : UU
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [116, 117];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L5-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L5-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L5-L996) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L4)

```diff
-   38575: (rr, Lr, tr) => {
+   42242: (UU, oU, yU) => {
+     var qU = {
+       "./bedwars/bedwarsClient": 42249,
+       "./bridgeBattle/bridgeBattleClient": 42342,
+       "./buildAFactory2/buildAFactory2Client": 41402,
+       "./carDash/carDashClient": 42349,
+       "./classic/classicClient": 42352,
+       "./classic/smp2/smp2Client": 42355,
+       "./clutch/clutchClient": 42374,
+       "./containmentBreach/containmentBreachClient": 42378,
+       "./cooking/cookingClient": 42520,
+       "./defusal/defusalClient": 42528,
+       "./frontline/frontlineClient": 42536,
+       "./goalRush/goalRushClient": 42557,
+       "./greenville/greenvilleClient": 42560,
+       "./hideseek/hideseekClient": 42596,
+ ... (976 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L6-L7` → after: `L998-L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L998-L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L998-L28310) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L6-L7)

```diff
-       countDecodesAs: () => Nr,
-       decodedAudio: () => yr
+       BloxdWasmFetchError: () => rV.d,
+       BloxdWasmHttpError: () => rV.g,
+       BloxdWasmIntegrityError: () => rV.k,
+       BloxdWasmTimeoutError: () => rV.o,
+       MAX_RETRY_AFTER_MS: () => rV.t,
+       PROMISE_HOOK_CODES: () => aV.e,
+       RETRY_DELAYS_MS: () => rV.w,
+       STALL_TIMEOUT_MS: () => rV.z,
+       WASM_HOOKS_ENFORCED: () => YV.e,
+       WasmBufferView: () => GV.c,
+       bloxdTextureWasmUrl: () => JV.d,
+       bloxdWasmCore: () => sV.e,
+       compileBloxdTextureWasm: () => JV.g,
+       compileBloxdWasmAhead: () => lV.e,
+       compileBloxdWasmBrowser: () => lV.f,
+       describeBloxdWasmFailure: () => FV.g,
+ ... (27297 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L9-L19` → after: `L28312-L28329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28312-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28312-L28329) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L9-L19)

```diff
-     var pr = tr(4395),
-       sr = tr(6136);
-     const Kr = sr.Howler,
-       Cr = new Map;
-     let br = 0;
-     const kr = {
-         song: 0,
-         sound: 0
-       },
-       Sr = new WeakMap,
-       Rr = new WeakSet;
+     var qU = yU(42759);
+     const RU = 6144,
+       DU = 64;
+     let VU = !0;
+     const kU = new WeakMap;
+     let MU = !0;
+ 
+     function ZU() {
+       return MU
+     }
+ 
+     function nU(UU) {
+       MU = UU
+     }
+ 
+     function TU(UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22` → after: `L28332-L28338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28332-L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28332-L28338) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L22)

```diff
-       return Sr.set(rr, Lr), rr
+       oU ? kU.set(UU, oU) : kU.delete(UU)
+     }
+     const PU = new WeakMap;
+     let pU = 0;
+ 
+     function mU(UU) {
+       return PU.get(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L26-L29` → after: `L28342-L28426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28342-L28426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28342-L28426) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L26-L29)

```diff
-       return {
-         bytes: br,
-         songsDecoded: kr.song,
-         soundsDecoded: kr.sound
+       return pU
+     }
+ 
+     function wU(UU, oU) {
+       void 0 === oU ? PU.delete(UU) : PU.set(UU, oU), pU++
+     }
+     class KU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RU;
+         this.slots = UU, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.XyU = new Set, this.coords = void 0, this.AZ = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
+         const oU = Math.min(UU, 64);
+         this.visible = new Uint8Array(oU).fill(1), this.recorded = new Uint8Array(oU).fill(1), this.keys = new Float64Array(oU).fill(-1), this.coords = new Int32Array(3 * oU), this.AZ = new Uint8Array(oU)
+       }
+       aY(UU) {
+         const oU = UU._objectCullSlot;
+         if (void 0 !== oU) return oU;
+ ... (69 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L34-L52` → after: `L28431-L28506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28431-L28506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28431-L28506) · [Before (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L34-L52)

```diff
-       if (Rr.has(rr)) return;
-       Rr.add(rr);
-       const Lr = 1 === rr.decodeAudioData.length,
-         tr = rr.decodeAudioData.bind(rr);
-       rr.decodeAudioData = (rr, pr, sr) => {
-         const Rr = rr => {
-           const Lr = Kr._howls.filter((rr => "loaded" !== rr._state));
-           try {
-             null === pr || void 0 === pr || pr(rr)
-           } finally {
-             const tr = Lr.find((rr => "loaded" === rr._state));
-             void 0 !== tr && "string" === typeof tr._src && function(rr, Lr, tr) {
-               var pr;
-               br += tr - (null !== (pr = Cr.get(Lr)) && void 0 !== pr ? pr : 0), Cr.set(Lr, tr);
-               const sr = Sr.get(rr);
-               void 0 !== sr && kr[sr]++
- ... (3 more removed lines; see GitHub link above)
+       var oU;
+       return null === (oU = UU.im) || void 0 === oU ? void 0 : oU.AyU
+     }
+ 
+     function eU(UU, oU, yU, qU, RU, DU) {
+       let VU = 0,
+         kU = !1,
+         MU = 0,
+         ZU = 0,
+         nU = 0;
+       for (let TU = 0; TU < yU; TU++) {
+         const yU = oU[TU];
+         1 === qU[UU[TU]] && (kU && nU - ZU <= RU || (kU && (DU[2 * VU] = MU, DU[2 * VU + 1] = ZU - MU, VU++), kU = !0, MU = nU), ZU = yU), nU = yU
+       }
+       if (kU) {
+         if (0 === VU && 0 === MU && ZU === nU) return -1;
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L54-L58` → after: `L28508-L28516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28508-L28516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28508-L28516) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L54-L58)

```diff
-         if (!Lr) return tr(rr, Rr, sr);
-         const Nr = tr(rr).then(Rr);
-         return Nr.catch((rr => {
-           null === sr || void 0 === sr || sr(rr)
-         })), Nr
+       for (let RU = 0; RU + 2 < oU.length; RU += 3) {
+         const UU = oU[RU],
+           DU = oU[RU + 1],
+           VU = oU[RU + 2];
+         yU.x = Math.min(yU.x, UU), yU.y = Math.min(yU.y, DU), yU.z = Math.min(yU.z, VU), qU.x = Math.max(qU.x, UU), qU.y = Math.max(qU.y, DU), qU.z = Math.max(qU.z, VU)
+       }
+       return {
+         min: yU,
+         max: qU
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L77-L83` → after: `L28520-L28525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28520-L28525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28520-L28525) · [Before (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L77-L83)

```diff
-   6136: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       Howl: () => sr.Howl,
-       Howler: () => sr.Howler,
-       musicOutput: () => wr,
-       readyAudioContext: () => xr,
-       whenAudioOutput: () => ar
+   41719: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       g: () => RU,
+       i: () => MU,
+       j: () => TU
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L85-L88` → after: `L28527-L28537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28527-L28537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28527-L28537) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L85-L88)

```diff
-     var pr, sr = tr(6143),
-       Kr = tr(5004),
-       Cr = tr(5838);
-     const br = sr.Howler;
+     var qU = yU(40077);
+     const RU = 0,
+       DU = 3,
+       VU = 4,
+       kU = new Map([
+         [RU, qU.c.ALPHA_ONEONE],
+         [1, qU.c.ALPHA_COMBINE],
+         [2, qU.c.ALPHA_ADD],
+         [DU, qU.c.ALPHA_MULTIPLY],
+         [-1, qU.c.ALPHA_SUBTRACT]
+       ]);
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L90-L101` → after: `L28539-L28612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28539-L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28539-L28612) · [Before (L90-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L90-L101)

```diff
-     function kr() {
-       var rr, Lr;
-       if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
-       const tr = navigator.audioSession;
-       let pr;
-       "auto" === (null === tr || void 0 === tr ? void 0 : tr.type) && (tr.type = "ambient");
-       try {
-         pr = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+     function MU(UU) {
+       var oU;
+       return null !== (oU = kU.get(UU)) && void 0 !== oU ? oU : UU
+     }
+     const ZU = [DU, 2],
+       nU = new Map;
+ 
+     function TU(UU) {
+       if (UU === VU) return ZU;
+       let oU = nU.get(UU);
+       return oU || (oU = [UU], nU.set(UU, oU)), oU
+     }
+   },
+   41757: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => ZU,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L106-L119` → after: `L28615-L28636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28615-L28636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28615-L28636) · [Before (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L106-L119)

```diff
-     br._mobileUnloaded = !0;
-     const Sr = br.volume.bind(sr.Howler);
-     br.volume = function() {
-       return kr(), Sr(...arguments)
-     };
-     const Rr = br.mute.bind(sr.Howler);
-     br.mute = rr => (kr(), Rr(rr));
-     const Nr = sr.Howl.prototype,
-       yr = Nr.init;
-     Nr.init = function(rr) {
-       return kr(), yr.call(this, rr)
-     };
-     let qr = [];
-     const Br = br._setup;
+   },
+   41771: (UU, oU, yU) => {
+     yU.d(oU, {
+       B: () => mU,
+       c: () => MU,
+       f: () => VU,
+       i: () => DU,
+       l: () => kU,
+       p: () => ZU,
+       q: () => qU,
+       s: () => pU,
+       w: () => TU,
+       x: () => nU,
+       z: () => hU
+     });
+     const qU = [128, 64, 128],
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L122` → after: `L28639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28639) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L122)

```diff
-       br.ctx && br.masterGain ? rr() : qr.push(rr)
+       return [Math.floor(UU[0]) - RU[0], Math.floor(UU[1]) - RU[1], Math.floor(UU[2]) - RU[2]]
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L125-L128` → after: `L28642-L28659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28642-L28659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28642-L28659) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L125-L128)

```diff
-     function er() {
-       for (; br._html5AudioPool.length < br.html5PoolSize;) {
-         const rr = new Audio;
-         rr._unlocked = !0, br._releaseHtml5Audio(rr)
+     function TU(UU, oU) {
+       const yU = qU,
+         RU = {
+           lo: [0, 0, 0],
+           size: [yU[0], yU[1], yU[2]]
+         };
+       if (!UU) return [RU];
+       const DU = [];
+       for (let qU = 0; qU < 3; qU++) {
+         const VU = oU[qU] - UU[qU];
+         if (Math.abs(VU) >= yU[qU]) return [RU];
+         if (0 === VU) continue;
+         const kU = [0, 0, 0],
+           MU = [yU[0], yU[1], yU[2]];
+         kU[qU] = VU > 0 ? yU[qU] - VU : 0, MU[qU] = Math.abs(VU), DU.push({
+           lo: kU,
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L130-L136` → after: `L28661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28661) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L130-L136)

```diff
-       for (const Lr of br._howls)
-         if (!Lr._webAudio)
-           for (const tr of Lr._getSoundIds()) {
-             var rr;
-             const pr = null === (rr = Lr._soundById(tr)) || void 0 === rr ? void 0 : rr._node;
-             pr && !pr._unlocked && (pr._unlocked = !0, pr.load())
-           }
+       return DU
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L138-L146` → after: `L28663-L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28663-L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28663-L28720) · [Before (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L138-L146)

```diff
-     br._setup = function() {
-       if (null === Br || void 0 === Br || Br.call(this), br.ctx && br.masterGain && qr.length > 0) {
-         const Lr = qr;
-         qr = [];
-         for (const tr of Lr) try {
-           tr()
-         } catch (rr) {
-           console.error("Audio output waiter failed", rr)
-         }
+ 
+     function hU(UU, oU) {
+       const yU = qU,
+         RU = yU[0] / DU,
+         VU = oU * RU - UU[0] & yU[0] - 1,
+         kU = Math.min(RU, yU[0] - VU),
+         MU = [{
+           lo: [VU, 0, 0],
+           size: [kU, yU[1], yU[2]]
+         }];
+       return kU < RU && MU.push({
+         lo: [0, 0, 0],
+         size: [RU - kU, yU[1], yU[2]]
+       }), MU
+     }
+     const PU = [-.5590169943749475, .8090169943749475, -.18163563200134025];
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L148-L164` → after: `L28722-L28741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28722-L28741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28722-L28741) · [Before (L148-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L148-L164)

```diff
-     }, (0, Cr.g)() && (br._unlockAudio = () => {
-       const rr = br.ctx;
-       if (br._audioUnlocked || !rr) return;
-       br.autoUnlock = !1;
-       const Lr = rr.createBuffer(1, 1, 22050);
-       br._scratchBuffer = Lr;
-       const tr = new AbortController;
-       let pr = "afterPaint";
-       const sr = () => {
-           var pr;
-           if (br._audioUnlocked) return;
-           null === (pr = br._autoResume) || void 0 === pr || pr.call(br);
-           const sr = rr.createBufferSource();
-           sr.buffer = Lr, sr.connect(rr.destination), sr.start(0), rr.resume().catch((() => {})), sr.onended = () => {
-             sr.disconnect(0), br._audioUnlocked = !0, tr.abort();
-             for (const rr of br._howls) rr._emit("unlock")
- ... (1 more removed lines; see GitHub link above)
+       return !0
+     }
+     yU.d(oU, {
+       b: () => DU,
+       e: () => qU
+     })
+   },
+   41765: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       g: () => DU,
+       j: () => qU
+     });
+     const qU = {
+         texture: 20,
+         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L166-L167` → after: `L28743-L28744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28743-L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28743-L28744) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L166-L167)

```diff
-         kr = () => {
-           er(), sr()
+         entries: {
+           bake: "bloxdSkyCellsBake"
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L169-L184` → after: `L28746-L28764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28746-L28764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28746-L28764) · [Before (L169-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L169-L184)

```diff
-         Sr = Lr => {
-           if (er(), "inTap" === pr) {
-             if ("running" === rr.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sr()
-           } else "afterPaint" === pr && (pr = "queued", (0, Kr.b)(Lr.timeStamp, (() => {
-             pr = "inTap", sr()
-           })))
-         };
-       for (const Kr of ["touchstart", "touchend"]) document.addEventListener(Kr, kr, {
-         capture: !0,
-         signal: tr.signal
-       });
-       for (const Kr of Cr.b) document.addEventListener(Kr, Sr, {
-         capture: !0,
-         signal: tr.signal
-       })
+         reach: {
+           texture: 21,
+           declaration: "@group(3) @binding(21) var bloxdSkyCellReachTexture: texture_2d<f32>;",
+           format: "rgba16float",
+           workgroups: 16,
+           entry: "bloxdSkyCellsReach",
+           bindings: {
+             values: 0,
+             out: 1
+           }
+         }
+       },
+       RU = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
+       DU = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
+   },
+   42621: (UU, oU, yU) => {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L186-L187` → after: `L28766-L28781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28766-L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28766-L28781) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L186-L187)

```diff
-     let Zr = 0;
-     const vr = null === (pr = br._autoSuspend) || void 0 === pr ? void 0 : pr.bind(sr.Howler);
+     var qU = yU(11120),
+       RU = yU(11148),
+       DU = yU(11155);
+     const VU = [0, 0, 0, 1, 1, 1],
+       kU = (0, RU.e)([
+         [2, 0, 2, 6, 6, 6]
+       ]),
+       MU = (0, RU.e)([
+         [3, 0, 3, 5, 5, 5]
+       ]),
+       ZU = (0, RU.e)([
+         [3, 3, 3, 5, 8, 5]
+       ]),
+       nU = [0, 1, 2, 3].map((UU => (0, RU.e)((0, RU.p)([
+         [3, 2, 0, 5, 7, 3]
+       ], UU))));
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L189-L190` → after: `L28783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28783) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L189-L190)

```diff
-     function wr() {
-       xr();
+     function TU(UU) {
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L192-L200` → after: `L28785-L28833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28785-L28833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28785-L28833) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L192-L200)

```diff
-         ctx: rr,
-         masterGain: Lr
-       } = br;
-       return rr && Lr ? {
-         ctx: rr,
-         destination: Lr,
-         holdAwake: rr => {
-           var Lr, tr;
-           (Zr += rr ? 1 : -1, rr) ? null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br): null === (tr = br._autoSuspend) || void 0 === tr || tr.call(br)
+         YC: oU,
+         model: yU,
+         blockModel: RU,
+         meta: TU
+       } = qU.i[UU];
+       return void 0 !== oU ? oU : "CentreCross" === yU ? kU : null !== RU && void 0 !== RU && RU.startsWith("torch") ? TU.halfblockPlacement === DU.b.side ? nU[TU.rot - 1] : TU.halfblockPlacement === DU.b.top ? ZU : MU : VU
+     }
+   },
+   42370: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       h: () => qU,
+       l: () => kU,
+       p: () => VU
+     });
+     const qU = ["starter_path", "portal_first"],
+ ... (33 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L202-L204` → after: `L28835-L28848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28835-L28848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28835-L28848) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L202-L204)

```diff
-         wake: () => {
-           var Lr;
-           "running" !== rr.state && (null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br), rr.resume().catch((() => {})))
+         portal_first: {
+           title: "First steps",
+           steps: [{
+             key: "portal",
+             goal: "portal",
+             text: "Jump into the portal to go out into the world",
+             icon: "Compass"
+           }, {
+             key: "logs",
+             goal: "logs",
+             amount: 3,
+             text: "Chop 3 logs",
+             icon: "Maple Log"
+           }]
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L206` → after: `L28850-L28853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28850-L28853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28850-L28853) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L206)

```diff
-       } : null
+       };
+ 
+     function VU(UU) {
+       return "logs" === UU.goal ? UU.amount : 1
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L209` → after: `L28884-L38323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28884-L38323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L28884-L38323) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L209)

```diff
-     function xr() {
+     function RU(UU) {
+       return qU && DU(UU), UU
+     }
+ 
+     function DU(UU) {
+       if ("object" === typeof UU && null !== UU && !Object.isFrozen(UU)) {
+         Object.freeze(UU);
+         for (const oU of Object.keys(UU)) DU(UU[oU])
+       }
+     }
+   },
+   42219: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU,
+       f: () => VU
+     });
+ ... (9424 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L211` → after: `L38325-L38425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R38325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L38325-L38425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/117.js#L38325-L38425) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/117.js#L211)

```diff
-       (br.volume(), br.ctx && br.autoUnlock) && (null === (rr = br._unlockAudio) || void 0 === rr || rr.call(br))
+       return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : UU
+     }
+   },
+   42224: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU,
+       i: () => kU
+     });
+     var qU = yU(411),
+       RU = yU(5835);
+     const DU = new Set(RU.k),
+       VU = new Map;
+ 
+     function kU(UU, oU) {
+       let yU = VU.get(oU);
+       void 0 === yU && (yU = new Map, VU.set(oU, yU));
+ ... (85 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L2)

```diff
- export const ids = [116, 117, 118];
+ export const ids = [118];
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L4-L90)

```diff
-   38575: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       countDecodesAs: () => Nr,
-       decodedAudio: () => yr
-     });
-     var pr = tr(4395),
-       sr = tr(6136);
-     const Kr = sr.Howler,
-       Cr = new Map;
-     let br = 0;
-     const kr = {
-         song: 0,
-         sound: 0
-       },
-       Sr = new WeakMap,
-       Rr = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   6353: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L98-L100` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L12-L14) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L98-L100)

```diff
-     var pr, sr = tr(6143),
-       Kr = tr(5004),
-       Cr = tr(5838);
+     var qU, RU = yU(6356),
+       DU = yU(5298),
+       VU = yU(6045);
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L105` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L19) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L105)

```diff
-       if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
+       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L117` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L31) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L117)

```diff
-       sr.gain.setValueAtTime(br._muted ? 0 : null !== (rr = br._volume) && void 0 !== rr ? rr : 1, pr.currentTime), sr.connect(pr.destination), br.ctx = pr, br.masterGain = sr, null === (Lr = br._setup) || void 0 === Lr || Lr.call(br)
+       RU.gain.setValueAtTime(kU._muted ? 0 : null !== (UU = kU._volume) && void 0 !== UU ? UU : 1, qU.currentTime), RU.connect(qU.destination), kU.ctx = qU, kU.masterGain = RU, null === (oU = kU._setup) || void 0 === oU || oU.call(kU)
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L161` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L75) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L161)

```diff
-     }, (0, Cr.g)() && (br._unlockAudio = () => {
+     }, (0, VU.l)() && (kU._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L186` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L100) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L186)

```diff
-           } else "afterPaint" === pr && (pr = "queued", (0, Kr.b)(Lr.timeStamp, (() => {
+           } else "afterPaint" === qU && (qU = "queued", (0, DU.c)(oU.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L194` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/118.js#L108) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/118.js#L194)

```diff
-       for (const Kr of Cr.b) document.addEventListener(Kr, Sr, {
+       for (const DU of VU.e) document.addEventListener(DU, ZU, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L3)

```diff
- export const ids = [119];
+ export const ids = [118, 119];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L5-L68)

```diff
-   6143: (rr, Lr, tr) => {
-     var pr;
-     ! function() {
-       var sr = function() {
-         this.init()
-       };
-       sr.prototype = {
-         init: function() {
-           var rr = this || Kr;
-           return rr._counter = 1e3, rr._html5AudioPool = [], rr.html5PoolSize = 10, rr._codecs = {}, rr._howls = [], rr._muted = !1, rr._volume = 1, rr._canPlayEvent = "canplaythrough", rr._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, r … [truncated]
-         },
-         volume: function(rr) {
-           var Lr = this || Kr;
-           if (rr = parseFloat(rr), Lr.ctx || qr(), "undefined" !== typeof rr && rr >= 0 && rr <= 1) {
-             if (Lr._volume = rr, Lr._muted) return Lr;
-             Lr.usingWebAudio && Lr.masterGain.gain.setValueAtTime(rr, Kr.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   39257: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       countDecodesAs: () => TU,
+       decodedAudio: () => hU
+     });
+     var qU = yU(4671),
+       RU = yU(6353);
+     const DU = RU.Howler,
+       VU = new Map;
+     let kU = 0;
+     const MU = {
+         song: 0,
+         sound: 0
+       },
+       ZU = new WeakMap,
+       nU = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L70-L125` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L42-L50) · [Before (L70-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L70-L125)

```diff
-             Lr = "undefined" !== typeof Audio ? new Audio : null
-           } catch (Rr) {
-             return rr
-           }
-           if (!Lr || "function" !== typeof Lr.canPlayType) return rr;
-           var tr = Lr.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             pr = rr._navigator ? rr._navigator.userAgent : "",
-             sr = pr.match(/OPR\/([0-6].)/g),
-             Cr = sr && parseInt(sr[0].split("/")[1], 10) < 33,
-             br = -1 !== pr.indexOf("Safari") && -1 === pr.indexOf("Chrome"),
-             kr = pr.match(/Version\/(.*?) /),
-             Sr = br && kr && parseInt(kr[1], 10) < 15;
-           return rr._codecs = {
-             mp3: !(Cr || !tr && !Lr.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!tr,
-             opus: !!Lr.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (40 more removed lines; see GitHub link above)
+             null === qU || void 0 === qU || qU(UU)
+           } finally {
+             const yU = oU.find((UU => "loaded" === UU._state));
+             void 0 !== yU && "string" === typeof yU._src && function(UU, oU, yU) {
+               var qU;
+               kU += yU - (null !== (qU = VU.get(oU)) && void 0 !== qU ? qU : 0), VU.set(oU, yU);
+               const RU = ZU.get(UU);
+               void 0 !== RU && MU[RU]++
+             }(yU, yU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L378-L669` → after: `L53-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L53-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L53-L145) · [Before (L378-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L378-L669)

```diff
-         },
-         fade: function(rr, Lr, tr, pr) {
-           var sr = this;
-           if ("loaded" !== sr._state || sr._playLock) return sr._queue.push({
-             event: "fade",
-             action: function() {
-               sr.fade(rr, Lr, tr, pr)
-             }
-           }), sr;
-           rr = Math.min(Math.max(0, parseFloat(rr)), 1), Lr = Math.min(Math.max(0, parseFloat(Lr)), 1), tr = parseFloat(tr), sr.volume(rr, pr);
-           for (var Cr = sr._getSoundIds(pr), br = 0; br < Cr.length; br++) {
-             var kr = sr._soundById(Cr[br]);
-             if (kr) {
-               if (pr || sr._stopFade(Cr[br]), sr._webAudio && !kr._muted) {
-                 var Sr = Kr.ctx.currentTime,
-                   Rr = Sr + tr / 1e3;
- ... (276 more removed lines; see GitHub link above)
+         };
+         if (!oU) return yU(UU, nU, RU);
+         const TU = yU(UU).then(nU);
+         return TU.catch((UU => {
+           null === RU || void 0 === RU || RU(UU)
+         })), TU
+       }
+     }(0, qU.f)(hU);
+     const pU = RU.Howl.prototype,
+       mU = pU.init;
+     pU.init = function(UU) {
+       return RU.Howler.volume(), DU.ctx && PU(DU.ctx), mU.call(this, UU)
+     };
+     const CU = pU.unload;
+     pU.unload = function() {
+       const UU = this._src,
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L671-L728` → after: `L147-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L147-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L147-L175) · [Before (L671-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L671-L728)

```diff
-       };
-       var kr = {},
-         Sr = function(rr) {
-           var Lr = rr._src;
-           if (kr[Lr]) return rr._duration = kr[Lr].duration, void yr(rr);
-           if (/^data:[^;]+;base64,/.test(Lr)) {
-             for (var tr = atob(Lr.split(",")[1]), pr = new Uint8Array(tr.length), sr = 0; sr < tr.length; ++sr) pr[sr] = tr.charCodeAt(sr);
-             Nr(pr.buffer, rr)
-           } else {
-             var Kr = new XMLHttpRequest;
-             Kr.open(rr._xhr.method, Lr, !0), Kr.withCredentials = rr._xhr.withCredentials, Kr.responseType = "arraybuffer", rr._xhr.headers && Object.keys(rr._xhr.headers).forEach((function(Lr) {
-               Kr.setRequestHeader(Lr, rr._xhr.headers[Lr])
-             })), Kr.onload = function() {
-               var Lr = (Kr.status + "")[0];
-               "0" === Lr || "2" === Lr || "3" === Lr ? Nr(Kr.response, rr) : rr._emit("loaderror", null, "Failed loading audio file with status: " + Kr.status + ".")
-             }, Kr.onerror = function() {
- ... (42 more removed lines; see GitHub link above)
+       }
+     }, (0, VU.l)() && (kU._unlockAudio = () => {
+       const UU = kU.ctx;
+       if (kU._audioUnlocked || !UU) return;
+       kU.autoUnlock = !1;
+       const oU = UU.createBuffer(1, 1, 22050);
+       kU._scratchBuffer = oU;
+       const yU = new AbortController;
+       let qU = "afterPaint";
+       const RU = () => {
+           var qU;
+           if (kU._audioUnlocked) return;
+           null === (qU = kU._autoResume) || void 0 === qU || qU.call(kU);
+           const RU = UU.createBufferSource();
+           RU.buffer = oU, RU.connect(UU.destination), RU.start(0), UU.resume().catch((() => {})), RU.onended = () => {
+             RU.disconnect(0), kU._audioUnlocked = !0, yU.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L730-L733` → after: `L177-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L177-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L177-L204) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L730-L733)

```diff
-       void 0 === (pr = function() {
-         return {
-           Howler: Kr,
-           Howl: Cr
+       for (const DU of ["touchstart", "touchend"]) document.addEventListener(DU, MU, {
+         capture: !0,
+         signal: yU.signal
+       });
+       for (const DU of VU.e) document.addEventListener(DU, ZU, {
+         capture: !0,
+         signal: yU.signal
+       })
+     });
+     let wU = 0;
+     const KU = null === (qU = kU._autoSuspend) || void 0 === qU ? void 0 : qU.bind(RU.Howler);
+ 
+     function FU() {
+       eU();
+       const {
+         ctx: UU,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L735-L737` → after: `L206-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L206-L209) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L735-L737)

```diff
-       }.apply(Lr, [])) || (rr.exports = pr), Lr.Howler = Kr, Lr.Howl = Cr, "undefined" !== typeof tr.g ? (tr.g.HowlerGlobal = sr, tr.g.Howler = Kr, tr.g.Howl = Cr, tr.g.Sound = br) : "undefined" !== typeof window && (window.HowlerGlobal = sr, window.Howler = Kr, window.Howl = Cr, … [truncated]
-     }(),
-     function() {
+       } : null
+     }
+ 
+     function eU() {
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L739-L893` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/119.js#L211-L213) · [Before (L739-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/119.js#L739-L893)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(rr) {
-         var Lr = this;
-         if (!Lr.ctx || !Lr.ctx.listener) return Lr;
-         for (var tr = Lr._howls.length - 1; tr >= 0; tr--) Lr._howls[tr].stereo(rr);
-         return Lr
-       }, HowlerGlobal.prototype.pos = function(rr, Lr, tr) {
-         var pr = this;
-         return pr.ctx && pr.ctx.listener ? (Lr = "number" !== typeof Lr ? pr._pos[1] : Lr, tr = "number" !== typeof tr ? pr._pos[2] : tr, "number" !== typeof rr ? pr._pos : (pr._pos = [rr, Lr, tr], "undefined" !== typeof pr.ctx.listener.positionX ? (pr.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(rr, Lr, tr, pr, sr, Kr) {
-         var Cr = this;
-         if (!Cr.ctx || !Cr.ctx.listener) return Cr;
-         var br = Cr._orientation;
-         return Lr = "number" !== typeof Lr ? br[1] : Lr, tr = "number" !== typeof tr ? br[2] : tr, pr = "number" !== typeof pr ? br[3] : pr, sr = "number" !== typeof sr ? br[4] : sr, Kr = "number" !== typeof Kr ? br[5] : Kr, "number" !== typeof rr ? br : (Cr._orientation = [rr, L … [truncated]
-       }, Howl.prototype.init = (rr = Howl.prototype.init, function(Lr) {
-         var tr = this;
-         return tr._orientation = Lr.orientation || [1, 0, 0], tr._stereo = Lr.stereo || null, tr._pos = Lr.pos || null, tr._pannerAttr = {
- ... (139 more removed lines; see GitHub link above)
+       (kU.volume(), kU.ctx && kU.autoUnlock) && (null === (UU = kU._unlockAudio) || void 0 === UU || UU.call(kU))
+     }
+     KU && (kU._autoSuspend = () => wU > 0 ? RU.Howler : KU())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [120];
+ export const ids = [118, 119, 120];
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/120.js#L4)

```diff
-   6150: (rr, Lr, tr) => {
+   39257: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6-L39` → after: `L6-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/120.js#L6-L244) · [Before (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/120.js#L6-L39)

```diff
-       default: () => xr
-     });
-     var pr = tr(1746),
-       sr = tr(72),
-       Kr = tr(1317),
-       Cr = tr(1239),
-       br = tr(1231),
-       kr = tr(2432),
-       Sr = tr(1735),
-       Rr = tr(1548),
-       Nr = tr(1223),
-       yr = tr(26),
-       qr = tr(1678),
-       Br = tr(1554),
-       ar = tr(3935),
-       er = tr(1762),
- ... (18 more removed lines; see GitHub link above)
+       countDecodesAs: () => TU,
+       decodedAudio: () => hU
+     });
+     var qU = yU(4671),
+       RU = yU(6353);
+     const DU = RU.Howler,
+       VU = new Map;
+     let kU = 0;
+     const MU = {
+         song: 0,
+         sound: 0
+       },
+       ZU = new WeakMap,
+       nU = new WeakSet;
+ 
+     function TU(UU, oU) {
+ ... (223 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L41-L42` → after: `L246-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L246-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/120.js#L246-L404) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/120.js#L41-L42)

```diff
- 
-     function xr() {
+       kU(0)
+     }
+     yU.d(oU, {
+       b: () => qU
+     })
+   },
+   39272: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     const qU = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
+   },
+   39304: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       f: () => kU,
+ ... (143 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L44-L113` → after: `L406-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L406-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/120.js#L406-L535) · [Before (L44-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/120.js#L44-L113)

```diff
-         t: rr
-       } = (0, Kr.z)(), Lr = (0, Sr.useNavigatePreserveSearch)(), tr = (0, pr.p)(), {
-         isUserContextUpdating: xr
-       } = (0, Cr.b)(), jr = (0, kr.d)("studio"), gr = (0, br.g)(), cr = (lr = tr.pathname).startsWith(er.u) ? null : lr.startsWith(wr.docs) ? "docs" : lr.startsWith(wr.leaderboard) ? "leaderboard" : "myGames";
-       var lr;
-       const fr = function(rr) {
-         if (!rr.startsWith(er.u)) return {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         };
-         const Lr = (0, Sr.getPreviousLocation)();
-         return {
-           title: "general:back",
-           icon: "arrow-left",
-           to: null !== Lr && Lr.startsWith(wr.myGames) ? -1 : wr.myGames
- ... (54 more removed lines; see GitHub link above)
+         ctx: oU,
+         masterGain: yU
+       } = RU.Howler;
+       if (!oU || !yU) return hU = !1, void((0, qU.n)("audio") && (0, qU.j)("audio", `water: no audio output yet, not muffled (${UU?"under":"out"})`));
+       hU = UU, null !== PU && (clearTimeout(PU), PU = null), nU && nU.context === oU && TU || (nU = oU.createBiquadFilter(), nU.type = "lowpass", nU.Q.value = VU, TU = !1);
+       const CU = nU.frequency,
+         wU = oU.currentTime;
+       if (CU.cancelScheduledValues(wU), UU) return TU ? CU.setValueAtTime(CU.value, wU) : (CU.setValueAtTime(mU(oU), wU), nU.connect(oU.destination), yU.connect(nU), FU(yU, oU.destination), TU = !0, (0, qU.n)("audio") && (0, qU.j)("audio", `water: low-pass in the graph (context $ … [truncated]
+       CU.setValueAtTime(CU.value, wU), CU.exponentialRampToValueAtTime(mU(oU), wU + MU), PU = setTimeout(KU, 1e3 * MU + ZU)
+     }
+ 
+     function wU() {
+       pU = !1, hU = !1, null !== PU && (clearTimeout(PU), PU = null), KU()
+     }
+ 
+     function KU() {
+ ... (114 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L116` → after: `L5-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/121.js#L5-L27) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/121.js#L4-L116)

```diff
-   6169: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => yr
-     });
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(1554),
-       Cr = tr(1548),
-       br = tr(5098),
-       kr = tr(144),
-       Sr = tr(5142),
-       Rr = tr(5129),
-       Nr = tr(1423);
- 
-     function yr(rr) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+   6356: (UU, oU, yU) => {
+     var qU;
+     ! function() {
+       var RU = function() {
+         this.init()
+       };
+       RU.prototype = {
+         init: function() {
+           var UU = this || DU;
+           return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, U … [truncated]
+         },
+         volume: function(UU) {
+           var oU = this || DU;
+           if (UU = parseFloat(UU), oU.ctx || PU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
+             if (oU._volume = UU, oU._muted) return oU;
+             oU.usingWebAudio && oU.masterGain.gain.setValueAtTime(UU, DU.ctx.currentTime);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L118-L229` → after: `L29-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L29-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/121.js#L29-L830) · [Before (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/121.js#L118-L229)

```diff
-         })]
-       })
-     }
- 
-     function fr() {
-       const {
-         t: rr
-       } = (0, Sr.z)(), Lr = (0, er.useNavigatePreserveSearch)(), {
-         userContext: tr,
-         isUserContextUpdating: sr
-       } = (0, Rr.b)(), {
-         isCreating: wr,
-         create: xr
-       } = (0, Zr.h)(), [fr, ur] = (0, pr.useState)(null), [Hr, Er] = (0, pr.useState)(null), [Yr, Fr] = (0, pr.useState)(!1);
-       (0, pr.useEffect)((() => {
-         sr || (Fr(!1), Nr.c.getPublishedGamePreviews(tr, {
- ... (96 more removed lines; see GitHub link above)
+           return oU._volume
+         },
+         mute: function(UU) {
+           var oU = this || DU;
+           oU.ctx || PU(), oU._muted = UU, oU.usingWebAudio && oU.masterGain.gain.setValueAtTime(UU ? 0 : oU._volume, DU.ctx.currentTime);
+           for (var yU = 0; yU < oU._howls.length; yU++)
+             if (!oU._howls[yU]._webAudio)
+               for (var qU = oU._howls[yU]._getSoundIds(), RU = 0; RU < qU.length; RU++) {
+                 var VU = oU._howls[yU]._soundById(qU[RU]);
+                 VU && VU._node && (VU._node.muted = !!UU || VU._muted)
+               }
+           return oU
+         },
+         stop: function() {
+           for (var UU = this || DU, oU = 0; oU < UU._howls.length; oU++) UU._howls[oU].stop();
+           return UU
+ ... (786 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L231-L294` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/121.js#L832-L858) · [Before (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/121.js#L231-L294)

```diff
-         }), Tr && (0, cr.jsx)(lr, {})]
-       })
-     }
-   },
-   6181: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr,
-       e: () => Kr
-     });
-     var pr = tr(1762),
-       sr = tr(1423);
- 
-     function Kr(rr) {
-       let {
-         thumbnail: Lr,
-         name: tr
- ... (48 more removed lines; see GitHub link above)
+         }
+         return DU
+       }, Howl.prototype.pannerAttr = function() {
+         var UU, yU, qU, RU = this,
+           DU = arguments;
+         if (!RU._webAudio) return RU;
+         if (0 === DU.length) return RU._pannerAttr;
+         if (1 === DU.length) {
+           if ("object" !== typeof DU[0]) return (qU = RU._soundById(parseInt(DU[0], 10))) ? qU._pannerAttr : RU._pannerAttr;
+           UU = DU[0], "undefined" === typeof yU && (UU.pannerAttr || (UU.pannerAttr = {
+             coneInnerAngle: UU.coneInnerAngle,
+             coneOuterAngle: UU.coneOuterAngle,
+             coneOuterGain: UU.coneOuterGain,
+             distanceModel: UU.distanceModel,
+             maxDistance: UU.maxDistance,
+             refDistance: UU.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L296-L304` → after: `L860-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/121.js#L860-L894) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/121.js#L296-L304)

```diff
-         }), (0, Cr.jsx)("tbody", {
-           children: tr.map(((rr, Lr) => (0, Cr.jsx)(pr.Fragment, {
-             children: br(rr, Lr)
-           }, sr(rr))))
-         })]
-       })
-     }
-   },
-   6160: () => {}
+         } else 2 === DU.length && (UU = DU[0], yU = parseInt(DU[1], 10));
+         for (var VU = RU._getSoundIds(yU), kU = 0; kU < VU.length; kU++)
+           if (qU = RU._soundById(VU[kU])) {
+             var MU = qU._pannerAttr;
+             MU = {
+               coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : MU.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : MU.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : MU.coneOuterGain,
+               distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : MU.distanceModel,
+               maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : MU.maxDistance,
+               refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : MU.refDistance,
+               rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : MU.rolloffFactor,
+               panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : MU.panningModel
+             };
+             var ZU = qU._panner;
+             ZU ? (ZU.coneInnerAngle = MU.coneInnerAngle, ZU.coneOuterAngle = MU.coneOuterAngle, ZU.coneOuterGain = MU.coneOuterGain, ZU.distanceModel = MU.distanceModel, ZU.maxDistance = MU.maxDistance, ZU.refDistance = MU.refDistance, ZU.rolloffFactor = MU.rolloffFactor, ZU.pann … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/122.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/122.js#L4-L6)

```diff
-   6169: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => yr
+   6365: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => eU
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L8-L16` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/122.js#L8-L40) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/122.js#L8-L16)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(1554),
-       Cr = tr(1548),
-       br = tr(5098),
-       kr = tr(144),
-       Sr = tr(5142),
-       Rr = tr(5129),
-       Nr = tr(1423);
+     var qU = yU(1877),
+       RU = yU(68),
+       DU = yU(1440),
+       VU = yU(1369),
+       kU = yU(1361),
+       MU = yU(2570),
+       ZU = yU(1870),
+       nU = yU(1812),
+       TU = yU(1356),
+       hU = yU(21),
+       PU = yU(1799),
+       pU = yU(1721),
+       mU = yU(4082),
+       CU = yU(1889),
+       wU = yU(1548);
+     const KU = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L18-L42` → after: `L42-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L42-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/122.js#L42-L108) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/122.js#L18-L42)

```diff
-     function yr(rr) {
-       let {
-         game: Lr
-       } = rr;
-       const tr = (0, kr.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         pr = (0, Sr.h)(Lr, tr),
-         yr = (0, br.g)(pr),
-         qr = void 0 !== yr.blurhash;
-       return (0, Nr.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [yr.isLoading && !qr && (0, Nr.jsx)(Cr.e, {
-           loaderType: "Secondary"
-         }), !yr.failed && (null !== yr.src || qr) && (0, Nr.jsx)("div", {
-           className: sr()("SchematicImage", Rr.i, {
-             SchematicImageFadeIn: yr.fadeIn && !qr
-           }),
- ... (9 more removed lines; see GitHub link above)
+     function eU() {
+       const {
+         t: UU
+       } = (0, DU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), {
+         isUserContextUpdating: eU
+       } = (0, VU.c)(), lU = (0, MU.b)("studio"), sU = (0, kU.e)(), rU = (aU = yU.pathname).startsWith(CU.A) ? null : aU.startsWith(FU.docs) ? "docs" : aU.startsWith(FU.leaderboard) ? "leaderboard" : "myGames";
+       var aU;
+       const OU = function(UU) {
+         return UU.startsWith(CU.A) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: FU.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L4)

```diff
-   6169: (rr, Lr, tr) => {
+   6381: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L6)

```diff
-       b: () => yr
+       d: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L8)

```diff
-     var pr = tr(1218),
+     var qU = yU(1350),
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L10-L16)

```diff
-       Kr = tr(1554),
-       Cr = tr(1548),
-       br = tr(5098),
-       kr = tr(144),
-       Sr = tr(5142),
-       Rr = tr(5129),
-       Nr = tr(1423);
+       DU = yU(1721),
+       VU = yU(1812),
+       kU = yU(5414),
+       MU = yU(142),
+       ZU = yU(4347),
+       nU = yU(5430),
+       TU = yU(1548);
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L23-L24)

```diff
-         pr = (0, Sr.h)(Lr, tr),
-         yr = (0, br.g)(pr),
+         qU = (0, ZU.e)(oU, yU),
+         hU = (0, kU.f)(qU),
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L28)

```diff
-         children: [yr.isLoading && !qr && (0, Nr.jsx)(Cr.e, {
+         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L34-L35)

```diff
-           style: (0, Rr.e)(yr),
-           children: (0, Nr.jsx)(Rr.d, {
+           style: (0, nU.h)(hU),
+           children: (0, TU.jsx)(nU.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L40)

```diff
-           children: (0, Nr.jsx)(Kr.d, {
+           children: (0, TU.jsx)(DU.c, {
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L47` → after: `L47-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L47-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L47-L271) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L47)

```diff
-   6293: (rr, Lr, tr) => {
+   6371: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => OU
+     });
+     yU(6377);
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(390),
+       kU = yU(1331),
+       MU = yU(1477),
+       ZU = yU(1440),
+       nU = yU(1369),
+       TU = yU(1860),
+       hU = yU(6381),
+       PU = yU(1799),
+ ... (209 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L51-L52` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L275-L276) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L51-L52)

```diff
-     var pr = tr(72),
-       sr = tr(1218),
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L54-L63` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L278) · [Before (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L54-L63)

```diff
-       Cr = tr(6224),
-       br = tr(1548),
-       kr = tr(1317),
-       Sr = tr(4715),
-       Rr = tr(4857),
-       Nr = tr(1554),
-       yr = tr(4721),
-       qr = tr(6299),
-       Br = tr(6305),
-       ar = tr(1423);
+       VU = yU(1548);
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L67-L71` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L282-L286) · [Before (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L67-L71)

```diff
-         folderName: Lr,
-         onTexturePackUpdated: sr,
-         disabled: er = !1,
-         maxFileSizeMb: Zr,
-         packOwner: vr
+         columns: oU,
+         rows: yU,
+         getRowKey: RU,
+         renderRow: kU,
+         className: MU
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L73-L182` → after: `L288-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L288-L299) · [Before (L73-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L73-L182)

```diff
-       const {
-         t: wr
-       } = (0, kr.z)(), [xr, jr] = (0, pr.useState)(!1), [gr, cr] = (0, pr.useState)(null), [lr, fr] = (0, pr.useState)(null), ur = (0, pr.useRef)(null);
-       async function Hr(rr) {
-         jr(!0);
-         try {
-           const Lr = await (0, Sr.o)(rr);
-           if ("customGame" === vr && (0, Rr.h)(Lr)) return void cr(wr(Rr.c));
-           if (void 0 !== Zr) {
-             const rr = JSON.stringify(Lr).length / 1048576;
-             if (rr > Zr) return void cr(wr("customTexturePack:packTooBig", {
-               size: rr.toFixed(1),
-               max: Zr
-             }))
-           }
-           cr(null), fr(null), sr(Lr), ur.current = Lr,
- ... (94 more removed lines; see GitHub link above)
+       return (0, VU.jsxs)("table", {
+         className: DU()("Table", MU),
+         children: [(0, VU.jsx)("thead", {
+           children: (0, VU.jsx)("tr", {
+             children: oU.map((UU => (0, VU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
+           })
+         }), (0, VU.jsx)("tbody", {
+           children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
+             children: kU(UU, oU)
+           }, RU(UU))))
```

#### 14. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L187-L803` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/123.js#L304) · [Before (L187-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/123.js#L187-L803)

```diff
-   6305: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Rr,
-       e: () => Sr
-     });
-     var pr = tr(72),
-       sr = tr(1678),
-       Kr = tr(1317),
-       Cr = tr(107),
-       br = tr(4686),
-       kr = tr(1423);
- 
-     function Sr() {
-       return !(0, Cr.isMobile)()
-     }
- 
- ... (601 more removed lines; see GitHub link above)
+   6377: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L101` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L4-L101)

```diff
-   6189: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Nr,
-       f: () => Rr,
-       j: () => yr
-     });
-     tr(6197);
-     var pr = tr(1317),
-       sr = tr(1218),
-       Kr = tr.n(sr),
-       Cr = tr(1595),
-       br = (tr(72), tr(5429)),
-       kr = tr(1554),
-       Sr = tr(1423);
- 
-     function Rr(rr) {
- ... (82 more removed lines; see GitHub link above)
+   6381: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L105` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L8) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L105)

```diff
-     var pr = tr(1218),
+     var qU = yU(1350),
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L107-L138` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L10-L16) · [Before (L107-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L107-L138)

```diff
-       Kr = tr(5780),
-       Cr = tr(1317),
-       br = tr(1423);
-     const kr = [...Kr.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function Sr(rr) {
-       const {
-         disabled: Lr,
-         hideWrapper: tr
-       } = rr, {
-         t: pr
-       } = (0, Cr.z)(), Sr = rr.advancedMode ? kr.map((Lr => [Lr, rr.callbacks[Lr]])) : Kr.l.map((Lr => [Lr, rr.callbacks[Lr]])), Nr = (0, br.jsx)("div", {
-         className: sr()("PluginsGrid", {
-           SectionBody: !tr
-         }),
-         children: Sr.map((rr => {
- ... (16 more removed lines; see GitHub link above)
+       DU = yU(1721),
+       VU = yU(1812),
+       kU = yU(5414),
+       MU = yU(142),
+       ZU = yU(4347),
+       nU = yU(5430),
+       TU = yU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L142-L147` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L20) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L142-L147)

```diff
-         plugin: Lr,
-         callbacks: {
-           isEnabled: tr,
-           UH: pr
-         },
-         disabled: Kr
+         game: oU
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L149-L151` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L22-L25) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L149-L151)

```diff
-       const {
-         t: kr
-       } = (0, Cr.z)(), Sr = tr();
+       const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         qU = (0, ZU.e)(oU, yU),
+         hU = (0, kU.f)(qU),
+         PU = void 0 !== hU.blurhash;
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L153-L166` → after: `L27-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L27-L36) · [Before (L153-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L153-L166)

```diff
-         className: sr()("PluginCard", {
-           PluginCardEnabled: Sr,
-           PluginCardDisabledForm: Kr
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": Kr || void 0,
-         onClick: () => {
-           Kr || pr(!Sr)
-         },
-         children: [(0, br.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, br.jsx)("img", {
-             src: `/textures/games/classic/customGames/${Lr}.png`,
-             alt: Lr
+         className: "SchematicImageContainer",
+         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
+           loaderType: "Secondary"
+         }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
+           className: RU()("SchematicImage", nU.i, {
+             SchematicImageFadeIn: hU.fadeIn && !PU
+           }),
+           style: (0, nU.h)(hU),
+           children: (0, TU.jsx)(nU.e, {
+             image: hU
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L168-L366` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L38-L41) · [Before (L168-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L168-L366)

```diff
-         }), (0, br.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, br.jsx)("div", {
-             className: "PluginCardTitle",
-             children: kr(Nr[Lr])
-           }), (0, br.jsx)("div", {
-             className: "PluginCardDescription",
-             children: kr(yr[Lr])
-           })]
-         }), (0, br.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: kr(Sr ? "general:on" : "general:off")
-         })]
-       })
-     }
-     const Nr = {
- ... (183 more removed lines; see GitHub link above)
+         }), hU.failed && (0, TU.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, TU.jsx)(DU.c, {
+             name: "face-dizzy"
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L372-L377` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L47-L49) · [Before (L372-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L372-L377)

```diff
-   6185: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       h: () => NL,
-       c: () => RL,
-       g: () => SL,
-       k: () => yL
+   8020: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => tU
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L379-L388` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L51-L53) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L379-L388)

```diff
-     var pr = tr(72),
-       sr = tr(1583),
-       Kr = tr(1678),
-       Cr = tr(1920),
-       br = tr(1317),
-       kr = tr(1548),
-       Sr = tr(1595),
-       Rr = tr(1554),
-       Nr = tr(1362),
-       yr = tr(1218),
+     yU(6377);
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L390-L514` → after: `L55-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L55-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L55-L94) · [Before (L390-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L390-L514)

```diff
-       Br = tr(375),
-       ar = tr(5780),
-       er = tr(1378),
-       Zr = tr(6189),
-       vr = tr(4672),
-       wr = tr(6200),
-       xr = tr(1423);
- 
-     function jr(rr) {
-       let {
-         icon: Lr,
-         title: tr,
-         disabled: pr,
-         children: sr
-       } = rr;
-       return (0, xr.jsxs)("div", {
- ... (109 more removed lines; see GitHub link above)
+       VU = yU(390),
+       kU = yU(1331),
+       MU = yU(1477),
+       ZU = yU(1311),
+       nU = yU(1440),
+       TU = yU(1860),
+       hU = yU(5461),
+       PU = yU(1369),
+       pU = yU(6381),
+       mU = yU(4087),
+       CU = yU(1799),
+       wU = yU(5937),
+       KU = yU(6385),
+       FU = yU(1812),
+       eU = yU(1870),
+       lU = yU(5931),
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L859-L862` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L99) · [Before (L859-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L859-L862)

```diff
-         schematicId: Lr,
-         ownedThumbnailCount: tr,
-         onClose: sr,
-         onThumbnailReady: Kr
+         position: oU
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L864-L900` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L101-L105) · [Before (L864-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L864-L900)

```diff
-       const {
-         t: Cr
-       } = (0, br.z)(), {
-         userContext: Sr
-       } = (0, Yr.b)(), [yr, Br] = (0, pr.useState)(!1), [ar, er] = (0, pr.useState)(!1), [Zr, vr] = (0, pr.useState)(!1), wr = (0, pr.useRef)(), {
-         loading: jr,
-         eligibility: gr
-       } = (0, Dr.c)(), cr = (0, Dr.d)();
-       (0, pr.useEffect)((() => () => {
-         clearTimeout(wr.current)
-       }), []);
-       const lr = [];
-       Sr.isLoggedIn() || lr.push(Cr("thumbnail:mustBeLoggedInToUpload")), tr >= Nr.T && lr.push(Cr("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: Nr.T
-       }));
-       const fr = null === gr || void 0 === gr ? void 0 : gr.thumbnailUploadWait;
- ... (21 more removed lines; see GitHub link above)
+       const yU = aU.b[oU];
+       return (0, JU.jsxs)("td", {
+         className: DU()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== yU,
+           [`StudioLeaderboardTopPosition${oU}`]: void 0 !== yU
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L902-L1003` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L107-L111) · [Before (L902-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L902-L1003)

```diff
-         children: [yr && (0, xr.jsxs)("div", {
-           className: "ThumbnailUploadSuccessOverlay",
-           children: [(0, xr.jsxs)("div", {
-             className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
-             children: [(0, xr.jsx)(Rr.d, {
-               name: "check"
-             }), (0, xr.jsx)(nr.d, {})]
-           }), (0, xr.jsx)("div", {
-             className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
-             children: Cr("thumbnail:thumbnailUploaded")
-           })]
-         }), (0, xr.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: Cr("thumbnail:uploadThumbnail")
-         }), (0, xr.jsxs)("div", {
-           className: "ThumbnailUploaderBody",
- ... (86 more removed lines; see GitHub link above)
+         children: [void 0 !== yU && (0, JU.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: yU,
+           alt: ""
+         }), oU]
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1048-L1050` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L117) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1048-L1050)

```diff
-         rejectedThumbnails: Lr,
-         isAcknowledging: tr,
-         onAcknowledge: pr
+         discoverability: oU
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1053-L1066` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L120-L130) · [Before (L1053-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1053-L1066)

```diff
-         t: sr
-       } = (0, br.z)();
-       return (0, xr.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, xr.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: sr("thumbnail:rejectedByModerators")
-         }), Lr.map((rr => (0, xr.jsx)(Qr, {
-           rejected: rr
-         }, rr.thumbnail.id))), (0, xr.jsx)(Kr.j, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: pr,
-           disabled: tr,
-           children: tr ? (0, xr.jsx)(kr.e, {}) : sr("thumbnail:gotIt")
+         playsPerDay: yU,
+         avgPlaytimeMinutes: RU,
+         retention: DU
+       } = null === oU ? xU : (0, hU.i)(oU);
+       return (0, JU.jsxs)(qU.Fragment, {
+         children: [(0, JU.jsx)("td", {
+           children: null !== yU ? (0, hU.b)(yU) : "-"
+         }), (0, JU.jsx)("td", {
+           children: null !== RU ? (0, hU.d)(RU) : "-"
+         }), (0, JU.jsx)("td", {
+           children: null !== DU ? (0, hU.g)(DU) : "-"
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1074-L1077` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L137) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1074-L1077)

```diff
-         rejected: {
-           thumbnail: tr,
-           rejection: pr
-         }
+         discoverability: oU
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1079-L1118` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L139-L141) · [Before (L1079-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1079-L1118)

```diff
-       const {
-         t: sr
-       } = (0, br.z)(), Kr = null !== (Lr = (0, Mr.c)(mr, pr.policyId)) && void 0 !== Lr ? Lr : mr["custom-game-bad-thumbnail"], Cr = new Date(pr.at).toLocaleDateString();
-       return (0, xr.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, xr.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== tr.preview && (0, xr.jsx)("img", {
-             src: tr.preview,
-             alt: tr.name
-           }), null === tr.preview && (0, xr.jsx)(Rr.d, {
-             name: "image-slash"
-           })]
-         }), (0, xr.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, xr.jsx)("div", {
- ... (24 more removed lines; see GitHub link above)
+       return (0, JU.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === oU || void 0 === oU ? void 0 : oU.engagementScore) ? (0, MU.J)(Math.round(oU.engagementScore)) : "-"
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1127-L1135` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L145) · [Before (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1127-L1135)

```diff
-     function Ur(rr) {
-       return null !== rr.pendingKey ? {
-         pendingKey: rr.pendingKey
-       } : {
-         thumbnailId: rr.id
-       }
-     }
- 
-     function rL(rr) {
+     function tU() {
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1145` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L149) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1145)

```diff
-       } = (0, br.z)(), {
+       } = (0, nU.J)(), RU = (0, eU.useNavigatePreserveSearch)(), {
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1148` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L152-L159) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1148)

```diff
-       } = (0, Yr.b)(), Zr = (0, Er.d)(), [vr, wr] = (0, pr.useState)([]), [jr, gr] = (0, pr.useState)([]), [cr, lr] = (0, pr.useState)(!0), [fr, ur] = (0, pr.useState)(!1), [ir, nr] = (0, pr.useState)(null !== (Lr = Cr.customThumbnailId) && void 0 !== Lr ? Lr : null), [Dr, Tr] =  … [truncated]
+       } = (0, PU.c)(), xU = (0, sU.q)(), [tU, gU] = (0, lU.g)(), LU = (IU = tU.get(QU), GU.some((UU => UU.scope === IU)) ? IU : HU);
+       var IU;
+       const BU = function(UU) {
+           return VU.cb.includes(UU) ? UU : null
+         }(tU.get(AU)),
+         jU = (0, lU.d)(tU.get(lU.c)),
+         [SU, dU] = (0, qU.useState)(null),
+         [uU, XU] = (0, qU.useState)(!1);
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1150-L1181` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L161-L163) · [Before (L1150-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1150-L1181)

```diff
-       function dr(rr, Lr) {
-         Or.current && (clearTimeout(Or.current), Or.current = null), Tr(rr), null !== rr && Lr && (Or.current = setTimeout((() => {
-           Tr(null), Or.current = null
-         }), 5e3))
-       }(0, pr.useEffect)((() => () => {
-         clearTimeout(or.current), clearTimeout(Or.current)
-       }), []);
-       const Mr = (0, pr.useCallback)((() => {
-         lr(!0), Hr.c.getOwnedThumbnails(ar).then((rr => {
-           const Lr = [],
-             tr = [];
-           for (const pr of rr.thumbnails) pr.rejection ? Lr.push({
-             thumbnail: pr,
-             rejection: pr.rejection
-           }) : tr.push(pr);
-           Lr.sort(((rr, Lr) => Lr.rejection.at - rr.rejection.at)), tr.sort(((rr, Lr) => {
- ... (16 more removed lines; see GitHub link above)
+       function EU(UU) {
+         gU((oU => {
+           (0, lU.e)(oU, QU, UU.scope === HU ? null : UU.scope), (0, lU.e)(oU, AU, UU.category), (0, lU.f)(oU, UU.page)
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1184-L1195` → after: `L166-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L166-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L166-L187) · [Before (L1184-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1184-L1195)

```diff
- 
-       function mr() {
-         Wr.current = Date.now(), or.current = null;
-         const rr = Pr.current;
-         Pr.current = null, dr({
-           text: Br("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), Hr.c.setSchematicThumbnail(ar, Cr.schematicId, rr).then((() => {
-           Zr.current && (dr({
-             text: Br("thumbnail:thumbnailUpdated"),
-             type: "success"
-           }, !0), Jr.current = rr, Sr("customThumbnailId", rr), Sr("customThumbnailBlurhash", void 0), Sr("customThumbnailVariants", void 0))
+       const WU = !aU && DU.playerHasRank("developer"),
+         cU = WU && "allGames" === LU,
+         iU = WU && "dormantGames" === LU;
+       (0, qU.useEffect)((() => {
+         if (aU) return;
+         let UU = !1;
+         return dU(null), XU(!1), TU.b.getPublishedGamePreviews(DU, {
+           searchQuery: null,
+           pageNumber: jU,
+           pageSize: YU,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== BU ? [BU] : [],
+           upAndComing: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1197-L1243` → after: `L189-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L189-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L189-L205) · [Before (L1197-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1197-L1243)

```diff
-           Zr.current && (dr({
-             text: rr.errorMessageForUser ? Br(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Br("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), nr(Jr.current))
-         }))
-       }
- 
-       function Qr(rr) {
-         nr(rr), Pr.current = rr;
-         const Lr = Date.now() - Wr.current;
-         Lr >= 1e3 ? mr() : (dr({
-           text: Br("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), or.current || (or.current = setTimeout((() => {
-           mr()
-         }), 1e3 - Lr)))
- ... (31 more removed lines; see GitHub link above)
+           console.error("Failed to load the studio leaderboard", oU), UU || XU(!0)
+         })), () => {
+           UU = !0
+         }
+       }), [aU, cU, iU, BU, jU, DU]);
+       const fU = null !== (UU = null === SU || void 0 === SU ? void 0 : SU.results) && void 0 !== UU ? UU : null,
+         Uo = function(UU, oU, yU) {
+           const [RU, DU] = (0, qU.useState)({}), VU = yU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, kU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", MU = (0, qU.useMemo)((() => "" === VU ? [] : VU.split(",")), [VU]);
+           return (0, qU.useEffect)((() => {
+             if (0 === MU.length) return void DU({});
+             let UU = !1;
+             return TU.b.getGamesByAnalyticsIds(oU, MU).then((oU => {
+               UU || DU(oU)
+             })).catch((UU => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", UU)
+             })), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1245-L1267` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L207-L219) · [Before (L1245-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1245-L1267)

```diff
-           }), (0, xr.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, xr.jsxs)("div", {
-               className: qr()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === ir
-               }),
-               onClick: () => Qr(null),
-               children: [(0, xr.jsx)(Fr.b, {
-                 game: {
-                   schematicId: Cr.schematicId,
-                   imageBlurhash: Cr.imageBlurhash
-                 }
-               }), (0, xr.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
-                 children: Br("general:default")
-               })]
- ... (7 more removed lines; see GitHub link above)
+           }), [MU, oU]), RU
+         }(fU, DU, WU),
+         oo = null !== fU ? function(UU, oU, yU, qU, RU) {
+           return UU.map(((UU, DU) => {
+             var VU;
+             const MU = qU + DU + 1;
+             if ("customGame" === UU.type) {
+               const oU = UU.preview;
+               return {
+                 key: oU.schematicId,
+                 position: MU,
+                 thumbnail: (0, JU.jsx)(pU.d, {
+                   game: oU
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1269-L1324` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L221-L236) · [Before (L1269-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1269-L1324)

```diff
-                 onClick: () => {
-                   rr.approved && Qr(rr.id)
-                 },
-                 children: [null !== tr && (0, xr.jsx)("img", {
-                   src: tr,
-                   alt: rr.name
-                 }), (0, xr.jsx)(Kr.F, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: Lr => async function(rr, Lr) {
-                     rr.stopPropagation();
-                     const tr = await sr.NotificationProvider.showCustomPopup({
-                         body: rr => (0, xr.jsx)(Xr, {
-                           imageUrl: zr(Lr),
-                           thumbnailName: Lr.name,
-                           onClose: Lr => {
-                             Lr && (Ar.current = !0), rr()
- ... (40 more removed lines; see GitHub link above)
+                 name: oU.name,
+                 owner: UU.owner,
+                 category: oU.gameCategory,
+                 ccu: oU.ccu,
+                 favourites: oU.favourites,
+                 discoverability: (0, hU.m)(oU) ? oU : null,
+                 url: (0, OU.w)((0, kU.b)(oU.schematicId))
+               }
+             }
+             const ZU = UU.gameNameWithVariation,
+               nU = (0, kU.f)(ZU, !0);
+             return {
+               key: ZU,
+               position: MU,
+               thumbnail: (0, JU.jsx)(rU.b, {
+                 game: ZU
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1326-L1393` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L238-L252) · [Before (L1326-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1326-L1393)

```diff
-               onClick: () => {
-                 Nr && function(rr) {
-                   let {
-                     schematicId: Lr,
-                     ownedThumbnailCount: tr,
-                     onThumbnailReady: pr,
-                     onClose: Kr
-                   } = rr;
-                   sr.NotificationProvider.showCustomPopup({
-                     body: rr => (0, xr.jsx)(Ir, {
-                       schematicId: Lr,
-                       ownedThumbnailCount: tr,
-                       onClose: rr,
-                       onThumbnailReady: pr
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
- ... (52 more removed lines; see GitHub link above)
+               name: (0, OU.s)(ZU, RU),
+               owner: null,
+               category: (0, OU.h)(ZU),
+               ccu: (0, sU.e)(ZU, oU),
+               favourites: null,
+               discoverability: null !== (VU = yU[nU]) && void 0 !== VU ? VU : null,
+               url: (0, OU.w)(nU)
+             }
+           }))
+         }(fU, xU, Uo, (jU - 1) * YU, yU) : [],
+         yo = !uU && null === SU,
+         qo = !yo && !uU && 0 === oo.length,
+         Ro = null !== (oU = null === SU || void 0 === SU ? void 0 : SU.totalPages) && void 0 !== oU ? oU : 1;
+       return (0, JU.jsxs)("div", {
+         className: "StudioPage StudioLeaderboard",
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1395-L1396` → after: `L254-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L254-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L254-L282) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1395-L1396)

```diff
-           className: "SectionTitle",
-           children: Cr("customTexturePack:customTexturePack")
+           className: "StudioPageHeader",
+           children: (0, JU.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: yU("studio:leaderboard")
+           })
+         }), (0, JU.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!iU && (0, JU.jsx)("div", {
+             children: yU("studio:leaderboardBanner")
+           }), iU && (0, JU.jsx)("div", {
+             children: yU("studio:leaderboardDormantBanner")
+           }), (0, JU.jsx)("div", {
+             children: yU("studio:leaderboardMetricsBanner", {
+               days: bU
+             })
+           })]
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1398-L1403` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L284-L286) · [Before (L1398-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1398-L1403)

```diff
-           className: "TexturePackList",
-           children: [(0, xr.jsx)("div", {
-             className: qr()("TexturePack", {
-               Selected: null === kr && !yr,
-               Disabled: !er
-             }),
+           className: "StudioLeaderboardCategories",
+           children: [(0, JU.jsx)(CU.S, {
+             active: null === BU,
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1405` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L288-L292) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1405)

```diff
-               er && (Sr(null), tr(null), Nr(null))
+               EU({
+                 scope: LU,
+                 category: null,
+                 page: 1
+               })
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1407-L1415` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L294-L304) · [Before (L1407-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1407-L1415)

```diff
-             children: (0, xr.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(LL.n).map((rr => (0, xr.jsx)(pL.g, {
-             id: rr,
-             isSelected: rr === kr,
-             setSelected: vr,
-             disabled: !er
+             children: yU("studio:leaderboardAllCategories")
+           }), VU.cb.map((UU => (0, JU.jsx)(CU.S, {
+             active: BU === UU,
+             onClick: () => {
+               EU({
+                 scope: LU,
+                 category: UU,
+                 page: 1
+               })
+             },
+             children: (0, VU.pb)(UU)
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1417-L1459` → after: `L306-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L306-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L306-L352) · [Before (L1417-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1417-L1459)

```diff
-         }), kr === LL.n.CUSTOM && (0, xr.jsx)(sL.e, {
-           folderName: Rr,
-           onTexturePackUpdated: vr,
-           disabled: !er,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
-     }
-     var CL = tr(6319);
- 
-     function bL(rr) {
-       var Lr;
-       let {
-         gameCategory: tr,
-         setGameCategory: pr,
- ... (27 more removed lines; see GitHub link above)
+         }), yo && (0, JU.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, JU.jsx)(FU.b, {})
+         }), uU && (0, JU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: yU("studio:failedToLoadLeaderboard")
+         }), qo && (0, JU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: yU("studio:leaderboardEmpty")
+         }), !yo && !uU && !qo && (0, JU.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
+           children: (0, JU.jsx)(KU.e, {
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+ ... (31 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1461` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L354) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1461)

```diff
-                 pr(rr)
+                 RU(UU.url)
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1463-L1507` → after: `L356-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L356-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L356-L380) · [Before (L1463-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1463-L1507)

```diff
-               children: (0, Br.hb)(rr)
-             }, rr)))
-           })
-         })]
-       })
-     }
-     var kL = tr(6214);
- 
-     function SL(rr) {
-       let {
-         editor: Lr,
-         onClose: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, br.z)(), {
- ... (29 more removed lines; see GitHub link above)
+               children: [(0, JU.jsx)(NU, {
+                 position: UU.position
+               }), (0, JU.jsx)("td", {
+                 children: (0, JU.jsx)(rU.c, {
+                   thumbnail: UU.thumbnail,
+                   name: UU.name
+                 })
+               }), (0, JU.jsxs)("td", {
+                 className: "StudioLeaderboardOwner",
+                 children: [null === UU.owner && "-", null !== UU.owner && (0, JU.jsx)(mU.d, {
+                   playerSocialPreview: UU.owner,
+                   showLocation: !1,
+                   opensProfileCard: !1
+                 })]
+               }), null === BU && (0, JU.jsx)("td", {
+                 children: (0, VU.pb)(UU.category)
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1542` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L408-L409) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1542)

```diff
-         editor: Lr
+         thumbnail: oU,
+         name: yU
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1544-L1577` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L411-L418) · [Before (L1544-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1544-L1577)

```diff
-       const {
-         t: tr
-       } = (0, br.z)(), {
-         schematicData: pr,
-         formEnabled: sr,
-         hasUnsavedChanges: Cr,
-         publishSuspendedUntil: Nr
-       } = Lr, yr = (0, Dr.e)(), qr = !0 === pr.gamePublished ? Nr : null, Br = sr && Cr && null === qr;
-       return (0, xr.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== qr && (0, xr.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: yr(qr)
-         }), sr && Cr && null === qr && (0, xr.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, xr.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       return (0, RU.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, RU.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: oU
+         }), (0, RU.jsx)("span", {
+           className: "StudioTableGameName",
+           children: yU
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1584-L1588` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L425) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1584-L1588)

```diff
-         schematic: Lr,
-         onSchematicUpdate: tr,
-         onClose: sr,
-         inSourceWorld: Cr,
-         presetGameCategory: kr
+         game: oU
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1590-L1624` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L427-L430) · [Before (L1590-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1590-L1624)

```diff
-       const {
-         t: Sr
-       } = (0, br.z)();
- 
-       function Rr() {
-         null === sr || void 0 === sr || sr()
-       }
-       const Nr = (0, CL.e)(Lr, {
-         onNavigateAway: Rr,
-         inSourceWorld: Cr,
-         presetGameCategory: kr
-       });
-       return (0, pr.useEffect)((() => {
-         null === tr || void 0 === tr || tr(Nr.schematicData)
-       }), [Nr.schematicData, tr]), (0, xr.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
- ... (19 more removed lines; see GitHub link above)
+       return (0, RU.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, qU.o)(oU),
+         alt: ""
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1627-L1647` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L433-L441) · [Before (L1627-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1627-L1647)

```diff
- 
-     function yL(rr) {
-       let {
-         schematic: Lr,
-         onSchematicUpdate: tr,
-         onClose: pr,
-         inSourceWorld: Kr,
-         presetGameCategory: Cr
-       } = rr;
-       sr.NotificationProvider.showCustomPopup({
-         body: rr => (0, xr.jsx)(NL, {
-           schematic: Lr,
-           onSchematicUpdate: tr,
-           onClose: rr,
-           inSourceWorld: Kr,
-           presetGameCategory: Cr
- ... (5 more removed lines; see GitHub link above)
+   },
+   7884: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     const qU = {
+       1: yU(7887),
+       2: yU(7892),
+       3: yU(7900)
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1650` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L444) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1650)

```diff
-   6207: (rr, Lr, tr) => {
+   6385: (UU, oU, yU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1652` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L446) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1652)

```diff
-       c: () => qr
+       e: () => kU
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1654` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L448-L449) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1654)

```diff
-     var pr = tr(1218),
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1656-L1663` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L451) · [Before (L1656-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1656-L1663)

```diff
-       Kr = tr(1317),
-       Cr = tr(1554),
-       br = tr(1678),
-       kr = tr(1595),
-       Sr = tr(1548),
-       Rr = tr(6214),
-       Nr = tr(6221),
-       yr = tr(1423);
+       VU = yU(1548);
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1667-L1669` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L455-L459) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1667-L1669)

```diff
-         editor: Lr,
-         className: tr,
-         publishRefusal: pr = null
+         columns: oU,
+         rows: yU,
+         getRowKey: RU,
+         renderRow: kU,
+         className: MU
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1671-L1699` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L461-L467) · [Before (L1671-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1671-L1699)

```diff
-       const {
-         t: qr
-       } = (0, Kr.z)(), {
-         schematicData: Br,
-         formEnabled: ar,
-         publishFormEnabled: er,
-         publishSuspendedUntil: Zr
-       } = Lr, vr = !ar || !er, wr = (0, Nr.e)();
-       return (0, yr.jsxs)("div", {
-         className: sr()("PublishButtonContainer", tr),
-         children: [Lr.canEditSourceWorld && (0, yr.jsxs)(br.d, {
-           onClick: Lr.editSourceWorld,
-           disabled: vr,
-           children: [(0, yr.jsx)(Cr.d, {
-             name: "edit"
-           }), " ", qr("worldBuilder:editSourceWorld")]
- ... (13 more removed lines; see GitHub link above)
+       return (0, VU.jsxs)("table", {
+         className: DU()("Table", MU),
+         children: [(0, VU.jsx)("thead", {
+           children: (0, VU.jsx)("tr", {
+             children: oU.map((UU => (0, VU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1701-L1729` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L469-L472) · [Before (L1701-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1701-L1729)

```diff
-         }), !0 === Br.gamePublished && (0, yr.jsxs)(yr.Fragment, {
-           children: [(0, yr.jsx)(kr.i, {
-             tooltipInner: (0, yr.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: qr("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, yr.jsxs)(br.F, {
-               onClick: Lr.unpublishSchematic,
-               disabled: vr,
-               children: [(0, yr.jsx)(Cr.d, {
-                 name: "rocket-launch"
-               }), " ", qr("worldBuilder:unpublishAsGame"), " ", (0, yr.jsx)(Cr.d, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, yr.jsxs)(br.d, {
- ... (13 more removed lines; see GitHub link above)
+         }), (0, VU.jsx)("tbody", {
+           children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
+             children: kU(UU, oU)
+           }, RU(UU))))
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1734-L1841` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L477-L479) · [Before (L1734-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1734-L1841)

```diff
-   6247: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr,
-       f: () => Kr
-     });
-     var pr = tr(1330),
-       sr = tr(1716);
-     async function Kr(rr, Lr) {
-       try {
-         return await sr.c.getGame(rr, Lr, !0)
-       } catch (tr) {
-         if ((0, sr.d)(tr)) throw tr;
-         return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
-       }
-     }
-     async function Cr(rr) {
- ... (92 more removed lines; see GitHub link above)
+   6377: () => {},
+   7887: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1843-L1991` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L481-L482) · [Before (L1843-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1843-L1991)

```diff
-   6319: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => wr
-     });
-     var pr = tr(72),
-       sr = tr(1534),
-       Kr = tr(1190),
-       Cr = tr(160),
-       br = tr(3199),
-       kr = tr(1764),
-       Sr = tr(26),
-       Rr = tr(2237),
-       Nr = tr(1716),
-       yr = tr(5741),
-       qr = tr(1583),
-       Br = tr(2157),
- ... (133 more removed lines; see GitHub link above)
+   7892: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1993` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/124.js#L484-L486) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/124.js#L1993)

```diff
-   6197: () => {}
+   7900: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   38515: (rr, Lr, tr) => {
+   6381: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L8)

```diff
-     var pr = tr(1218),
+     var qU = yU(1350),
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L10-L12` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L10-L16) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L10-L12)

```diff
-       Kr = tr(72),
-       Cr = tr(5728),
-       br = tr(1423);
+       DU = yU(1721),
+       VU = yU(1812),
+       kU = yU(5414),
+       MU = yU(142),
+       ZU = yU(4347),
+       nU = yU(5430),
+       TU = yU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L16-L17` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L20) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L16-L17)

```diff
-         locked: Lr,
-         children: tr
+         game: oU
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L19-L28` → after: `L22-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L22-L43) · [Before (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L19-L28)

```diff
-       const pr = (0, Kr.useRef)(null),
-         kr = (0, Cr.b)(pr, "y");
-       return (0, br.jsx)("div", {
-         ref: pr,
-         className: sr()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: kr.before,
-           CreateCustomLobbyBodyMoreBelow: kr.after
-         }),
-         "data-pad-ignore": Lr || void 0,
-         children: tr
+       const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         qU = (0, ZU.e)(oU, yU),
+         hU = (0, kU.f)(qU),
+         PU = void 0 !== hU.blurhash;
+       return (0, TU.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
+           loaderType: "Secondary"
+         }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
+           className: RU()("SchematicImage", nU.i, {
+             SchematicImageFadeIn: hU.fadeIn && !PU
+           }),
+           style: (0, nU.h)(hU),
+           children: (0, TU.jsx)(nU.e, {
+             image: hU
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L32-L34` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L47-L49) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L32-L34)

```diff
-   38673: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       showFirstWorldSetupPopup: () => ar
+   6517: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => CU
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L36-L66` → after: `L51-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L51-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L51-L63) · [Before (L36-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L36-L66)

```diff
-     tr(6197), tr(38504);
-     var pr = tr(5780),
-       sr = tr(72),
-       Kr = tr(5741),
-       Cr = tr(1317),
-       br = tr(1583),
-       kr = tr(38515),
-       Sr = tr(6200),
-       Rr = tr(1678),
-       Nr = tr(5079),
-       yr = tr(38513),
-       qr = tr(5778),
-       Br = tr(1423);
- 
-     function ar(rr) {
-       const Lr = {
- ... (15 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(6440),
+       kU = yU(1812),
+       MU = yU(1440),
+       ZU = yU(5004),
+       nU = yU(5142),
+       TU = yU(1721),
+       hU = yU(5013),
+       PU = yU(6519),
+       pU = yU(6527),
+       mU = yU(1548);
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L70-L75` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L67-L71) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L70-L75)

```diff
-         flow: Lr,
-         close: tr,
-         onCreating: br,
-         onCreated: ar,
-         onFailedClosed: er,
-         join: Zr
+         folderName: oU,
+         onTexturePackUpdated: RU,
+         disabled: CU = !1,
+         maxFileSizeMb: wU,
+         packOwner: KU
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L79-L95` → after: `L75-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L75-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L75-L111) · [Before (L79-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L79-L95)

```diff
-       } = (0, Cr.z)(), [wr, xr] = (0, sr.useState)(pr.w), [jr, gr] = (0, sr.useState)(!1), [cr, lr] = (0, sr.useState)(""), fr = (0, Nr.d)();
-       (0, sr.useEffect)((() => {
-         (0, qr.n)()
-       }), []);
-       const ur = rr => ({
-         isEnabled: () => wr.plugins[rr],
-         UH: Lr => {
-           (0, qr.i)({
-             plugin: rr,
-             enabled: Lr
-           }), xr({
-             ...wr,
-             plugins: {
-               ...wr.plugins,
-               [rr]: Lr
-             }
- ... (1 more removed lines; see GitHub link above)
+       } = (0, MU.J)(), [eU, lU] = (0, qU.useState)(!1), [sU, rU] = (0, qU.useState)(null), [aU, OU] = (0, qU.useState)(null), JU = (0, qU.useRef)(null);
+       async function GU(UU) {
+         lU(!0);
+         try {
+           const oU = await (0, ZU.t)(UU);
+           if ("customGame" === KU && (0, nU.i)(oU)) return void rU(FU(nU.b));
+           if (void 0 !== wU) {
+             const UU = JSON.stringify(oU).length / 1048576;
+             if (UU > wU) return void rU(FU("customTexturePack:packTooBig", {
+               size: UU.toFixed(1),
+               max: wU
+             }))
+           }
+           rU(null), OU(null), RU(oU), JU.current = oU,
+             function(UU, oU) {
+               const qU = UU.modelOverrides;
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L99-L142` → after: `L127-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L127-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L127-L164) · [Before (L99-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L99-L142)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, Br.jsx)("div", {
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, Br.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: vr("homePage:myWorld")
-           })
-         }), (0, Br.jsx)(kr.d, {
-           locked: jr,
-           children: (0, Br.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, Br.jsx)(yr.e, {
-               value: wr.defaultGamemode,
-               onChange: rr => {
-                 (0, pr.z)(rr) && rr !== wr.defaultGamemode && ((0, qr.i)({
-                   defaultGamemode: rr
- ... (28 more removed lines; see GitHub link above)
+         className: "CustomTexturePackContainer",
+         children: [(0, mU.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [FU("settingsMenu:customTextureWarning"), ".", (0, mU.jsx)("br", {}), FU("settingsMenu:viewDocumentation"), ":", " ", (0, mU.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), sU && (0, mU.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [FU("general:error"), ": ", sU]
+         }), aU && (0, mU.jsx)("div", {
+           className: "CustomTextureError",
+           children: aU
+         }), (0, mU.jsxs)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L144-L164` → after: `L166-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L166-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L166-L181) · [Before (L144-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L144-L164)

```diff
-           })
-         }), (0, Br.jsxs)("div", {
-           className: "CreateCustomLobbyFooter",
-           children: [(0, Br.jsx)(Rr.j, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: jr,
-             onClick: () => {
-               Lr.requested = !0, gr(!0), br(!0), lr(""), (0, qr.k)(wr), Kr.c.createPersonalWorld(wr).then((rr => {
-                 br(!1);
-                 const pr = ar(rr);
-                 !Lr.closed && fr.current ? (tr(), Zr(rr)) : pr || (0, qr.g)()
-               }), (rr => {
-                 if (console.error("Failed to create personal world:", rr), br(!1), Lr.requested = !1, Lr.closed || !fr.current) return (0, qr.g)(), void er(rr);
-                 lr(rr.message), gr(!1)
-               }))
- ... (5 more removed lines; see GitHub link above)
+           }), !eU && (AU || !oU) && (0, mU.jsxs)(mU.Fragment, {
+             children: [(0, mU.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, mU.jsx)(TU.c, {
+                 name: "up-from-bracket"
+               })
+             }), (0, mU.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: FU((0, pU.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !eU && (0, mU.jsx)(pU.c, {
+             disabled: CU,
+             openFolderPicker: HU,
+             onFiles: UU => {
+               GU(UU)
+             }
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L170` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L187) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L170)

```diff
-   6200: (rr, Lr, tr) => {
+   6527: (UU, oU, yU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L172` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L189-L190) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L172)

```diff
-       d: () => Sr
+       c: () => nU,
+       e: () => ZU
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L174-L182` → after: `L192-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L192-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L192-L204) · [Before (L174-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L174-L182)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(5780),
-       Cr = tr(1317),
-       br = tr(1423);
-     const kr = [...Kr.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function Sr(rr) {
-       const {
+     var qU = yU(68),
+       RU = yU(1799),
+       DU = yU(1440),
+       VU = yU(99),
+       kU = yU(4972),
+       MU = yU(1548);
+ 
+     function ZU() {
+       return !(0, VU.isMobile)()
+     }
+ 
+     function nU(UU) {
+       let {
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L184-L216` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L206-L207) · [Before (L184-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L184-L216)

```diff
-         hideWrapper: tr
-       } = rr, {
-         t: pr
-       } = (0, Cr.z)(), Sr = rr.advancedMode ? kr.map((Lr => [Lr, rr.callbacks[Lr]])) : Kr.l.map((Lr => [Lr, rr.callbacks[Lr]])), Nr = (0, br.jsx)("div", {
-         className: sr()("PluginsGrid", {
-           SectionBody: !tr
-         }),
-         children: Sr.map((rr => {
-           let [tr, pr] = rr;
-           return (0, br.jsx)(Rr, {
-             plugin: tr,
-             callbacks: pr,
-             disabled: Lr
-           }, tr)
-         }))
-       });
- ... (17 more removed lines; see GitHub link above)
+         openFolderPicker: yU,
+         onFiles: VU
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L220` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L211) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L220)

```diff
-       } = (0, Cr.z)(), Sr = tr();
+       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L222-L224` → after: `L213-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L213-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L213-L272) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L222-L224)

```diff
-         className: sr()("PluginCard", {
-           PluginCardEnabled: Sr,
-           PluginCardDisabledForm: Kr
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, MU.jsx)("input", {
+           ref: TU,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(UU) {
+             const oU = Array.from(UU.target.files);
+             UU.target.value = "", VU(oU)
+           }
+         }), ZU() && (0, MU.jsx)(RU.e, {
+           disabled: oU,
+           onClick: yU,
+           children: nU("general:chooseFolder")
+         }), (0, MU.jsx)(RU.e, {
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L231-L244` → after: `L277-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L277-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L277-L295) · [Before (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L231-L244)

```diff
-         children: [(0, br.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, br.jsx)("img", {
-             src: `/textures/games/classic/customGames/${Lr}.png`,
-             alt: Lr
-           })
-         }), (0, br.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, br.jsx)("div", {
-             className: "PluginCardTitle",
-             children: kr(Nr[Lr])
-           }), (0, br.jsx)("div", {
-             className: "PluginCardDescription",
-             children: kr(yr[Lr])
+         children: [(0, PU.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, PU.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, PU.jsx)(DU.c, {
+               className: "SettingsCheckbox",
+               checked: qU,
+               disabled: MU,
+               onChange: () => {}
+             })
+           }), (0, PU.jsxs)("div", {
+             className: "CheckboxText",
+             children: [oU, RU && (0, PU.jsx)("span", {
+               onClick: UU => UU.stopPropagation(),
+               children: (0, PU.jsx)(VU.e, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L246-L248` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L297-L299) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L246-L248)

```diff
-         }), (0, br.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: kr(Sr ? "general:on" : "general:off")
+         }), nU && (0, PU.jsx)("div", {
+           className: "SettingNote",
+           children: nU
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L252-L259` → after: `L303-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L303-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L303-L728) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L252-L259)

```diff
-     const Nr = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+ 
+     function mU(UU) {
+       let {
+         name: oU,
+         onChange: yU,
+         min: RU,
+         max: DU,
+         step: kU,
+         initValue: MU,
+         circleInfoText: nU,
+         format: TU,
+         className: hU,
+         padStep: pU,
+         disabled: mU = !1,
+         selectableMax: CU,
+         cappedNote: wU,
+ ... (410 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L261-L268` → after: `L730-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L730-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L730-L746) · [Before (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L261-L268)

```diff
-       yr = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+       VU = (UU, oU) => {
+         const yU = (0, qU.useRef)(oU);
+         yU.current = oU, (0, qU.useEffect)((() => {
+           if (UU.current) return ((UU, oU) => (RU.set(UU, oU), () => {
+             RU.get(UU) === oU && RU.delete(UU)
+           }))(UU.current, {
+             adjust: UU => {
+               yU.current.adjust(UU)
+             },
+             setFraction: UU => {
+               yU.current.setFraction(UU)
+             },
+             endDrag: () => {
+               yU.current.endDrag()
+             }
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L271` → after: `L749-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L749-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L749-L779) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L271)

```diff
-   38513: (rr, Lr, tr) => {
+   6537: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return VU(UU, oU)
+     }
+ 
+     function RU(UU, oU) {
+       return VU(DU(UU), DU(oU))
+     }
+ 
+     function DU(UU) {
+       var oU, yU, qU, RU, DU;
+       return {
+         textureOverrides: null !== (oU = UU.textureOverrides) && void 0 !== oU ? oU : {},
+         modelOverrides: null !== (yU = UU.modelOverrides) && void 0 !== yU ? yU : {},
+         skyBoxes: null !== (qU = UU.skyBoxes) && void 0 !== qU ? qU : {},
+         customCss: null !== (RU = UU.customCss) && void 0 !== RU ? RU : {
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L273-L274` → after: `L781-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L781-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L781-L788) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L273-L274)

```diff
-       e: () => Sr,
-       i: () => Rr
+       b: () => RU,
+       e: () => qU
+     })
+   },
+   6534: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU,
+       g: () => kU
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L276-L361` → after: `L790-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L790-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/125.js#L790-L803) · [Before (L276-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/125.js#L276-L361)

```diff
-     tr(72);
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(5780),
-       Cr = tr(375),
-       br = tr(1317),
-       kr = tr(1423);
- 
-     function Sr(rr) {
-       let {
-         value: Lr,
-         onChange: tr,
-         showAll: pr,
-         disabled: Sr = !1
-       } = rr;
-       const {
- ... (70 more removed lines; see GitHub link above)
+     var qU = yU(2720),
+       RU = yU(6537);
+     let DU = null;
+ 
+     function VU(UU) {
+       DU = {
+         pack: UU.metaData.id === qU.c ? null : UU
+       }
+     }
+ 
+     function kU(UU) {
+       return !(null === DU || !(0, RU.e)(DU.pack, UU)) && (DU = null, !0)
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L4-L19)

```diff
-   6240: (rr, Lr) => {
-     Lr.d = function(rr, Lr) {
-       if (rr && Lr) {
-         var tr = Array.isArray(Lr) ? Lr : Lr.split(","),
-           pr = rr.name || "",
-           sr = (rr.type || "").toLowerCase(),
-           Kr = sr.replace(/\/.*$/, "");
-         return tr.some((function(rr) {
-           var Lr = rr.trim().toLowerCase();
-           return "." === Lr.charAt(0) ? pr.toLowerCase().endsWith(Lr) : Lr.endsWith("/*") ? Kr === Lr.replace(/\/.*$/, "") : sr === Lr
-         }))
-       }
-       return !0
-     }
-   },
-   6224: (rr, Lr, tr) => {
+   6401: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L21` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L6-L8) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L21)

```diff
-       e: () => qL
+       c: () => TU,
+       d: () => nU,
+       g: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L23-L35` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L10-L17) · [Before (L23-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L23-L35)

```diff
-     var pr = tr(72),
-       sr = tr(6228),
-       Kr = tr.n(sr);
- 
-     function Cr(rr, Lr, tr, pr) {
-       return new(tr || (tr = Promise))((function(sr, Kr) {
-         function Cr(rr) {
-           try {
-             kr(pr.next(rr))
-           } catch (Lr) {
-             Kr(Lr)
-           }
-         }
+     yU(6409);
+     var qU = yU(1440),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1695),
+       kU = (yU(68), yU(5675)),
+       MU = yU(1721),
+       ZU = yU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L37-L52` → after: `L19-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L19-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L19-L51) · [Before (L37-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L37-L52)

```diff
-         function br(rr) {
-           try {
-             kr(pr.throw(rr))
-           } catch (Lr) {
-             Kr(Lr)
-           }
-         }
- 
-         function kr(rr) {
-           var Lr;
-           rr.done ? sr(rr.value) : (Lr = rr.value, Lr instanceof tr ? Lr : new tr((function(rr) {
-             rr(Lr)
-           }))).then(Cr, br)
-         }
-         kr((pr = pr.apply(rr, Lr || [])).next())
-       }))
+     function nU(UU) {
+       let {
+         children: oU,
+         label: yU,
+         className: RU,
+         circleInfoText: kU,
+         disabled: nU,
+         onLabelClick: TU
+       } = UU;
+       const {
+         t: hU
+       } = (0, qU.J)(), PU = (0, ZU.jsxs)("div", {
+         className: DU()("Label", {
+           ClickableLabel: void 0 !== TU
+         }),
+         onClick: TU,
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L55-L60` → after: `L54-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L54-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L54-L65) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L55-L60)

```diff
-     function br(rr, Lr) {
-       var tr, pr, sr, Kr, Cr = {
-         label: 0,
-         sent: function() {
-           if (1 & sr[0]) throw sr[1];
-           return sr[1]
+     function TU(UU) {
+       let {
+         checked: oU,
+         setChecked: yU,
+         disabled: qU = !1
+       } = UU;
+       return (0, ZU.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": qU || void 0,
+         onClick: UU => {
+           qU || yU(!oU)
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L62-L128` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L67-L74) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L62-L128)

```diff
-         trys: [],
-         ops: []
-       };
-       return Kr = {
-         next: br(0),
-         throw: br(1),
-         return: br(2)
-       }, "function" === typeof Symbol && (Kr[Symbol.iterator] = function() {
-         return this
-       }), Kr;
- 
-       function br(br) {
-         return function(kr) {
-           return function(br) {
-             if (tr) throw new TypeError("Generator is already executing.");
-             for (; Kr && (Kr = 0, br[0] && (Cr = 0)), Cr;) try {
- ... (51 more removed lines; see GitHub link above)
+         children: (0, ZU.jsx)(kU.c, {
+           checked: oU,
+           onChange: UU => {
+             yU(UU.target.checked)
+           },
+           disabled: qU
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L132-L151` → after: `L77-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L77-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L77-L98) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L132-L151)

```diff
-     function kr(rr, Lr) {
-       var tr = "function" === typeof Symbol && rr[Symbol.iterator];
-       if (!tr) return rr;
-       var pr, sr, Kr = tr.call(rr),
-         Cr = [];
-       try {
-         for (;
-           (void 0 === Lr || Lr-- > 0) && !(pr = Kr.next()).done;) Cr.push(pr.value)
-       } catch (br) {
-         sr = {
-           error: br
-         }
-       } finally {
-         try {
-           pr && !pr.done && (tr = Kr.return) && tr.call(Kr)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function hU(UU) {
+       let {
+         checked: oU,
+         setChecked: yU,
+         disabled: qU
+       } = UU;
+       return (0, ZU.jsx)("div", {
+         className: DU()("SwitchContainer", {
+           SwitchContainerDisabled: qU
+         }),
+         onClick: () => {
+           qU || yU(!oU)
+         },
+         children: (0, ZU.jsx)(kU.c, {
+           className: "SwitchCheckbox",
+           checked: oU,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L154-L157` → after: `L112-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L112-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L112-L137) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L154-L157)

```diff
-     function Sr(rr, Lr, tr) {
-       if (tr || 2 === arguments.length)
-         for (var pr, sr = 0, Kr = Lr.length; sr < Kr; sr++) !pr && sr in Lr || (pr || (pr = Array.prototype.slice.call(Lr, 0, sr)), pr[sr] = Lr[sr]);
-       return rr.concat(pr || Array.prototype.slice.call(Lr))
+     function ZU(UU) {
+       const {
+         disabled: oU,
+         hideWrapper: yU
+       } = UU, {
+         t: qU
+       } = (0, VU.J)(), ZU = UU.advancedMode ? MU.map((oU => [oU, UU.callbacks[oU]])) : DU.l.map((oU => [oU, UU.callbacks[oU]])), TU = (0, kU.jsx)("div", {
+         className: RU()("PluginsGrid", {
+           SectionBody: !yU
+         }),
+         children: ZU.map((UU => {
+           let [yU, qU] = UU;
+           return (0, kU.jsx)(nU, {
+             plugin: yU,
+             callbacks: qU,
+             disabled: oU
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L244-L254` → after: `L140-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L140-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L140-L166) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L244-L254)

```diff
-     function Nr(rr, Lr) {
-       var tr = function(rr) {
-         var Lr = rr.name;
-         if (Lr && -1 !== Lr.lastIndexOf(".") && !rr.type) {
-           var tr = Lr.split(".").pop().toLowerCase(),
-             pr = Rr.get(tr);
-           pr && Object.defineProperty(rr, "type", {
-             value: pr,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function nU(UU) {
+       let {
+         plugin: oU,
+         callbacks: {
+           isEnabled: yU,
+           KJ: qU
+         },
+         disabled: DU
+       } = UU;
+       const {
+         t: MU
+       } = (0, VU.J)(), ZU = yU();
+       return (0, kU.jsxs)("div", {
+         className: RU()("PluginCard", {
+           PluginCardEnabled: ZU,
+           PluginCardDisabledForm: DU
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L256-L268` → after: `L168-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L168-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L168-L181) · [Before (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L256-L268)

```diff
-         }
-         return rr
-       }(rr);
-       if ("string" !== typeof tr.path) {
-         var pr = rr.webkitRelativePath;
-         Object.defineProperty(tr, "path", {
-           value: "string" === typeof Lr ? Lr : "string" === typeof pr && pr.length > 0 ? pr : rr.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return tr
+         }), (0, kU.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, kU.jsx)("div", {
+             className: "PluginCardTitle",
+             children: MU(TU[oU])
+           }), (0, kU.jsx)("div", {
+             className: "PluginCardDescription",
+             children: MU(hU[oU])
+           })]
+         }), (0, kU.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: MU(ZU ? "general:on" : "general:off")
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L270` → after: `L183-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L183-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L183-L210) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L270)

```diff
-     var yr = [".DS_Store", "Thumbs.db"];
+     const TU = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       hU = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L273` → after: `L213-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L213-L227) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L273)

```diff
-       return "object" === typeof rr && null !== rr
+       let {
+         textKey: oU,
+         allowed: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, DU.J)();
+       return (0, kU.jsxs)("li", {
+         className: RU()("PolicyListItem", yU ? "Allowed" : "NotAllowed"),
+         children: [(0, kU.jsx)(VU.c, {
+           name: yU ? "check" : "x"
+         }), (0, kU.jsx)("span", {
+           children: qU(oU)
+         })]
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L277-L279` → after: `L231-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L231-L244) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L277-L279)

```diff
-       return vr(rr.target.files).map((function(rr) {
-         return Nr(rr)
-       }))
+       let {
+         allowed: oU,
+         notAllowed: yU
+       } = UU;
+       return (0, kU.jsxs)("ul", {
+         className: "PolicyList",
+         children: [oU.map((UU => (0, kU.jsx)(MU, {
+           textKey: UU,
+           allowed: !0
+         }, UU))), yU.map((UU => (0, kU.jsx)(MU, {
+           textKey: UU,
+           allowed: !1
+         }, UU)))]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L283-L296` → after: `L267-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L267-L269) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L283-L296)

```diff
-       return Cr(this, void 0, void 0, (function() {
-         return br(this, (function(Lr) {
-           switch (Lr.label) {
-             case 0:
-               return [4, Promise.all(rr.map((function(rr) {
-                 return rr.getFile()
-               })))];
-             case 1:
-               return [2, Lr.sent().map((function(rr) {
-                 return Nr(rr)
-               }))]
-           }
-         }))
-       }))
+       return (0, VU.createPortal)((0, mU.jsx)(TU.c, {
+         ...UU
+       }), document.body)
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L299-L316` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L274-L295) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L299-L316)

```diff
-     function er(rr, Lr) {
-       return Cr(this, void 0, void 0, (function() {
-         var tr;
-         return br(this, (function(pr) {
-           switch (pr.label) {
-             case 0:
-               return rr.items ? (tr = vr(rr.items).filter((function(rr) {
-                 return "file" === rr.kind
-               })), "drop" !== Lr ? [2, tr] : [4, Promise.all(tr.map(wr))]) : [3, 2];
-             case 1:
-               return [2, Zr(xr(pr.sent()))];
-             case 2:
-               return [2, Zr(vr(rr.files).map((function(rr) {
-                 return Nr(rr)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function FU(UU) {
+       let {
+         onScrolledToEnd: oU
+       } = UU;
+       const yU = (0, qU.useRef)(null),
+         {
+           after: RU
+         } = (0, PU.g)(yU, "y");
+       return (0, qU.useEffect)((() => {
+         RU || null === oU || void 0 === oU || oU()
+       }), [RU, oU]), (0, mU.jsx)("div", {
+         ref: yU,
+         className: DU()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: RU
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L320-L322` → after: `L299-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L299-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L299-L343) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L320-L322)

```diff
-       return rr.filter((function(rr) {
-         return -1 === yr.indexOf(rr.name)
-       }))
+       let {
+         onAnswer: oU
+       } = UU;
+       const [yU, RU] = (0, qU.useState)(!1), [DU, VU] = (0, qU.useState)(!1), kU = (0, qU.useCallback)((() => {
+         VU(!0)
+       }), []);
+       return (0, mU.jsx)(CU, {
+         close: () => {
+           oU(!1)
+         },
+         disableExitButton: !0,
+         body: (0, mU.jsxs)(TU.g, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L325-L331` → after: `L346-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L346-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L346-L369) · [Before (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L325-L331)

```diff
-     function vr(rr) {
-       if (null === rr) return [];
-       for (var Lr = [], tr = 0; tr < rr.length; tr++) {
-         var pr = rr[tr];
-         Lr.push(pr)
-       }
-       return Lr
+     function lU() {
+       const {
+         t: UU
+       } = (0, MU.J)(), [oU, yU] = (0, qU.useState)(!1);
+       return (0, mU.jsxs)(mU.Fragment, {
+         children: [(0, mU.jsxs)(hU.S, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             yU(!0)
+           },
+           children: [(0, mU.jsx)(nU.c, {
+             name: "shield-halved"
+           }), " ", UU("worldBuilder:publishingPolicy")]
+         }), oU && (0, mU.jsx)(CU, {
+           close: () => {
+             yU(!1)
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L335-L337` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L399-L428) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L335-L337)

```diff
-       if ("function" !== typeof rr.webkitGetAsEntry) return jr(rr);
-       var Lr = rr.webkitGetAsEntry();
-       return Lr && Lr.isDirectory ? cr(Lr) : jr(rr)
+       let {
+         icon: oU,
+         title: yU,
+         disabled: qU,
+         children: RU
+       } = UU;
+       return (0, eU.jsxs)("div", {
+         className: PU()("ManageCard", {
+           ManageCardDisabled: qU
+         }),
+         children: [(0, eU.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, eU.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, eU.jsx)(nU.c, {
+               name: oU
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L341-L343` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L432-L446) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L341-L343)

```diff
-       return rr.reduce((function(rr, Lr) {
-         return Sr(Sr([], kr(rr), !1), kr(Array.isArray(Lr) ? xr(Lr) : [Lr]), !1)
-       }), [])
+       let {
+         label: oU,
+         caption: yU,
+         children: qU
+       } = UU;
+       return (0, eU.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, eU.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: oU
+         }), qU, yU && (0, eU.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: yU
+         })]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L347-L350` → after: `L450-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L450-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L450-L473) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L347-L350)

```diff
-       var Lr = rr.getAsFile();
-       if (!Lr) return Promise.reject("".concat(rr, " is not a File"));
-       var tr = Nr(Lr);
-       return Promise.resolve(tr)
+       let {
+         label: oU,
+         caption: yU,
+         disabled: qU,
+         children: RU
+       } = UU;
+       return (0, eU.jsxs)("div", {
+         className: PU()("ManageField", {
+           ManageFieldDisabled: qU
+         }),
+         children: [(0, eU.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, eU.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: oU
+           }), (0, eU.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L354-L356` → after: `L477-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L477-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L477-L674) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L354-L356)

```diff
-       return Cr(this, void 0, void 0, (function() {
-         return br(this, (function(Lr) {
-           return [2, rr.isDirectory ? cr(rr) : lr(rr)]
+       var oU, yU;
+       let {
+         schematicData: qU,
+         updateSchematicData: RU,
+         publishFormEnabled: DU,
+         formEnabled: VU
+       } = UU;
+       const {
+         t: MU
+       } = (0, kU.J)(), ZU = !DU, nU = {
+         tpRequests: {
+           isEnabled: () => !qU.disableTpRequests,
+           KJ: UU => RU("disableTpRequests", !UU)
+         },
+         spawnProtection: {
+           isEnabled: () => !qU.disableSpawnProtection,
+ ... (182 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L358` → after: `L676-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L676-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L676-L703) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L358)

```diff
-       }))
+       }(UU), yU = await
+       function(UU) {
+         return new Promise(((oU, yU) => {
+           const qU = new Image;
+           qU.onload = () => oU(qU), qU.onerror = () => yU(new Error("Failed to load image")), qU.src = UU
+         }))
+       }(oU);
+       if (yU.naturalHeight > yU.naturalWidth) throw new gU;
+       const qU = 1024 * zU,
+         {
+           dataUrl: RU,
+           finalQuality: DU
+         } = function(UU, oU) {
+           const yU = document.createElement("canvas");
+           yU.width = UU.naturalWidth, yU.height = UU.naturalHeight, yU.getContext("2d").drawImage(UU, 0, 0);
+           let qU = .92,
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L362-L390` → after: `L709-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L709-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L709-L811) · [Before (L362-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L362-L390)

```diff
-       var Lr = rr.createReader();
-       return new Promise((function(rr, tr) {
-         var pr = [];
-         ! function sr() {
-           var Kr = this;
-           Lr.readEntries((function(Lr) {
-             return Cr(Kr, void 0, void 0, (function() {
-               var Kr, Cr, kr;
-               return br(this, (function(br) {
-                 switch (br.label) {
-                   case 0:
-                     if (Lr.length) return [3, 5];
-                     br.label = 1;
-                   case 1:
-                     return br.trys.push([1, 3, , 4]), [4, Promise.all(pr)];
-                   case 2:
- ... (13 more removed lines; see GitHub link above)
+       var oU;
+       let {
+         schematicId: yU,
+         hasReadUploadPolicy: RU,
+         onPolicyValidationError: MU,
+         onThumbnailReady: ZU
+       } = UU;
+       const {
+         t: hU
+       } = (0, kU.J)(), [pU, mU] = (0, qU.useState)(null), [CU, wU] = (0, qU.useState)(""), [KU, FU] = (0, qU.useState)(""), [lU, sU] = (0, qU.useState)(!0), [rU, aU] = (0, qU.useState)(!1), OU = (0, qU.useRef)(!1), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(!1 … [truncated]
+         getRootProps: NU,
+         getInputProps: zU,
+         isDragActive: vU
+       } = (0, HU.e)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+ ... (87 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L392-L394` → after: `L813-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L813-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L813-L853) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L392-L394)

```diff
-           }))
-         }()
-       }))
+           },
+           maxLength: TU.k
+         }), uU && (0, eU.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: hU("thumbnail:nameRequired", {
+             min: TU.n,
+             max: TU.k
+           })
+         }), (0, eU.jsxs)("label", {
+           className: "ThumbnailUploadCheckbox",
+           children: [(0, eU.jsx)("input", {
+             type: "checkbox",
+             checked: lU,
+             onChange: UU => {
+               sU(UU.target.checked)
+             }
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L398-L409` → after: `L858-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L858-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L858-L960) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L398-L409)

```diff
-       return Cr(this, void 0, void 0, (function() {
-         return br(this, (function(Lr) {
-           return [2, new Promise((function(Lr, tr) {
-             rr.file((function(tr) {
-               var pr = Nr(tr, rr.fullPath);
-               Lr(pr)
-             }), (function(rr) {
-               tr(rr)
-             }))
-           }))]
-         }))
-       }))
+       let {
+         schematicId: oU,
+         ownedThumbnailCount: yU,
+         onClose: RU,
+         onThumbnailReady: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, kU.J)(), {
+         userContext: ZU
+       } = (0, QU.c)(), [hU, pU] = (0, qU.useState)(!1), [mU, CU] = (0, qU.useState)(!1), [wU, KU] = (0, qU.useState)(!1), FU = (0, qU.useRef)(), {
+         loading: lU,
+         eligibility: sU
+       } = (0, xU.c)(), rU = (0, xU.d)();
+       (0, qU.useEffect)((() => () => {
+         clearTimeout(FU.current)
+ ... (87 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L414-L420` → after: `L964-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L964-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L964-L1004) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L414-L420)

```diff
-       return function(rr) {
-         if (Array.isArray(rr)) return nr(rr)
-       }(rr) || function(rr) {
-         if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
-       }(rr) || ir(rr) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         imageUrl: oU,
+         thumbnailName: yU,
+         onClose: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, kU.J)();
+       return (0, eU.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, eU.jsx)("div", {
+           className: "ThumbnailDeleteConfirmTitle",
+           children: RU("thumbnail:deleteThumbnail")
+         }), (0, eU.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== oU && (0, eU.jsx)("img", {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L423-L431` → after: `L1046-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1046-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1046-L1068) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L423-L431)

```diff
-     function Hr(rr, Lr) {
-       var tr = Object.keys(rr);
-       if (Object.getOwnPropertySymbols) {
-         var pr = Object.getOwnPropertySymbols(rr);
-         Lr && (pr = pr.filter((function(Lr) {
-           return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
-         }))), tr.push.apply(tr, pr)
-       }
-       return tr
+     function EU(UU) {
+       let {
+         rejectedThumbnails: oU,
+         isAcknowledging: yU,
+         onAcknowledge: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, kU.J)();
+       return (0, eU.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, eU.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: RU("thumbnail:rejectedByModerators")
+         }), oU.map((UU => (0, eU.jsx)(WU, {
+           rejected: UU
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L435-L443` → after: `L1072-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1072-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1072-L1119) · [Before (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L435-L443)

```diff
-       for (var Lr = 1; Lr < arguments.length; Lr++) {
-         var tr = null != arguments[Lr] ? arguments[Lr] : {};
-         Lr % 2 ? Hr(Object(tr), !0).forEach((function(Lr) {
-           Yr(rr, Lr, tr[Lr])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Hr(Object(tr)).forEach((function(Lr) {
-           Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
-         }))
-       }
-       return rr
+       var oU;
+       let {
+         rejected: {
+           thumbnail: yU,
+           rejection: qU
+         }
+       } = UU;
+       const {
+         t: RU
+       } = (0, kU.J)(), DU = null !== (oU = (0, dU.e)(XU, qU.policyId)) && void 0 !== oU ? oU : XU["custom-game-bad-thumbnail"], VU = new Date(qU.at).toLocaleDateString();
+       return (0, eU.jsxs)("div", {
+         className: "RejectedThumbnail",
+         children: [(0, eU.jsxs)("div", {
+           className: "RejectedThumbnailImage",
+           children: [null !== yU.preview && (0, eU.jsx)("img", {
+             src: yU.preview,
+ ... (32 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L446-L452` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1123-L1124) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L446-L452)

```diff
-     function Yr(rr, Lr, tr) {
-       return Lr in rr ? Object.defineProperty(rr, Lr, {
-         value: tr,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : rr[Lr] = tr, rr
+     function iU(UU) {
+       return null !== UU.preview ? UU.preview : UU.approved ? `${cU.clientSideServerUrls.s3Url}/${(0,JU.h)(UU.id)}` : null
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L455-L478` → after: `L1127-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1127-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1127-L1132) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L455-L478)

```diff
-     function Fr(rr, Lr) {
-       return function(rr) {
-         if (Array.isArray(rr)) return rr
-       }(rr) || function(rr, Lr) {
-         var tr = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
-         if (null == tr) return;
-         var pr, sr, Kr = [],
-           Cr = !0,
-           br = !1;
-         try {
-           for (tr = tr.call(rr); !(Cr = (pr = tr.next()).done) && (Kr.push(pr.value), !Lr || Kr.length !== Lr); Cr = !0);
-         } catch (kr) {
-           br = !0, sr = kr
-         } finally {
-           try {
-             Cr || null == tr.return || tr.return()
- ... (8 more removed lines; see GitHub link above)
+     function fU(UU) {
+       return null !== UU.pendingKey ? {
+         pendingKey: UU.pendingKey
+       } : {
+         thumbnailId: UU.id
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L481-L485` → after: `L1135-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1135-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1135-L1182) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L481-L485)

```diff
-     function ir(rr, Lr) {
-       if (rr) {
-         if ("string" === typeof rr) return nr(rr, Lr);
-         var tr = Object.prototype.toString.call(rr).slice(8, -1);
-         return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? nr(rr, Lr) : void 0
+     function Uo(UU) {
+       var oU, yU;
+       let {
+         schematicData: VU,
+         updateSchematicData: ZU,
+         publishFormEnabled: TU,
+         onClose: hU
+       } = UU;
+       const {
+         t: pU
+       } = (0, kU.J)(), {
+         userContext: mU,
+         isUserContextUpdating: CU
+       } = (0, QU.c)(), wU = (0, YU.e)(), [KU, FU] = (0, qU.useState)([]), [lU, sU] = (0, qU.useState)([]), [rU, aU] = (0, qU.useState)(!0), [OU, JU] = (0, qU.useState)(!1), [HU, bU] = (0, qU.useState)(null !== (oU = VU.customThumbnailId) && void 0 !== oU ? oU : null), [xU, NU] =  … [truncated]
+ 
+       function BU(UU, oU) {
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L489-L521` → after: `L1185-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1185-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1185-L1202) · [Before (L489-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L489-L521)

```diff
-     function nr(rr, Lr) {
-       (null == Lr || Lr > rr.length) && (Lr = rr.length);
-       for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
-       return pr
-     }
-     var Dr = "file-invalid-type",
-       Tr = "file-too-large",
-       Jr = "file-too-small",
-       Wr = "too-many-files",
-       Pr = function(rr) {
-         rr = Array.isArray(rr) && 1 === rr.length ? rr[0] : rr;
-         var Lr = Array.isArray(rr) ? "one of ".concat(rr.join(", ")) : rr;
-         return {
-           code: Dr,
-           message: "File type must be ".concat(Lr)
-         }
- ... (17 more removed lines; see GitHub link above)
+       function XU() {
+         vU.current = Date.now(), gU.current = null;
+         const UU = tU.current;
+         tU.current = null, BU({
+           text: pU("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), GU.b.setSchematicThumbnail(mU, VU.schematicId, UU).then((() => {
+           wU.current && (BU({
+             text: pU("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), zU.current = UU, ZU("customThumbnailId", UU), ZU("customThumbnailBlurhash", void 0), ZU("customThumbnailVariants", void 0))
+         })).catch((UU => {
+           wU.current && (BU({
+             text: UU.errorMessageForUser ? pU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : pU("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), bU(zU.current))
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L523-L525` → after: `L1204-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1204-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1204-L1361) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L523-L525)

```diff
-     function dr(rr, Lr) {
-       var tr = "application/x-moz-file" === rr.type || (0, fr.d)(rr, Lr);
-       return [tr, tr ? null : Pr(Lr)]
+       function WU(UU) {
+         bU(UU), tU.current = UU;
+         const oU = Date.now() - vU.current;
+         oU >= 1e3 ? XU() : (BU({
+           text: pU("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), gU.current || (gU.current = setTimeout((() => {
+           XU()
+         }), 1e3 - oU)))
+       }
+       return (0, qU.useEffect)((() => {
+         !1 === CU && dU()
+       }), [CU, dU]), (0, eU.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, eU.jsxs)("div", {
+           className: "SectionTitle",
+ ... (142 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L528-L536` → after: `L1368-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1368-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1368-L1424) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L528-L536)

```diff
-     function Ir(rr, Lr, tr) {
-       if (Xr(rr.size))
-         if (Xr(Lr) && Xr(tr)) {
-           if (rr.size > tr) return [!1, or(tr)];
-           if (rr.size < Lr) return [!1, Or(Lr)]
-         } else {
-           if (Xr(Lr) && rr.size < Lr) return [!1, Or(Lr)];
-           if (Xr(tr) && rr.size > tr) return [!1, or(tr)]
-         } return [!0, null]
+     function Do(UU) {
+       let {
+         schematicData: oU,
+         setTexturePack: yU,
+         initializeTexturePack: RU,
+         publishFormEnabled: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, kU.J)(), [MU, ZU] = (0, qU.useState)(null), [nU, TU] = (0, qU.useState)(null), [hU, pU] = (0, qU.useState)(!1), mU = (0, YU.e)(), CU = DU && !hU, wU = oU.customTexturePackKey;
+ 
+       function KU(UU) {
+         var oU;
+         ZU(UU.metaData.id), TU(null !== (oU = UU.metaData.fromFolderName) && void 0 !== oU ? oU : null), (UU.metaData.id !== oo.r.CUSTOM || UU.metaData.fromFolderName) && yU(UU)
+       }
+       return (0, qU.useEffect)((() => {
+ ... (41 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L540` → after: `L1429-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1429-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1429-L1467) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L540)

```diff
-       return void 0 !== rr && null !== rr
+       var oU;
+       let {
+         gameCategory: yU,
+         setGameCategory: qU,
+         disabled: RU
+       } = UU;
+       const VU = null !== (oU = (0, pU.rb)(yU)) && void 0 !== oU ? oU : "other";
+       return (0, eU.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, eU.jsx)(wU.d, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: RU,
+           children: (0, eU.jsx)(KU.c, {
+             options: pU.hb.map((UU => ({
+               value: UU,
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L544` → after: `L1472-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1472-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1472-L1537) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L544)

```diff
-       return "function" === typeof rr.isPropagationStopped ? rr.isPropagationStopped() : "undefined" !== typeof rr.cancelBubble && rr.cancelBubble
+       let {
+         editor: oU,
+         onClose: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, kU.J)(), {
+         schematicData: RU,
+         updateSchematicData: DU,
+         publishFormEnabled: MU,
+         formEnabled: ZU
+       } = oU;
+       return (0, eU.jsxs)(eU.Fragment, {
+         children: [(0, eU.jsxs)(lU, {
+           icon: "pen-to-square",
+           title: qU("worldBuilder:basicsSection"),
+ ... (50 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L548-L550` → after: `L1541-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1541-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1541-L1579) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L548-L550)

```diff
-       return rr.dataTransfer ? Array.prototype.some.call(rr.dataTransfer.types, (function(rr) {
-         return "Files" === rr || "application/x-moz-file" === rr
-       })) : !!rr.target && !!rr.target.files
+       let {
+         editor: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, kU.J)(), {
+         schematicData: qU,
+         formEnabled: RU,
+         hasUnsavedChanges: VU,
+         publishSuspendedUntil: TU
+       } = oU, hU = (0, xU.e)(), PU = !0 === qU.gamePublished ? TU : null, pU = RU && VU && null === PU;
+       return (0, eU.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== PU && (0, eU.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: hU(PU)
+ ... (23 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L554-L555` → after: `L1583-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1583-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1583-L1592) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L554-L555)

```diff
-       rr.preventDefault()
-     }
+       let {
+         schematic: oU,
+         onSchematicUpdate: yU,
+         onClose: RU,
+         inSourceWorld: VU,
+         presetGameCategory: MU
+       } = UU;
+       const {
+         t: ZU
+       } = (0, kU.J)();
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L557-L563` → after: `L1594-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1594-L1595) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L557-L563)

```diff
-     function Gr() {
-       for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
-       return function(rr) {
-         for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
-         return Lr.some((function(Lr) {
-           return !Mr(rr) && Lr && Lr.apply(void 0, [rr].concat(pr)), Mr(rr)
-         }))
+       function nU() {
+         null === RU || void 0 === RU || RU()
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L568` → after: `L1629-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1629-L1647) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L568)

```diff
-       return "audio/*" === rr || "video/*" === rr || "image/*" === rr || "text/*" === rr || /\w+\/[-+.\w]+/g.test(rr)
+       let {
+         schematic: oU,
+         onSchematicUpdate: yU,
+         onClose: qU,
+         inSourceWorld: DU,
+         presetGameCategory: VU
+       } = UU;
+       RU.NotificationProvider.showCustomPopup({
+         body: UU => (0, eU.jsx)(To, {
+           schematic: oU,
+           onSchematicUpdate: yU,
+           onClose: UU,
+           inSourceWorld: DU,
+           presetGameCategory: VU
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L572` → after: `L1666-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1666-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1666-L1731) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(rr)
+       let {
+         editor: oU,
+         className: yU,
+         publishRefusal: qU = null
+       } = UU;
+       const {
+         t: PU
+       } = (0, DU.J)(), {
+         schematicData: pU,
+         formEnabled: mU,
+         publishFormEnabled: CU,
+         publishSuspendedUntil: wU
+       } = oU, KU = !mU || !CU, FU = (0, TU.e)();
+       return (0, hU.jsxs)("div", {
+         className: RU()("PublishButtonContainer", yU),
+         children: [oU.canEditSourceWorld && (0, hU.jsxs)(kU.e, {
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L574-L586` → after: `L1733-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1733-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1733-L1757) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L574-L586)

```diff
-     var zr = ["children"],
-       Ur = ["open"],
-       rL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       LL = ["refKey", "onChange", "onClick"];
- 
-     function tL(rr) {
-       return function(rr) {
-         if (Array.isArray(rr)) return KL(rr)
-       }(rr) || function(rr) {
-         if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
-       }(rr) || sL(rr) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   6475: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => VU,
+       d: () => DU
+     });
+     var qU = yU(1449),
+       RU = yU(1860);
+     async function DU(UU, oU) {
+       try {
+         return await RU.b.getGame(UU, oU, !0)
+       } catch (yU) {
+         if ((0, RU.d)(yU)) throw yU;
+         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
+       }
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L589-L606` → after: `L1771-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1771-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1771-L1796) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L589-L606)

```diff
-     function pL(rr, Lr) {
-       return function(rr) {
-         if (Array.isArray(rr)) return rr
-       }(rr) || function(rr, Lr) {
-         var tr = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
-         if (null == tr) return;
-         var pr, sr, Kr = [],
-           Cr = !0,
-           br = !1;
-         try {
-           for (tr = tr.call(rr); !(Cr = (pr = tr.next()).done) && (Kr.push(pr.value), !Lr || Kr.length !== Lr); Cr = !0);
-         } catch (kr) {
-           br = !0, sr = kr
-         } finally {
-           try {
-             Cr || null == tr.return || tr.return()
- ... (2 more removed lines; see GitHub link above)
+     function kU() {
+       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: oU
+       } = (0, VU.c)(), [yU, DU] = (0, qU.useState)((() => ({
+         loading: UU && oU.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, qU.useEffect)((() => {
+           if (!UU || !oU.isLoggedIn()) return void DU({
+             loading: !1,
+             eligibility: null
+           });
+           let yU = !1;
+           return RU.b.getCreatorEligibility(oU).then((UU => {
+             yU || DU({
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L609-L612` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1810) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L609-L612)

```diff
-         return Kr
-       }(rr, Lr) || sL(rr, Lr) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L615-L620` → after: `L1813-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1813-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1813-L1823) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L615-L620)

```diff
-     function sL(rr, Lr) {
-       if (rr) {
-         if ("string" === typeof rr) return KL(rr, Lr);
-         var tr = Object.prototype.toString.call(rr).slice(8, -1);
-         return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? KL(rr, Lr) : void 0
-       }
+     function MU() {
+       const {
+         t: UU,
+         selectedLanguage: oU
+       } = (0, DU.J)();
+       return (yU, qU) => UU(yU, {
+         date: (0, DU.d)(oU.code, yU, qU, {
+           dateStyle: "medium",
+           timeStyle: "short"
+         })
+       })
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L623-L626` → after: `L1826-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1826-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1826-L1840) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L623-L626)

```diff
-     function KL(rr, Lr) {
-       (null == Lr || Lr > rr.length) && (Lr = rr.length);
-       for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
-       return pr
+     function ZU() {
+       const {
+         t: UU,
+         selectedLanguage: oU
+       } = (0, DU.J)();
+       return yU => {
+         const qU = "worldBuilder:publishSuspended";
+         return UU(qU, {
+           date: (0, DU.d)(oU.code, qU, yU, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+         })
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L630-L635` → after: `L1864-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1864-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1864-L1885) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L630-L635)

```diff
-       var tr = Object.keys(rr);
-       if (Object.getOwnPropertySymbols) {
-         var pr = Object.getOwnPropertySymbols(rr);
-         Lr && (pr = pr.filter((function(Lr) {
-           return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
-         }))), tr.push.apply(tr, pr)
+       return {
+         schematicId: UU.schematicId,
+         name: UU.name,
+         description: UU.description,
+         gamePublished: oU,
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

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L641-L650` → after: `L1890-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1890-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1890-L1902) · [Before (L641-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L641-L650)

```diff
-       for (var Lr = 1; Lr < arguments.length; Lr++) {
-         var tr = null != arguments[Lr] ? arguments[Lr] : {};
-         Lr % 2 ? CL(Object(tr), !0).forEach((function(Lr) {
-           kL(rr, Lr, tr[Lr])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : CL(Object(tr)).forEach((function(Lr) {
-           Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
-         }))
-       }
-       return rr
-     }
+       var oU, yU;
+       let {
+         onNavigateAway: FU,
+         inSourceWorld: eU = !1,
+         canManage: lU = !0,
+         presetGameCategory: sU = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: rU
+       } = (0, mU.c)(), aU = (0, CU.useNavigatePreserveSearch)(), [OU, JU] = (0, qU.useState)({
+         ...UU,
+         gameCategory: null !== sU && void 0 !== sU ? sU : UU.gameCategory
+       }), [GU, YU] = (0, qU.useState)("Enter"), [QU, AU] = (0, qU.useState)(void 0), [HU, bU] = (0, qU.useState)(!1), xU = (0, qU.useRef)(KU(UU, UU.gamePublished)), NU = (0, qU.useRef)(void 0), zU = "Enter" === GU, vU = null !== (oU = null === (yU = (0, wU.c)(lU).eligibility) ||  … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L652-L659` → after: `L1904-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1904-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1904-L1912) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L652-L659)

```diff
-     function kL(rr, Lr, tr) {
-       return Lr in rr ? Object.defineProperty(rr, Lr, {
-         value: tr,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : rr[Lr] = tr, rr
-     }
+       function LU(UU, oU) {
+         JU((yU => ({
+           ...yU,
+           [UU]: oU
+         })))
+       }
+       const IU = (0, qU.useCallback)((UU => {
+         NU.current = UU, AU(UU)
+       }), []);
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L661-L672` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1914-L1915) · [Before (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L661-L672)

```diff
-     function SL(rr, Lr) {
-       if (null == rr) return {};
-       var tr, pr, sr = function(rr, Lr) {
-         if (null == rr) return {};
-         var tr, pr, sr = {},
-           Kr = Object.keys(rr);
-         for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || (sr[tr] = rr[tr]);
-         return sr
-       }(rr, Lr);
-       if (Object.getOwnPropertySymbols) {
-         var Kr = Object.getOwnPropertySymbols(rr);
-         for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
+       function BU() {
+         return (0, MU.w)((0, DU.u)(OU.schematicId), OU)
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L753-L889` → after: `L1918-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1918-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1918-L1967) · [Before (L753-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L753-L889)

```diff
-     function qL() {
-       var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         Lr = bL(bL({}, NL), rr),
-         tr = Lr.accept,
-         sr = Lr.disabled,
-         Kr = Lr.getFilesFromEvent,
-         Cr = Lr.maxSize,
-         br = Lr.minSize,
-         kr = Lr.multiple,
-         Sr = Lr.maxFiles,
-         Rr = Lr.onDragEnter,
-         Nr = Lr.onDragLeave,
-         yr = Lr.onDragOver,
-         qr = Lr.onDrop,
-         Br = Lr.onDropAccepted,
-         ar = Lr.onDropRejected,
- ... (121 more removed lines; see GitHub link above)
+       function jU(UU, oU) {
+         YU("Loading");
+         const yU = KU(OU, UU),
+           qU = QU !== NU.current ? QU : void 0;
+         TU.b.updateSchematic(rU, yU, qU, oU).then((oU => {
+           let {
+             customTexturePackKey: qU
+           } = oU;
+           YU("Success"), LU("customTexturePackKey", qU), xU.current = yU, NU.current = void 0, AU(void 0), !UU || OU.gamePublished || FU || pU.g.showGamePublished(OU.name, BU()), setTimeout((() => {
+             LU("gamePublished", UU), YU("Enter")
+           }), 1e3)
+         })).catch((UU => {
+           if (UU instanceof VU.b && UU.errorMessageForUser === kU.B && void 0 === oU) return YU("Enter"), void bU(!0);
+           var yU;
+           (console.error("Failed to save schematic:", UU), YU("Error"), UU instanceof VU.b && UU.errorMessageForUser) && PU.NotificationProvider.showAlertPopup({
+             title: "worldBuilder:changesNotSaved",
+ ... (34 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1006-L1007` → after: `L1970-L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1970-L1972) · [Before (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L1006-L1007)

```diff
-         HL = function(rr) {
-           return gr ? null : uL(rr)
+         askingPublishingPolicy: HU,
+         answerPublishingPolicy: function(UU) {
+           bU(!1), UU && jU(!0, kU.E)
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1009-L1013` → after: `L1974-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1974-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1974-L1983) · [Before (L1009-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L1009-L1013)

```diff
-         EL = function(rr) {
-           return cr ? null : uL(rr)
-         },
-         YL = function(rr) {
-           lr && rr.stopPropagation()
+         editSourceWorld: function() {
+           YU("Loading"), hU.d.getSourceWorld(OU.schematicId).then((UU => {
+             nU.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, ZU.m)("other"), aU((0, RU.d)("classic", UU)), null === FU || void 0 === FU || FU()
+           })).catch((UU => {
+             console.error("Failed to get source world:", UU), YU("Error"), setTimeout((() => {
+               YU("Enter")
+             }), 1e3)
+           }))
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1015-L1111` → after: `L1985-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1985-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1985-L1989) · [Before (L1015-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L1015-L1111)

```diff
-         FL = (0, pr.useMemo)((function() {
-           return function() {
-             var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-               Lr = rr.refKey,
-               tr = void 0 === Lr ? "ref" : Lr,
-               pr = rr.role,
-               Kr = rr.onKeyDown,
-               Cr = rr.onFocus,
-               br = rr.onBlur,
-               kr = rr.onClick,
-               Sr = rr.onDragEnter,
-               Rr = rr.onDragOver,
-               Nr = rr.onDragLeave,
-               yr = rr.onDrop,
-               qr = SL(rr, rL);
-             return bL(bL(kL({
- ... (81 more removed lines; see GitHub link above)
+         playGame: function() {
+           nU.gameBridge.send("leaveGame", {
+             reloadPath: "/"
+           }), aU(BU()), null === FU || void 0 === FU || FU()
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1114-L1116` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/126.js#L1992-L1993) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/126.js#L1114-L1116)

```diff
- 
-     function aL() {}
-   }
+   },
+   6409: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L80` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/127.js#L4-L63) · [Before (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/127.js#L4-L80)

```diff
-   6271: (rr, Lr, tr) => {
-     function pr(rr) {
-       return pr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
-         return typeof rr
-       } : function(rr) {
-         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
-       }, pr(rr)
-     }
-     Object.defineProperty(Lr, "__esModule", {
-       value: !0
-     }), Lr.default = void 0;
-     var sr = Nr(tr(1218)),
-       Kr = function(rr, Lr) {
-         if (!Lr && rr && rr.__esModule) return rr;
-         if (null === rr || "object" !== pr(rr) && "function" !== typeof rr) return {
-           default: rr
- ... (61 more removed lines; see GitHub link above)
+   39072: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(68),
+       VU = yU(5951),
+       kU = yU(1548);
+ 
+     function MU(UU) {
+       let {
+         locked: oU,
+         children: yU
+       } = UU;
+       const qU = (0, DU.useRef)(null),
+ ... (44 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L82-L218` → after: `L65-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L65-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/127.js#L65-L93) · [Before (L82-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/127.js#L82-L218)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var Kr, Cr = !0,
-         br = !1;
-       return {
-         s: function() {
-           tr = tr.call(rr)
-         },
-         n: function() {
-           var rr = tr.next();
-           return Cr = rr.done, rr
-         },
-         e: function(rr) {
-           br = !0, Kr = rr
-         },
-         f: function() {
- ... (121 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function CU(UU) {
+       let {
+         flow: oU,
+         close: yU,
+         onCreating: kU,
+         onCreated: mU,
+         onFailedClosed: CU,
+         join: wU
+       } = UU;
+       const {
+         t: KU
+       } = (0, VU.J)(), [FU, eU] = (0, RU.useState)(qU.u), [lU, sU] = (0, RU.useState)(!1), [rU, aU] = (0, RU.useState)(""), OU = (0, TU.e)();
+       (0, RU.useEffect)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L644` → after: `L97-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L97-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/127.js#L97-L259) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/127.js#L644)

```diff
-         return rr
+       });
+       return (0, pU.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, pU.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, pU.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: KU("homePage:myWorld")
+           })
+         }), (0, pU.jsx)(MU.d, {
+           locked: lU,
+           children: (0, pU.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, pU.jsx)(hU.b, {
+               value: FU.defaultGamemode,
+               onChange: UU => {
+ ... (147 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L646-L684` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/127.js#L261-L268) · [Before (L646-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/127.js#L646-L684)

```diff
-       Nr = function(rr) {
-         return rr && rr.ownerDocument && rr.ownerDocument.defaultView || Kr
-       },
-       yr = vr(0, 0, 0, 0);
- 
-     function qr(rr) {
-       return parseFloat(rr) || 0
-     }
- 
-     function Br(rr) {
-       for (var Lr = [], tr = 1; tr < arguments.length; tr++) Lr[tr - 1] = arguments[tr];
-       return Lr.reduce((function(Lr, tr) {
-         return Lr + qr(rr["border-" + tr + "-width"])
-       }), 0)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       hU = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L686-L800` → after: `L270-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L270-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/127.js#L270-L361) · [Before (L686-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/127.js#L686-L800)

```diff
-       return vr(sr.left, sr.top, br, kr)
-     }
-     var er = "undefined" !== typeof SVGGraphicsElement ? function(rr) {
-       return rr instanceof Nr(rr).SVGGraphicsElement
-     } : function(rr) {
-       return rr instanceof Nr(rr).SVGElement && "function" === typeof rr.getBBox
-     };
- 
-     function Zr(rr) {
-       return sr ? er(rr) ? function(rr) {
-         var Lr = rr.getBBox();
-         return vr(0, 0, Lr.width, Lr.height)
-       }(rr) : ar(rr) : yr
-     }
- 
-     function vr(rr, Lr, tr, pr) {
- ... (99 more removed lines; see GitHub link above)
+   },
+   39064: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU,
+       f: () => nU
+     });
+     yU(68);
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(5995),
+       VU = yU(390),
+       kU = yU(1440),
+       MU = yU(1548);
+ 
+     function ZU(UU) {
+       let {
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128, 133];
+ export const ids = [128];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L19` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L4-L14) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L4-L19)

```diff
-   6234: (rr, Lr, tr) => {
-     var pr = tr(6236);
- 
-     function sr() {}
- 
-     function Kr() {}
-     Kr.resetWarningCache = sr, rr.exports = function() {
-       function rr(rr, Lr, tr, sr, Kr, Cr) {
-         if (Cr !== pr) {
-           var br = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw br.name = "Invariant Violation", br
-         }
-       }
- 
-       function Lr() {
-         return rr
+   6466: (UU, oU) => {
+     oU.d = function(UU, oU) {
+       if (UU && oU) {
+         var yU = Array.isArray(oU) ? oU : oU.split(","),
+           qU = UU.name || "",
+           RU = (UU.type || "").toLowerCase(),
+           DU = RU.replace(/\/.*$/, "");
+         return yU.some((function(UU) {
+           var oU = UU.trim().toLowerCase();
+           return "." === oU.charAt(0) ? qU.toLowerCase().endsWith(oU) : oU.endsWith("/*") ? DU === oU.replace(/\/.*$/, "") : RU === oU
+         }))
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L21-L45` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L16) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L21-L45)

```diff
-       rr.isRequired = rr;
-       var tr = {
-         array: rr,
-         bigint: rr,
-         bool: rr,
-         func: rr,
-         number: rr,
-         object: rr,
-         string: rr,
-         symbol: rr,
-         any: rr,
-         arrayOf: Lr,
-         element: rr,
-         elementType: rr,
-         instanceOf: Lr,
-         node: rr,
- ... (9 more removed lines; see GitHub link above)
+       return !0
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L48-L54` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L19) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L48-L54)

```diff
-   6228: (rr, Lr, tr) => {
-     rr.exports = tr(6234)()
-   },
-   6236: rr => {
-     rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6305: (rr, Lr, tr) => {
+   6440: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L59-L68` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L23-L25) · [Before (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L59-L68)

```diff
-     var pr = tr(72),
-       sr = tr(1678),
-       Kr = tr(1317),
-       Cr = tr(107),
-       br = tr(4686),
-       kr = tr(1423);
- 
-     function Sr() {
-       return !(0, Cr.isMobile)()
-     }
+     var qU = yU(68),
+       RU = yU(6446),
+       DU = yU.n(RU);
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L70-L89` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L27-L33) · [Before (L70-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L70-L89)

```diff
-     function Rr(rr) {
-       let {
-         disabled: Lr,
-         openFolderPicker: tr,
-         onFiles: Cr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, Kr.z)(), Nr = (0, pr.useRef)(null);
-       return (0, kr.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, kr.jsx)("input", {
-           ref: Nr,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (4 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU, qU) {
+       return new(yU || (yU = Promise))((function(RU, DU) {
+         function VU(UU) {
+           try {
+             MU(qU.next(UU))
+           } catch (oU) {
+             DU(oU)
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L91-L112` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L35) · [Before (L91-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L91-L112)

```diff
-         }), Sr() && (0, kr.jsx)(sr.d, {
-           disabled: Lr,
-           onClick: tr,
-           children: Rr("general:chooseFolder")
-         }), (0, kr.jsx)(sr.d, {
-           disabled: Lr,
-           onClick: () => {
-             (0, br.f)(Nr.current)
-           },
-           children: Rr("general:chooseZip")
-         })]
-       })
-     }
-   },
-   6299: (rr, Lr, tr) => {
-     tr.d(Lr, {
- ... (6 more removed lines; see GitHub link above)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L114-L119` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L37-L43) · [Before (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L114-L119)

```diff
-     function Kr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const pr = {};
-       for (const sr in tr) pr[sr] = `\0${sr}\0`;
-       return rr(Lr, pr).replace(/\0(\w+)\0/g, ((rr, Lr) => tr[Lr]))
-     }
+         function kU(UU) {
+           try {
+             MU(qU.throw(UU))
+           } catch (oU) {
+             DU(oU)
+           }
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L121-L122` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L45-L52) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L121-L122)

```diff
-     function Cr(rr) {
-       return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
+         function MU(UU) {
+           var oU;
+           UU.done ? RU(UU.value) : (oU = UU.value, oU instanceof yU ? oU : new yU((function(UU) {
+             UU(oU)
+           }))).then(VU, kU)
+         }
+         MU((qU = qU.apply(UU, oU || [])).next())
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L125-L130` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L55-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L55-L71) · [Before (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L125-L130)

```diff
-     function br(rr) {
-       const Lr = new Map(rr.map((rr => [kr(rr).join("."), rr])));
-       if (0 === Lr.size) return [];
-       const tr = Rr([...Lr.values()]);
-       return 0 === tr[0].length ? [] : tr
-     }
+     function kU(UU, oU) {
+       var yU, qU, RU, DU, VU = {
+         label: 0,
+         sent: function() {
+           if (1 & RU[0]) throw RU[1];
+           return RU[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return DU = {
+         next: kU(0),
+         throw: kU(1),
+         return: kU(2)
+       }, "function" === typeof Symbol && (DU[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L132-L133` → after: `L73-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L73-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L73-L128) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L132-L133)

```diff
-     function kr(rr) {
-       return sr.map((Lr => Lr(rr)))
+       function kU(kU) {
+         return function(MU) {
+           return function(kU) {
+             if (yU) throw new TypeError("Generator is already executing.");
+             for (; DU && (DU = 0, kU[0] && (VU = 0)), VU;) try {
+               if (yU = 1, qU && (RU = 2 & kU[0] ? qU.return : kU[0] ? qU.throw || ((RU = qU.return) && RU.call(qU), 0) : qU.next) && !(RU = RU.call(qU, kU[1])).done) return RU;
+               switch (qU = 0, RU && (kU = [2 & kU[0], RU.value]), kU[0]) {
+                 case 0:
+                 case 1:
+                   RU = kU;
+                   break;
+                 case 4:
+                   return VU.label++, {
+                     value: kU[1],
+                     done: !1
+                   };
+ ... (40 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L135` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L130) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L135)

```diff
-     const Sr = sr.map((rr => new Set(pr.h.map(rr)).size));
+     Object.create;
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L137-L146` → after: `L132-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L132-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L132-L149) · [Before (L137-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L137-L146)

```diff
-     function Rr(rr) {
-       const Lr = sr.map((Lr => new Set(rr.map(Lr)))),
-         tr = Lr.reduce(((rr, Lr) => rr * Lr.size), 1),
-         pr = Lr.every(((rr, Lr) => 1 === rr.size || rr.size === Sr[Lr]));
-       if (tr === rr.length && pr) return [sr.filter(((rr, tr) => 1 === Lr[tr].size)).map((Lr => Lr(rr[0])))];
-       let Kr = null;
-       for (let Cr = 0; Cr < sr.length; Cr++) {
-         if (1 === Lr[Cr].size) continue;
-         const tr = Nr(rr, sr[Cr]).flatMap(Rr);
-         (null === Kr || tr.length < Kr.length) && (Kr = tr)
+     function MU(UU, oU) {
+       var yU = "function" === typeof Symbol && UU[Symbol.iterator];
+       if (!yU) return UU;
+       var qU, RU, DU = yU.call(UU),
+         VU = [];
+       try {
+         for (;
+           (void 0 === oU || oU-- > 0) && !(qU = DU.next()).done;) VU.push(qU.value)
+       } catch (kU) {
+         RU = {
+           error: kU
+         }
+       } finally {
+         try {
+           qU && !qU.done && (yU = DU.return) && yU.call(DU)
+         } finally {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L152-L156` → after: `L245-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L245-L266) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L152-L156)

```diff
-       const tr = new Map;
-       for (const sr of rr) {
-         var pr;
-         const rr = Lr(sr);
-         tr.set(rr, [...null !== (pr = tr.get(rr)) && void 0 !== pr ? pr : [], sr])
+       var yU = function(UU) {
+         var oU = UU.name;
+         if (oU && -1 !== oU.lastIndexOf(".") && !UU.type) {
+           var yU = oU.split(".").pop().toLowerCase(),
+             qU = nU.get(yU);
+           qU && Object.defineProperty(UU, "type", {
+             value: qU,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
+         }
+         return UU
+       }(UU);
+       if ("string" !== typeof yU.path) {
+         var qU = UU.webkitRelativePath;
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L158` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L268) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L158)

```diff
-       return [...tr.values()]
+       return yU
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L160-L180` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L270) · [Before (L160-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L160-L180)

```diff
-   },
-   7878: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       ShaderPackPublishForm: () => wr
-     });
-     var pr = tr(72),
-       sr = tr(7848),
-       Kr = tr(200),
-       Cr = tr(4168),
-       br = tr(1554),
-       kr = tr(1678),
-       Sr = tr(1920),
-       Rr = tr(1239),
-       Nr = tr(7884),
-       yr = tr(7888),
-       qr = tr(1716),
- ... (5 more removed lines; see GitHub link above)
+     var hU = [".DS_Store", "Thumbs.db"];
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L183-L319` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L273) · [Before (L183-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L183-L319)

```diff
-       var Lr, tr, Nr;
-       let {
-         existing: wr,
-         onPublished: jr
-       } = rr;
-       const {
-         t: cr
-       } = (0, Br.z)(), {
-         userContext: lr,
-         isUserContextUpdating: fr
-       } = (0, Rr.b)(), [ur, Hr] = (0, pr.useState)(null), [Er, Yr] = (0, pr.useState)(0), [Fr, ir] = (0, pr.useState)(null !== (Lr = null === wr || void 0 === wr ? void 0 : wr.name) && void 0 !== Lr ? Lr : ""), nr = (0, pr.useRef)(Fr), Dr = (0, pr.useRef)(""), Tr = rr => {
-         nr.current = rr, ir(rr)
-       }, [Jr, Wr] = (0, pr.useState)(null !== (tr = null === wr || void 0 === wr ? void 0 : wr.description) && void 0 !== tr ? tr : ""), Pr = (0, pr.useRef)(Jr), or = (0, pr.useRef)(""), Or = rr => {
-         Pr.current = rr, Wr(rr)
-       }, [Ar, dr] = (0, pr.useState)(!1), {
-         loading: Ir,
- ... (121 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L323-L362` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L277-L279) · [Before (L323-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L323-L362)

```diff
-       let {
-         picked: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Br.z)(), {
-         validation: pr
-       } = Lr;
-       return null === pr ? (0, vr.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: tr("shaderPackListing:publishUnchecked")
-       }) : pr.ok ? (0, vr.jsxs)(vr.Fragment, {
-         children: [(0, vr.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, vr.jsx)(br.d, {
-             name: "circle-check"
- ... (24 more removed lines; see GitHub link above)
+       return KU(UU.target.files).map((function(UU) {
+         return TU(UU)
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L366-L381` → after: `L282-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L282-L296) · [Before (L366-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L366-L381)

```diff
-     function gr() {
-       const {
-         t: rr
-       } = (0, Br.z)(), [Lr, tr] = rr("shaderPackListing:bloxdhubHelp", {
-         site: jr
-       }).split(jr);
-       return (0, vr.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [Lr, (0, vr.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: sr.i,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: sr.c
-         }), tr]
-       })
+     function mU(UU) {
+       return VU(this, void 0, void 0, (function() {
+         return kU(this, (function(oU) {
+           switch (oU.label) {
+             case 0:
+               return [4, Promise.all(UU.map((function(UU) {
+                 return UU.getFile()
+               })))];
+             case 1:
+               return [2, oU.sent().map((function(UU) {
+                 return TU(UU)
+               }))]
+           }
+         }))
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L396-L418` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L299-L313) · [Before (L396-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L396-L418)

```diff
-     function Rr() {
-       const {
-         t: rr
-       } = (0, Kr.z)(), Lr = (0, pr.useNavigatePreserveSearch)();
-       return (0, br.b)(), (0, Sr.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, Sr.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, Sr.jsx)(sr.b, {
-             onClick: () => {
-               Lr(kr.S)
-             },
-             children: rr("shaderPackListing:backToPacks")
-           })
-         }), (0, Sr.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
- ... (7 more removed lines; see GitHub link above)
+     function CU(UU, oU) {
+       return VU(this, void 0, void 0, (function() {
+         var yU;
+         return kU(this, (function(qU) {
+           switch (qU.label) {
+             case 0:
+               return UU.items ? (yU = KU(UU.items).filter((function(UU) {
+                 return "file" === UU.kind
+               })), "drop" !== oU ? [2, yU] : [4, Promise.all(yU.map(FU))]) : [3, 2];
+             case 1:
+               return [2, wU(eU(qU.sent()))];
+             case 2:
+               return [2, wU(KU(UU.files).map((function(UU) {
+                 return TU(UU)
+               })))]
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L420-L421` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L315-L316) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L420-L421)

```diff
-         })]
-       })
+         }))
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L440-L443` → after: `L319-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L319-L322) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L440-L443)

```diff
-     function Nr() {
-       var rr;
-       const [Lr, tr] = (0, br.d)(Sr, sr.F[0]);
-       return [null !== (rr = sr.F.find((rr => rr === Lr))) && void 0 !== rr ? rr : sr.F[0], tr]
+     function wU(UU) {
+       return UU.filter((function(UU) {
+         return -1 === hU.indexOf(UU.name)
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L446-L449` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L325-L331) · [Before (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L446-L449)

```diff
-     function yr() {
-       (0, pr.useEffect)((() => () => {
-         window.location.pathname.startsWith(Cr.S) || (0, Cr.i)()
-       }), [])
+     function KU(UU) {
+       if (null === UU) return [];
+       for (var oU = [], yU = 0; yU < UU.length; yU++) {
+         var qU = UU[yU];
+         oU.push(qU)
+       }
+       return oU
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L452-L453` → after: `L334-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L334-L337) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L452-L453)

```diff
-     function qr() {
-       return (0, br.d)(Rr, !1)
+     function FU(UU) {
+       if ("function" !== typeof UU.webkitGetAsEntry) return lU(UU);
+       var oU = UU.webkitGetAsEntry();
+       return oU && oU.isDirectory ? rU(oU) : lU(UU)
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L456-L490` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L340-L343) · [Before (L456-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L456-L490)

```diff
-     function Br() {
-       const {
-         userContext: rr,
-         isUserContextUpdating: Lr
-       } = (0, kr.b)(), [tr, sr] = (0, pr.useState)(null), Cr = (0, pr.useRef)(new Set);
- 
-       function br(rr, Lr) {
-         sr((tr => {
-           const pr = new Set(tr);
-           return Lr ? pr.add(rr) : pr.delete(rr), pr
-         }))
-       }
-       return (0, pr.useEffect)((() => {
-         if (Lr) return;
-         let tr = !1;
-         return Kr.c.getFavouriteShaderPacks(rr).then((rr => {
- ... (19 more removed lines; see GitHub link above)
+     function eU(UU) {
+       return UU.reduce((function(UU, oU) {
+         return ZU(ZU([], MU(UU), !1), MU(Array.isArray(oU) ? eU(oU) : [oU]), !1)
+       }), [])
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L528` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L347-L350) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L528)

```diff
-       return `${Cr}/${encodeURIComponent(rr)}`
+       var oU = UU.getAsFile();
+       if (!oU) return Promise.reject("".concat(UU, " is not a File"));
+       var yU = TU(oU);
+       return Promise.resolve(yU)
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L533` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L354-L358) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L533)

```diff
-       Sr = rr
+       return VU(this, void 0, void 0, (function() {
+         return kU(this, (function(oU) {
+           return [2, UU.isDirectory ? rU(UU) : aU(UU)]
+         }))
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L536-L537` → after: `L361-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L361-L394) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L536-L537)

```diff
-     function Nr() {
-       return Sr
+     function rU(UU) {
+       var oU = UU.createReader();
+       return new Promise((function(UU, yU) {
+         var qU = [];
+         ! function RU() {
+           var DU = this;
+           oU.readEntries((function(oU) {
+             return VU(DU, void 0, void 0, (function() {
+               var DU, VU, MU;
+               return kU(this, (function(kU) {
+                 switch (kU.label) {
+                   case 0:
+                     if (oU.length) return [3, 5];
+                     kU.label = 1;
+                   case 1:
+                     return kU.trys.push([1, 3, , 4]), [4, Promise.all(qU)];
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L540-L541` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L397-L409) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L540-L541)

```diff
-     function yr() {
-       Sr = null
+     function aU(UU) {
+       return VU(this, void 0, void 0, (function() {
+         return kU(this, (function(oU) {
+           return [2, new Promise((function(oU, yU) {
+             UU.file((function(yU) {
+               var qU = TU(yU, UU.fullPath);
+               oU(qU)
+             }), (function(UU) {
+               yU(UU)
+             }))
+           }))]
+         }))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L545` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L414-L420) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L545)

```diff
-       return rr.playerHasRank("developer") || rr.playerHasRank("admin")
+       return function(UU) {
+         if (Array.isArray(UU)) return bU(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+       }(UU) || HU(UU) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L558` → after: `L424-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L424-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L424-L431) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L558)

```diff
-       return rr.withFeatures.includes(Lr) ? "with" : rr.withoutFeatures.includes(Lr) ? "without" : null
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
+         }))), yU.push.apply(yU, qU)
+       }
+       return yU
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L562` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L435-L443) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L562)

```diff
-       return null === rr ? "with" : "with" === rr ? "without" : null
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? GU(Object(yU), !0).forEach((function(oU) {
+           QU(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : GU(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
+         }))
+       }
+       return UU
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L565-L566` → after: `L446-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L446-L452) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L565-L566)

```diff
-     function vr(rr) {
-       return "with" === rr ? "only" : null === rr ? "include" : void 0
+     function QU(UU, oU, yU) {
+       return oU in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[oU] = yU, UU
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L570-L575` → after: `L456-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L456-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L456-L478) · [Before (L570-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L570-L575)

```diff
-       const tr = er(rr, Lr),
-         pr = rr => rr.filter((rr => rr !== Lr));
-       return {
-         withFeatures: null === tr ? [...rr.withFeatures, Lr] : pr(rr.withFeatures),
-         withoutFeatures: "with" === tr ? [...rr.withoutFeatures, Lr] : pr(rr.withoutFeatures)
-       }
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, oU) {
+         var yU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null == yU) return;
+         var qU, RU, DU = [],
+           VU = !0,
+           kU = !1;
+         try {
+           for (yU = yU.call(UU); !(VU = (qU = yU.next()).done) && (DU.push(qU.value), !oU || DU.length !== oU); VU = !0);
+         } catch (MU) {
+           kU = !0, RU = MU
+         } finally {
+           try {
+             VU || null == yU.return || yU.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L585-L597` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L481-L485) · [Before (L585-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L585-L597)

```diff
-     function Hr(rr) {
-       var Lr, tr, sr;
-       const Cr = rr.get(xr),
-         br = (null !== (Lr = rr.get(gr)) && void 0 !== Lr ? Lr : ur).split(","),
-         kr = rr.get(lr);
-       return {
-         section: "favourites" === Cr || "mine" === Cr ? Cr : "explore",
-         sort: null !== (tr = pr.y.find((Lr => Lr === rr.get(jr)))) && void 0 !== tr ? tr : fr,
-         withFeatures: Br.filter((rr => br.includes(rr) && !br.includes(`-${rr}`))),
-         withoutFeatures: Br.filter((rr => br.includes(`-${rr}`))),
-         searchQuery: (null === (sr = rr.get(cr)) || void 0 === sr ? void 0 : sr.slice(0, pr.K)) || null,
-         pageNumber: (0, Kr.f)(rr.get(Kr.b)),
-         banned: "only" === kr ? "with" : "include" === kr ? null : "without"
+     function HU(UU, oU) {
+       if (UU) {
+         if ("string" === typeof UU) return bU(UU, oU);
+         var yU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? bU(UU, oU) : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L602-L604` → after: `L490-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L490-L492) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L602-L604)

```diff
-       var tr;
-       const pr = nr(Lr);
-       (0, Kr.j)(rr, xr, "explore" === Lr.section ? null : Lr.section), (0, Kr.j)(rr, jr, Lr.sort === fr ? null : Lr.sort), (0, Kr.j)(rr, gr, pr === ur ? null : pr), (0, Kr.j)(rr, cr, Lr.searchQuery), (0, Kr.j)(rr, lr, null !== (tr = vr(Lr.banned)) && void 0 !== tr ? tr : null), ( … [truncated]
+       (null == oU || oU > UU.length) && (oU = UU.length);
+       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
+       return qU
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L607-L617` → after: `L523-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L523-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L523-L536) · [Before (L607-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L607-L617)

```diff
-     function Yr(rr) {
-       const Lr = new URLSearchParams;
-       return Er(Lr, {
-         section: "explore",
-         sort: fr,
-         withFeatures: "strict" === rr ? [rr] : [rr, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${Cr}?${Lr.toString()}`
+     function BU(UU, oU) {
+       var yU = "application/x-moz-file" === UU.type || (0, OU.d)(UU, oU);
+       return [yU, yU ? null : tU(oU)]
+     }
+ 
+     function jU(UU, oU, yU) {
+       if (SU(UU.size))
+         if (SU(oU) && SU(yU)) {
+           if (UU.size > yU) return [!1, gU(yU)];
+           if (UU.size < oU) return [!1, LU(oU)]
+         } else {
+           if (SU(oU) && UU.size < oU) return [!1, LU(oU)];
+           if (SU(yU) && UU.size > yU) return [!1, gU(yU)]
+         } return [!0, null]
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L621` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L540) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L621)

```diff
-       return nr(rr) === ur
+       return void 0 !== UU && null !== UU
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L625` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L544) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L625)

```diff
-       return null !== rr.searchQuery || "with" === rr.banned || nr(rr) !== ur
+       return "function" === typeof UU.isPropagationStopped ? UU.isPropagationStopped() : "undefined" !== typeof UU.cancelBubble && UU.cancelBubble
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L629-L645` → after: `L548-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L548-L551) · [Before (L629-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L629-L645)

```diff
-       return Br.flatMap((Lr => {
-         const tr = er(rr, Lr);
-         return "with" === tr ? [Lr] : "without" === tr ? [`-${Lr}`] : []
-       })).join(",")
-     }
-     const Dr = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       Tr = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
- ... (1 more removed lines; see GitHub link above)
+       return UU.dataTransfer ? Array.prototype.some.call(UU.dataTransfer.types, (function(UU) {
+         return "Files" === UU || "application/x-moz-file" === UU
+       })) : !!UU.target && !!UU.target.files
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L648` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L554) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L648)

```diff
-       return Math.round(100 * Math.max(0, 1 - 1 / rr))
+       UU.preventDefault()
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L651-L680` → after: `L557-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L557-L563) · [Before (L651-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L651-L680)

```diff
-     function Wr(rr, Lr, tr, sr) {
-       const Kr = [];
-       rr.isBanned && Kr.push({
-         tone: "warning",
-         text: sr("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: Cr
-       } = rr;
-       if (null === rr.brokenError || Cr && !Cr.error || Kr.push({
-           tone: "warning",
-           text: sr("shaderPackListing:ownerBroken"),
-           detail: rr.brokenError
-         }), null !== Cr && void 0 !== Cr && Cr.error) Kr.push({
-         tone: "warning",
- ... (14 more removed lines; see GitHub link above)
+     function EU() {
+       for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+       return function(UU) {
+         for (var yU = arguments.length, qU = new Array(yU > 1 ? yU - 1 : 0), RU = 1; RU < yU; RU++) qU[RU - 1] = arguments[RU];
+         return oU.some((function(oU) {
+           return !dU(UU) && oU && oU.apply(void 0, [UU].concat(qU)), dU(UU)
+         }))
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L690` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L568) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L690)

```diff
-       return Math.max(1, Math.round(rr / 1024))
+       return "audio/*" === UU || "video/*" === UU || "image/*" === UU || "text/*" === UU || /\w+\/[-+.\w]+/g.test(UU)
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L693-L694` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L571-L572) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L693-L694)

```diff
-     function or(rr, Lr, tr) {
-       return rr instanceof sr.d && rr.errorMessageForUser ? rr.errorMessageForUser : Lr(tr)
+     function cU(UU) {
+       return /^.*\.[\w]+$/.test(UU)
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L696-L702` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L574-L577) · [Before (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L696-L702)

```diff
-   },
-   7860: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr
-     });
-     var pr = tr(72),
-       sr = tr(50);
+     var iU = ["children"],
+       fU = ["open"],
+       Uo = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       oo = ["refKey", "onChange", "onClick"];
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L704-L709` → after: `L579-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L579-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L579-L586) · [Before (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L704-L709)

```diff
-     function Kr(rr, Lr) {
-       var tr;
-       const [Kr, Cr] = (0, pr.useState)(null !== (tr = sr.h.getItem(rr)) && void 0 !== tr ? tr : Lr);
-       return [Kr, Lr => {
-         sr.h.setItem(rr, Lr), Cr(Lr)
-       }]
+     function yo(UU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return Do(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+       }(UU) || Ro(UU) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L711-L745` → after: `L588-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L588-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L588-L607) · [Before (L711-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L711-L745)

```diff
-   },
-   7848: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       C: () => Cr,
-       F: () => pr,
-       J: () => yr,
-       K: () => Rr,
-       O: () => xr,
-       R: () => Nr,
-       V: () => Sr,
-       c: () => Br,
-       e: () => er,
-       i: () => ar,
-       k: () => qr,
-       m: () => wr,
-       o: () => gr,
- ... (19 more removed lines; see GitHub link above)
+ 
+     function qo(UU, oU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, oU) {
+         var yU = null == UU ? null : "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null == yU) return;
+         var qU, RU, DU = [],
+           VU = !0,
+           kU = !1;
+         try {
+           for (yU = yU.call(UU); !(VU = (qU = yU.next()).done) && (DU.push(qU.value), !oU || DU.length !== oU); VU = !0);
+         } catch (MU) {
+           kU = !0, RU = MU
+         } finally {
+           try {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L747-L751` → after: `L609-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L609-L613) · [Before (L747-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L747-L751)

```diff
-       },
-       Kr = ["popular", "updated", "newest"],
-       Cr = 3,
-       br = 32,
-       kr = 300;
+         return DU
+       }(UU, oU) || Ro(UU, oU) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L754` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L616-L620) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L754)

```diff
-       return rr.slice(0, Lr).replace(/[\uD800-\uDBFF]$/, "")
+       if (UU) {
+         if ("string" === typeof UU) return Do(UU, oU);
+         var yU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === yU && UU.constructor && (yU = UU.constructor.name), "Map" === yU || "Set" === yU ? Array.from(UU) : "Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU) ? Do(UU, oU) : void 0
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L760-L763` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L623-L626) · [Before (L760-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L760-L763)

```diff
-     function qr(rr) {
-       const Lr = rr,
-         tr = null === Lr || void 0 === Lr ? void 0 : Lr.files;
-       return "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.apiVersion) && "string" === typeof Lr.name && (null === Lr.author || "string" === typeof Lr.author) && (void 0 === Lr.keepCircleShadows || "boolean" === typeof Lr.keepCircleShadows) && "object" === typeof … [truncated]
+     function Do(UU, oU) {
+       (null == oU || oU > UU.length) && (oU = UU.length);
+       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
+       return qU
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L768-L769` → after: `L629-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L629-L637) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L768-L769)

```diff
-     function er(rr) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+     function Vo(UU, oU) {
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
+         }))), yU.push.apply(yU, qU)
+       }
+       return yU
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L775-L776` → after: `L641-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L641-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L641-L658) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L775-L776)

```diff
-       var Lr;
-       return rr === Zr || null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.startsWith(vr)) && void 0 !== Lr && Lr
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? Vo(Object(yU), !0).forEach((function(oU) {
+           Mo(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : Vo(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
+         }))
+       }
+       return UU
+     }
+ 
+     function Mo(UU, oU, yU) {
+       return oU in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L780` → after: `L662-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L662-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L662-L674) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L780)

```diff
-       return `shaderPacks/${rr}/${Lr}.json`
+       if (null == UU) return {};
+       var yU, qU, RU = function(UU, oU) {
+         if (null == UU) return {};
+         var yU, qU, RU = {},
+           DU = Object.keys(UU);
+         for (qU = 0; qU < DU.length; qU++) yU = DU[qU], oU.indexOf(yU) >= 0 || (RU[yU] = UU[yU]);
+         return RU
+       }(UU, oU);
+       if (Object.getOwnPropertySymbols) {
+         var DU = Object.getOwnPropertySymbols(UU);
+         for (qU = 0; qU < DU.length; qU++) yU = DU[qU], oU.indexOf(yU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, yU) && (RU[yU] = UU[yU])
+       }
+       return RU
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L783-L784` → after: `L753-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L753-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L753-L1076) · [Before (L783-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L783-L784)

```diff
-     function jr(rr, Lr, tr, pr) {
-       return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
+     function Po() {
+       var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         oU = ko(ko({}, To), UU),
+         yU = oU.accept,
+         RU = oU.disabled,
+         DU = oU.getFilesFromEvent,
+         VU = oU.maxSize,
+         kU = oU.minSize,
+         MU = oU.multiple,
+         ZU = oU.maxFiles,
+         nU = oU.onDragEnter,
+         TU = oU.onDragLeave,
+         hU = oU.onDragOver,
+         PU = oU.onDrop,
+         pU = oU.onDropAccepted,
+         mU = oU.onDropRejected,
+ ... (308 more added lines; see GitHub link above)
```
